import 'dart:convert';
import 'dart:io';
import 'dart:typed_data';

import 'package:archive/archive.dart';
import 'package:crypto/crypto.dart';
import 'package:flutter/foundation.dart' show kDebugMode;
import 'package:path_provider/path_provider.dart';

import 'dynamic_flutter_log.dart';
import 'patch_http.dart';
import 'patch_update_strategy.dart';

/// 网络补丁的加载策略（[RemoteAssetLoader.load] 的 `policy`）。
///
/// 只作用于「本地已有可用缓存」的情况；首次启动（无缓存）三种策略都要等
/// 网络下载，否则没有任何可显示的内容。
enum JsPatchPolicy {
  /// 每次都等网络协商结束再进入页面（304 复用本地、200 换新包）。
  /// 开发调试用：改完补丁重启即可看到最新效果。
  fresh,

  /// 有缓存先渲染旧包，网络校验放到后台：**更新只在下次启动生效**，
  /// 当前页面不闪、不丢交互状态。
  nextLaunch,

  /// 有缓存先渲染旧包，后台下载完成后回调 `onRefreshed`，由调用方刷新当前
  /// 页面（stale-while-revalidate）。发布环境用这条：旧包先顶上不黑屏，
  /// 新包到了再热切。
  autoRefresh,
}

/// 网络补丁包加载结果。
///
/// [entryJsAsset]：[component] 所在的 `.js` 的相对路径（虚拟路径，
/// 与内置 asset 布局一致，如 `components/hello_component.js`），
/// 后续模块加载 / 相对 import 解析全部基于它，与 asset 场景完全一致。
/// [localRoot]：本包解压后的本地唯一根目录（`<document>/dynamic_flutter/<urlHash>/`）。
/// 模块读取时用「localRoot + 虚拟路径」拼出本地文件路径，判断文件存在即读本地，
/// 不存在回退内置 asset——**不需要任何虚拟路径映射表**，文件系统即索引。
class JsPatchBundle {
  const JsPatchBundle(this.entryJsAsset, this.localRoot,
      {this.fresh = false,
      this.buildTime,
      this.protocol,
      this.version,
      this.updateContent});

  final String entryJsAsset;
  final String localRoot;

  /// true = 本次是重新下载解压（zip 有更新）；false = 304 复用本地缓存。
  /// JsUiWidget 据此决定是否清除 JsRuntimeManager 的模块缓存。
  final bool fresh;

  /// 包根 `manifest.json` 里的 `buildTime`（补丁打包时间）；无清单时为 null。
  /// 仅供调试展示（JsUiWidget 的 `showBuildTime`），不影响加载。
  final String? buildTime;

  /// 包根 `manifest.json` 里的 `protocol`（该补丁包自身的产物协议版本，如
  /// `0.3.2`）；无清单 / 无该字段时为 null。
  ///
  /// **按包读取**而不是全局共用一个值：不同来源的补丁包（不同 zip、不同批次
  /// 打出）版本可以各不相同。
  final String? protocol;

  /// 补丁包的**身份版本**：用于判断「内存里已加载的 JS 运行时/模块是否来自
  /// 另一个包」。
  ///
  /// 取值是清单里所有可用版本字段的组合（`version` / `buildTime` / `protocol`
  /// 按顺序用 `|` 连接）：任一字段变化都会让整个身份版本变化。其中
  /// `buildTime` 每次打包必然变化，因此即使使用方配置的 `version` 保持不变，
  /// 重新打出的 zip 也一定能被识别为「另一个包」。
  ///
  /// 清单缺失（纯 asset 场景 / 老产物无清单）时为 null。
  final String? version;

  /// 更新策略返回的更新内容文案（接口策略才有，展示在更新询问框）。
  final String? updateContent;
}

/// 补丁包加载失败的可展示分类（作为 [RemoteAssetLoader.load] 的 `onError` 值）。
///
/// 网络 / HTTP / 超时等异常直接透传原始异常类型；只有补丁包自身内容问题
/// （非 zip、入口缺失、协议不兼容等）用本类携带便于展示的类型标签。
class JsPatchLoadFailure implements Exception {
  const JsPatchLoadFailure(this.type, this.message);

