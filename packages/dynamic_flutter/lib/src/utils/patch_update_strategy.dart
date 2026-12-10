/// 补丁更新检测策略：把「是否需要更新、从哪个 zip 下载」从加载器里抽出来。
///
/// 加载器只负责下载校验、解压、暂存 / 原子替换、版本身份与页面刷新回调；
/// 判定逻辑由 [JsPatchUpdateStrategy] 实现：
///   - [JsUrlPatchUpdateStrategy]（默认）：直接对补丁 zip 地址做 HTTP 条件请求，
///     304 复用本地缓存、200 下载新包——与历史行为一致；
///   - `JsApiPatchUpdateStrategy`：调用业务检测接口，由接口返回是否有更新、
///     版本、更新内容与下载地址；
///   - 业务自定义：实现 [JsPatchUpdateStrategy] 后在 runApp 前赋给
///     `RemoteAssetLoader.updateStrategy`。
library;

import 'dart:io';
import 'dart:typed_data';

import 'patch_http.dart';

/// 一次更新检测的上下文（由加载器填充，策略只读）。
class JsPatchUpdateRequest {
  const JsPatchUpdateRequest({
    required this.sourceUrl,
    this.component,
    this.entryPath,
    this.localRoot,
    this.localVersion,
    this.hasLocalCache = false,
    this.onDownloadProgress,
  });

  /// 页面配置的补丁地址（已剥离 query，指向 zip）。
  final String sourceUrl;

  /// 当前页面要加载的组件名 / 入口相对路径（接口策略据此拼接下载地址）。
  final String? component;
  final String? entryPath;

  /// 本地缓存根目录（条件请求策略据此读取 `Last-Modified`）。
  final String? localRoot;

  /// 本地缓存的身份版本（无缓存时为 null），供策略判断版本是否变化。
  final String? localVersion;

  /// 本地是否已有完整可用的解压产物。
  final bool hasLocalCache;

  /// 下载 zip 时的字节进度回调；策略在读取响应体时透传给
  /// [readResponseBytes]（由加载器填入，仅供展示）。
  final void Function(int receivedBytes, int? totalBytes)? onDownloadProgress;
}

/// 一次更新检测的结果。
class JsPatchUpdateResult {
  const JsPatchUpdateResult({
    required this.hasUpdate,
    this.downloadUrl,
    this.payload,
    this.lastModified,
    this.version,
    this.content,
    this.extra,
  });

  /// 无更新：加载器直接复用本地缓存。
  const JsPatchUpdateResult.unchanged()
      : hasUpdate = false,
        downloadUrl = null,
        payload = null,
        lastModified = null,
        version = null,
        content = null,
        extra = null;

  /// true = 有新包；false = 复用本地缓存。
  final bool hasUpdate;

  /// 新包下载地址（策略可返回相对地址，由策略自身负责解析成绝对地址）。
  final String? downloadUrl;

  /// 策略已经拿到的 zip 字节（如 URL 条件请求的 200 响应）。
  ///
  /// 非空时加载器不再二次下载，避免「先检测再下载」的重复请求；为空则按
  /// [downloadUrl] 下载。
  final Uint8List? payload;

  /// 响应头里的 `Last-Modified`，用于下次条件请求（仅 URL 策略使用）。
  final String? lastModified;

  /// 接口返回的补丁版本（可选，仅用于日志 / 展示，身份版本仍以包内清单为准）。
  final String? version;

  /// 接口返回的更新内容文案（可选，展示在更新询问框里）。
  final String? content;

  /// 策略透传的原始报文，供业务扩展使用。
  final Map<String, dynamic>? extra;
}

/// 补丁更新检测策略。
abstract class JsPatchUpdateStrategy {
  const JsPatchUpdateStrategy();

  /// 检测是否有更新；异常由加载器捕获并按「回退本地缓存」处理。
  Future<JsPatchUpdateResult> check(JsPatchUpdateRequest request);

  /// app 启动预检查（可选）：默认什么都不做。
  ///
  /// 接口策略在这里发起唯一一次请求并缓存结果，后续页面的 [check] 直接复用；
  /// 未调用时首个页面的 [check] 会懒触发，效果一致。
  Future<JsPatchUpdateResult?> precheck() async => null;

  /// 清空策略内部缓存（加载器 `clearCache` / 切换策略时调用）。
  void reset() {}
}

/// 默认策略：对补丁 zip 地址做 HTTP 条件请求（`If-Modified-Since`）。
///
/// - 304 且本地缓存完整 → 无更新；
/// - 200 → 返回已下载的 zip 字节，加载器直接解压，不重复请求；
/// - 其余状态 / 网络异常 → 抛出，由加载器回退本地缓存。
class JsUrlPatchUpdateStrategy extends JsPatchUpdateStrategy {
  const JsUrlPatchUpdateStrategy();

  @override
  Future<JsPatchUpdateResult> check(JsPatchUpdateRequest request) async {
    final client = HttpClient();
    try {
      final uri = Uri.parse(request.sourceUrl);
      final req = await client.getUrl(uri).timeout(patchHttpTimeout);
      final root = request.localRoot;
      String? cachedLastModified;
      if (root != null) {
        final file = File('$root/_last_modified.txt');
        if (file.existsSync()) {
          cachedLastModified = file.readAsStringSync().trim();
        }
      }
      if (request.hasLocalCache &&
          cachedLastModified != null &&
          cachedLastModified.isNotEmpty) {
        req.headers.set(
          HttpHeaders.ifModifiedSinceHeader,
          cachedLastModified,
        );
      }
      final resp = await req.close().timeout(patchHttpTimeout);
      if (resp.statusCode == HttpStatus.notModified && request.hasLocalCache) {
        return const JsPatchUpdateResult.unchanged();
      }
      if (resp.statusCode != HttpStatus.ok) {
        throw HttpException(
          'HTTP ${resp.statusCode}: ${request.sourceUrl}',
          uri: uri,
        );
      }
      final bytes = await readResponseBytes(
        resp,
        onProgress: request.onDownloadProgress,
      );
      return JsPatchUpdateResult(
        hasUpdate: true,
        downloadUrl: request.sourceUrl,
        payload: bytes,
        lastModified: resp.headers.value(HttpHeaders.lastModifiedHeader),
      );
    } finally {
      client.close(force: true);
    }
  }
}
