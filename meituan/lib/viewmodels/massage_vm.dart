import 'package:flutter/foundation.dart';

import '../base/app_navigator.dart';

/// 按摩足疗店铺列表里的一家店。
class MassageShop {
  MassageShop({required this.name, required this.score, required this.reviews, required this.cover, required this.cat, required this.price, required this.distance, required this.tags, required this.quote});

  final String name;
  final String score;
  final String reviews;
  final String cover;
  final String cat;
  final num price;
  final String distance;
  final List<String> tags;
  final String quote;
}

/// 团购里的一个套餐。
class MassageDeal {
  MassageDeal({required this.title, required this.duration, required this.part, required this.price, required this.old, required this.sold, required this.discount});

  final String title;
  final String duration;
  final String part;
  final num price;
  final num old;
  final String sold;
  final String discount;
}

/// 按摩足疗（`/massage` 店铺列表 → `/massage/store` 店铺详情 → `/massage/done`）。
class MassageVm extends ChangeNotifier {
  /// 店铺列表（原型只给了店铺详情，列表页按同一风格补充）。
  final List<MassageShop> shops = [
    MassageShop(
      name: '他秘·泰式抓筋 Spa(新街口店)',
      score: '3.6',
      reviews: '32条评价',
      cover: 'assets/spa_room.jpg',
      cat: '精油SPA',
      price: 89.4,
      distance: '9.0km',
      tags: const ['免费停车', '有淋浴房', '可开发票'],
      quote: '他秘 只做专业养护',
    ),
    MassageShop(
      name: '愈·古法推拿足疗(珠江路店)',
      score: '4.8',
      reviews: '1268条评价',
      cover: 'assets/spa_group.jpg',
      cat: '推拿/按摩',
      price: 68.0,
      distance: '3.2km',
      tags: const ['免费停车', '中式推拿'],
      quote: '老师傅手法 · 一次到位',
    ),
    MassageShop(
      name: '轻享·采耳SPA(夫子庙店)',
      score: '4.7',
      reviews: '860条评价',
      cover: 'assets/spa_room.jpg',
      cat: '采耳',
      price: 45.0,
      distance: '5.4km',
      tags: const ['有淋浴房', '情侣房'],
      quote: '安静环境 · 一耳轻松',
    ),
  ];

  /// 店铺列表选中下标。
  int shopIndex = 0;

  /// 详情页页签：0 团购 / 1 评价 / 2 更多推荐。
  int tab = 0;

  /// 团购筛选：0 全部 / 1 神券 / 2 推拿/按摩 / 3 SPA / 4 采耳。
  int chip = 0;
  final List<String> chips = const ['全部', '神券', '推拿/按摩', 'SPA', '采耳'];

  /// 详情页团购套餐。
  final List<MassageDeal> deals = [
    MassageDeal(title: '愈丨男士深层舒缓精油30分钟 SPA', duration: '30分钟', part: '全身', price: 89.4, old: 298, sold: '年售32', discount: '3折'),
    MassageDeal(title: '惠丨额外时间增加30分钟(不可单独使用)', duration: '30分钟', part: '腹部', price: 45.0, old: 99, sold: '年售1', discount: '4.5折'),
    MassageDeal(title: '舒丨中式肩颈推拿 60分钟', duration: '60分钟', part: '肩颈', price: 68.0, old: 168, sold: '年售58', discount: '4折'),
  ];

  /// 订单号。
  String orderNo = '';

  /// 当前店铺。
  MassageShop get shop => shops[shopIndex];

  /// 店铺详情头部信息。
  final String brandLine = '他秘 只做专业养护';
  final String servedTip = '人均累计服务客户超10000+';
  final String openHours = '营业中 08:00-24:00';
  final String rooms = '共4个房间';
  final String park = '免费停车';
  final String shower = '有淋浴房';
  final String address = '朝天宫街道阳光大厦1202';
  final String drive = '距您驾车9.0公里 需26分钟，公交40分钟';
  final String groupTitle = '精油SPA30分钟';
  final String groupQuote = '“服务很棒,技师手法到位”';
  final String groupCount = '可选2个团购';
  final String groupPriceText = '¥89.4起';
  final String groupSold = '年售33';

  String get shopPriceText => '¥${shop.price.toStringAsFixed(1)}起';

  void openShop(int i) {
    shopIndex = i;
    tab = 0;
    chip = 0;
    AppNavigator.openPage(MpRoutes.massageStore);
  }

  void pickTab(int i) {
    tab = i;
    notifyListeners();
  }

  void pickChip(int i) {
    chip = i;
    notifyListeners();
  }

  /// 抢购 → 购买成功页。
  void buy(int i) {
    orderNo = 'ZL2611280001';
    notifyListeners();
    AppNavigator.openPage(MpRoutes.massageDone);
  }

  String get dealPriceText => '¥${deals[0].price.toStringAsFixed(1)}';
  String get dealOldText => '¥${deals[0].old.toStringAsFixed(0)}';
}

/// 单例（列表页 / 详情页 / 成功页共享）。
class MassageStore {
  const MassageStore._();

  static final MassageVm vm = MassageVm();
}
