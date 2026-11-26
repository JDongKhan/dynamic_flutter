/// 原生 / JS 路由模式服务（宿主侧）。
///
/// 启动时从 meituan 服务端读取 `/api/route-mode`：
///   {"default":"native","jsCapable":["/home",...],"routes":{"/video":"js",...}}
/// 首页的「路由模式」面板可修改并写回服务端。
///
/// 页面不要 import 本文件：它依赖 dart:io，只服务宿主路由决策。
library;

import 'dart:convert';
import 'dart:io';

import 'package:flutter/foundation.dart';

import 'dev_server.dart';

class RouteModeService {
  RouteModeService._();

  static final RouteModeService instance = RouteModeService._();

  static const String modeNative = 'native';
  static const String modeJs = 'js';

  /// 模式变更通知：主壳监听后清空 tab 缓存，按新模式重建。
  final ValueNotifier<int> revision = ValueNotifier<int>(0);

  String _defaultMode = modeNative;
  final Map<String, String> _modes = <String, String>{};
  final Set<String> _jsCapable = <String>{};

  String? error;
  bool loaded = false;

  String get defaultMode => _defaultMode;
  String? get lastError => error;

  bool isJsCapable(String route) => _jsCapable.contains(route);

  String modeFor(String route) {
    if (!_jsCapable.contains(route)) return modeNative;
    return _modes[route] ?? _defaultMode;
  }

  Future<void> load() async {
    final client = HttpClient()
      ..connectionTimeout = const Duration(seconds: 4);
    try {
      final uri = Uri.parse('$devServerBaseUrl/api/route-mode');
      final req = await client.getUrl(uri);
      final res = await req.close().timeout(const Duration(seconds: 4));
      final body = await res.transform(utf8.decoder).join();
      if (res.statusCode != 200) {
        throw StateError('HTTP ${res.statusCode}: $body');
      }
      _apply(jsonDecode(body));
      error = null;
      loaded = true;
      revision.value++;
    } catch (e) {
      error = '读取路由模式失败：$e';
      loaded = false;
      stderr.writeln('[route-mode] $error');
    } finally {
      client.close(force: true);
    }
  }

  Future<void> setMode(String route, String mode) async {
    final client = HttpClient()
      ..connectionTimeout = const Duration(seconds: 4);
    try {
      final uri = Uri.parse('$devServerBaseUrl/api/route-mode');
      final req = await client.postUrl(uri);
      req.headers.contentType = ContentType.json;
      req.write(jsonEncode({'route': route, 'mode': mode}));
      final res = await req.close().timeout(const Duration(seconds: 4));
      final body = await res.transform(utf8.decoder).join();
      if (res.statusCode != 200) {
        throw StateError('HTTP ${res.statusCode}: $body');
      }
      _apply(jsonDecode(body));
      error = null;
      loaded = true;
      revision.value++;
    } catch (e) {
      error = '保存路由模式失败：$e';
      stderr.writeln('[route-mode] $error');
      rethrow;
    } finally {
      client.close(force: true);
    }
  }

  void _apply(Object? data) {
    if (data is! Map) return;
    _defaultMode = data['default'] == modeJs ? modeJs : modeNative;
    _jsCapable.clear();
    _jsCapable.addAll((data['jsCapable'] as List? ?? const []).whereType<String>());
    _modes.clear();
    final routes = data['routes'];
    if (routes is Map) {
      routes.forEach((key, value) {
        if (key is String && value is String) _modes[key] = value;
      });
    }
  }
}
