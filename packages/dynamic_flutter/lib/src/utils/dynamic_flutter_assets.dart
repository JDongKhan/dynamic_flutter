import 'dart:io';

import 'package:flutter/services.dart';

import 'dynamic_flutter_log.dart';

/// 当前活跃补丁包的 assets 解析入口。
///
/// 资源 key 与 Flutter assets 完全同名（如 `assets/images/a.jpg`），补丁包根下
/// 保留同名路径：`<localRoot>/assets/images/a.jpg`。命中则读补丁包文件，缺失或
/// 读取失败回退 `rootBundle`——与 JS 模块加载「文件存在读本地、否则回退
/// Flutter assets」同一口径。
class JsAssets {
  JsAssets._();

  static JsAssetBundle _bundle = JsAssetBundle(null);

  /// 当前补丁包对应的 bundle；无远程补丁包时全部回退 Flutter assets。
  static AssetBundle get bundle => _bundle;

  /// 补丁包切换（启用 / 更换 / 退出）后的回调，宿主可挂载用来重新读取
  /// 「跟随补丁走的配置」（如路由表）：切换前读的是包内 assets，切换后要按
  /// 补丁内的同名文件重读一遍，否则补丁里的新入口要等下次启动才生效。
  static void Function(String? localRoot)? onActivated;

  /// 切换到 [localRoot] 对应的补丁包；同一根复用实例（保持图片缓存 key 稳定）。
  ///
  /// [force] 用于「同一 URL 的补丁包内容被原地替换」的场景：本地根不变，
  /// 但解压出来的文件已换了一批。此时必须换成新的 bundle 实例，否则
  /// [CachingAssetBundle] 按 key 缓存的字符串 / 字节会继续返回旧内容，
  /// 表现为「补丁更新后页面数据不变，重启才生效」。
  static void activate(String? localRoot, {bool force = false}) {
    if (localRoot == null) return;
    if (!force && localRoot == _bundle.localRoot) return;
    _bundle = JsAssetBundle(localRoot);
    onActivated?.call(localRoot);
  }

  /// 回到纯 Flutter assets（运行时切换为无包版本时）。
  static void reset() {
    if (_bundle.localRoot == null) return;
    _bundle = JsAssetBundle(null);
    onActivated?.call(null);
  }
}

/// 补丁包优先的 [AssetBundle]：同名文件存在则读本地，否则委托 [rootBundle]。
///
/// 实例身份即当前补丁包身份：切换补丁包时创建新实例，`AssetImage` 的缓存 key
/// 随之变化，避免旧包图片被复用。
class JsAssetBundle extends CachingAssetBundle {
  JsAssetBundle(this.localRoot);

  /// 补丁包解压根（绝对路径）；null = 只用 Flutter assets。
  final String? localRoot;

  @override
  Future<ByteData> load(String key) async {
    final root = localRoot;
    if (root != null) {
      final file = _patchFile(root, key);
      if (file != null) {
        JsLog.debug('补丁资源命中：$key');
        try {
          return ByteData.sublistView(await file.readAsBytes());
        } catch (e, s) {
          JsLog.warn(
            '补丁资源读取失败，回退 Flutter assets：$key（$e）',
            error: e,
            stackTrace: s,
          );
        }
      }
    }
    return rootBundle.load(key);
  }

  /// 补丁包内与 [key] 同路径的文件；不存在或路径非法时返回 null。
  File? _patchFile(String root, String key) {
    if (key.isEmpty) return null;
    final normalized = key.replaceAll('\\', '/');
    if (normalized.startsWith('/') || normalized.split('/').contains('..')) {
      JsLog.warn('补丁资源路径非法，已忽略：$key');
      return null;
    }
    final file = File('$root/$normalized');
    return file.existsSync() ? file : null;
  }
}
