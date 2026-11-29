import 'package:dynamic_flutter/dynamic_flutter.dart';
import 'package:flutter/material.dart';

import 'app.dart';
import 'base/address_sheet_route.dart';
import 'base/api_client.dart';
import 'base/api_asset.dart';
import 'base/app_navigator.dart';
import 'base/host_widgets.dart';
import 'base/mp_error_view.dart';
import 'base/mp_tab_host_impl.dart';
import 'base/native_pages_builtin.dart';
import 'base/route_mode_panel.dart';
import 'base/route_mode_service.dart';
import 'base/scan_route.dart';
import 'generated/host_methods.dart';

Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();

  // 出错兜底：别用框架默认的红字黑底错误块，换成与 App 一致的浅色占位。
  ErrorWidget.builder = (FlutterErrorDetails details) =>
      MpErrorView(details: details);

  // 路由模式面板是宿主侧 UI（依赖 dart:io），通过回调注入给导航器。
  AppNavigator.routeModePanelOpener = showRouteModePanel;

  // 模拟接口的本地实现（assets/api/**，不需要启动服务），只在这里注入给数据通道。
  MpApi.fetcher = loadAssetJson;
  MpApi.cartLineBuilder = (image, name, desc, price) => <String, dynamic>{
        'image': image,
        'name': name,
        'desc': desc,
        'price': price,
        'count': 1,
        'checked': true,
        'down': '',
      };

  // 地址弹层：路由打开 + 内容是 JS 页面（`AddressSheet`）。
  AppNavigator.addressSheetOpener = openAddressSheetRoute;

  // 扫码：原生页面，不参与翻译。
  AppNavigator.qrScanner = openScannerRoute;

  // 主壳 Tab 内容的分发实现（原生页面 / JS 产物）。
  installTabHost();

  // 原生页面注册（键名与 assets/api/route_mode.json 的 native 字段对应）。
  registerBuiltinNativePages();

  // UI 能力装配（一次完成通道 / 宿主组件表 / 内建与业务宿主方法）。
  initJsUi(
    libraries: const <JsUiLibrary>[HostWidgetsLibrary()],
    hostMethods: hostMethods,
  );

  // AppNavigator（含 JS 侧路由回调）依赖这个 Navigator。
  JsRuntimeManager.navigatorKey = appNavigatorKey;

  // 补丁包启用 / 切换后，路由表与数据都改读补丁内的同名 assets：
  // 这里重读一次，补丁里新增的入口不用等下次启动就能跳转。
  JsAssets.onActivated = (_) => RouteModeService.instance.load();

  // 启动时拉取路由模式；失败不影响启动（默认原生）。
  await RouteModeService.instance.load();

  runApp(const MeituanApp());
}
