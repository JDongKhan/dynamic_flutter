/// 闪购页 VM：每日神价 / 分类入口 / 排序筛选 / 商家（含商品）的页面数据。
///
/// 页面只负责渲染，数据集中在这里（`ChangeNotifier` + Provider）。
/// 数据项用 map 描述（与消息页 / 购物车的数据形态一致）：
/// - 颜色写 `0xAARRGGBB` 整数，View 侧 `Color(...)` 还原；
/// - 可选项缺省即不渲染（如缩略图角标 / 优惠券）。
library;

import 'package:flutter/foundation.dart';

class FlashVm extends ChangeNotifier {
  /// 每日神价：八个商品的图片与到手价。
  final List<Map<String, dynamic>> deals = const [
    {'image': 'assets/cola.jpg', 'price': '4.9'},
    {'image': 'assets/beer.jpg', 'price': '7.9'},
    {'image': 'assets/drinks_row.jpg', 'price': '16'},
    {'image': 'assets/latte.jpg', 'price': '4.9'},
    {'image': 'assets/tomato_plain.jpg', 'price': '6.9'},
    {'image': 'assets/eggs.jpg', 'price': '12.9'},
    {'image': 'assets/cherries.jpg', 'price': '29.9'},
    {'image': 'assets/skewers.jpg', 'price': '19.9'},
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
        {'image': 'assets/eggs.jpg', 'name': '散养鲜鸡蛋 30 枚', 'price': '22.9', 'oldPrice': '¥28.9'},
        {'image': 'assets/latte.jpg', 'name': '低温鲜牛奶 950ml', 'price': '15.9', 'oldPrice': '¥19.9'},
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
        {'image': 'assets/cola.jpg', 'name': '冰镇可乐 6 罐', 'price': '18.9'},
        {'image': 'assets/beer.jpg', 'name': '精酿啤酒 4 瓶', 'price': '39.9'},
      ],
    },
    {
      'thumb': 'assets/veg.jpg',
      'thumbBadge': '今日鲜',
      'brand': '美团自营',
      'brandColor': 0xFFFF6B00,
      'name': '小象超市（新街口店）',
      'delivery': '商家自配',
      'rating': '4.7分',
      'start': '起送¥19.8',
      'free': '满¥35免配送费',
      'distance': '2.2km',
      'sold': '月售6000+',
      'coupon': '¥5',
      'couponDesc': '满59可用 · 全店通用',
      'goods': [
        {'image': 'assets/grapes.jpg', 'name': '阳光玫瑰葡萄', 'price': '19.9', 'oldPrice': '¥29.9'},
        {'image': 'assets/cherries.jpg', 'name': '智利车厘子 500g', 'price': '39.9', 'oldPrice': '¥59.9'},
        {'image': 'assets/watermelon.jpg', 'name': '麒麟西瓜 1 个', 'price': '25.9', 'oldPrice': '¥32.9'},
        {'image': 'assets/veg.jpg', 'name': '有机蔬菜周卡', 'price': '29.9', 'oldPrice': '¥45.9'},
        {'image': 'assets/ribs.jpg', 'name': '原切牛肋条 500g', 'price': '48.9', 'oldPrice': '¥62.9'},
        {'image': 'assets/mandarins.jpg', 'name': '砂糖橘 1kg', 'price': '12.9', 'oldPrice': '¥18.9'},
      ],
    },
    {
      'thumb': 'assets/duck.jpg',
      'brand': '老字号',
      'brandColor': 0xFFE2371E,
      'name': '京兆刘福记（月苑店）',
      'delivery': '美团配送',
      'rating': '4.6分',
      'start': '起送¥25',
      'free': '满¥45免配送费',
      'distance': '1.1km',
      'sold': '月售2000+',
      'goods': [
        {'image': 'assets/duck.jpg', 'name': '盐水鸭 半只', 'price': '28.9'},
        {'image': 'assets/food_table.jpg', 'name': '金陵家宴 2 人餐', 'price': '138'},
        {'image': 'assets/ribs.jpg', 'name': '酱排骨 500g', 'price': '45'},
        {'image': 'assets/veg.jpg', 'name': '时蔬拼盘', 'price': '12.9'},
        {'image': 'assets/eggs.jpg', 'name': '卤蛋 6 枚', 'price': '9.9'},
        {'image': 'assets/tomato_mix.jpg', 'name': '番茄牛腩饭', 'price': '19.9'},
      ],
    },
    {
      'thumb': 'assets/beer.jpg',
      'brand': '夜猫子',
      'brandColor': 0xFF7A5B12,
      'name': '微醺精酿酒馆（1912店）',
      'delivery': '商家自配',
      'rating': '4.8分',
      'start': '起送¥30',
      'free': '满¥60免配送费',
      'distance': '2.9km',
      'sold': '月售1500+',
      'coupon': '¥8',
      'couponDesc': '满88可用 · 酒水通用',
      'goods': [
        {'image': 'assets/beer.jpg', 'name': '小麦白啤 4 瓶', 'price': '39.9', 'oldPrice': '¥59.9'},
        {'image': 'assets/cold_banner.jpg', 'name': '冰镇果啤 6 罐', 'price': '29.9', 'oldPrice': '¥45.9'},
        {'image': 'assets/skewers.jpg', 'name': '烤串拼盘', 'price': '45.9', 'oldPrice': '¥69.9'},
        {'image': 'assets/duck.jpg', 'name': '卤味下酒菜', 'price': '28.9', 'oldPrice': '¥39.9'},
        {'image': 'assets/lemons.jpg', 'name': '手打柠檬茶', 'price': '12.9', 'oldPrice': '¥18.9'},
        {'image': 'assets/cola.jpg', 'name': '无糖可乐 6 罐', 'price': '17.9', 'oldPrice': '¥23.9'},
      ],
    },
    {
      'thumb': 'assets/checkup_card.jpg',
      'brand': '健康',
      'brandColor': 0xFF2F7BFF,
      'name': '邻里大药房（锁金村店）',
      'delivery': '美团配送',
      'rating': '4.7分',
      'start': '起送¥15',
      'free': '满¥29免配送费',
      'distance': '0.7km',
      'sold': '月售5000+',
      'goods': [
        {'image': 'assets/ibuprofen.jpg', 'name': '布洛芬缓释胶囊', 'price': '12.9', 'oldPrice': '¥19.9'},
        {'image': 'assets/melatonin.jpg', 'name': '褪黑素口服液', 'price': '28.9', 'oldPrice': '¥60'},
        {'image': 'assets/checkup_card.jpg', 'name': '家庭常备药箱', 'price': '59.9', 'oldPrice': '¥99'},
        {'image': 'assets/eggs.jpg', 'name': '医用外科口罩 50 只', 'price': '15.9', 'oldPrice': '¥25.9'},
        {'image': 'assets/tomato_mix.jpg', 'name': '维生素 C 泡腾片', 'price': '19.9', 'oldPrice': '¥32'},
        {'image': 'assets/latte.jpg', 'name': '医用冷敷贴 4 片', 'price': '9.9', 'oldPrice': '¥16.9'},
      ],
    },
    {
      'thumb': 'assets/grapes.jpg',
      'brand': '水果',
      'brandColor': 0xFF0B9A58,
      'name': '鲜果时光（玄武店）',
      'delivery': '美团配送',
      'rating': '4.6分',
      'start': '起送¥18',
      'free': '满¥39免配送费',
      'distance': '1.6km',
      'sold': '月售3500+',
      'goods': [
        {'image': 'assets/strawberry_banner.jpg', 'name': '丹东草莓 500g', 'price': '45.9', 'oldPrice': '¥59.9'},
        {'image': 'assets/mandarins.jpg', 'name': '砂糖橘 1kg', 'price': '12.9', 'oldPrice': '¥18.9'},
        {'image': 'assets/bananas.jpg', 'name': '云南香蕉 1 把', 'price': '9.9', 'oldPrice': '¥13.9'},
        {'image': 'assets/pear.jpg', 'name': '砀山酥梨 2kg', 'price': '15.9', 'oldPrice': '¥22.9'},
        {'image': 'assets/lemons.jpg', 'name': '安岳黄柠檬 4 个', 'price': '7.9', 'oldPrice': '¥12.9'},
        {'image': 'assets/pineapple.jpg', 'name': '海南凤梨 1 个', 'price': '16.9', 'oldPrice': '¥24.9'},
      ],
    },
    {
      'thumb': 'assets/drinks_row.jpg',
      'brand': '便利店',
      'brandColor': 0xFFFF6B00,
      'name': '快客便利（花园路店）',
      'delivery': '美团配送',
      'rating': '4.5分',
      'start': '起送¥20',
      'free': '满¥40免配送费',
      'distance': '1.3km',
      'sold': '月售4200+',
      'coupon': '¥4',
      'couponDesc': '满39可用 · 零食饮料通用',
      'goods': [
        {'image': 'assets/cola.jpg', 'name': '可口可乐 2 瓶', 'price': '6.9', 'oldPrice': '¥9.9'},
        {'image': 'assets/lemonade.jpg', 'name': '冰鲜柠檬水', 'price': '6.9'},
        {'image': 'assets/beer.jpg', 'name': '精酿啤酒 2 瓶', 'price': '19.9', 'oldPrice': '¥29.9'},
        {'image': 'assets/burger.jpg', 'name': '香辣鸡腿堡', 'price': '12.9'},
        {'image': 'assets/duck.jpg', 'name': '烤鸭半只', 'price': '29.9'},
        {'image': 'assets/latte.jpg', 'name': '茉莉拿铁', 'price': '9.9'},
      ],
    },
  ];
}
