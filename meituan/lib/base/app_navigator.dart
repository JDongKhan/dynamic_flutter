/// 页面导航的唯一入口（原生与 JS 共用）。
///
/// 页面只依赖本文件：原生侧是普通 static 方法；JS 侧方法体由生成器替换为
/// `_app_host_.invoke(...)`，回到这份宿主实现执行同一条逻辑。
/// 本文件不 import 任何页面 / 路由表 / 补丁地址，避免页面间耦合。
library;

import 'package:dynamic_flutter/dynamic_flutter.dart';
import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';
import 'package:package_info_plus/package_info_plus.dart';

/// 全部命名路由名（与 `base/app_routes.dart` 的宿主路由表一一对应）。
class MpRoutes {
  const MpRoutes._();

  static const String home = '/home';
  static const String video = '/video';
  static const String message = '/message';
  static const String cart = '/cart';
  static const String mine = '/mine';

  static const String waimai = '/waimai';

  /// 外卖下单流程的四个后续页面（同一份共享 VM，路由只换渲染）。
  static const String waimaiShop = '/waimai/shop';
  static const String waimaiOrder = '/waimai/order';
  static const String waimaiPay = '/waimai/pay';
  static const String waimaiDone = '/waimai/done';

  static const String tuangou = '/tuangou';

  /// 团购成交流程的四个后续页面（同一份共享 VM，路由只换渲染）。
  static const String tuangouDetail = '/tuangou/detail';
  static const String tuangouOrder = '/tuangou/order';
  static const String tuangouPay = '/tuangou/pay';
  static const String tuangouDone = '/tuangou/done';
  static const String travel = '/travel';

  /// 酒店旅行两条购买链路（共享 `TravelStore.vm`，路由只换一屏渲染）。
  static const String travelHotelList = '/travel/hotel/list';
  static const String travelTrainList = '/travel/train/list';
  static const String travelHotel = '/travel/hotel';
  static const String travelHotelOrder = '/travel/hotel/order';
  static const String travelHotelDone = '/travel/hotel/done';
  static const String travelTrain = '/travel/train';
  static const String travelTrainDone = '/travel/train/done';
  static const String paotui = '/paotui';
  static const String movie = '/movie';

  /// 电影演出：影片详情（影院排期） → 影院详情（场次） → 购票成功。
  static const String movieDetail = '/movie/detail';
  static const String movieCinema = '/movie/cinema';
  static const String movieDone = '/movie/done';

  static const String leisure = '/leisure';
  static const String flash = '/flash';
  static const String flashStore = '/flash/store';
  static const String flashDone = '/flash/done';

  /// 小象超市：分类商品列表 → 购物车。
  static const String flashCategory = '/flash/category';
  static const String flashCart = '/flash/cart';

  static const String market = '/market';

  /// 购物车结算：确认订单 → 收银台 → 支付成功。
  static const String cartConfirm = '/cart/confirm';
  static const String cartPay = '/cart/pay';
  static const String cartDone = '/cart/done';

  /// 看病买药：二级页 → 药品列表 → 药品详情 → 支付成功。
  static const String medicine = '/medicine';
  static const String medicineList = '/medicine/list';
  static const String medicineDetail = '/medicine/detail';
  static const String medicineDone = '/medicine/done';

  /// 首页入口落地页：免费水果 / 宝记烧烤店铺 / 神券节。
  static const String fruit = '/fruit';
  static const String shop = '/shop';
  static const String coupon = '/coupon';

  /// 按摩足疗：店铺列表 → 店铺详情（团购） → 购买成功。
  static const String massageStore = '/massage/store';
  static const String massageDone = '/massage/done';

  /// 二级页底栏里「有入口、没有独立流程」的分类（共用 `CollectionPage`
  /// 一屏渲染，内容按 `?cat=` 从 `assets/api/…` 取）。
  static const String movieShows = '/movie/shows';
  static const String travelFavorites = '/travel/favorites';
  static const String travelAssistant = '/travel/assistant';
  static const String leisureNearby = '/leisure/nearby';
  static const String marketCategory = '/market/category';
  static const String marketGuarantee = '/market/guarantee';
  static const String flashBirthday = '/flash/birthday';
  static const String flashHome = '/flash/home';