  /// 面向用户的类型标签，如「补丁包无效」「入口缺失」。
  final String type;

  /// 具体原因（含 URL / 入口路径等定位信息）。
  final String message;

  @override
  String toString() => message;
}

/// 网络补丁包加载器：`http(s)://` 开头的 jsAsset → 下载 zip → 校验格式 →
/// 解压到 `<document>/dynamic_flutter/<urlHash>/`（URL 哈希即本地唯一路径）。
///
/// 幂等：无进程内缓存——URL 哈希目录即持久缓存。load 时先判断本地
/// 是否已有解压产物：有则直接复用（离线可用，进程重启后依然有效），
/// 没有则下载解压后落盘再返回。
class RemoteAssetLoader {
  RemoteAssetLoader._();

  /// 当前补丁更新策略（默认为 URL 条件请求，保持历史行为）。
  ///
  /// 业务可在 `runApp` 前替换为接口策略或自定义实现：
  /// ```dart
  /// RemoteAssetLoader.updateStrategy = JsApiPatchUpdateStrategy(
  ///   endpoint: Uri.parse('https://api.example.com/patch/check'),
  /// );
  /// ```
  static JsPatchUpdateStrategy updateStrategy = const JsUrlPatchUpdateStrategy();

  /// 本进程是否已执行过启动预检查（避免每页重复请求接口）。
  static bool _precheckDone = false;

  /// app 启动时预检查补丁更新（接口策略整个进程只请求一次）。
  ///
  /// 不调用也会在首个页面加载时懒触发，效果一致；显式调用只是把网络请求
  /// 提前到启动阶段。预检查失败不抛错，页面加载继续走本地缓存。
  static Future<void> precheckUpdate() async {
    if (_precheckDone) return;
    _precheckDone = true;
    try {
      await updateStrategy.precheck();
    } catch (e) {
      JsLog.warn('补丁更新预检查失败：$e');
    }
  }

  /// 解压后的**总大小**上限：防 zip bomb（压缩比可任意大，只看下载体积不够）。
  static const int _maxUncompressedBytes = 100 * 1024 * 1024;

  /// zip 条目数量上限：防大量小文件拖垮解压与后续递归扫描。
  static const int _maxArchiveEntries = 10000;

  /// zip 条目名是否安全（防 zip-slip）。
  ///
  /// 只接受普通相对路径：拒绝绝对路径、盘符（`C:`）、反斜杠、空段与
  /// `.` / `..`。任何一条命中即整个包判为非法，回退旧缓存而不是部分解压。
  static bool _isSafeZipEntryName(String name) {
    if (name.isEmpty || name.startsWith('/') || name.contains('\\')) {
      return false;
    }
    // 盘符前缀（`C:` / `c:`）一律拒绝。
    final c0 = name.codeUnitAt(0);
    final isLetter = (c0 >= 0x41 && c0 <= 0x5A) || (c0 >= 0x61 && c0 <= 0x7A);
    if (name.length >= 2 && isLetter && name[1] == ':') return false;
    for (final seg in name.split('/')) {
      if (seg.isEmpty || seg == '.' || seg == '..') return false;
    }
    return true;
  }

  /// 宿主支持的 **patch 协议主版本**（对应生成器 `patchProtocolVersion` 的主版本）。
  ///
  /// `patchProtocolVersion` 直接取生成器包 `pubspec.yaml` 的 `version`，故本常量
  /// 取与之配套的 [dynamic_flutter] 包版本主版本。产物 JS 与宿主 Dart 之间的契约
  /// （元素实例 `__element` / 描述 `element` / `__delegate` / `factory` / 句柄信封 /
  /// 颜色序列化）出现破坏性改动并升主版本时，本常量同步跟到新主版本；次版本 /
  /// 修订号只做加法，老 App 可继续消费未知字段。
  static const String _supportedProtocolMajor = '0';

