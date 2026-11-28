/// 消息详情页的数据：商家会话 / 通知详情（点消息 tab 任意一条进来）。
library;

import 'package:flutter/foundation.dart';

import '../base/app_navigator.dart';

class MessageDetailVm extends ChangeNotifier {
  String title = '美团官方客服';
  String desc = '';
  String date = '';
  String kind = 'chat';

  /// 商家侧气泡（左）。
  final List<String> left = <String>[];

  /// 用户侧气泡（右）。
  final List<String> right = <String>[];

  bool get ready => title != '';

  /// 消息 tab 点卡片 / 列表项：把这条消息的内容带进来。
  void select(String t, String d, String dt, String k) {
    title = t == '' ? '美团官方客服' : t;
    desc = d;
    date = dt == '' ? '今天 12:30' : dt;
    kind = k == '' ? 'chat' : k;
    left.clear();
    right.clear();
    if (kind == 'order') {
      left.add('您好，您有一笔订单已送达，点击下方「查看订单」可以看到完整进度。');
      left.add(desc);
      right.add('好的，谢谢');
    } else if (kind == 'coupon') {
      left.add('您有一张新的优惠券到账：满 35 减 8，有效期 7 天，下单时自动抵扣。');
      right.add('收到，这就去用');
    } else {
      left.add(desc == '' ? '您好，请问有什么可以帮您？' : desc);
      left.add('已为您转接人工客服，稍后会有专员跟进处理。');
      right.add('好的，麻烦尽快');
    }
    notifyListeners();
  }

  /// 消息 tab 点一条：带入内容并进详情页。
  void open(String t, String d, String dt, String k) {
    select(t, d, dt, k);
    AppNavigator.openPage('/message/detail');
  }

  /// 发送一条用户消息。
  void send(String text) {
    if (text == '') return;
    right.add(text);
    left.add('已收到您的消息，客服正在处理中～');
    notifyListeners();
    AppNavigator.toast('已发送');
  }
}

class MessageDetailStore {
  const MessageDetailStore._();

  static final MessageDetailVm vm = MessageDetailVm();
}