  /// 个人中心与设置相关页面。
  static const String profile = '/profile';
  static const String settings = '/settings';
  static const String settingsPermissions = '/settings/permissions';
  static const String settingsAbout = '/settings/about';
}

class AppNavigator {
  const AppNavigator._();

  /// 「路由模式」面板的宿主实现。
  ///
  /// 由 `main()` 注入（面板文件依赖 dart:io，不能进入 JS 产物）。
  /// 这样 app_navigator 不需要 import 面板实现，JS 产物也就不会生成
  /// 对不存在模块的 import。
  static Future<void> Function()? routeModePanelOpener;

  /// 主壳（MainShell）注入的 tab 切换器：底部 tab 是「原位切换」，不是路由跳转。
  static void Function(String route)? tabSelectHandler;

  static NavigatorState? get _navigator =>
      JsRuntimeManager.navigatorKey?.currentState;

  /// 底部 tab 切换：先回到主壳根路由（关掉二级页），再原位切换内容。
  @HostInjected()
  static void openTab(String route) {
    final nav = _navigator;
    nav?.popUntil((r) => r.isFirst);
    final handler = tabSelectHandler;
    if (handler != null) handler(route);
  }

  /// 进入二级页面（场景页 / 详情页）。
  @HostInjected()
  static void openPage(String route) {
    _navigator?.pushNamed(route);
  }

  /// 返回上一页。
  @HostInjected()
  static void back() {
    _navigator?.maybePop();
  }

  /// 打开设置页。
  @HostInjected()
  static void openSettings() {
    _navigator?.pushNamed(MpRoutes.settings);
  }

  /// 打开权限设置页。
  @HostInjected()
  static void openPermissionSettings() {
    _navigator?.pushNamed(MpRoutes.settingsPermissions);
  }

  /// 打开关于我们页。
  @HostInjected()
  static void openAbout() {
    _navigator?.pushNamed(MpRoutes.settingsAbout);
  }

  /// App 版本号，形如 `1.0.0+12`（version + buildNumber）；读取失败返回空串。
  @HostInjected()
  static Future<String> appVersion() async {
    try {
      final PackageInfo info = await PackageInfo.fromPlatform();
      return '${info.version}+${info.buildNumber}';
    } catch (e) {
      debugPrint('[app] 读取版本号失败：$e');
      return '';
    }
  }

  /// 本地补丁缓存（解压产物 + 协商缓存记录）占用字节数；无缓存返回 0。
  ///
  /// 设置页「清除缓存资源」用它显示真实大小，不做假数据。
  @HostInjected()
  static Future<int> patchCacheBytes() async {
    try {
      return await jsPatchCacheBytes();
    } catch (e) {
      debugPrint('[patch] 统计补丁缓存失败：$e');
      return 0;
    }
  }

  /// 清除本地补丁缓存（调试用）：下次进入页面会重新下载最新补丁与资源。
  ///
  /// 同时清掉 Flutter 图片缓存——补丁里的图片按路径缓存，换包后路径不变，
  /// 不清会继续显示旧图。
  @HostInjected()
  static Future<void> clearPatchCache() async {
    await jsClearPatchCache();
    PaintingBinding.instance.imageCache
      ..clear()
      ..clearLiveImages();
  }

  /// 回到指定路由：关掉它上面的所有二级页（如支付完回外卖首页）。
  @HostInjected()
  static void backTo(String route) {
    _navigator?.popUntil(ModalRoute.withName(route));
  }

  /// 打开「路由模式」面板：由服务端接口控制每个路由走原生还是 JS。
  @HostInjected()
  static Future<void> openRouteModePanel() async {
    final opener = routeModePanelOpener;
    if (opener == null) return;
    await opener();
  }

  /// 扫码实现（宿主注入：`scan_route.dart`）。扫码页是原生的，不参与翻译。
  static Future<String?> Function()? qrScanner;