  /// 组包并读取包根清单里的打包时间（`manifest.json` 由 build_runner 产出、
  /// 随 zip 分发；缺失/解析失败一律返回 null，不影响加载）。
  ///
  /// 同时校验 `protocol`：**主版本不一致就拒绝**（返回 null）。否则老 App 会
  /// 拿着不认识的新协议产物静默错乱，比直接失败更难排查。清单里没有该字段
  /// （历史产物）按兼容处理。
  static JsPatchBundle? _bundle(String entry, String root,
      {bool fresh = false, String? updateContent}) {
    final manifest = _readManifest(root);
    final protocol = _manifestString(manifest, 'protocol');
    if (protocol != null && _majorOf(protocol) != _supportedProtocolMajor) {
      JsLog.warn('patch protocol mismatch: bundle=$protocol, '
          'app=$_supportedProtocolMajor.x — refusing to mount');
      return null;
    }
    final buildTime = _manifestString(manifest, 'buildTime');
    // 身份版本：清单里所有可用版本字段的组合（见 JsPatchBundle.version）。
    final version = _identityVersion(
      version: _manifestString(manifest, 'version'),
      buildTime: buildTime,
      protocol: protocol,
    );
    return JsPatchBundle(entry, root,
        fresh: fresh,
        buildTime: buildTime,
        protocol: protocol,
        version: version,
        updateContent: updateContent);
  }

  /// 组合清单里的版本字段为一个身份版本；全部缺失返回 null。
  static String? _identityVersion({
    String? version,
    String? buildTime,
    String? protocol,
  }) {
    final parts = <String>[
      ?version,
      ?buildTime,
      ?protocol,
    ];
    return parts.isEmpty ? null : parts.join('|');
  }

  /// 读包根 `manifest.json` 的 `protocol` 字段（如 `"0.3.2"`）；缺失 / 非法返回 null。
  ///
  /// 供调用方按包读取「当前资源对应的版本」：不同 zip / 不同批次打出的包各自
  /// 独立，版本可以不同。
  static String? readProtocol(String root) => _manifestString(
        _readManifest(root),
        'protocol',
      );

  static String? _manifestString(Map<String, dynamic>? manifest, String key) {
    final value = manifest?[key];
    return value is String && value.isNotEmpty ? value : null;
  }

  /// 读包根清单；文件缺失返回 null（正常：老产物 / 非补丁包），存在但解析失败
  /// 输出 debug 日志（清单损坏会影响版本与协议判断，不能完全静默）。
  static Map<String, dynamic>? _readManifest(String root) {
    final path = '$root/manifest.json';
    try {
      final file = File(path);
      if (!file.existsSync()) return null;
      final decoded = jsonDecode(file.readAsStringSync());
      if (decoded is! Map) {
        JsLog.debug('manifest.json 不是对象：$path');
        return null;
      }
      return decoded.cast<String, dynamic>();
    } catch (e) {
      JsLog.debug('manifest.json 解析失败：$path -> $e');
      return null;
    }
  }

  /// 版本号的主版本段：`"1.3"` → `"1"`，`"1"` → `"1"`。
  static String _majorOf(String version) => version.split('.').first.trim();

  /// 判断 [jsAsset] 是否为网络补丁包地址（http:// 或 https:// 开头）。
  static bool isRemote(String jsAsset) =>
      jsAsset.startsWith('http://') || jsAsset.startsWith('https://');

  /// URL 的本地唯一根目录：`<document>/dynamic_flutter/<urlHash>/`。
  /// 同一 URL 永远映射到同一路径——「URL → 本地路径」是纯函数，
  /// 内容是否已存在直接用文件系统判断，无需维护映射表。
  static Future<String> localRootFor(String url) async {
    final doc = await getApplicationDocumentsDirectory();
    // sha256(url)：不同 URL 一定得到不同目录（base64 截断会碰撞）。
    final hash = sha256.convert(utf8.encode(url)).toString().substring(0, 24);
    return '${doc.path}/dynamic_flutter/$hash';
  }

