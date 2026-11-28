/// 路由配置（宿主侧，不参与翻译）。
///
/// 唯一真相是 `assets/api/route_mode.json`：每条路由声明
/// 展示名 / 分组 / 形态（tab 或 page）/ 原生注册键 / JS 组件与产物路径。
/// 新增或删除页面只改这份配置，Dart 侧不再需要 any switch。
library;

import 'dart:convert';

class RouteSpec {
  const RouteSpec({
    required this.route,
    required this.label,
    required this.group,
    required this.kind,
    required this.native,
    required this.component,
    required this.entry,
    this.mode,
  });

  /// 形如 `/cart/pay`。
  final String route;

  /// 面板里显示的展示名。
  final String label;

  /// 面板分组（主壳 / 主 Tab / 场景页 / 某流程…）。
  final String group;

  /// `tab`：主壳内原位切换；`page`：push 进入的独立页面。
  final String kind;

  /// 原生实现注册键（见 `native_pages.dart`），空表示没有原生版本。
  final String native;

  /// JS 入口组件名与产物相对路径，空表示没有 JS 版本。
  final String component;
  final String entry;

  /// 配置里的初始模式（native / js），空表示跟随全局默认。
  final String? mode;

  bool get isTab => kind == 'tab';
  bool get hasJs => component.isNotEmpty && entry.isNotEmpty;
  bool get hasNative => native.isNotEmpty;
}

class RouteConfig {
  const RouteConfig({
    required this.specs,
    required this.defaultMode,
    required this.remoteUrl,
  });

  final List<RouteSpec> specs;

  /// 全局默认模式（`native` / `js`）。
  final String defaultMode;

  /// 可选：远程配置地址（拉到就用远程，拉不到回落到本地 asset）。
  final String remoteUrl;

  RouteSpec? specOf(String route) {
    for (final RouteSpec spec in specs) {
      if (spec.route == route) return spec;
    }
    return null;
  }

  /// 解析失败抛 [FormatException]，由调用方决定是否回落到旧配置。
  static RouteConfig parse(String body) {
    final Object? data = jsonDecode(body);
    if (data is! Map) {
      throw const FormatException('路由配置不是 JSON 对象');
    }
    final Object? routes = data['routes'];
    if (routes is! Map) {
      throw const FormatException('路由配置缺少 routes');
    }
    final List<RouteSpec> specs = <RouteSpec>[];
    routes.forEach((Object? key, Object? value) {
      if (key is! String || value is! Map) return;
      final String component = (value['component'] as String?) ?? '';
      final String entry = (value['entry'] as String?) ?? '';
      specs.add(
        RouteSpec(
          route: key,
          label: (value['label'] as String?) ?? key,
          group: (value['group'] as String?) ?? '场景页',
          kind: (value['kind'] as String?) == 'tab' ? 'tab' : 'page',
          native: (value['native'] as String?) ?? '',
          component: component,
          entry: entry,
          mode: value['mode'] as String?,
        ),
      );
    });
    return RouteConfig(
      specs: specs,
      defaultMode: (data['default'] as String?) == 'native' ? 'native' : 'js',
      remoteUrl: (data['remote'] as String?) ?? '',
    );
  }
}
