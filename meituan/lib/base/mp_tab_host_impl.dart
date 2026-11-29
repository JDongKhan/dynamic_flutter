/// 主壳 Tab 内容的真实实现（**宿主专用**，不进入 JS 依赖图）。
library;

import 'package:dynamic_flutter/dynamic_flutter.dart';
import 'package:flutter/widgets.dart';

import 'mp_tab_host.dart';
import 'native_pages.dart';
import 'patch_config.dart';
import 'route_config.dart';
import 'route_mode_service.dart';

/// 注入 Tab 内容构建器（`main()` 调用一次）。
void installTabHost() {
  mpTabHostBuilder = buildTabHost;
}

/// 按路由配置返回原生页面或 JS 产物：tab 的原生实现同样走 `native` 注册键。
Widget buildTabHost(String route) {
  final RouteModeService service = RouteModeService.instance;
  final RouteSpec? spec = service.specOf(route);
  if (spec != null &&
      spec.hasJs &&
      service.modeFor(route) == RouteModeService.modeJs) {
    return JsUiWidget(
      jsAsset: patchUrl(spec.component, spec.entry),
      showBuildTime: true,
      patchPolicy: patchPolicy,
      confirmPatchUpdate: true,
    );
  }
  final Widget? page = buildNativePage(
    spec?.native ?? '',
    const <String, String>{},
  );
  return page ?? const SizedBox.shrink();
}