  /// 清除本地**全部**补丁缓存：删除 `<document>/dynamic_flutter/` 整棵目录
  /// （各 URL 的解压产物与协商缓存记录 `_last_modified.txt`）。
  ///
  /// 调试用：清掉后本地无缓存 → 下次加载不带 `If-Modified-Since` 直接重新
  /// 下载 zip（服务端 200 → fresh 更新），从而强制拉到最新产物。
  static Future<void> clearCache() async {
    _declinedVersion.clear();
    _lastCheckAt.clear();
    _refreshing.clear();
    _bootScanDone = false;
    _precheckDone = false;
    updateStrategy.reset();
    final doc = await getApplicationDocumentsDirectory();
    final dir = Directory('${doc.path}/dynamic_flutter');
    if (dir.existsSync()) {
      dir.deleteSync(recursive: true);
      JsLog.log('已清除本地补丁缓存：${dir.path}');
    } else {
      JsLog.debug('本地补丁缓存目录不存在，无需清除：${dir.path}');
    }
  }

  /// 本地补丁缓存（`<document>/dynamic_flutter/` 整棵目录）占用的字节数。
  ///
  /// 目录不存在返回 0；单个文件统计失败按 0 计，不抛异常（仅用于展示）。
  static Future<int> cacheBytes() async {
    final doc = await getApplicationDocumentsDirectory();
    final dir = Directory('${doc.path}/dynamic_flutter');
    if (!dir.existsSync()) return 0;
    int total = 0;
    for (final e in dir.listSync(recursive: true)) {
      if (e is! File) continue;
      try {
        total += e.lengthSync();
      } catch (_) {}
    }
    return total;
  }

  /// 加载网络补丁包，按 [policy] 决定「等网络」还是「先给旧包」。
  ///
  /// - [JsPatchPolicy.fresh]（默认，行为与旧版完全一致）：每次都阻塞到
  ///   协商/下载结束，返回新包 / 304 缓存 / 失败降级缓存；
  /// - [JsPatchPolicy.nextLaunch] / [JsPatchPolicy.autoRefresh]：本地
  ///   已有可用缓存时**立即返回缓存**（`fresh == false`），同一 URL 的网络
  ///   校验在后台合并成一次，进程内只跑一遍；`autoRefresh` 在后台真正换包后
  ///   回调 [onRefreshed]，由调用方决定是否刷新当前页面。首次无缓存时仍走
  ///   阻塞下载（没有可显示的内容）。
  ///
  /// [entryPath]：zip 内入口 .js 的相对路径。指定时直接用它，不指定则按
  /// [component] 反查声明它的 .js。失败（非 200 / 非 zip / 解压异常 / 包内
  /// 无该组件或路径）返回 null。
  ///
  /// 「是否更新、从哪下载」由 [updateStrategy] 决定：默认
  /// [JsUrlPatchUpdateStrategy] 走 HTTP 条件请求（历史行为）；换成
  /// [JsApiPatchUpdateStrategy] 时由业务接口返回版本 / 更新内容 / 下载地址；
  /// app 启动阶段可先调用 [precheckUpdate] 让接口只请求一次。
  static Future<JsPatchBundle?> load(String url,
      {String? component,
      String? entryPath,
      JsPatchPolicy policy = JsPatchPolicy.fresh,
      void Function(JsPatchBundle bundle)? onRefreshed,
      void Function(Object error, StackTrace stackTrace)? onError,
      void Function(int receivedBytes, int? totalBytes)? onDownloadProgress}) async {
    if (!_bootScanDone) {
      _bootScanDone = true;
      try {
        await _applyStagedBundles();
      } catch (e) {
        JsLog.warn('应用上次启动暂存的补丁失败：$e');
      }
    }
    if (policy == JsPatchPolicy.fresh) {
      return _download(url,
          component: component,
          entryPath: entryPath,
          onError: onError,
          onDownloadProgress: onDownloadProgress);
    }
    // 有完整缓存 → 先把它交给页面，网络校验挪到后台。
    try {
      final root = await localRootFor(url);
      final existing = _resolveEntry(root, component, entryPath);
      final cached = existing == null ? null : _cachedBundle(root, existing);
      if (cached != null) {
        JsLog.log(
            'remote bundle served from cache (${policy.name}): $url -> $existing');
        _refreshInBackground(url, policy, component, entryPath, onRefreshed);
        return cached;
      }
    } catch (e) {
      JsLog.debug('remote asset cache probe failed: $url -> $e');
    }
    return _download(url,
        component: component,
        entryPath: entryPath,
        onError: onError,
        onDownloadProgress: onDownloadProgress);
  }

