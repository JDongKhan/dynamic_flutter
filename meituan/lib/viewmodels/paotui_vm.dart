/// 跑腿页 VM：服务胶囊 / 车型 / 收发地址标记 / 服务入口 / 推广卡的页面数据。
///
/// 页面只负责渲染，数据集中在这里（`ChangeNotifier` + Provider）。
/// 数据项用 map 描述（与消息页 / 购物车的数据形态一致）：
/// 颜色写 `0xAARRGGBB` 整数，View 侧 `Color(...)` 还原；
/// 可选项缺省即不渲染（如胶囊 / 服务入口的角标）。
library;

import 'package:flutter/foundation.dart';

class PaotuiVm extends ChangeNotifier {
  /// 顶部服务胶囊（`active: true` 为当前选中项）。
  final List<Map<String, dynamic>> pills = const [
    {'label': '🧺 帮取送', 'active': true},
    {'label': '🛍️ 帮我买', 'active': false},
    {'label': '🙋 帮个忙', 'active': false, 'badge': '帮搬运'},
  ];

  /// 车型 / 地址簿胶囊：两轮车 / 汽车 / 地址簿。
  final List<Map<String, dynamic>> cars = const [
    {'text': '两轮车', 'active': true},
    {'text': '汽车', 'active': false},
    {'text': '地址簿', 'active': false},
  ];

  /// 发件地址标记。
  final Map<String, dynamic> addrFrom = const {'text': '取', 'color': 0xFFFF8A00};

  /// 收件地址标记。
  final Map<String, dynamic> addrTo = const {'text': '收', 'color': 0xFF00B96B};

  /// 服务入口（可选项 `badge` 缺省即不渲染）。
  final List<Map<String, dynamic>> services = const [
    {'icon': '🎫', 'label': '帮我办事', 'badge': '新升级'},
    {'icon': '🍽️', 'label': '餐厅取号'},
    {'icon': '🧺', 'label': '点餐帮取'},
    {'icon': '📦', 'label': '帮取快递'},
    {'icon': '💬', 'label': '更多服务'},
  ];

  /// 并排的两张推广卡（可选项 `titleColor` 缺省即用默认色）。
  final List<Map<String, dynamic>> promos = const [
    {'title': '美团跑腿', 'desc': '神券大抢购', 'bg': 0xFFFFFFFF, 'descColor': 0xFFFF6B00},
    {
      'title': '充值赠',
      'desc': '1个红包可用',
      'bg': 0xFFFFF6D6,
      'titleColor': 0xFF7A5B00,
      'descColor': 0xFFB08200,
    },
  ];
}