  /// 打开原生扫码页，返回扫码内容（取消返回 null）。
  @HostInjected()
  static Future<String?> scanQrCode() async {
    final scanner = qrScanner;
    if (scanner == null) return null;
    return await scanner();
  }

  /// 收货地址弹层的打开实现（宿主注入：`address_sheet_route.dart`）。
  ///
  /// 弹层用路由（DialogRoute）打开，内容是一个独立的 JsUiWidget（`AddressSheet`），
  /// 因此弹层 UI 与页面一样走 JS 翻译。注入而不是直接 import，保持本文件
  /// 「不依赖补丁地址 / 页面」的边界。
  static Future<int?> Function(dynamic addresses, int selected)?
  addressSheetOpener;

  /// 打开收货地址选择弹层，返回选中下标（取消返回 null）。
  @HostInjected()
  static Future<int?> openAddressSheet(dynamic addresses, int selected) async {
    final opener = addressSheetOpener;
    if (opener == null) return null;
    return await opener(addresses, selected);
  }

  /// JS 弹层点选 / 取消的唯一出口：关闭当前弹层路由并回传下标（-1 = 取消）。
  @HostInjected()
  static Future<void> closeAddressSheet(int index) async {
    JsRuntimeManager.navigatorKey?.currentState?.pop(index);
  }

  /// 通用选项面板：JS 侧没有 `showModalBottomSheet`，统一由宿主弹出，
  /// 回传选中下标（取消返回 null）。
  @HostInjected()
  static Future<int?> showOptionSheet(
    String title,
    List<dynamic> options,
  ) async {
    final ctx = JsRuntimeManager.navigatorKey?.currentContext;
    if (ctx == null) return null;
    return showModalBottomSheet<int>(
      context: ctx,
      backgroundColor: const Color(0xFFFFFFFF),
      shape: const RoundedRectangleBorder(
        borderRadius: BorderRadius.vertical(top: Radius.circular(16)),
      ),
      builder: (sheetCtx) {
        return SafeArea(
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              Padding(
                padding: const EdgeInsets.fromLTRB(16, 14, 16, 6),
                child: Row(
                  children: [
                    Expanded(
                      child: Text(
                        title,
                        style: const TextStyle(
                          fontSize: 14,
                          fontWeight: FontWeight.w700,
                        ),
                      ),
                    ),
                    InkWell(
                      onTap: () => Navigator.of(sheetCtx).pop(),
                      child: const Icon(
                        Icons.close_rounded,
                        size: 18,
                        color: Color(0xFF999999),
                      ),
                    ),
                  ],
                ),
              ),
              for (var i = 0; i < options.length; i++)
                InkWell(
                  onTap: () => Navigator.of(sheetCtx).pop(i),
                  child: Container(
                    padding: const EdgeInsets.symmetric(
                      horizontal: 16,
                      vertical: 13,
                    ),
                    decoration: const BoxDecoration(
                      border: Border(
                        top: BorderSide(color: Color(0xFFF2F2F2), width: 0.5),
                      ),
                    ),
                    child: Row(
                      children: [
                        Expanded(
                          child: Text(
                            '${options[i]}',
                            style: const TextStyle(fontSize: 13),
                          ),
                        ),
                        const Icon(
                          Icons.chevron_right,
                          size: 18,
                          color: Color(0xFFBBBBBB),
                        ),
                      ],
                    ),
                  ),
                ),
              const SizedBox(height: 8),
            ],
          ),
        );
      },
    );
  }

  /// 轻提示（原生 / JS 页面共用）。
  @HostInjected()
  static Future<void> toast(String message) async {
    final ctx = JsRuntimeManager.navigatorKey?.currentContext;
    if (ctx == null) return;
    ScaffoldMessenger.of(ctx)
      ..hideCurrentSnackBar()
      ..showSnackBar(
        SnackBar(
          content: Text(message),
          duration: const Duration(milliseconds: 1600),
          behavior: SnackBarBehavior.floating,
        ),
      );
  }
}
