/// 闪购店铺页 VM：店铺信息 / 品类 / 楼层商品 / 购物车结算。
///
/// 对应 `img/1.jpg`（店铺首页）、`img/2.jpg`（商品瀑布）、`img/3.jpg`（购物车结算浮层）。
/// 页面只负责渲染；加购、开合购物车、支付都在这里改状态后 `notifyListeners()`。
/// 数据项用 map 描述：价格写 `num`（元），可选字段缺省即不渲染。
library;

import 'package:flutter/foundation.dart';

import '../base/app_navigator.dart';

class FlashStoreVm extends ChangeNotifier {
  // =========================================================================
  // 店铺头（img/1.jpg）
  // =========================================================================

  /// 店内搜索框提示。
  final String searchHint = '搜索店内商品，约8000件';

  /// 店招缩略图。
  final String shopThumb = 'assets/veg.jpg';

  /// 店招缩略图左下角角标。
  final String shopThumbBadge = '火锅季';

  /// 自营标。
  final String shopBrand = '美团自营';

  /// 店铺名（原型里被截断成「小象超市（玄…」）。
  final String shopName = '小象超市（玄武红山店）';

  /// 店招右侧的服务标签。
  final String shopNotice = '包装完好';

  /// 综合分。
  final String shopScore = '4.6';

  /// 月售。
  final String shopSold = '8000+';

  /// 配送方式。
  final String shopDelivery = '商家自配 30分钟';

  /// 店铺券：`done: true` 表示已领。
  final List<Map<String, dynamic>> coupons = const [
    {'amount': '¥5', 'desc': '无门槛', 'action': '已领', 'done': true},
    {'amount': '¥15', 'desc': '满89元可用', 'action': '领', 'done': false},
  ];

  /// 店铺新客标签。
  final String newTag = '新客立减1';

  /// 店铺页签。
  final List<String> tabs = const ['首页', '全部商品', '评价 2010'];

  /// 当前选中的页签。
  int tabIndex = 0;

  void pickTab(int index) {
    tabIndex = index;
    if (index == 1) {
      notifyListeners();
      AppNavigator.openPage(MpRoutes.flashCategory);
      return;
    }
    notifyListeners();
  }

  /// 品类入口：10 个圆形，emoji + 文案 + 底色。
  final List<Map<String, dynamic>> cats = const [
    {'emoji': '🍒', 'label': '水果果切', 'color': 0xFFFFF0F3},
    {'emoji': '🥩', 'label': '肉禽蛋', 'color': 0xFFFFF3EC},
    {'emoji': '🥬', 'label': '蔬菜豆...', 'color': 0xFFEFF8E9},
    {'emoji': '🫙', 'label': '粮油调味', 'color': 0xFFFFF7E6},
    {'emoji': '🥛', 'label': '乳品烘焙', 'color': 0xFFF4F6FF},
    {'emoji': '🐟', 'label': '海鲜水产', 'color': 0xFFEAF4FF},
    {'emoji': '🥟', 'label': '冻品面点', 'color': 0xFFFFF0E9},
    {'emoji': '🍱', 'label': '快手熟食', 'color': 0xFFFDF1E6},
    {'emoji': '🥤', 'label': '水饮茶咖', 'color': 0xFFEFF8E9},
    {'emoji': '🍶', 'label': '中外名酒', 'color': 0xFFFFEDEF},
  ];

  /// 店铺横幅（霜打菜）。
  final String bannerImage = 'assets/veg.jpg';
  final String bannerTitle = '霜打菜 分外甜';
  final String bannerSub = '淀粉冻成糖 甜进心间';

  /// 天天低价：两个商品的图与价格。
  final List<Map<String, dynamic>> deals = const [
    {'image': 'assets/pineapple.jpg', 'price': '¥18.9', 'old': '¥20.9'},
    {'image': 'assets/meat_platter.jpg', 'price': '¥39.9', 'old': '¥42.9'},
  ];

  /// 时令上新卡。
  final String seasonImage = 'assets/cherry_berry.jpg';
  final String seasonTitle = '时令上新';
  final String seasonSub = '车厘子草莓';

