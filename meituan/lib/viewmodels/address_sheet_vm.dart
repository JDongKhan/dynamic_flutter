/// 收货地址弹层 VM：地址列表 + 当前选中下标。
///
/// 弹层是被宿主打开的一次性页面，`addresses` / `selected` 由构造参数注入；
/// 点选只改内存并通知 View，关闭路由（导航行为）由 View 负责。
library;

import 'package:flutter/foundation.dart';

import '../base/app_navigator.dart';

class AddressSheetVm extends ChangeNotifier {
  AddressSheetVm({required this.addresses, int selected = 0})
      : selectedIndex = selected;

  final dynamic addresses;

  /// 当前选中下标（对应地址条目上的勾选标记）。
  int selectedIndex;

  /// 选中并回传（关闭弹层）。点击回调保持单语句，避免多语句闭包被翻译丢弃。
  void pick(int index) {
    select(index);
    AppNavigator.closeAddressSheet(index);
  }

  void select(int index) {
    selectedIndex = index;
    notifyListeners();
  }
}
