/// 接口驱动的补丁更新策略：由业务接口决定「是否有更新、更新内容、从哪下载」。
///
/// 约定返回报文（字段平铺，适合 app 启动检查）：
///
/// ```json
/// {
///   "hasUpdate": true,
///   "version": "1.2.3",
///   "url": "https://cdn.example.com/patch.zip",
///   "content": "修复首页白屏问题"
/// }
/// ```
///
/// - [url] 是整包 zip 地址；加载时会自动拼上当前页面的 `component` / `entry`
///   查询参数（业务接口只关心「哪个包」，不用关心每个页面）；
/// - 接口在进程内只请求一次（启动预检查或首个页面加载），各页面复用结果；
/// - 报文结构不同可传 [decode] 自定义解析，返回同样形态的 [JsPatchUpdateResult]。
library;

import 'dynamic_flutter_log.dart';
import 'patch_http.dart';
import 'patch_update_strategy.dart';

/// 把接口 JSON 解析成 [JsPatchUpdateResult] 的回调（业务自定义报文时使用）。
typedef JsPatchUpdateResponseDecoder = JsPatchUpdateResult Function(
  Map<String, dynamic> json,
);

/// 接口更新策略。
class JsApiPatchUpdateStrategy extends JsPatchUpdateStrategy {
  JsApiPatchUpdateStrategy({
    required this.endpoint,
    this.headers = const {},
    this.decode,
  });

  /// 更新检测接口地址（GET）。
  final Uri endpoint;

  /// 接口请求头（如鉴权 token）。
  final Map<String, String> headers;

  /// 自定义报文解析；为空时按默认平铺字段解析。
  final JsPatchUpdateResponseDecoder? decode;

  /// 进程内唯一一次请求的结果（失败不缓存，后续页面可重试）。
  Future<JsPatchUpdateResult?>? _pending;

  @override
  Future<JsPatchUpdateResult?> precheck() => _check();

  @override
  Future<JsPatchUpdateResult> check(JsPatchUpdateRequest request) async {
    final result = await _check();
    if (result == null || !result.hasUpdate) {
      return const JsPatchUpdateResult.unchanged();
    }
    final url = result.downloadUrl;
    if (url == null || url.isEmpty) {
      JsLog.warn('更新接口返回 hasUpdate=true 但 url 为空，按无更新处理');
      return const JsPatchUpdateResult.unchanged();
    }
    return JsPatchUpdateResult(
      hasUpdate: true,
      // 接口返回的是整包地址，按当前页面补齐 component / entry。
      downloadUrl: _appendPageQuery(url, request.component, request.entryPath),
      version: result.version,
      content: result.content,
      extra: result.extra,
    );
  }

  @override
  void reset() {
    _pending = null;
  }

  /// 只请求一次：并发页面 / 预检查共用同一个 Future。
  Future<JsPatchUpdateResult?> _check() {
    final pending = _pending;
    if (pending != null) return pending;
    final future = _request();
    _pending = future;
    future.then((result) {
      // 失败（null）不缓存，避免启动时断网导致整个进程都不再检查。
      if (result == null) _pending = null;
    });
    return future;
  }

  Future<JsPatchUpdateResult?> _request() async {
    try {
      final json = await fetchJson(endpoint.toString(), headers: headers);
      final result = decode?.call(json) ?? _decodeDefault(json);
      JsLog.log(
        '补丁更新接口：hasUpdate=${result.hasUpdate} '
        'version=${result.version ?? '-'} url=${result.downloadUrl ?? '-'}',
      );
      return result;
    } catch (e) {
      JsLog.warn('补丁更新接口请求失败，本次按无更新处理：$e');
      return null;
    }
  }

  /// 默认报文解析：`{hasUpdate, version, url, content}`（字段平铺）。
  JsPatchUpdateResult _decodeDefault(Map<String, dynamic> json) {
    final flag = json['hasUpdate'];
    final hasUpdate = flag == true || flag == 1 || flag == 'true';
    final rawUrl = _stringOf(json['url']) ?? _stringOf(json['downloadUrl']);
    return JsPatchUpdateResult(
      hasUpdate: hasUpdate && rawUrl != null && rawUrl.isNotEmpty,
      downloadUrl: rawUrl == null || rawUrl.isEmpty
          ? null
          : endpoint.resolve(rawUrl).toString(),
      version: _stringOf(json['version']),
      content: _stringOf(json['content']),
      extra: json,
    );
  }

  /// 把页面级 `component` / `entry` 合并到下载地址的 query 上（保留原有参数）。
  String _appendPageQuery(String url, String? component, String? entryPath) {
    final base = Uri.parse(url);
    final query = Map<String, String>.from(base.queryParameters);
    if (component != null && component.isNotEmpty) {
      query['component'] = component;
    }
    if (entryPath != null && entryPath.isNotEmpty) {
      query['entry'] = entryPath;
    }
    if (query.isEmpty) return base.toString();
    return base.replace(queryParameters: query).toString();
  }

  static String? _stringOf(Object? value) {
    if (value is String) return value.trim().isEmpty ? null : value.trim();
    if (value is num) return value.toString();
    return null;
  }
}