  /// 把暂存的新补丁（`<root>.pending`）立即换上并返回新 bundle。
  ///
  /// `autoRefresh` 后台只会下载到暂存目录，是否换由调用方决定：用户确认
  /// 「立即刷新」时调这里，然后重载页面；拒绝则什么都不做，暂存包留到下次
  /// 启动由 [_applyStagedBundles] 应用（等价 `nextLaunch`）。
  static Future<JsPatchBundle?> applyStaged(String url,
      {String? component, String? entryPath}) async {
    final root = await localRootFor(url);
    final staged = Directory('$root.pending');
    if (!staged.existsSync()) {
      JsLog.debug('没有待应用的补丁：$url');
      return null;
    }
    final entry = _resolveEntry(staged.path, component, entryPath);
    if (entry == null) {
      JsLog.warn('待应用补丁的入口缺失，丢弃：$url');
      staged.deleteSync(recursive: true);
      return null;
    }
    final old = Directory('$root.old');
    if (old.existsSync()) old.deleteSync(recursive: true);
    final current = Directory(root);
    if (current.existsSync()) current.renameSync(old.path);
    staged.renameSync(root);
    if (old.existsSync()) old.deleteSync(recursive: true);
    _declinedVersion.remove(url);
    JsLog.log('补丁已应用（用户确认刷新）：$url -> $entry');
    return _bundle(entry, root, fresh: true);
  }

  /// 后台刷新的并发去重：同一 URL 同时只跑一次网络校验，多页面共用这个 Future。
  static final Map<String, Future<JsPatchBundle?>> _refreshing = {};

  /// 上次完成校验的时间（按 URL）：冷却期内的重复进入直接跳过，避免每翻一页
  /// 都协商一次（本地开发服务不支持 304，每次都是整包下载）。
  ///
  /// 冷却期：debug 为 0（每次页面加载都重查，改了补丁切页即可看到最新），
  /// 发布为 5 分钟——首页 tab 来回切一次只要一两秒，补丁发版远没有这么频繁，
  /// 没必要为「切页即校验」付出协商甚至整包下载的代价。冷却期过后再进入页面
  /// 会重新校验；开发时也可直接重启 App（进程内状态清空，立刻重查）。
  static final Map<String, DateTime> _lastCheckAt = {};
  static Duration get _recheckCooldown =>
      kDebugMode ? Duration.zero : const Duration(minutes: 5);

  /// 用户已经点过「稍后」的版本：同一版本不再重复弹框（暂存包留着下次启动用）。
  static final Map<String, String?> _declinedVersion = {};

  /// 记录用户对 [version] 选择了「稍后」，后续同一版本不再询问。
  static void declineStaged(String url, String? version) {
    _declinedVersion[url] = version;
  }

  /// 本进程是否已扫描过「上次启动暂存的补丁」。
  static bool _bootScanDone = false;

  /// 应用上次启动时后台下好的补丁（`<root>.pending` → `<root>`）。
  ///
  /// 只在进程内第一次 `load` 时执行：这是「下次启动更新」真正生效的时刻，
  /// 本次启动全程都用旧包，不会因为后台换包导致已加载页面来回重载。
  static Future<void> _applyStagedBundles() async {
    final doc = await getApplicationDocumentsDirectory();
    final base = Directory('${doc.path}/dynamic_flutter');
    if (!base.existsSync()) return;
    for (final e in base.listSync()) {
      if (e is! Directory || !e.path.endsWith('.pending')) continue;
      final root = e.path.substring(0, e.path.length - '.pending'.length);
      final old = Directory('$root.old');
      try {
        if (old.existsSync()) old.deleteSync(recursive: true);
        final current = Directory(root);
        if (current.existsSync()) current.renameSync(old.path);
        e.renameSync(root);
        if (old.existsSync()) old.deleteSync(recursive: true);
        JsLog.log('已应用上次启动下载的补丁：$root');
      } catch (err) {
        JsLog.warn('应用暂存补丁失败：$root -> $err');
      }
    }
  }

