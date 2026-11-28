/// 通用说明页（`/simple`）：没有独立业务页的入口统一落到这里。
///
/// 「我的」页与服务项、工具项都靠它承接：标题 / 说明 / 主按钮由 Store 带过来，
/// 主按钮再跳回真实页面（客服 → 消息详情，其它 → 首页）。
library;

import 'package:flutter/foundation.dart';

import '../base/app_navigator.dart';

class SimpleVm extends ChangeNotifier {
  String title = '功能说明';
  String subtitle = '';
  String body = '';
  String cta = '返回首页';

  /// 说明页入口：带好文案并打开页面。
  void open(String t, String s, String b, String c) {
    show(t, s, b, c);
    AppNavigator.openPage('/simple');
  }

  void show(String t, String s, String b, String c) {
    title = t;
    subtitle = s;
    body = b;
    cta = c == '' ? '返回首页' : c;
    notifyListeners();
  }
}

class SimpleStore {
  const SimpleStore._();

  static final SimpleVm vm = SimpleVm();
}
