/// 模拟接口的真实请求实现（**宿主专用**）。
///
/// 含 `dart:io`，只能被宿主入口 import，绝不进入页面 / JS 依赖图。
library;

import 'dart:convert';
import 'dart:io';

import 'dev_server.dart';

/// GET 本地 mock 服务并解析 JSON；失败（连接失败 / 非 200 / 解析失败）返回 null。
Future<Object?> httpGetJson(String path) async {
  final client = HttpClient()
    ..connectionTimeout = const Duration(seconds: 3);
  try {
    final request = await client.getUrl(Uri.parse('$devServerBaseUrl$path'));
    final response = await request.close();
    final text = await response.transform(utf8.decoder).join();
    if (response.statusCode != HttpStatus.ok) {
      stderr.writeln('[mock] GET $path -> ${response.statusCode}');
      return null;
    }
    return jsonDecode(text);
  } catch (e) {
    stderr.writeln('[mock] GET $path 失败：$e');
    return null;
  } finally {
    client.close(force: true);
  }
}
