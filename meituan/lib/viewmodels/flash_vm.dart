/// 闪购页 VM：每日神价 / 分类入口 / 排序筛选 / 商家（含商品）的页面数据。
///
/// 页面只负责渲染，数据集中在这里（`ChangeNotifier` + Provider）。
/// 数据项用 map 描述（与消息页 / 购物车的数据形态一致）：
/// - 颜色写 `0xAARRGGBB` 整数，View 侧 `Color(...)` 还原；
/// - 可选项缺省即不渲染（如缩略图角标 / 优惠券）。
library;

import 'package:flutter/foundation.dart';

class FlashVm extends ChangeNotifier {
  /// 每日神价：四个商品的图片与到手价。
  final List<Map<String, dynamic>> deals = const [
    {'image': 'assets/cola.jpg', 'price': '4.9'},
    {'image': 'assets/beer.jpg', 'price': '7.9'},
    {'image': 'assets/drinks_row.jpg', 'price': '16'},
    {'image': 'assets/latte.jpg', 'price': '4.9'},
  ];

  /// 六个分类入口（圆形色底 + emoji）。
  final List<Map<String, dynamic>> cats = const [
    {'emoji': '⭐', 'label': '附近商家', 'color': 0xFFFFF3D6},
    {'emoji': '🏪', 'label': '超市便利', 'color': 0xFFE8F4FF},
    {'emoji': '🥬', 'label': '蔬菜水果', 'color': 0xFFE9F8E8},
    {'emoji': '🍷', 'label': '名酒精酿', 'color': 0xFFFFEDE6},
    {'emoji': '📱', 'label': '手机家电', 'color': 0xFFF0E9FF},
    {'emoji': '💄', 'label': '美妆个护', 'color': 0xFFFFE9F3},
  ];

  /// 排序筛选条（`active: true` 为当前选中项）。
  final List<Map<String, dynamic>> filters = const [
    {'label': '综合排序', 'active': false},
    {'label': '神券商家', 'active': true},
    {'label': '15分钟达', 'active': false},
    {'label': '免配送费', 'active': false},
    {'label': '⚙', 'active': false},
  ];

  /// 闪购商家卡片（含商品列表）。
  ///
  /// 可选项 `thumbBadge` / `coupon` / `couponDesc` 缺省即不渲染。
  final List<Map<String, dynamic>> stores = const [
    {
      'thumb': 'assets/veg.jpg',
      'thumbBadge': '火锅季',
      'brand': '美团自营',
      'brandColor': 0xFFFF6B00,
      'name': '小象超市（玄武红山店）',
      'delivery': '商家自配',
      'rating': '4.6分',
      'start': '起送¥19.8',
      'free': '满¥35免配送费',
      'distance': '3.0km',
      'sold': '月售8000+',
      'coupon': '¥6',
      'couponDesc': '满79可用 · 全店通用',
      'goods': [
        {'image': 'assets/meat_platter.jpg', 'name': '原切牛肉卷', 'price': '48.9', 'oldPrice': '¥68'},
        {'image': 'assets/tomato_mix.jpg', 'name': '缤纷小番茄 400g', 'price': '17.31', 'oldPrice': '¥27'},
        {'image': 'assets/tomato_plain.jpg', 'name': '千禧小番茄 500g', 'price': '4.69', 'oldPrice': '¥7.9'},
        {'image': 'assets/skewers.jpg', 'name': '烧烤肉串', 'price': '16.8', 'oldPrice': '¥28'},
      ],
    },
    {
      'thumb': 'assets/burger.jpg',
      'brand': '品牌',
      'brandColor': 0xFF2F7BFF,
      'name': '好想来品牌零食（花园路店）',
      'delivery': '美团配送',
      'rating': '4.4分',
      'start': '起送¥20',
      'free': '满¥20免配送费',
      'distance': '1.8km',
      'sold': '月售3000+',
      'goods': [
        {'image': 'assets/lemonade.jpg', 'name': '冰鲜柠檬水', 'price': '6.9'},
        {'image': 'assets/burger.jpg', 'name': '香辣鸡腿堡', 'price': '12.9'},
        {'image': 'assets/duck.jpg', 'name': '烤鸭半只', 'price': '29.9'},
        {'image': 'assets/latte.jpg', 'name': '茉莉拿铁', 'price': '9.9'},
      ],
    },
  ];
}
