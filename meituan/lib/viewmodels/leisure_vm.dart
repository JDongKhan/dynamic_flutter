/// 休闲玩乐页 VM：分类宫格 / 筛选条 / 商家列表 / 底部导航的页面数据。
///
/// 页面只负责渲染，数据集中在这里（`ChangeNotifier` + Provider）。
/// 数据项用 map 描述：
/// - 颜色写 `0xAARRGGBB` 整数，View 侧 `Color(...)` 还原；
/// - 可选字段缺省即不渲染。
library;

import 'package:flutter/foundation.dart';

class LeisureVm extends ChangeNotifier {
  /// 底部二级导航项，形如「🎡|休闲玩乐」。
  final List<String> navItems = const [
    '🎡|休闲玩乐',
    '🎟️|优惠',
    '✦|小团',
    '📍|附近活动',
    '📋|订单',
  ];

  /// 当前选中项。
  final int navActive = 0;

  /// 顶部标题 / 定位 / 搜索框提示 / 搜索按钮文案 / 头图。
  final Map<String, dynamic> header = const {
    'title': '休闲玩乐',
    'location': '📍 跃新园小区',
    'hintIcon': '🔥',
    'hint': '密室主题榜全新发布',
    'search': '搜索',
    'image': 'assets/escape.jpg',
  };

  /// 分类宫格：10 个分类，按 5 个一行排 2 行。
  final List<Map<String, dynamic>> cats = const [
    {'emoji': '👍', 'label': '推荐'},
    {'emoji': '💆', 'label': '按摩足疗'},
    {'emoji': '🛁', 'label': '洗浴汗蒸'},
    {'emoji': '🎤', 'label': 'KTV'},
    {'emoji': '💻', 'label': '网吧电竞'},
    {'emoji': '🎬', 'label': '私人影院'},
    {'emoji': '🎱', 'label': '台球馆'},
    {'emoji': '🃏', 'label': '棋牌室'},
    {'emoji': '🧩', 'label': '组局活动'},
    {'emoji': '🎭', 'label': '演出赛事'},
  ];

  /// 横向分类筛选条（首个为选中态）。
  final List<Map<String, dynamic>> filters = const [
    {'text': '全部', 'active': true},
    {'text': '推拿养生', 'active': false},
    {'text': 'SPA', 'active': false},
    {'text': '休闲足浴', 'active': false},
  ];

  /// 排序 / 筛选一行文案，后两项为强调色。
  final List<Map<String, dynamic>> sorts = const [
    {'text': '附近', 'color': 0xFF555555},
    {'text': '智能排序', 'color': 0xFF555555},
    {'text': '筛选', 'color': 0xFF555555},
    {'text': '🕐 1小时内可订', 'color': 0xFFFF6B2C},
    {'text': '神券', 'color': 0xFFFF6B2C},
  ];

  /// 商家列表，每家带两个团购套餐。
  final List<Map<String, dynamic>> stores = const [
    {
      'image': 'assets/spa.jpg',
      'name': '洛尘轩轻奢SPA养生',
      'rating': '3.4分',
      'sold': '400+人消费',
      'tags': ['精油SPA', '珠江路沿线'],
      'distance': '直线 5.2km',
      'deals': [
        {'price': '215', 'discount': '6.6折', 'old': '¥329', 'desc': '【手艺绽放】镇店团队'},
        {'price': '194', 'discount': '4.9折', 'old': '¥399', 'desc': '【即刻预约】过程很放松'},
      ],
    },
    {
      'image': 'assets/spa.jpg',
      'name': '凯康盲人推拿',
      'rating': '暂无星级',
      'sold': '3人消费',
      'tags': ['推拿养生', '鼓楼区'],
      'distance': '直线 4.2km',
      'deals': [
        {'price': '14.9', 'discount': '2.8折', 'old': '¥53.6', 'desc': '除湿拔罐 15 分钟'},
        {'price': '23.8', 'discount': '4.2折', 'old': '¥58', 'desc': '全身任选刮痧 | 祛湿刮痧'},
      ],
    },
  ];
}
