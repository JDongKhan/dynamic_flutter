/// 主壳 Tab 内容的真实实现（**宿主专用**，不进入 JS 依赖图）。
library;

import 'package:dynamic_flutter/dynamic_flutter.dart';
import 'package:flutter/widgets.dart';

import '../pages/cart_page.dart';
import '../pages/home_page.dart';
import '../pages/message_page.dart';
import '../pages/mine_page.dart';
import '../pages/video_page.dart';
import 'app_navigator.dart';
import 'mp_tab_host.dart';
import 'patch_config.dart';
import 'route_mode_service.dart';
import 'route_registry.dart';

/// 注入 Tab 内容构建器（`main()` 调用一次）。
void installTabHost() {
  mpTabHostBuilder = buildTabHost;
}

/// 按路由模式返回原生页面或 JS 产物。
Widget buildTabHost(String route) {
  final info = mpRouteInfoOf(route);
  if (info != null &&
      info.hasJs &&
      RouteModeService.instance.modeFor(route) == RouteModeService.modeJs) {
    return JsUiWidget(
      jsAsset: patchUrl(info.component, info.entry),
      showBuildTime: true,
    );
  }
  switch (route) {
    case MpRoutes.home:
      return const HomePage();
    case MpRoutes.video:
      return const VideoPage();
    case MpRoutes.message:
      return const MessagePage();
    case MpRoutes.cart:
      return const CartPage();
    case MpRoutes.mine:
      return const MinePage();
  }
  return const SizedBox.shrink();
}
