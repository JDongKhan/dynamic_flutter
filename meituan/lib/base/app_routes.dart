/// 全部命名路由的唯一路由表（宿主侧，不参与翻译）。
///
/// 路由决策：`MpRouteInfo.hasJs && 服务端 mode == js` → JsUiWidget；
/// 否则渲染原生页面。页面构造只在这里，页面之间通过 [AppNavigator] 解耦。
library;

import 'package:dynamic_flutter/dynamic_flutter.dart';
import 'package:flutter/material.dart';

import 'app_navigator.dart';
import 'patch_config.dart';
import 'route_mode_service.dart';
import 'route_registry.dart';
import '../pages/cart_page.dart';
import '../pages/flash_page.dart';
import '../pages/home_page.dart';
import '../pages/leisure_page.dart';
import '../pages/market_page.dart';
import '../pages/message_page.dart';
import '../pages/mine_page.dart';
import '../pages/movie_page.dart';
import '../pages/paotui_page.dart';
import '../pages/travel_page.dart';
import '../pages/tuangou_page.dart';
import '../pages/video_page.dart';
import '../pages/waimai_page.dart';

Route<dynamic>? appOnGenerateRoute(RouteSettings settings) {
  // MaterialApp 对 initialRoute: '/home' 会先请求 '/'，统一按首页处理。
  final route = (settings.name == null || settings.name == '/' || settings.name!.isEmpty)
      ? MpRoutes.home
      : settings.name!;
  final info = mpRouteInfoOf(route);
  if (info == null) {
    debugPrint('未知路由：$route');
    return MaterialPageRoute<void>(
      settings: settings,
      builder: (_) => _RouteErrorPage(message: '未知路由：$route'),
    );
  }

  final bool js =
      info.hasJs && RouteModeService.instance.modeFor(route) == RouteModeService.modeJs;
  debugPrint('[route] $route -> ${js ? 'JS' : 'native'}');
  return MaterialPageRoute<void>(
    settings: settings,
    builder: (_) => js
        ? JsUiWidget(
            jsAsset: patchUrl(info.component, info.entry),
            showBuildTime: true,
          )
        : _nativePage(route),
  );
}

Widget _nativePage(String route) {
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
    case MpRoutes.waimai:
      return const WaimaiPage();
    case MpRoutes.tuangou:
      return const TuangouPage();
    case MpRoutes.travel:
      return const TravelPage();
    case MpRoutes.paotui:
      return const PaotuiPage();
    case MpRoutes.movie:
      return const MoviePage();
    case MpRoutes.leisure:
      return const LeisurePage();
    case MpRoutes.flash:
      return const FlashPage();
    case MpRoutes.market:
      return const MarketPage();
  }
  return _RouteErrorPage(message: '未实现路由：$route');
}

class _RouteErrorPage extends StatelessWidget {
  const _RouteErrorPage({required this.message});

  final String message;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('路由错误')),
      body: Center(
        child: Padding(
          padding: const EdgeInsets.all(24),
          child: Text(
            message,
            textAlign: TextAlign.center,
            style: const TextStyle(fontSize: 13, color: Color(0xFF4D5462)),
          ),
        ),
      ),
    );
  }
}
