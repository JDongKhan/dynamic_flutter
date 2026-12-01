/// 我的 tab VM：会员金卡 / 服务入口 / 订单 / 钱包 / 工具的页面数据。
///
/// 页面只负责渲染，数据集中在这里（`ChangeNotifier` + Provider）。
/// 数据项用 map 描述：
/// - 颜色写 `0xAARRGGBB` 整数，View 侧 `Color(...)` 还原；
/// - 可选字段缺省即不渲染（如角标 / 小红点）。
library;

import 'package:flutter/foundation.dart';

class MineVm extends ChangeNotifier {
  /// 顶部客服 / 设置两个玻璃圆按钮。
  final List<Map<String, dynamic>> headerActions = const [
    {'icon': '🎧', 'label': '客服'},
    {'icon': '⚙️', 'label': '设置'},
  ];

  /// 金卡内的三个权益入口。
  final List<Map<String, dynamic>> goldTiles = const [
    {'emoji': '🎁', 'label': '惊喜多选1'},
    {'emoji': '💰', 'label': '会员神券包'},
    {'emoji': '🕒', 'label': '延迟退房'},
  ];

  /// 金卡底部的三张神券。
  final List<Map<String, dynamic>> goldCells = const [
    {'price': '12', 'label': '外卖大额神券'},
    {'price': '12', 'label': '堂食膨胀神券'},
    {'price': '9', 'label': '堂食神券'},
  ];

  /// 我的服务四项入口（美团币带角标）。
  final List<Map<String, dynamic>> serviceItems = const [
    {'emoji': '⭐', 'label': '收藏'},
    {'emoji': '🕘', 'label': '浏览记录'},
    {'emoji': '🎫', 'label': '红包卡券'},
    {'emoji': '🪙', 'label': '美团币', 'badge': '25'},
  ];

  /// 订单四项入口（待评价带小红点）。
  final List<Map<String, dynamic>> orderItems = const [
    {'emoji': '📋', 'label': '全部订单', 'dot': false},
    {'emoji': '🕐', 'label': '待收货/使用', 'dot': false},
    {'emoji': '💬', 'label': '待评价', 'dot': true},
    {'emoji': '💴', 'label': '退款售后', 'dot': false},
  ];

  /// 钱包左栏（美团借钱，带推荐标签）。
  final Map<String, dynamic> walletLeft = const {
    'title': '美团 借钱',
    'tag': '推荐',
    'amount': '8,600',
    'unit': '元',
    'desc': '点击领：14天免息券',
    'descColor': 0xFFFF6B00,
  };

  /// 钱包右栏（美团月付）。
  final Map<String, dynamic> walletRight = const {
    'title': '美团月付',
    'amount': '3',
    'unit': '张',
    'desc': '现金券待领',
    'descColor': 0xFF999999,
  };

  /// 工具区多个入口（数量由数据决定，按每行 4 个排布）。
  final List<Map<String, dynamic>> tools = const [
    {'emoji': '🧾', 'label': '开发票'},
    {'emoji': '👥', 'label': '小美评审团'},
    {'emoji': '🤝', 'label': '我的公益'},
    {'emoji': '🍱', 'label': '员工餐补'},
    {'emoji': '🏷️', 'label': '入驻美团'},
    {'emoji': '🏪', 'label': '我的店铺'},
    {'emoji': '➕', 'label': '添加商户'},
    {'emoji': '▦', 'label': '更多工具'},
    {'emoji': '📒', 'label': '记账本'},
    {'emoji': '💳', 'label': '银行卡'},
    {'emoji': '🎧', 'label': '客服中心'},
    {'emoji': '✍️', 'label': '意见反馈'},
  ];
}
