/// 主壳 VM：底部 tab 顺序 + 「已构建过的 tab」保活标记。
///
/// 主壳是**受控**的：当前 tab 由宿主通过 `active` 下发（View 直接推导下标），
/// 点击 tab 统一走 `AppNavigator.openTab` 回到宿主。这里只保留「哪些 tab 已经
/// 建过」这份需要跨重建保留的状态。
library;

import 'package:flutter/foundation.dart';

import '../base/app_navigator.dart';

class MainShellVm extends ChangeNotifier {
  /// 底部 tab 顺序（与路由表一一对应）。
  static const List<String> tabs = [
    MpRoutes.home,
    MpRoutes.video,
    MpRoutes.message,
    MpRoutes.cart,
    MpRoutes.mine,
  ];

  /// 已构建过的 tab（懒加载：首次切到才创建，之后保活）。
  final List<bool> built = [false, false, false, false, false];

  /// 路由 → 下标（未知路由回落到第一个）。
  int indexOf(String route) {
    final i = tabs.indexOf(route);
    return i < 0 ? 0 : i;
  }

  /// 登记某个 tab 已构建。幂等、不触发通知（调用点在 View 的 build 里）。
  void markBuilt(int index) {
    built[index] = true;
  }
}
