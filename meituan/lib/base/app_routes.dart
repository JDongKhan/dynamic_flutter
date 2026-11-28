/// 全部命名路由的唯一路由表（宿主侧，不参与翻译）。
///
/// - 5 个主 Tab 统一进入主壳 MainShell，底部切换是原位切换（不是路由跳转）；
/// - 主 Tab 的原生 / JS 版本由 MainShell 按服务端模式决定；
/// - 8 个场景页同样按服务端模式选择原生页面或 JS 产物，push 进入、back 返回主壳。
library;

import 'package:dynamic_flutter/dynamic_flutter.dart';
import 'package:flutter/material.dart';

import '../pages/flash_done_page.dart';
import '../pages/flash_page.dart';
import '../pages/flash_store_page.dart';
import '../pages/leisure_page.dart';
import 'shell_host.dart';
import '../pages/cart_confirm_page.dart';
import '../pages/cart_done_page.dart';
import '../pages/cart_pay_page.dart';
import '../pages/market_page.dart';
import '../pages/massage_done_page.dart';
import '../pages/massage_store_page.dart';
import '../pages/medicine_detail_page.dart';
import '../pages/medicine_done_page.dart';
import '../pages/medicine_list_page.dart';
import '../pages/medicine_page.dart';
import '../pages/movie_cinema_page.dart';
import '../pages/movie_detail_page.dart';
import '../pages/movie_done_page.dart';
import '../pages/flash_cart_page.dart';
import '../pages/flash_category_page.dart';
import '../pages/movie_page.dart';
import '../pages/paotui_page.dart';
import '../pages/travel_hotel_done_page.dart';
import '../pages/travel_hotel_list_page.dart';
import '../pages/travel_hotel_order_page.dart';
import '../pages/travel_hotel_page.dart';
import '../pages/travel_page.dart';
import '../pages/travel_train_done_page.dart';
import '../pages/travel_train_list_page.dart';
import '../pages/travel_train_page.dart';
import '../pages/tuangou_detail_page.dart';
import '../pages/tuangou_done_page.dart';
import '../pages/tuangou_order_page.dart';
import '../pages/tuangou_page.dart';
import '../pages/tuangou_pay_page.dart';
import '../pages/waimai_done_page.dart';
import '../pages/waimai_order_page.dart';
import '../pages/waimai_page.dart';
import '../pages/waimai_pay_page.dart';
import '../pages/waimai_shop_page.dart';
import 'app_navigator.dart';
import 'patch_config.dart';
import 'route_mode_service.dart';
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
  final rawName =
      (settings.name == null || settings.name == '/' || settings.name!.isEmpty)
      ? MpRoutes.home
      : settings.name!;
  // 路由名可带查询串（如 `/travel?tab=1`）：表只认 path，query 转为页面入参。
  final int qIndex = rawName.indexOf('?');
  final String route = qIndex >= 0 ? rawName.substring(0, qIndex) : rawName;
  final Map<String, String> query = qIndex >= 0
      ? Uri.splitQueryString(rawName.substring(qIndex + 1))
      : const <String, String>{};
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
      builder: (_) => ShellHost(initialTab: route),
    );
  }

  if (info.hasJs &&
      RouteModeService.instance.modeFor(route) == RouteModeService.modeJs) {
    debugPrint('[route] $route -> js');
    return MaterialPageRoute<void>(
      settings: settings,
      builder: (_) => JsUiWidget(
        jsAsset: patchUrl(info.component, info.entry),
        params: _jsParams(query),
        showBuildTime: true,
      ),
    );
  }

  debugPrint('[route] $route -> native');
  return MaterialPageRoute<void>(
    settings: settings,
    builder: (_) => _nativePage(route, query),
  );
}

/// query → JS 组件 props：纯数字转 int（页面里按 int 比较，避免字符串 `'1'` 匹配不到 tab）。
Map<String, dynamic> _jsParams(Map<String, String> query) {
  final Map<String, dynamic> out = <String, dynamic>{};
  for (final entry in query.entries) {
    final int? num = int.tryParse(entry.value);
    out[entry.key] = num ?? entry.value;
  }
  return out;
}

/// 取 query 里的整数参数（非法或缺失回退 [fallback]）。
int _intArg(Map<String, String> query, String key, int fallback) {
  final String raw = query[key] ?? '';
  final int? num = int.tryParse(raw);
  return num ?? fallback;
}

Widget _nativePage(String route, Map<String, String> query) {
  switch (route) {
    case MpRoutes.waimai:
      return const WaimaiPage();
    case MpRoutes.waimaiShop:
      return const WaimaiShopPage();
    case MpRoutes.waimaiOrder:
      return const WaimaiOrderPage();
    case MpRoutes.waimaiPay:
      return const WaimaiPayPage();
    case MpRoutes.waimaiDone:
      return const WaimaiDonePage();
    case MpRoutes.tuangou:
      return const TuangouPage();
    case MpRoutes.tuangouDetail:
      return const TuangouDetailPage();
    case MpRoutes.tuangouOrder:
      return const TuangouOrderPage();
    case MpRoutes.tuangouPay:
      return const TuangouPayPage();
    case MpRoutes.tuangouDone:
      return const TuangouDonePage();
    case MpRoutes.cartConfirm:
      return const CartConfirmPage();
    case MpRoutes.cartPay:
      return const CartPayPage();
    case MpRoutes.cartDone:
      return const CartDonePage();
    case MpRoutes.travel:
      return TravelPage(tab: _intArg(query, 'tab', 0));
    case MpRoutes.travelHotelList:
      return const TravelHotelListPage();
    case MpRoutes.travelTrainList:
      return const TravelTrainListPage();
    case MpRoutes.travelHotel:
      return const TravelHotelPage();
    case MpRoutes.travelHotelOrder:
      return const TravelHotelOrderPage();
    case MpRoutes.travelHotelDone:
      return const TravelHotelDonePage();
    case MpRoutes.travelTrain:
      return const TravelTrainPage();
    case MpRoutes.travelTrainDone:
      return const TravelTrainDonePage();
    case MpRoutes.paotui:
      return const PaotuiPage();
    case MpRoutes.movie:
      return const MoviePage();
    case MpRoutes.leisure:
      return const LeisurePage();
    case MpRoutes.flash:
      return const FlashPage();
    case MpRoutes.flashStore:
      return const FlashStorePage();
    case MpRoutes.flashDone:
      return const FlashDonePage();
    case MpRoutes.market:
      return const MarketPage();
    case MpRoutes.medicine:
      return const MedicinePage();
    case MpRoutes.medicineList:
      return const MedicineListPage();
    case MpRoutes.medicineDetail:
      return const MedicineDetailPage();
    case MpRoutes.medicineDone:
      return const MedicineDonePage();
    case MpRoutes.massageStore:
      return const MassageStorePage();
    case MpRoutes.massageDone:
      return const MassageDonePage();
    case MpRoutes.movieDetail:
      return const MovieDetailPage();
    case MpRoutes.movieCinema:
      return const MovieCinemaPage();
    case MpRoutes.movieDone:
      return const MovieDonePage();
    case MpRoutes.flashCategory:
      return const FlashCategoryPage();
    case MpRoutes.flashCart:
      return const FlashCartPage();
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
