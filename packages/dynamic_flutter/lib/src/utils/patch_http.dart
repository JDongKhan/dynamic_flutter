/// 补丁网络请求的公共限制与工具（加载器 / 各更新策略共用）。
///
/// 放在独立文件里而不是挂在 [RemoteAssetLoader] 上：更新策略需要发请求，
/// 若反过来 import 加载器会形成循环依赖；这里的常量与读体逻辑对双方都是
/// 纯工具，不持有任何缓存/版本状态。
library;

import 'dart:convert';
import 'dart:io';
import 'dart:typed_data';

/// 网络超时（连接 / 响应头 / 响应体读取统一上限）：不设超时会让启动永久卡在
/// 加载页。
const Duration patchHttpTimeout = Duration(seconds: 15);

/// 下载 zip 的**压缩体积**上限：超限直接拒绝并回退旧缓存，避免超大包占满
/// 内存 / 磁盘。
const int patchMaxDownloadBytes = 50 * 1024 * 1024;

/// 更新接口响应的体积上限：接口只返回少量 JSON，超限视为异常。
const int patchMaxApiBytes = 2 * 1024 * 1024;

/// 读完响应体（带体积上限）；声明长度或实际读取超过 [maxBytes] 时抛错。
///
/// [onProgress] 会先回调 `(0, 总字节数)`（服务端未给 Content-Length 时总数为
/// null），随后每读到一个数据块回调一次累计字节数。
Future<Uint8List> readResponseBytes(
  HttpClientResponse response, {
  int maxBytes = patchMaxDownloadBytes,
  void Function(int receivedBytes, int? totalBytes)? onProgress,
}) async {
  final declared = response.contentLength;
  final total = declared >= 0 ? declared : null;
  if (declared > maxBytes) {
    throw StateError('响应体过大（$declared bytes，上限 $maxBytes）');
  }
  onProgress?.call(0, total);
  final builder = BytesBuilder(copy: false);
  var received = 0;
  await response.forEach((chunk) {
    received += chunk.length;
    if (received > maxBytes) {
      throw StateError('响应体超过 $maxBytes bytes');
    }
    builder.add(chunk);
    onProgress?.call(received, total);
  }).timeout(patchHttpTimeout);
  return builder.takeBytes();
}

/// GET 一个地址并读完响应体，返回 `(bytes, lastModified)`。
///
/// 非 200 抛 [HttpException]；调用方据此回退缓存 / 走下一策略。
Future<(Uint8List, String?)> fetchBytes(
  String url, {
  Map<String, String> headers = const {},
  int maxBytes = patchMaxDownloadBytes,
  void Function(int receivedBytes, int? totalBytes)? onProgress,
}) async {
  final client = HttpClient();
  try {
    final request = await client.getUrl(Uri.parse(url)).timeout(patchHttpTimeout);
    headers.forEach(request.headers.set);
    final response = await request.close().timeout(patchHttpTimeout);
    if (response.statusCode != HttpStatus.ok) {
      throw HttpException('HTTP ${response.statusCode}: $url', uri: Uri.parse(url));
    }
    final bytes = await readResponseBytes(
      response,
      maxBytes: maxBytes,
      onProgress: onProgress,
    );
    return (bytes, response.headers.value(HttpHeaders.lastModifiedHeader));
  } finally {
    client.close(force: true);
  }
}

/// GET 一个接口并解析为 JSON 对象（更新检测接口用）。
Future<Map<String, dynamic>> fetchJson(
  String url, {
  Map<String, String> headers = const {},
}) async {
  final (bytes, _) = await fetchBytes(
    url,
    headers: headers,
    maxBytes: patchMaxApiBytes,
  );
  final decoded = jsonDecode(utf8.decode(bytes));
  if (decoded is! Map) {
    throw const FormatException('更新接口返回的不是 JSON 对象');
  }
  return decoded.cast<String, dynamic>();
}
