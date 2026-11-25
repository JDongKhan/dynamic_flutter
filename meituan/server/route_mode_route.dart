/// 路由模式配置接口：控制每个路由打开「原生版本」还是「JS 版本」。
///
///   GET  /api/route-mode
///        → {"default":"native","jsCapable":[...],"routes":{"/home":"native",...}}
///   POST /api/route-mode  body {"route":"/video","mode":"js"}
///        → 更新后的完整配置（同时写回 meituan/mock/api/route_mode.json）
///
/// 配置来自 meituan/mock/api/route_mode.json：服务端不硬编码路由清单，
/// 新增可切换路由只要改这份 json（jsCapable 之外的路由永远走原生）。
library;

import 'dart:convert';
import 'dart:io';

class RouteModeRoute {
  RouteModeRoute({required String projectRoot})
      : file = File(
          '$projectRoot/mock/api/route_mode.json',
        ) {
    _load();
  }

  final File file;

  static const Set<String> _modes = {'native', 'js'};

  Map<String, dynamic> _config = <String, dynamic>{
    'default': 'native',
    'jsCapable': <String>[],
    'routes': <String, String>{},
  };

  Future<void> handle(HttpRequest request) async {
    try {
      if (request.method == 'GET') {
        await _writeJson(request, HttpStatus.ok, _config);
        return;
      }
      if (request.method != 'POST') {
        request.response.statusCode = HttpStatus.methodNotAllowed;
        await request.response.close();
        return;
      }
      final body = await utf8.decoder.bind(request).join();
      final data = body.isEmpty ? null : jsonDecode(body);
      final route = data is Map ? data['route'] : null;
      final mode = data is Map ? data['mode'] : null;
      final capable = (_config['jsCapable'] as List).whereType<String>().toSet();
      if (route is! String || !capable.contains(route)) {
        await _writeJson(request, HttpStatus.badRequest, {
          'error': 'route 不在 jsCapable 清单中',
          'route': route,
        });
        return;
      }
      if (mode is! String || !_modes.contains(mode)) {
        await _writeJson(request, HttpStatus.badRequest, {
          'error': 'mode 只允许 native / js',
          'mode': mode,
        });
        return;
      }
      final routes = Map<String, dynamic>.from(_config['routes'] as Map);
      routes[route] = mode;
      _config = <String, dynamic>{..._config, 'routes': routes};
      await _persist();
      stdout.writeln('[route-mode] $route -> $mode');
      await _writeJson(request, HttpStatus.ok, _config);
    } catch (e) {
      try {
        await _writeJson(request, HttpStatus.internalServerError, {
          'error': e.toString(),
        });
      } catch (_) {}
    }
  }

  void _load() {
    try {
      if (!file.existsSync()) return;
      final data = jsonDecode(file.readAsStringSync());
      if (data is Map<String, dynamic>) {
        _config = {
          'default': data['default'] ?? 'native',
          'jsCapable': data['jsCapable'] ?? <String>[],
          'routes': data['routes'] ?? <String, String>{},
        };
      }
    } catch (e) {
      stderr.writeln('[route-mode] 读取配置失败：$e');
    }
  }

  Future<void> _persist() async {
    try {
      await file.parent.create(recursive: true);
      await file.writeAsString(
        const JsonEncoder.withIndent('  ').convert(_config),
      );
    } catch (e) {
      stderr.writeln('[route-mode] 写回配置失败：$e');
    }
  }

  Future<void> _writeJson(
    HttpRequest request,
    int status,
    Object body,
  ) async {
    request.response.statusCode = status;
    request.response.headers.contentType =
        ContentType('application', 'json', charset: 'utf-8');
    request.response.headers.set('Cache-Control', 'no-cache');
    request.response.write(jsonEncode(body));
    await request.response.close();
  }
}
