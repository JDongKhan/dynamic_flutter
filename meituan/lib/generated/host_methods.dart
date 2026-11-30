// GENERATED CODE - DO NOT MODIFY BY HAND
//
// 由 dynamic_flutter_generator 的 hostRegisterBuilder 扫描全包
// `@HostInjected` 方法生成。用法（main() 里交给 initJsUi 统一装配）：
//
//   initJsUi(libraries: [...], hostMethods: hostMethods);
//
// 每项形状固定：{name: 通道名, handler: 宿主实现}。

import '../base/api_client.dart';
import '../base/app_navigator.dart';

/// 本包全部 `@HostInjected` 宿主方法：`{name: 通道名, handler: 实现}`。
/// 交给 `initJsUi(hostMethods: hostMethods)` 一次注册。
List<Map<String, Object?>> get hostMethods => [
  {'name': 'buildCartLine', 'handler': MpApi.buildCartLine},
  {'name': 'get', 'handler': MpApi.get},
  {'name': 'appVersion', 'handler': AppNavigator.appVersion},
  {'name': 'back', 'handler': AppNavigator.back},
  {'name': 'backTo', 'handler': AppNavigator.backTo},
  {'name': 'clearPatchCache', 'handler': AppNavigator.clearPatchCache},
  {'name': 'closeAddressSheet', 'handler': AppNavigator.closeAddressSheet},
  {'name': 'openAbout', 'handler': AppNavigator.openAbout},
  {'name': 'openAddressSheet', 'handler': AppNavigator.openAddressSheet},
  {'name': 'openPage', 'handler': AppNavigator.openPage},
  {'name': 'openPermissionSettings', 'handler': AppNavigator.openPermissionSettings},
  {'name': 'openRouteModePanel', 'handler': AppNavigator.openRouteModePanel},
  {'name': 'openSettings', 'handler': AppNavigator.openSettings},
  {'name': 'openTab', 'handler': AppNavigator.openTab},
  {'name': 'patchCacheBytes', 'handler': AppNavigator.patchCacheBytes},
  {'name': 'scanQrCode', 'handler': AppNavigator.scanQrCode},
  {'name': 'showOptionSheet', 'handler': AppNavigator.showOptionSheet},
  {'name': 'toast', 'handler': AppNavigator.toast},
];
