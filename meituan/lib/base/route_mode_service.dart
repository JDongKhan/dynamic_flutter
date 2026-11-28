/// 路由配置与模式的唯一来源（宿主侧，不参与翻译）。
///
/// 配置是 `assets/api/route_mode.json`：每条路由带展示名 / 分组 / 形态
/// （tab 或 page）/ 原生注册键 / JS 组件与产物路径。配置里可声明 `remote`，
/// 启动时优先拉远程版本，拉不到就回落本地 asset——所以改配置不用重新编译。
///
/// 面板里的「原生 / JS」开关只改内存（不写文件、不发请求）。
library;

import 'dart:async';
import 'dart:convert';
import 'dart:io';

import 'package:flutter/foundation.dart';
import 'package:flutter/services.dart';

import 'dev_server.dart';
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
    remoteUrl: '',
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

  /// 读配置：本地 asset 打底，配置里声明了 `remote` 就再试一次远程覆盖。
  Future<void> load() async {
    final String before = _signature();
    RouteConfig? next;
    String source = _source;

    try {
      final String body = await rootBundle.loadString(assetPath);
      next = RouteConfig.parse(body);
      source = '本地配置';
      error = null;
      loaded = true;
    } catch (e) {
      error = '读取路由配置失败：$e';
      loaded = false;
      debugPrint('[route-config] $error');
    }

    final String remoteUrl = next?.remoteUrl ?? _config.remoteUrl;
    if (remoteUrl.isNotEmpty) {
      final String? body = await _fetch(remoteUrl);
      if (body != null) {
        try {
          final RouteConfig remote = RouteConfig.parse(body);
          next = RouteConfig(
            specs: remote.specs,
            defaultMode: remote.defaultMode,
            remoteUrl: remote.remoteUrl.isEmpty ? remoteUrl : remote.remoteUrl,
          );
          source = '远程配置';
          loaded = true;
          error = null;
        } catch (e) {
          debugPrint('[route-config] 远程配置解析失败，沿用本地：$e');
        }
      }
    }

    if (next != null) _config = next;
    _source = source;

    // release：默认走 JS（从 GitHub 拉补丁）。远端补丁不可达时直接降级原生，
    // 避免下载安装包后一开就黑屏——探活只发一次 GET，失败不影响启动。
    if (kReleaseMode && _config.defaultMode == modeJs) {
      final bool reachable = await _probe(patchZipSourceUrl);
      if (!reachable) {
        debugPrint('[route-config] 远端补丁不可达，release 降级为原生：$patchZipSourceUrl');
        _config = RouteConfig(
          specs: _config.specs,
          defaultMode: modeNative,
          remoteUrl: _config.remoteUrl,
        );
        _modes.clear();
      }
    }

    if (_signature() != before) revision.value++;
  }

  /// 远端补丁是否可下载（3 秒超时，只看状态码，不读包体）。
  Future<bool> _probe(String url) async {
    HttpClient? client;
    try {
      client = HttpClient()
        ..connectionTimeout = const Duration(milliseconds: 600);
      final HttpClientRequest request = await client.getUrl(Uri.parse(url));
      final HttpClientResponse response = await request.close().timeout(
        const Duration(seconds: 3),
      );
      await response.drain<void>();
      return response.statusCode == HttpStatus.ok;
    } catch (e) {
      debugPrint('[route-config] 补丁探活失败（$url）：$e');
      return false;
    } finally {
      client?.close(force: true);
    }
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

  Future<String?> _fetch(String url) async {
    HttpClient? client;
    try {
      client = HttpClient()
        ..connectionTimeout = const Duration(milliseconds: 600);
      final HttpClientRequest request = await client.getUrl(Uri.parse(url));
      final HttpClientResponse response = await request.close().timeout(
        const Duration(seconds: 2),
      );
      if (response.statusCode != HttpStatus.ok) {
        await response.drain<void>();
        debugPrint('[route-config] 远程配置返回 ${response.statusCode}：$url');
        return null;
      }
      return await response.transform(utf8.decoder).join();
    } catch (e) {
      debugPrint('[route-config] 远程配置不可用（$url）：$e');
      return null;
    } finally {
      client?.close(force: true);
    }
  }
}
