/// 酒店旅行页 VM：顶部分段标签 + 各面板的入口 / 卡片 / 列表数据。
///
/// 页面只负责渲染，数据集中在这里（`ChangeNotifier` + Provider）。
/// 列表项用 map 描述（与消息页 / 购物车的数据形态一致）：
/// - 颜色写 `0xAARRGGBB` 整数，View 侧 `Color(...)` 还原；
/// - 可选项缺省即不渲染（如价格 / 角标 / 副标题）。
library;

import 'package:flutter/foundation.dart';

class TravelVm extends ChangeNotifier {
  /// 当前面板：0 酒店民宿 / 1 机票火车票 / 2 景点游玩 / 3 旅游度假。
  int tab = 0;

  void selectTab(int index) {
    tab = index;
    notifyListeners();
  }

  /// 酒店面板顶部分段。
  final List<String> hotelSegs = const ['国内', '民宿', '钟点房'];

  /// 酒店面板的服务入口（三列等宽）。
  final List<Map<String, dynamic>> hotelTiles = const [
    {'icon': '🏷️', 'title': '特价酒店', 'sub': '好酒店 真便宜'},
    {'icon': '🎟️', 'title': '酒店团购', 'sub': '全国通兑百元起'},
    {'icon': '🧭', 'title': '旅行攻略', 'sub': '美团官方精选'},
  ];

  /// 酒店面板底部的两张图卡。
  final List<Map<String, dynamic>> hotelImages = const [
    {'image': 'assets/hotel_room.jpg', 'cap': '🏨 酒店 · 仓桥直街'},
    {'image': 'assets/guesthouse.jpg', 'cap': '🏠 民宿 · 鲁迅故居'},
  ];

  /// 机票面板顶部的两排分段。
  final List<String> flightSegs = const ['机票', '火车票', '汽车票'];
  final List<String> flightModes = const ['单程', '往返'];

  /// 「特价机票」列表。
  final List<Map<String, dynamic>> flightPrices = const [
    {'label': '南京 → 大连', 'price': '150'},
    {'label': '南京 → 揭阳', 'price': '184'},
  ];

  /// 景点面板：「天天特价」列表。
  final List<Map<String, dynamic>> scenicDeals = const [
    {'image': 'assets/lake.jpg', 'title': '南京欢乐谷【秋假专享】', 'price': '97'},
    {'image': 'assets/museum.jpg', 'title': '大报恩寺遗址景区', 'price': '163'},
  ];

  /// 景点面板：「游玩榜单」列表。
  final List<Map<String, dynamic>> scenicRanks = const [
    {'image': 'assets/lake.jpg', 'title': '南京欢乐谷大摆锤', 'sub': '必玩乐园 TOP1'},
    {'image': 'assets/guesthouse.jpg', 'title': '红山森林动物园', 'sub': '周末遛娃 TOP1'},
  ];

  /// 景点面板底部的两张图卡。
  final List<Map<String, dynamic>> scenicImages = const [
    {'image': 'assets/lake.jpg', 'cap': '金秋出发看世界'},
    {'image': 'assets/museum.jpg', 'cap': '科举博物馆 · ¥49起'},
  ];

  /// 旅游面板的服务入口（四列等宽）。
  final List<Map<String, dynamic>> tourTiles = const [
    {'icon': '👥', 'title': '跟团游', 'sub': '小团更省心'},
    {'icon': '🚌', 'title': '一日游', 'sub': '周边说走就走'},
    {'icon': '🚗', 'title': '租车自驾', 'sub': '自由安排'},
    {'icon': '🎫', 'title': '亲子', 'sub': '乐园套餐'},
  ];

  /// 旅游面板：「周边游」列表。
  final List<Map<String, dynamic>> tourNearby = const [
    {
      'image': 'assets/lake.jpg',
      'title': '太湖龙之梦大马戏套餐',
      'sub': '2天1晚',
      'price': '693',
      'corner': '杭州',
    },
    {
      'image': 'assets/museum.jpg',
      'title': '游园林拙政园·寒山寺',
      'sub': '11.26 周四',
      'price': '63',
      'corner': '苏州',
    },
  ];

  /// 旅游面板：「热门路线」列表。
  final List<Map<String, dynamic>> tourRoutes = const [
    {
      'image': 'assets/poster1.jpg',
      'title': '故宫博物院·逛胡同听京剧',
      'sub': '5天4晚',
      'price': '1035',
      'corner': '北京',
    },
    {
      'image': 'assets/lake.jpg',
      'title': '奔赴帕米尔·邂逅白沙湖',
      'sub': '3天2晚',
      'price': '1001',
      'corner': '喀什',
    },
  ];

  /// 旅游面板底部的两张图卡。
  final List<Map<String, dynamic>> tourImages = const [
    {'image': 'assets/lake.jpg', 'cap': '小团游 · 美团好品'},
    {'image': 'assets/poster2.jpg', 'cap': '经典大团 · 故宫深度游'},
  ];
}