  static void _refreshInBackground(String url, JsPatchPolicy policy,
      String? component, String? entryPath,
      void Function(JsPatchBundle)? onRefreshed) {
    final bool busy = _refreshing.containsKey(url);
    final DateTime? last = _lastCheckAt[url];
    if (!busy &&
        last != null &&
        DateTime.now().difference(last) < _recheckCooldown) {
      return;
    }
    final pending = _refreshing[url] ??=
        _download(url,
                component: component,
                entryPath: entryPath,
                // nextLaunch / autoRefresh 都只落到暂存目录：本进程不换包，
                // nextLaunch 直接等下次启动应用，autoRefresh 等调用方确认后再
                // 调 applyStaged 换上（拒绝 = 等同 nextLaunch）。
                stageOnly: true)
            .whenComplete(() {
      _refreshing.remove(url);
      _lastCheckAt[url] = DateTime.now();
    });
    // 只有**发起**这次下载的调用方才拿回调：慢网下后续页面会挂在同一 Future 上
    // （上面跳过冷却），若每个调用方都回调，就会叠出多个一样的「发现补丁更新」。
    if (busy || policy != JsPatchPolicy.autoRefresh || onRefreshed == null) {
      return;
    }
    // 只有真换到新包（fresh）才回调：304 / 失败降级都说明当前页不用刷新。
    pending.then((bundle) {
      if (bundle == null || !bundle.fresh) return;
      // 同一版本用户已经说过「稍后」→ 不再打扰。
      if (_declinedVersion.containsKey(url) &&
          _declinedVersion[url] == bundle.version) {
        return;
      }
      try {
        onRefreshed(bundle);
      } catch (e) {
        JsLog.warn('remote bundle refresh callback failed: $url -> $e');
      }
    }, onError: (Object _) {});
  }

