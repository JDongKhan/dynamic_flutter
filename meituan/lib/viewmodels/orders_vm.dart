/// 订单列表 / 订单详情的数据与筛选状态（「我的」页与消息详情都跳这里）。
library;

import 'package:flutter/foundation.dart';

import '../base/app_navigator.dart';

class OrdersVm extends ChangeNotifier {
  /// 0 全部 / 1 待付款 / 2 待收货 / 3 待评价 / 4 退款售后。
  int chip = 0;
  String selectedNo = '';

  final List<String> chips = const ['全部', '待付款', '待收货', '待评价', '退款售后'];

  /// 订单样例（与购物车 / 外卖 / 团购几条流程的金额、店铺对得上）。
  final List<Map<String, dynamic>> orders = const [
    {
      'no': 'XC2611280001',
      'status': 2,
      'statusText': '待收货',
      'store': '小象超市',
      'title': '缤纷什锦小番茄 400g 等 2 件',
      'image': 'assets/tomato_mix.jpg',
      'amount': '177.87',
      'time': '今天 12:20',
      'tip': '骑手正在配送，预计 12:45 送达',
    },
    {
      'no': 'TG2611270009',
      'status': 2,
      'statusText': '待收货',
      'store': '宝记烧烤（月苑店）',
      'title': '【吃肉吃到爽】3-4 人餐',
      'image': 'assets/skewers.jpg',
      'amount': '139.00',
      'time': '11-27 19:32',
      'tip': '到店出示券码即可核销，有效期至 12-31',
    },
    {
      'no': 'WM2611260142',
      'status': 3,
      'statusText': '待评价',
      'store': '清味小厨（月苑店）',
      'title': '神券 | 清味小厨 3-4 人餐',
      'image': 'assets/food_table.jpg',
      'amount': '139.00',
      'time': '11-26 18:05',
      'tip': '评价可得 50 美团币，晒图再得 5 元券',
    },
    {
      'no': 'CT2611250088',
      'status': 1,
      'statusText': '待付款',
      'store': '小象超市',
      'title': '国产千禧小番茄 500g × 3',
      'image': 'assets/tomato_plain.jpg',
      'amount': '20.97',
      'time': '11-25 09:14',
      'tip': '订单将在 15 分钟后自动取消',
    },
    {
      'no': 'RF2611200071',
      'status': 4,
      'statusText': '退款中',
      'store': '美团优选',
      'title': '退款：双层芝士牛肉堡 + 可乐',
      'image': 'assets/burger.jpg',
      'amount': '25.90',
      'time': '11-20 12:40',
      'tip': '退款审核中，预计 1-3 个工作日原路退回',
    },
  ];

  /// 按 chip 过滤后的订单。
  List<Map<String, dynamic>> get visible {
    if (chip == 0) return orders;
    final List<Map<String, dynamic>> out = <Map<String, dynamic>>[];
    for (var i = 0; i < orders.length; i++) {
      if (orders[i]['status'] == chip) out.add(orders[i]);
    }
    return out;
  }

  void selectChip(int index) {
    chip = index;
    notifyListeners();
  }

  /// 订单入口：定好筛选后进列表页。
  void openList(int chipIndex) {
    selectChip(chipIndex);
    AppNavigator.openPage('/orders');
  }

  /// 列表点一项：记下订单号并进详情页。
  void openDetail(String no) {
    select(no);
    AppNavigator.openPage('/orders/detail');
  }

  /// 列表点一项：记下订单号，详情页读。
  void select(String no) {
    selectedNo = no;
    notifyListeners();
  }

  /// 当前选中的订单（找不到返回 null）。
  Map<String, dynamic>? get detail {
    for (var i = 0; i < orders.length; i++) {
      if ('${orders[i]['no']}' == selectedNo) return orders[i];
    }
    return null;
  }

  /// 订单列表页里的一条订单（详情页标题用）。
  String get selectedTip {
    final Map<String, dynamic>? order = detail;
    return order == null ? '' : '${order['tip']}';
  }
}

class OrderStore {
  const OrderStore._();

  static final OrdersVm vm = OrdersVm();
}