  /// 商品楼层（img/2.jpg）：每层一个标题 + 3 列商品网格。
  final List<Map<String, dynamic>> shelves = const [
    {
      'title': '水果肉禽',
      'items': [
        {
          'id': 'egg30',
          'image': 'assets/eggs.jpg',
          'name': '【安心蛋】保鲜鸡蛋 30枚',
          'price': 15.8,
          'old': 24.9,
          'tag': '神券',
          'spec': '30枚',
          'weight': '约1.5kg',
        },
        {
          'id': 'beefroll',
          'image': 'assets/meat_platter.jpg',
          'name': '火锅肥牛卷 300g',
          'price': 13.9,
          'old': 28.5,
          'tag': '神券',
          'spec': '300g',
          'weight': '约300g',
        },
        {
          'id': 'rib',
          'image': 'assets/ribs.jpg',
          'name': '优质冷鲜纯肋 400g',
          'price': 19.9,
          'old': 35.9,
          'tag': '神券',
          'spec': '400g',
          'weight': '约400g',
        },
        {
          'id': 'melon',
          'image': 'assets/watermelon.jpg',
          'name': '美都切半麒麟 约2.5kg',
          'price': 22.9,
          'old': 50.9,
          'tag': '神券',
          'spec': '约2.5kg',
          'weight': '约2.5kg',
        },
        {
          'id': 'porkfront',
          'image': 'assets/ribs.jpg',
          'name': '优质冷鲜猪前 500g',
          'price': 13.9,
          'old': 16.9,
          'tag': '',
          'spec': '500g',
          'weight': '约500g',
        },
        {
          'id': 'egg20',
          'image': 'assets/eggs.jpg',
          'name': '小象富硒可生 20枚',
          'price': 13.8,
          'old': 24.9,
          'tag': '神券',
          'spec': '20枚',
          'weight': '约1.0kg',
        },
        {
          'id': 'pear',
          'image': 'assets/pear.jpg',
          'name': '新鲜雪梨 2粒装',
          'price': 9.9,
          'old': 15.9,
          'tag': '神券',
          'spec': '2粒',
          'weight': '约600g',
        },
        {
          'id': 'grape',
          'image': 'assets/grapes.jpg',
          'name': '阳光玫瑰青提 500g',
          'price': 25.9,
          'old': 39.9,
          'tag': '神券',
          'spec': '500g',
          'weight': '约500g',
        },
        {
          'id': 'egg12',
          'image': 'assets/eggs.jpg',
          'name': '富硒谷物鸡蛋 12枚',
          'price': 12.8,
          'old': 19.9,
          'tag': '神券',
          'spec': '12枚',
          'weight': '约0.6kg',
        },
      ],
    },
    {
      'title': '粮油调味',
      'items': [
        {
          'id': 'tomato_mix',
          'image': 'assets/tomato_mix.jpg',
          'name': '缤纷小番茄 400g',
          'price': 17.3,
          'old': 27.0,
          'tag': '神券',
          'spec': '400g',
          'weight': '约400g',
        },
        {
          'id': 'tomato_plain',
          'image': 'assets/tomato_plain.jpg',
          'name': '千禧小番茄 500g',
          'price': 4.7,
          'old': 7.9,
          'tag': '',
          'spec': '500g',
          'weight': '约500g',
        },
        {
          'id': 'skewers',
          'image': 'assets/skewers.jpg',
          'name': '烧烤肉串 10串',
          'price': 16.8,
          'old': 28.0,
          'tag': '神券',
          'spec': '10串',
          'weight': '约350g',
        },
      ],
    },
  ];

  // =========================================================================
  // 购物车（img/3.jpg）
  // =========================================================================

  /// 收货信息（原型固定）。
  final String address = '跃新园小区-4栋 3单元306';
  final String receiver = '金东 先生 18551823061';
  final String deliveryTime = '立即送出(大约08:15送达)';
  final String deliveryMode = '商家自配';
  final String receiveSetting = '允许打电话；允许敲门/按门铃';
  final String doorTip = '若联系不上您时，可直接放家门口';

  /// 打包费 / 配送费 / 起送价。
  final double packFee = 0.5;
  final double deliveryFee = 3;
  final String startPrice = '¥19.8起送';

  /// 购物车行。
  final List<FlashCartLine> cart = [];

  /// 购物车浮层是否展开。
  bool cartOpen = false;