  /// 阻塞式下载（`fresh` 策略与「首次无缓存」共用；失败回退旧缓存）。
  ///
  /// 更新判定交给 [updateStrategy]；本方法只负责把策略给出的 zip（或按
  /// 策略地址下载的 zip）校验后落到同级临时目录，校验通过（zip 魔数 + 入口
  /// 存在 + 条目安全 + 大小上限）再 rename 原子替换旧目录——任何一步失败，
  /// 旧缓存完好无损，可降级回退。
  static Future<JsPatchBundle?> _download(String url,
      {String? component,
      String? entryPath,
      bool stageOnly = false,
      void Function(Object error, StackTrace stackTrace)? onError,
      void Function(int receivedBytes, int? totalBytes)? onDownloadProgress}) async {
    void report(Object error, [StackTrace? stackTrace]) {
      onError?.call(error, stackTrace ?? StackTrace.current);
    }

    try {
      final root = await localRootFor(url);
      // 本地已有解压产物（无更新复用 / 各失败分支降级回退共用）。
      final existing = _resolveEntry(root, component, entryPath);
      final cached = existing == null ? null : _cachedBundle(root, existing);

      // 1) 更新检测交给策略：URL 条件请求 / 业务接口 / 自定义实现。
      JsPatchUpdateResult decision;
      try {
        decision = await updateStrategy.check(JsPatchUpdateRequest(
          sourceUrl: url,
          component: component,
          entryPath: entryPath,
          localRoot: root,
          localVersion: cached?.version,
          hasLocalCache: cached != null,
          onDownloadProgress: onDownloadProgress,
        ));
      } catch (e) {
        // 检测失败不阻塞：有缓存继续用缓存，没有则尝试原始地址。
        JsLog.warn('补丁更新检测失败，按无更新处理：$url -> $e');
        decision = const JsPatchUpdateResult.unchanged();
      }

      if (!decision.hasUpdate) {
        if (cached != null) {
          JsLog.log('remote bundle reused (no update): $url -> $existing');
          return cached;
        }
        // 没有可用缓存时不能停在「无更新」，回退到原始补丁地址下载。
        JsLog.debug('本地无可用缓存，回退原始补丁地址：$url');
        decision = JsPatchUpdateResult(hasUpdate: true, downloadUrl: url);
      }

      // 2) 取 zip 字节：策略已带（条件请求 200）直接复用，否则按下载地址请求。
      var bytes = decision.payload;
      var lastModified = decision.lastModified;
      if (bytes == null) {
        final target = decision.downloadUrl;
        if (target == null || target.isEmpty) {
          report(JsPatchLoadFailure('配置缺失', '补丁更新策略没有返回下载地址：$url'));
          return _fallback(root, url, existing, 'no download url');
        }
        final fetched = await fetchBytes(target, onProgress: onDownloadProgress);
        bytes = fetched.$1;
        lastModified ??= fetched.$2;
      }
      // 格式校验：必须是 zip（PK 魔数 0x50 0x4B）
      if (bytes.length < 4 ||
          bytes[0] != 0x50 ||
          bytes[1] != 0x4B) {
        JsLog.error('remote asset is not a zip: $url');
        report(JsPatchLoadFailure('补丁包无效', '下载内容不是合法的 zip 补丁包：$url'));
        return _fallback(root, url, existing, 'bad zip');
      }
      final archive = ZipDecoder().decodeBytes(bytes);

      // 临时目录与 root 同级（同文件系统），保证 rename 原子。
      final tmp = Directory('$root.new');
      if (tmp.existsSync()) tmp.deleteSync(recursive: true);
      tmp.createSync(recursive: true);
      try {
        var entryCount = 0;
        var uncompressedBytes = 0;
        for (final file in archive) {
          if (!file.isFile) continue;
          entryCount += 1;
          if (entryCount > _maxArchiveEntries) {
            throw StateError(
                'remote zip has more than $_maxArchiveEntries entries: $url');
          }
          final rel = file.name;
          if (!_isSafeZipEntryName(rel)) {
            throw StateError('unsafe zip entry "$rel": $url');
          }
          uncompressedBytes += file.size;
          if (uncompressedBytes > _maxUncompressedBytes) {
            throw StateError(
                'remote zip expands beyond $_maxUncompressedBytes bytes: $url');
          }
          final target = File('${tmp.path}/$rel');
          target.parent.createSync(recursive: true);
          target.writeAsBytesSync(file.content as Uint8List);
        }
        // 入口：entryPath 直达 / 按组件名反查（在临时目录上验证）。
        final entry = _resolveEntry(tmp.path, component, entryPath);
        if (entry == null) {
          JsLog.error(
              'remote asset zip entry not found ($entryPath / $component): $url');
          tmp.deleteSync(recursive: true);
          report(JsPatchLoadFailure(
              '入口缺失', '补丁包内没有入口（${entryPath ?? component ?? '未知'}）：$url'));
          return _fallback(root, url, existing, 'entry not found');
        }
        // 记录新的 Last-Modified（随临时目录一起原子替换过去），下次协商用。
        if (lastModified != null && lastModified.isNotEmpty) {
          File('${tmp.path}/_last_modified.txt')
              .writeAsStringSync(lastModified);
        }
        // 原子替换：root → root.old，tmp → root，再清理 root.old。
        if (stageOnly) {
          // 「下次启动更新」：先落到同级 `<root>.pending`，本进程正在用的目录
          // 一动不动（否则后进入的页面会读到新包、触发运行时版本来回切换）。
          // 下次启动第一次 load 时由 _applyStagedBundles 原子换上。
          final staged = Directory('$root.pending');
          if (staged.existsSync()) staged.deleteSync(recursive: true);
          tmp.renameSync(staged.path);
          final stagedBundle = _bundle(entry, staged.path,
              fresh: true, updateContent: decision.content);
          if (stagedBundle == null) {
            staged.deleteSync(recursive: true);
            JsLog.warn('暂存补丁协议不兼容，丢弃：$url');
            report(JsPatchLoadFailure('协议不兼容', '补丁包协议与本 App 不兼容：$url'));
            return _fallback(root, url, entry, 'staged protocol mismatch');
          }
          // 下到的和正在用的一样（服务端每次 200 但内容没变）→ 丢掉暂存、
          // 返回当前缓存（fresh=false），调用方就不会弹出「发现更新」。
          final currentEntry = _resolveEntry(root, component, entryPath);
          final current = currentEntry == null
              ? null
              : _cachedBundle(root, currentEntry);
          if (current != null && current.version == stagedBundle.version) {
            staged.deleteSync(recursive: true);
            JsLog.log('暂存补丁与当前版本一致，丢弃：$url');
            return current;
          }
          JsLog.log('remote bundle staged: $url -> $entry');
          return stagedBundle;
        }
        final old = Directory('$root.old');
        if (old.existsSync()) old.deleteSync(recursive: true);
        final current = Directory(root);
        if (current.existsSync()) current.renameSync(old.path);
        tmp.renameSync(root);
        if (old.existsSync()) old.deleteSync(recursive: true);
        JsLog.log('remote bundle loaded (fresh): $url -> $entry');
        final bundle = _bundle(entry, root,
            fresh: true, updateContent: decision.content);
        if (bundle == null) {
          report(JsPatchLoadFailure('协议不兼容', '补丁包协议与本 App 不兼容：$url'));
        }
        return bundle;
      } catch (_) {
        if (tmp.existsSync()) tmp.deleteSync(recursive: true);
        rethrow;
      }
    } catch (e, s) {
      report(e, s);
      JsLog.error('remote asset load failed: $url -> $e', error: e);
      // 网络异常（含超时 / 坏 zip / 解压失败）时回退本地旧缓存（有且完整才用）。
      try {
        final root = await localRootFor(url);
        final fallback = _fallback(
            root, url, _resolveEntry(root, component, entryPath), 'network error');
        if (fallback != null) return fallback;
      } catch (e2) {
        // 回退也失败：主异常已记录，这里补一条回退侧原因，避免只剩一条笼统报错。
        JsLog.debug('remote asset fallback errored: $url -> $e2');
      }
      return null;
    }
  }

