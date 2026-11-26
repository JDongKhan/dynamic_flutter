/// 团购页 VM：特价团 / 分类金刚区 / 筛选条 / 团购商品的页面数据。
///
/// 数据项用 map 描述（与首页 / 购物车的数据形态一致）：
/// - 颜色写 `0xAARRGGBB` 整数，View 侧 `Color(...)` 还原；
/// - 可选项缺省即不渲染（如特价团商品角标）。
library;

import 'package:flutter/foundation.dart';

class TuangouVm extends ChangeNotifier {
  /// 特价团商品：首行四等分。
  final List<Map<String, dynamic>> specials = const [
    {
      'image': 'assets/burger.jpg',
      'shop': '麦当劳',
      'desc': '【升级加薯】随心配1',
      'price': '13',
      'tag': '已抢52%',
      'corner': '特色堡4选1',
    },
    {
      'image': 'assets/burger.jpg',
      'shop': '塔斯汀中国汉堡',
      'desc': '【爆款汉堡】单堡4',
      'price': '7',
      'tag': '5.6折',
      'corner': '特色堡4选1',
    },
    {
      'image': 'assets/lemonade.jpg',
      'shop': '蜜雪冰城',
      'desc': '满杯百香果',
      'price': '6',
      'tag': '8.8折',
    },
    {
      'image': 'assets/meat_platter.jpg',
      'shop': '锅圈食汇火锅',
      'desc': '8选3火锅丸子',
      'price': '9',
      'tag': '6.6折',
      'corner': '送3盒丸子',
    },
  ];

  /// 分类金刚区：emoji + 名称 + 渐变两色。
  final List<Map<String, dynamic>> cats = const [
    {'emoji': '🔥', 'label': '推荐', 'c1': 0xFFFFE9C9, 'c2': 0xFFFFD08A},
    {'emoji': '🍽️', 'label': '美食', 'c1': 0xFFFFE6D5, 'c2': 0xFFFFC39E},
    {'emoji': '🎡', 'label': '休闲玩乐', 'c1': 0xFFF3E9FF, 'c2': 0xFFD6C2FF},
    {'emoji': '💇', 'label': '丽人美发', 'c1': 0xFFFFE4F0, 'c2': 0xFFFFBFD9},
    {'emoji': '💆', 'label': '按摩足疗', 'c1': 0xFFFFE9F6, 'c2': 0xFFFFC0E2},
    {'emoji': '🧋', 'label': '奶茶咖啡', 'c1': 0xFFE8F5E6, 'c2': 0xFFC3E8BE},
  ];

  /// 筛选条文案。
  final List<String> chips = const ['附近', '排序', '1km内', '神券膨胀', '上新推荐', '高'];

  /// 团购商品卡片。
  final List<Map<String, dynamic>> deals = const [
    {
      'image': 'assets/buffet.jpg',
      'title': '欢乐牧场主题自助料理【江苏六店|单人畅吃】原切牛肉 + 烤生...',
      'sub': '热卖1万+ | 含推荐菜红虾、烤生蚝',
      'rating': '4.8分',
      'shop': '山西路烤肉自助好评第1名',
      'distance': '5.7km',
      'price': '71',
      'discount': '5.6折',
      'oldPrice': '¥128',
    },
    {
      'image': 'assets/meat_platter.jpg',
      'title': '邱翠花·自助火锅【惠锅限量】单人牛肉无限续自助火锅',
      'sub': '热卖1万+ | 含推荐菜雪花上脑、极上脆骨',
      'rating': '4.4分',
      'shop': '南京万寿店',
      'distance': '4.2km',
      'price': '57.62',
      'discount': '2.1折',
      'oldPrice': '¥276',
    },
    {
      'image': 'assets/buffet.jpg',
      'title': '欢乐牧场主题自助料理【双人畅吃】原切牛肉 + 烤生蚝 + 牛排',
      'sub': '热卖1万+ | 含推荐菜红虾、烤生蚝',
      'rating': '4.8分',
      'shop': '山西路烤肉自助好评第1名',
      'distance': '5.7km',
      'price': '149',
      'discount': '5.9折',
      'oldPrice': '¥256',
    },
  ];
}