  /// 支付成功页用的单号。
  String orderNo = '';

  /// 已选择的「放家门口」选项。
  bool allowDoor = false;

  void toggleDoor() {
    allowDoor = !allowDoor;
    notifyListeners();
  }

  /// 购物车页首次进入时按原型（img/3.jpg）预置两行商品，避免空车。
  void seedCartIfEmpty() {
    if (cart.isNotEmpty) return;
    cart.add(FlashCartLine(image: 'assets/cherry_berry.jpg', name: '智利车厘子 3J 250g', spec: '250g/份', price: 45.79, old: 59.8, tag: '3J'));
    cart.add(FlashCartLine(image: 'assets/grapes.jpg', name: '缤纷什锦小番茄 400g', spec: '400g/份', price: 10.9, old: 11.31, checked: false));
  }

  void openCart() {
    cartOpen = true;
    notifyListeners();
  }

  void closeCart() {
    cartOpen = false;
    notifyListeners();
  }

  /// 按楼层下标 + 商品下标加购（页面不用传 map，避免闭包参数翻译丢失）。
  void addShelf(int shelfIndex, int itemIndex) {
    if (shelfIndex < 0 || shelfIndex >= shelves.length) return;
    final Map<String, dynamic> shelf = shelves[shelfIndex];
    final List<Map<String, dynamic>> items = shelf['items'];
    if (itemIndex < 0 || itemIndex >= items.length) return;
    _add(items[itemIndex]);
    notifyListeners();
  }

  /// 加购一个商品行（每次点「+」都新增一行，与原型一致）。
  void _add(Map<String, dynamic> goods) {
    final String image = '${goods['image']}';
    final String name = '${goods['name']}';
    final String spec = '${goods['spec']}';
    final num price = goods['price'];
    final num old = goods['old'];
    cart.add(FlashCartLine(image: image, name: name, spec: spec, price: price, old: old));
  }

  /// 商品件数（含数量）。
  int get qtyCount {
    int total = 0;
    for (var i = 0; i < cart.length; i++) {
      total = total + cart[i].qty;
    }
    return total;
  }

  /// 商品总价（原价合计，原型里是 ¥28.5）。
  double get goodsTotal {
    double total = 0;
    for (var i = 0; i < cart.length; i++) {
      total = total + cart[i].old * cart[i].qty;
    }
    return total;
  }

  /// 美团红包（有商品即用 5 元神券包）。
  double get redPacket => cart.isEmpty ? 0 : 5;

  /// 商家活动立减 = 商品差价合计 - 红包。
  double get promo {
    final double diff = goodsTotal - goodsNowTotal - redPacket;
    return diff < 0 ? 0 : diff;
  }

  /// 商品现价合计。
  double get goodsNowTotal {
    double total = 0;
    for (var i = 0; i < cart.length; i++) {
      total = total + cart[i].price * cart[i].qty;
    }
    return total;
  }

  /// 已优惠 = 商品差价 + 红包。
  double get savedAmount => goodsTotal - goodsNowTotal;

  /// 实付。
  double get payAmount {
    if (cart.isEmpty) return 0;
    final double total = goodsTotal + packFee + deliveryFee - promo - redPacket;
    return total < 0 ? 0 : total;
  }

  String get goodsTotalText => '¥${goodsTotal.toStringAsFixed(1)}';
  String get promoText => '-¥${promo.toStringAsFixed(1)}';
  String get redPacketText => '-¥${redPacket.toStringAsFixed(0)}';
  String get packFeeText => '¥${packFee.toStringAsFixed(1)}';
  String get deliveryFeeText => '¥${deliveryFee.toStringAsFixed(1)}';
  String get payAmountText => '¥${payAmount.toStringAsFixed(1)}';
  String get savedText => '¥${savedAmount.toStringAsFixed(1)}';

  // =========================================================================
  // 分类商品列表（img/2.jpg）
  // =========================================================================

  /// 顶部圆形品类条。
  final List<MarketCat> marketCats = [
    MarketCat(emoji: '🍒', label: '水果鲜花'),
    MarketCat(emoji: '🥬', label: '蔬菜豆制品'),
    MarketCat(emoji: '🥩', label: '肉禽蛋'),
    MarketCat(emoji: '🐟', label: '海鲜水产'),
    MarketCat(emoji: '🥛', label: '乳品烘焙'),
    MarketCat(emoji: '🍱', label: '熟食快餐'),
  ];

