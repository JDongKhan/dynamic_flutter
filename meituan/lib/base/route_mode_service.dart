/// 原生 / JS 路由模式服务（宿主侧）。
///
/// 初始值从 asset 读取（`assets/api/route_mode.json`），**默认全部走 js**；
/// 首页的「路由模式」面板切换后**只改内存**（不写文件、不发请求），
/// 重启 App 即回到 asset 的默认值。
///
/// 页面不要 import 本文件：它是宿主路由决策的唯一来源。
library;

import 'dart:convert';

import 'package:flutter/foundation.dart';
import 'package:flutter/services.dart';

class RouteModeService {
  RouteModeService._();

  static final RouteModeService instance = RouteModeService._();

  static const String modeNative = 'native';
  static const String modeJs = 'js';

  /// 模式变更通知：主壳监听后清空 tab 缓存，按新模式重建。
  final ValueNotifier<int> revision = ValueNotifier<int>(0);

  String _defaultMode = modeJs;
  final Map<String, String> _modes = <String, String>{};
  final Set<String> _jsCapable = <String>{};

  String? error;
  bool loaded = false;

  String get defaultMode => _defaultMode;
  String? get lastError => error;

  /// 空表视为「全部路由都支持 js」——asset 缺失时也保持默认 js 可用。
  bool isJsCapable(String route) =>
      _jsCapable.isEmpty || _jsCapable.contains(route);

  String modeFor(String route) {
    if (!isJsCapable(route)) return modeNative;
    return _modes[route] ?? _defaultMode;
  }

  Future<void> load() async {
    final before = _signature();
    try {
      final body = await rootBundle.loadString('assets/api/route_mode.json');
      _apply(jsonDecode(body));
      error = null;
      loaded = true;
    } catch (e) {
      // asset 缺失 / 解析失败：保持内置默认（全 js），页面照常可用。
      error = '读取路由模式失败：$e';
      loaded = false;
      debugPrint('[route-mode] $error');
    }
    // 只有配置真的变了才通知：面板里的「刷新」不会让主壳白重建一次。
    if (_signature() != before) revision.value++;
  }

  /// 切换只影响当前进程内存；不写文件、不发请求。
  Future<void> setMode(String route, String mode) async {
    if (!isJsCapable(route)) return;
    final next = mode == modeJs ? modeJs : modeNative;
    error = null;
    loaded = true;
    if (modeFor(route) == next) return;
    _modes[route] = next;
    revision.value++;
  }

  /// 当前生效配置的快照：用于判断 load() 前后是否真的发生了变化。
  String _signature() {
    final keys = _modes.keys.toList()..sort();
    final routes = keys.map((k) => '$k=${_modes[k]}').join(',');
    final capable = _jsCapable.toList()..sort();
    return '$_defaultMode|$routes|${capable.join(',')}';
  }

  void _apply(Object? data) {
    if (data is! Map) return;
    // 默认 js：asset 未声明 default（或声明成别的值）时一律按 js。
    _defaultMode = data['default'] == modeNative ? modeNative : modeJs;
    _jsCapable.clear();
    final capable = data['jsCapable'];
    if (capable is List) {
      _jsCapable.addAll(capable.whereType<String>());
    }
    _modes.clear();
    final routes = data['routes'];
    if (routes is Map) {
      routes.forEach((key, value) {
        if (key is String && value is String) _modes[key] = value;
      });
    }
  }
}
