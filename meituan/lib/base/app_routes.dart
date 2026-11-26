/// 全部命名路由的唯一路由表（宿主侧，不参与翻译）。
///
/// - 5 个主 Tab 统一进入主壳 MainShell，底部切换是原位切换（不是路由跳转）；
/// - 主 Tab 的原生 / JS 版本由 MainShell 按服务端模式决定；
/// - 8 个场景页是普通命名路由，push 进入、back 返回主壳。
library;

import 'package:flutter/material.dart';

import '../pages/flash_page.dart';
import '../pages/leisure_page.dart';
import '../pages/main_shell.dart';
import '../pages/market_page.dart';
import '../pages/movie_page.dart';
import '../pages/paotui_page.dart';
import '../pages/travel_page.dart';
import '../pages/tuangou_page.dart';
import '../pages/waimai_page.dart';
import 'app_navigator.dart';
import 'route_registry.dart';

const Set<String> _tabRoutes = {
  MpRoutes.home,
  MpRoutes.video,
  MpRoutes.message,
  MpRoutes.cart,
  MpRoutes.mine,
};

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

  if (_tabRoutes.contains(route)) {
    debugPrint('[route] $route -> shell(tab)');
    return MaterialPageRoute<void>(
      settings: settings,
      builder: (_) => MainShell(initialTab: route),
    );
  }

  debugPrint('[route] $route -> native');
  return MaterialPageRoute<void>(
    settings: settings,
    builder: (_) => _nativePage(route),
  );
}

Widget _nativePage(String route) {
  switch (route) {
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