  /// 左侧竖导航。
  final List<String> marketNav = const [
    '时令推荐',
    '会员折扣',
    '鲜花绿植',
    '车厘子/草莓',
    '柑/桔/橙/柚',
    '蓝莓/奇异果',
    '苹果/梨/蕉',
    '果切',
    '严选',
    '葡提/小番茄',
    '榴莲/热带果',
    '柿子/枣/李',
    '西瓜/蜜瓜',
    '进口水果',
  ];

  /// 左侧竖导航选中下标。
  int marketNavIndex = 0;

  /// 筛选胶囊。
  final List<String> marketChips = const ['全部', '省心价', '小象独家', '地标认证'];

  /// 筛选胶囊选中下标（-1 表示没选）。
  int marketChip = 0;

  /// 排序：0 综合 / 1 销量 / 2 折扣 / 3 价格。
  int marketSort = 0;

  /// 分类页 banner。
  final String marketBanner = 'assets/strawberry_banner.jpg';

  /// 分类页搜索提示。
  final String marketHint = '实现榴莲自由啦!';

  /// 分类页商品。
  final List<MarketItem> marketItems = [
    MarketItem(image: 'assets/cherry_berry.jpg', name: '【空运尝鲜】智利车厘子4J 250g', sub: '超大果径｜南半球直采', price: 59.8, old: 79.8, badge: '4J', tag: '严选', hot: '', notes: const ['时令']),
    MarketItem(image: 'assets/cherry_berry.jpg', name: '【空运尝鲜】智利车厘子3J 250g', sub: '果大过瘾｜南半球直采', price: 45.79, old: 59.9, badge: '3J', tag: '时令', hot: '2万人好评', notes: const ['秒杀价']),
    MarketItem(image: 'assets/cherry_berry.jpg', name: '丹东99红颜草莓300g（单果15g起）', sub: '地标｜298项检测｜蜜蜂授粉', price: 29.89, old: 39.9, badge: '草莓季', tag: '时令', hot: '5万人好评', notes: const ['38%人回购', '榜单 时令上新榜第1名']),
    MarketItem(image: 'assets/mandarins.jpg', name: '临海蜜橘950g(果径50mm起)', sub: '地标｜仅售11-12月｜千年特产', price: 9.9, old: 11.5, badge: '蜜橘', tag: '地标', hot: '', notes: const []),
  ];

  void pickMarketNav(int i) {
    marketNavIndex = i;
    notifyListeners();
  }

  void pickMarketChip(int i) {
    marketChip = i;
    notifyListeners();
  }

  void pickMarketSort(int i) {
    marketSort = i;
    notifyListeners();
  }

  void openCategory() {
    AppNavigator.openPage(MpRoutes.flashCategory);
  }

  void openCartPage() {
    AppNavigator.openPage(MpRoutes.flashCart);
  }

  /// 分类页「抢」→ 加进同一个购物车。
  void addMarketItem(int i) {
    final MarketItem it = marketItems[i];
    cart.add(FlashCartLine(image: it.image, name: it.name, spec: '1份', price: it.price, old: it.old));
    AppNavigator.toast('已加入购物车');
    notifyListeners();
  }

  /// 店铺页「全部商品」页签 / 品类格 → 分类列表页。
  void goCategory() {
    AppNavigator.openPage(MpRoutes.flashCategory);
  }

  // =========================================================================
  // 购物车页（img/3.jpg）
  // =========================================================================

  /// 全场换购商品。
  final List<SwapItem> swapItems = [
    SwapItem(image: 'assets/lemons.jpg', price: 9.9, old: 12.9, discount: '7.7折'),
    SwapItem(image: 'assets/bananas.jpg', price: 8.2, old: 8.8, discount: '9.3折'),
    SwapItem(image: 'assets/watermelon.jpg', price: 25.9, old: 29.9, discount: '8.7折'),
    SwapItem(image: 'assets/cherry_berry.jpg', price: 18.9, old: 21.9, discount: '8.6折'),
    SwapItem(image: 'assets/mandarins.jpg', price: 10.9, old: 11.9, discount: '9.2折'),
  ];