  /// 本地缓存中的入口文件完整（存在且非空）时返回其 bundle，否则 null。
  static JsPatchBundle? _cachedBundle(String root, String entry) {
    final entryFile = File('$root/$entry');
    if (entryFile.existsSync() && entryFile.lengthSync() > 0) {
      return _bundle(entry, root);
    }
    // 缓存目录存在但入口缺失/为空 = 缓存损坏（首次加载时目录根本不存在，属于
    // 正常“无缓存”，不在这里刷日志）。
    if (Directory(root).existsSync()) {
      JsLog.warn('本地补丁缓存入口缺失或为空，视为不可用：${entryFile.path}');
    }
    return null;
  }

  /// 失败降级：本地旧缓存完整则回退使用并留痕，否则 null。
  static JsPatchBundle? _fallback(
      String root, String url, String? entry, String reason) {
    if (entry == null) {
      JsLog.debug('remote asset fallback unavailable ($reason): $url');
      return null;
    }
    final cached = _cachedBundle(root, entry);
    if (cached != null) {
      JsLog.warn('remote asset fallback to cached ($reason): $url -> $entry');
    } else {
      JsLog.warn('remote asset fallback failed ($reason): $url（旧缓存不可用）');
    }
    return cached;
  }

  /// 解析入口：指定 [entryPath] 直接用（文件存在才返回）；否则按
  /// [component] 反查声明它的 .js。返回 zip 内相对路径。
  static String? _resolveEntry(String root, String? component, String? entryPath) {
    if (entryPath != null && entryPath.isNotEmpty) {
      return File('$root/$entryPath').existsSync() ? entryPath : null;
    }
    if (component == null || component.isEmpty) return null;
    return _findComponentFile(root, component);
  }

  /// 扫描本地根目录下的 .js，找声明了 [component] 类的那个
  /// （生成器产物类名 = @PatchEntry 注解 name，匹配 `class <name>`）。
  /// 返回 zip 内相对路径；未找到返回 null。
  static String? _findComponentFile(String root, String component) {
    final dir = Directory(root);
    if (!dir.existsSync()) return null;
    for (final e in dir.listSync(recursive: true)) {
      if (e is! File || !e.path.endsWith('.js')) continue;
      final rel = e.path.substring(root.length + 1);
      if (File(e.path).readAsStringSync().contains('class $component')) {
        return rel;
      }
    }
    return null;
  }

}
