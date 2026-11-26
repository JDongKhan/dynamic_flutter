/// 外卖页 VM：金刚区 / 双卡商品 / 底部导航的页面数据。
///
/// 数据项用 map 描述（与首页 / 购物车的数据形态一致）：
/// - 颜色写 `0xAARRGGBB` 整数，View 侧 `Color(...)` 还原；
/// - `free` 缺省即不渲染「免配送费」标签。
library;

import 'package:flutter/foundation.dart';

class WaimaiVm extends ChangeNotifier {
  /// 金刚区十项：emoji + 名称 + 渐变两色。
  final List<Map<String, dynamic>> cats = const [
    {'emoji': '🍜', 'label': '美食', 'c1': 0xFFFFE9C9, 'c2': 0xFFFFD08A},
    {'emoji': '🧋', 'label': '甜点饮品', 'c1': 0xFFFFE4EF, 'c2': 0xFFFFC0D8},
    {'emoji': '🏪', 'label': '超市便利', 'c1': 0xFFE6F2FF, 'c2': 0xFFBBD8FF},
    {'emoji': '🍎', 'label': '蔬菜水果', 'c1': 0xFFE6F8E7, 'c2': 0xFFB7E8BA},
    {'emoji': '💊', 'label': '看病买药', 'c1': 0xFFFFF4D6, 'c2': 0xFFFFDD8A},
    {'emoji': '🍚', 'label': '晚餐', 'c1': 0xFFEEE7FF, 'c2': 0xFFCFC3FF},
    {'emoji': '🍱', 'label': '拼好饭', 'c1': 0xFFFFEFE3, 'c2': 0xFFFFC9A8},
    {'emoji': '🪙', 'label': '天天津贴', 'c1': 0xFFFFE7E5, 'c2': 0xFFFFBDB8},
    {'emoji': '🏃', 'label': '跑腿', 'c1': 0xFFFFECF4, 'c2': 0xFFFFC2DA},
    {'emoji': '💐', 'label': '浪漫鲜花', 'c1': 0xFFFFE8F3, 'c2': 0xFFFFC0DC},
  ];

  /// 双卡：每张卡带标题 / 副标题 / 两个商品。
  final List<Map<String, dynamic>> cards = const [
    {
      'title': '晚餐一口价',
      'sub': '0元起送',
      'items': [
        {
          'image': 'assets/latte.jpg',
          'free': true,
          'name': '瑞幸咖啡',
          'desc': '茉莉花香拿铁',
          'price': '12.9',
          'note': '到手价',
        },
        {
          'image': 'assets/skewers.jpg',
          'free': true,
          'name': '阿杜烧烤-龙',
          'desc': '招牌神串串桶-单',
          'price': '26.9',
          'note': '到手价',
        },
      ],
    },
    {
      'title': '神券手',
      'sub': '品质精选省心价',
      'items': [
        {
          'image': 'assets/skewers.jpg',
          'name': '蒙卡尔烧烤店',
          'desc': '5串羊肉串+5',
          'price': '25',
          'note': '低至5.8折',
        },
        {
          'image': 'assets/skewers.jpg',
          'name': '徐人徐味',
          'desc': '5串现烤肉筋+',
          'price': '19.9',
          'note': '买贵必赔',
        },
      ],
    },
  ];

  /// 底部导航文案（形如「🥡|外卖」）。
  final List<String> subNav = const ['🥡|外卖', '🎟️|神券', '📋|订单', '🙂|我的'];
}