  /// 满赠门槛与差额（原型文案）。
  final String giftTip = '满199/269元可选赠品(赠完即止)，还差153.21元，可获得满199元的赠品';
  final String giftName = '小象 × 它基金联名粘毛器1+3组合(180张)';
  final String giftGap = '还差153.21元可选赠品';

  /// 购物车行勾选总价。
  num get checkedTotal {
    num total = 0;
    for (var i = 0; i < cart.length; i++) {
      if (cart[i].checked) {
        total = total + cart[i].price * cart[i].qty;
      }
    }
    return total;
  }

  /// 打包费（原型 ¥46.29 = ¥45.79 + ¥0.5）。
  num get cartPackFee => cart.isEmpty ? 0 : 0.5;

  num get cartPayTotal => checkedTotal + cartPackFee;

  String get cartPayText => '¥${cartPayTotal.toStringAsFixed(2)}';

  int get checkedCount {
    int total = 0;
    for (var i = 0; i < cart.length; i++) {
      if (cart[i].checked) {
        total = total + 1;
      }
    }
    return total;
  }

  String get checkedCountText => '$checkedCount';

  bool get allChecked {
    if (cart.isEmpty) return false;
    for (var i = 0; i < cart.length; i++) {
      if (!cart[i].checked) return false;
    }
    return true;
  }

  void toggleLine(int i) {
    cart[i].checked = !cart[i].checked;
    notifyListeners();
  }

  void incLine(int i) {
    final FlashCartLine old = cart[i];
    cart[i] = FlashCartLine(image: old.image, name: old.name, spec: old.spec, price: old.price, old: old.old, qty: old.qty + 1, checked: old.checked);
    notifyListeners();
  }

  void decLine(int i) {
    final FlashCartLine old = cart[i];
    if (old.qty <= 1) return;
    cart[i] = FlashCartLine(image: old.image, name: old.name, spec: old.spec, price: old.price, old: old.old, qty: old.qty - 1, checked: old.checked);
    notifyListeners();
  }

  void toggleAll() {
    final bool next = !allChecked;
    for (var i = 0; i < cart.length; i++) {
      cart[i].checked = next;
    }
    notifyListeners();
  }

  /// 结算 → 支付成功页。
  void cartSettle() {
    if (checkedTotal <= 0) {
      AppNavigator.toast('请先勾选要结算的商品');
      return;
    }
    orderNo = 'SG2611280002';
    notifyListeners();
    AppNavigator.openPage(MpRoutes.flashDone);
  }

  /// 极速支付 → 支付成功页。
  void payFlash() {
    orderNo = 'SG2611280001';
    cartOpen = false;
    notifyListeners();
    AppNavigator.openPage(MpRoutes.flashDone);
  }
}

/// 购物车里的一个商品行。
/// 分类页顶部圆形品类。
class MarketCat {
  MarketCat({required this.emoji, required this.label});

  final String emoji;
  final String label;
}

class FlashCartLine {
  FlashCartLine({required this.image, required this.name, required this.spec, required this.price, required this.old, this.qty = 1, this.checked = true, this.tag = ''});

  /// 商品图角标（如「3J」「4J」），空串表示不显示。
  final String tag;
  final String image;
  final String name;
  final String spec;
  final num price;
  final num old;
  final int qty;

  /// 购物车页是否勾选（img/3.jpg 的行首绿勾）。
  bool checked;
}

/// 小象超市分类列表（img/2.jpg）的一个商品。
class MarketItem {
  MarketItem({required this.image, required this.name, required this.sub, required this.price, required this.old, required this.badge, required this.tag, required this.hot, required this.notes});

  final String image;
  final String name;
  final String sub;
  final num price;
  final num old;
  final String badge;
  final String tag;
  final String hot;
  final List<String> notes;
}

/// 购物车页（img/3.jpg）全场换购的一个商品。
class SwapItem {
  SwapItem({required this.image, required this.price, required this.old, required this.discount});

  final String image;
  final num price;
  final num old;
  final String discount;
}

/// 闪购店铺页 / 结算浮层 / 支付成功页共用的状态（同一模块只求值一次）。
class FlashStore {
  const FlashStore._();

  static final FlashStoreVm vm = FlashStoreVm();
}
