/// 页面导航的唯一入口（原生与 JS 共用）。
///
/// 页面只依赖本文件：原生侧是普通 static 方法；JS 侧方法体由生成器替换为
/// `_app_host_.invoke(...)`，回到这份宿主实现执行同一条逻辑。
/// 本文件不 import 任何页面 / 路由表 / 补丁地址，避免页面间耦合。
library;

import 'package:dynamic_flutter/dynamic_flutter.dart';
import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';

/// 全部命名路由名（与 `base/app_routes.dart` 的宿主路由表一一对应）。
class MpRoutes {
  const MpRoutes._();

  static const String home = '/home';
  static const String video = '/video';
  static const String message = '/message';
  static const String cart = '/cart';
  static const String mine = '/mine';

  static const String waimai = '/waimai';
  static const String tuangou = '/tuangou';
  static const String travel = '/travel';
  static const String paotui = '/paotui';
  static const String movie = '/movie';
  static const String leisure = '/leisure';
  static const String flash = '/flash';
  static const String market = '/market';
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

  /// 打开「路由模式」面板：由服务端接口控制每个路由走原生还是 JS。
  @HostInjected()
  static Future<void> openRouteModePanel() async {
    final opener = routeModePanelOpener;
    if (opener == null) return;
    await opener();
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
