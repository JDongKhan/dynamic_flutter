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
    {
      'image': 'assets/spa_group.jpg',
      'name': '汤山温泉度假酒店',
      'rating': '4.8分',
      'sold': '2000+人消费',
      'tags': ['温泉', '含浴巾'],
      'distance': '直线 12.6km',
      'deals': [
        {'price': '168', 'discount': '6.2折', 'old': '¥268', 'desc': '室内外汤池一日票'},
        {'price': '328', 'discount': '5.8折', 'old': '¥566', 'desc': '双人温泉 + 自助晚餐'},
      ],
    },
    {
      'image': 'assets/escape.jpg',
      'name': '迷雾剧场·沉浸式密室',
      'rating': '4.7分',
      'sold': '1200+人消费',
      'tags': ['密室', '多人本'],
      'distance': '直线 2.1km',
      'deals': [
        {'price': '98', 'discount': '5.9折', 'old': '¥166', 'desc': '《雾港》4 人通票'},
        {'price': '188', 'discount': '6.4折', 'old': '¥294', 'desc': '《长安》6 人沉浸本'},
      ],
    },
    {
      'image': 'assets/poster_scary.jpg',
      'name': '天黑请闭眼剧本杀',
      'rating': '4.6分',
      'sold': '860+人消费',
      'tags': ['剧本杀', '可拼场'],
      'distance': '直线 1.8km',
      'deals': [
        {'price': '68', 'discount': '6.1折', 'old': '¥112', 'desc': '单人拼场体验票'},
        {'price': '238', 'discount': '5.7折', 'old': '¥418', 'desc': '6 人整场包间券'},
      ],
    },
    {
      'image': 'assets/poster1.jpg',
      'name': '光影私人影院',
      'rating': '4.5分',
      'sold': '320+人消费',
      'tags': ['私人影院', '可带零食'],
      'distance': '直线 3.4km',
      'deals': [
        {'price': '79', 'discount': '4.9折', 'old': '¥162', 'desc': '2 小时双人包厢'},
        {'price': '128', 'discount': '5.3折', 'old': '¥242', 'desc': '3 小时家庭包厢 + 小食'},
      ],
    },
    {
      'image': 'assets/beer.jpg',
      'name': '微醺精酿小酒馆',
      'rating': '4.7分',
      'sold': '560+人消费',
      'tags': ['精酿', '夜生活'],
      'distance': '直线 2.6km',
      'deals': [
        {'price': '88', 'discount': '5.5折', 'old': '¥160', 'desc': '双人精酿 4 杯 + 小吃'},
        {'price': '158', 'discount': '6.2折', 'old': '¥255', 'desc': '四人欢聚酒水套餐'},
      ],
    },
    {
      'image': 'assets/poster2.jpg',
      'name': '麦乐迪 KTV（玄武店）',
      'rating': '4.4分',
      'sold': '900+人消费',
      'tags': ['KTV', '免预约'],
      'distance': '直线 3.9km',
      'deals': [
        {'price': '168', 'discount': '5.8折', 'old': '¥290', 'desc': '中包欢唱 3 小时'},
        {'price': '288', 'discount': '6.2折', 'old': '¥465', 'desc': '大包欢唱 4 小时 + 果盘'},
      ],
    },
  ];
}
