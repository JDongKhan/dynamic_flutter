/// 路由配置与模式的唯一来源（宿主侧，不参与翻译）。
///
/// 配置就是 `assets/api/route_mode.json`：每条路由带展示名 / 分组 / 形态
/// （tab 或 page）/ 原生注册键 / JS 组件与产物路径。**只读包内这一份**，
/// 不从网络拉、也不做远端探活——启动路径上没有任何网络等待；远端只用于
/// 补丁 zip（见 `patchZipSourceUrl`）。
///
/// 面板里的「原生 / JS」开关只改内存（不写文件、不发请求）。
library;

import 'dart:async';

import 'package:flutter/foundation.dart';
import 'package:flutter/services.dart';

import 'route_config.dart';

class RouteModeService {
  RouteModeService._();

  static final RouteModeService instance = RouteModeService._();

  static const String modeNative = 'native';
  static const String modeJs = 'js';
  static const String assetPath = 'assets/api/route_mode.json';

  /// 模式变更通知：主壳监听后清空 tab 缓存，按新模式重建。
  final ValueNotifier<int> revision = ValueNotifier<int>(0);

  RouteConfig _config = const RouteConfig(
    specs: <RouteSpec>[],
    defaultMode: modeJs,
  );
  final Map<String, String> _modes = <String, String>{};

  String? error;
  bool loaded = false;
  String _source = '内置默认';

  /// 全部路由配置（面板按 group 分组展示）。
  List<RouteSpec> get specs => _config.specs;

  String get defaultMode => _config.defaultMode;

  /// 当前配置来源：远程配置 / 本地配置 / 内置默认。
  String get sourceLabel => _source;

  String? get lastError => error;

  RouteSpec? specOf(String route) => _config.specOf(route);

  bool hasRoute(String route) => specOf(route) != null;

  bool isJsCapable(String route) => specOf(route)?.hasJs ?? false;

  /// 该路由当前应该走哪个版本；没有 JS 版本时恒为原生。
  String modeFor(String route) {
    final RouteSpec? spec = specOf(route);
    if (spec == null || !spec.hasJs) return modeNative;
    return _modes[route] ?? spec.mode ?? _config.defaultMode;
  }

  /// 读配置：只用包内 `assets/api/route_mode.json`。
  ///
  /// 不做远程覆盖、不做远端探活——路由表随包走，启动不花任何网络时间。
  /// 补丁 JS 不可达时由 `JsUiWidget` 自己显示加载 / 错误态，不在这里改模式。
  Future<void> load() async {
    final String before = _signature();
    try {
      final String body = await rootBundle.loadString(assetPath);
      _config = RouteConfig.parse(body);
      _source = '本地配置';
      error = null;
      loaded = true;
    } catch (e) {
      error = '读取路由配置失败：$e';
      loaded = false;
      debugPrint('[route-config] $error');
    }
    if (_signature() != before) revision.value++;
  }

  /// 切换只影响当前进程内存；不写文件、不发请求。
  Future<void> setMode(String route, String mode) async {
    final RouteSpec? spec = specOf(route);
    if (spec == null || !spec.hasJs) return;
    final String next = mode == modeJs ? modeJs : modeNative;
    error = null;
    loaded = true;
    if (modeFor(route) == next) return;
    _modes[route] = next;
    revision.value++;
  }

  /// 当前生效配置的快照：用于判断 load() 前后是否真的发生了变化。
  String _signature() {
    final String specs = _config.specs
        .map(
          (RouteSpec e) =>
              '${e.route}|${e.kind}|${e.native}|${e.component}|${e.entry}|${e.label}|${e.group}',
        )
        .join(',');
    final List<String> keys = _modes.keys.toList()..sort();
    final String modes = keys.map((String k) => '$k=${_modes[k]}').join(',');
    return '${_config.defaultMode}|$specs|$modes|$_source';
  }

}
