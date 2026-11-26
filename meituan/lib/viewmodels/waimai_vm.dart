/// 外卖页 VM：收货地址 + 楼层数据 + 点单全流程状态。
///
/// 外卖模块是一条完整的下单链路：**外卖首页（选店）→ 店铺点菜（加购物车）
/// → 确认订单 → 收银台支付 → 支付成功**。所有步骤的状态都收敛在这里：
///
/// - [step] 决定当前渲染哪一屏（首页 / 店铺 / 订单 / 支付 / 完成）；
/// - [store] 是当前店铺的菜单（来自 `assets/api/waimai/store.json` 的某个 menu）；
/// - [lines] 是购物车（同菜品 + 同规格合并成一行），费用由 [payable] 等 getter 实时算；
/// - 规格弹层（[sheetOpen]）、购物车面板（[cartOpen]）、餐具 / 送达地点 / 准时宝 /
///   支付方式等都是页面状态，全部在内存里改，改完 `notifyListeners` 让 View 重算。
///
/// 数据来自 asset（经 `MpApi` 通道，原生 / JS 共用），因此是普通对象，View 侧
/// 可直接 `data['字段']` 取用；选中地址走宿主的地址弹层路由。
library;

import 'package:flutter/foundation.dart';

import '../base/api_client.dart';
import '../base/app_navigator.dart';

/// 购物车中的一行：同一菜品 + 同一规格合并。
class WaimaiCartLine {
  WaimaiCartLine({
    required this.key,
    required this.dishId,
    required this.name,
    required this.image,
    required this.spec,
    required this.price,
    required this.origin,
    this.count = 1,
  });

  /// 合并键：`<菜品 id>#<规格下标>`（无规格为 -1）。
  final String key;
  final String dishId;
  final String name;
  final String image;
  final String spec;

  /// 实际单价（神券价）与划线原价。
  final num price;
  final num origin;

  int count;
}

class WaimaiVm extends ChangeNotifier {
  // =========================================================================
  // 外卖首页：收货地址 + 楼层数据
  // =========================================================================

  /// `assets/api/waimai/address.json`（地址列表 + 默认选中）。
  dynamic address;

  /// `assets/api/waimai/floors.json` 的 `floors` 数组。
  dynamic floors;

  /// 与 [floors] 一一对应的楼层数据（楼层没有 `file` 时为 null）。
  final List<dynamic> floorData = [];

  bool failed = false;

  /// 首页楼层是否已发起加载（共享实例保证只拉一次）。
  bool loading = false;

  /// 当前收货地址下标。
  int addressIndex = 0;

  bool get ready => address != null && floors != null;

  dynamic get addresses => address['addresses'];

  String get addressName => '${addresses[addressIndex]['name']}';

  String get addressDetail => '${addresses[addressIndex]['detail']}';

  String get addressContact => '${addresses[addressIndex]['contact']}';

  String get addressPhone => '${addresses[addressIndex]['phone']}';

  /// 底部导航文案（形如「🥡|外卖」），属于页面固定框架，不进楼层。
  final List<String> subNav = const ['🥡|外卖', '🎟️|神券', '📋|订单', '🙂|我的'];

  Future<void> load() async {
    if (loading) return;
    loading = true;
    final dynamic a = await MpApi.get('assets/api/waimai/address.json');
    final dynamic f = await MpApi.get('assets/api/waimai/floors.json');
    address = a;
    floors = f == null ? null : f['floors'];
    addressIndex = a == null ? 0 : a['selected'];
    floorData.clear();
    if (floors != null) {
      for (var i = 0; i < floors.length; i++) {
        final dynamic def = floors[i];
        final dynamic file = def['file'];
        dynamic data;
        if (file != null) {
          data = await MpApi.get(file);
        }
        floorData.add(data);
      }
    }
    failed = a == null || f == null;
    loading = false;
    notifyListeners();
  }

  /// 打开地址弹层（独立 JS 页），回传选中下标。
  Future<void> openAddressSheet() async {
    final picked = await AppNavigator.openAddressSheet(addresses, addressIndex);
    if (picked == null) return;
    addressIndex = picked;
    notifyListeners();
  }

  // =========================================================================
  // 全流程状态机
  // =========================================================================

  /// `assets/api/waimai/store.json`（按 menu id 取店铺菜单）。
  dynamic storeDoc;

  /// `assets/api/waimai/pay.json`（收银台支付方式）。
  dynamic payDoc;

  /// 当前店铺菜单（store.json `menus` 里的一个）。
  dynamic store;

  /// 当前被点选的商家卡片（店名 / 评分 / 门店图等都来自它）。
  dynamic merchant;

  /// 当前分类下要展示的菜品（`推荐` 取 `rec` 菜品，其余按 `cat` 过滤）。
  final List<dynamic> visibleDishes = [];

  int shopCat = 0;

  /// 0 外卖配送 / 1 到店自取。
  int deliveryMode = 0;

  void setDeliveryMode(int mode) {
    deliveryMode = mode;
    notifyListeners();
  }

  // —— 规格弹层 ——
  bool sheetOpen = false;
  dynamic sheetDish;
  int sheetSpec = 0;
  int sheetCount = 1;

  // —— 购物车 ——
  final List<WaimaiCartLine> lines = [];
  bool cartOpen = false;

  // —— 确认订单 ——
  /// 联系不上放指定地点：0 家门口 / 1 门把手 / 2 单元楼。
  int placeChoice = 0;
  final List<String> placeOptions = const ['家门口', '门把手', '单元楼'];

  /// 餐具份数文案。
  String condiment = '请选择';
  final List<String> condimentOptions = const ['不需要餐具', '1份餐具', '2份餐具', '3份餐具'];

  /// 0 立即配送 / 1 1对1急送 / 2 预约配送。
  int deliveryOption = 0;
  bool onTime = false; // 准时宝

  // —— 收银台 ——
  String payId = 'monthly';
  bool paid = false;

  /// 支付完成后清空购物车，金额先快照下来给成功页展示。
  String paidAmount = '0.00';
  String paidSaved = '0.00';

  // =========================================================================
  // 选店
  // =========================================================================

  String get storeName => merchant == null ? '' : '${merchant['name']}';

  String get storeLogo =>
      merchant == null ? 'assets/duck.jpg' : '${merchant['image']}';

  String get storeRating => merchant == null ? '' : '${merchant['rating']}';

  String get storeSales => merchant == null ? '' : '${merchant['sales']}';

  String get storeTime => merchant == null ? '' : '${merchant['time']}';

  String get storeDistance => merchant == null ? '' : '${merchant['distance']}';

  String get storeDelivery => merchant == null ? '' : '${merchant['delivery']}';

  String get storeNotice => store == null ? '' : '${store['notice']}';

  dynamic get storeCoupons => store == null ? null : store['coupons'];

  dynamic get storePromos => store == null ? null : store['promos'];

  dynamic get storeCategories => store == null ? null : store['categories'];

  String get eta => store == null ? '' : '${store['eta']}';

  String get avgEta => store == null ? '' : '${store['avgEta']}';

  num get minFee => merchant == null ? 0 : merchant['minFee'];

  /// 进入某家店：加载菜单、清空购物车、切到店铺点菜页。
  Future<void> openStore(dynamic item) async {
    merchant = item;
    storeDoc ??= await MpApi.get('assets/api/waimai/store.json');
    payDoc ??= await MpApi.get('assets/api/waimai/pay.json');
    store = null;
    if (storeDoc != null) {
      final dynamic menus = storeDoc['menus'];
      final dynamic byMenu = menus['${item['menu']}'];
      store = byMenu ?? menus['lucai'];
    }
    shopCat = 0;
    lines.clear();
    cartOpen = false;
    sheetOpen = false;
    sheetDish = null;
    condiment = '请选择';
    placeChoice = 0;
    deliveryOption = 0;
    onTime = false;
    paid = false;
    _rebuildDishes();
    notifyListeners();
    AppNavigator.openPage(MpRoutes.waimaiShop);
  }

  void selectCat(int index) {
    shopCat = index;
    _rebuildDishes();
    notifyListeners();
  }

  void _rebuildDishes() {
    visibleDishes.clear();
    if (store == null) return;
    final dynamic cats = store['categories'];
    final dynamic dishes = store['dishes'];
    final String catId = '${cats[shopCat]['id']}';
    for (var i = 0; i < dishes.length; i++) {
      final dynamic dish = dishes[i];
      if (catId == 'rec') {
        if (dish['rec'] == true) visibleDishes.add(dish);
      } else if ('${dish['cat']}' == catId) {
        visibleDishes.add(dish);
      }
    }
  }

  // =========================================================================
  // 规格弹层 + 加购物车
  // =========================================================================

  void openSheet(dynamic dish) {
    sheetDish = dish;
    sheetSpec = 0;
    sheetCount = 1;
    sheetOpen = true;
    notifyListeners();
  }

  void closeSheet() {
    sheetOpen = false;
    notifyListeners();
  }

  void pickSpec(int index) {
    sheetSpec = index;
    notifyListeners();
  }

  void changeSheetCount(int delta) {
    final int next = sheetCount + delta;
    if (next < 1) return;
    sheetCount = next;
    notifyListeners();
  }

  num get sheetPrice {
    if (sheetDish == null) return 0;
    final dynamic specs = sheetDish['specs'];
    if (specs != null) return specs[sheetSpec]['price'];
    return sheetDish['price'];
  }

  num get sheetOrigin {
    if (sheetDish == null) return 0;
    final dynamic specs = sheetDish['specs'];
    if (specs != null) return specs[sheetSpec]['origin'];
    return sheetDish['origin'];
  }

  String get sheetTitle => sheetDish == null ? '' : '${sheetDish['name']}';

  dynamic get sheetCombo => sheetDish == null ? null : sheetDish['combo'];

  dynamic get sheetSpecs => sheetDish == null ? null : sheetDish['specs'];

  /// 弹层底部「加入购物车」：按当前规格 / 份数入车并关闭弹层。
  void confirmSheet() {
    if (sheetDish == null) return;
    final dynamic specs = sheetDish['specs'];
    String specText = '';
    if (specs != null) {
      specText = '${specs[sheetSpec]['name']}';
    } else {
      final dynamic combo = sheetDish['combo'];
      if (combo != null) specText = '套餐 · 含${combo.length}件';
    }
    _put(
      '${sheetDish['id']}#$sheetSpec',
      '${sheetDish['id']}',
      '${sheetDish['name']}',
      '${sheetDish['image']}',
      specText,
      sheetPrice,
      sheetOrigin,
      sheetCount,
    );
    sheetOpen = false;
    cartOpen = true;
    notifyListeners();
  }

  /// 无规格菜品：右下角「+」直接加一份。
  void addDish(dynamic dish) {
    _put(
      '${dish['id']}#-1',
      '${dish['id']}',
      '${dish['name']}',
      '${dish['image']}',
      '',
      dish['price'],
      dish['origin'],
      1,
    );
    cartOpen = true;
    notifyListeners();
  }

  void _put(
    String key,
    String dishId,
    String name,
    String image,
    String spec,
    num price,
    num origin,
    int count,
  ) {
    int found = -1;
    for (var i = 0; i < lines.length; i++) {
      if (lines[i].key == key) found = i;
    }
    if (found >= 0) {
      lines[found].count = lines[found].count + count;
      return;
    }
    lines.add(
      WaimaiCartLine(
        key: key,
        dishId: dishId,
        name: name,
        image: image,
        spec: spec,
        price: price,
        origin: origin,
        count: count,
      ),
    );
  }

  /// 某个菜品已加入的份数（菜品卡右下角显示小气泡）。
  int countOf(String dishId) {
    int n = 0;
    for (var i = 0; i < lines.length; i++) {
      if (lines[i].dishId == dishId) n = n + lines[i].count;
    }
    return n;
  }

  void toggleCart() {
    cartOpen = !cartOpen;
    notifyListeners();
  }

  void changeLine(int index, int delta) {
    final int next = lines[index].count + delta;
    if (next <= 0) {
      lines.removeAt(index);
      if (lines.isEmpty) cartOpen = false;
    } else {
      lines[index].count = next;
    }
    notifyListeners();
  }

  void clearCart() {
    lines.clear();
    cartOpen = false;
    notifyListeners();
  }

  int get cartCount {
    int n = 0;
    for (var i = 0; i < lines.length; i++) {
      n = n + lines[i].count;
    }
    return n;
  }

  num get cartTotal {
    num sum = 0;
    for (var i = 0; i < lines.length; i++) {
      sum = sum + lines[i].price * lines[i].count;
    }
    return sum;
  }

  num get cartOrigin {
    num sum = 0;
    for (var i = 0; i < lines.length; i++) {
      sum = sum + lines[i].origin * lines[i].count;
    }
    return sum;
  }

  String get cartTotalText => cartTotal.toStringAsFixed(2);

  bool get canOrder => cartTotal >= minFee;

  String get gapText => '还差 ¥${(minFee - cartTotal).toStringAsFixed(1)} 起送';

  // =========================================================================
  // 确认订单：费用计算
  // =========================================================================

  num get goodsTotal => cartTotal;

  num get goodsOrigin => cartOrigin;

  /// 商品自身的优惠（神券价 vs 划线原价）。
  num get dishCut => goodsOrigin - goodsTotal;

  num get packFee =>
      (deliveryMode == 1 || store == null) ? 0 : store['packFee'];

  bool get freeDelivery => merchant != null && merchant['free'] == true;

  num get deliveryOrigin =>
      (deliveryMode == 1 || store == null) ? 0 : store['deliveryFee'];

  num get deliveryFee => freeDelivery ? 0 : deliveryOrigin;

  num get redCut {
    if (payDoc == null || goodsTotal <= 0) return 0;
    final dynamic rp = payDoc['redPacket'];
    return rp == null ? 0 : rp['amount'];
  }

  num get onTimeFee => onTime ? 0.73 : 0;

  /// 当前支付方式的立减。
  num get payCut {
    if (payDoc == null) return 0;
    final dynamic groups = payDoc['groups'];
    for (var g = 0; g < groups.length; g++) {
      final dynamic rows = groups[g]['rows'];
      for (var r = 0; r < rows.length; r++) {
        if ('${rows[r]['id']}' == payId) return rows[r]['cut'];
      }
    }
    return 0;
  }

  num get payable {
    num value =
        goodsTotal + packFee + deliveryFee + onTimeFee - redCut - payCut;
    if (value < 0) value = 0;
    return value;
  }

  /// 券前金额：菜品立省 / 红包 / 支付立减 / 免配送都还没减的合计。
  num get payBefore => goodsOrigin + packFee + deliveryOrigin + onTimeFee;

  num get saved =>
      dishCut + redCut + payCut + (freeDelivery ? deliveryOrigin : 0);

  String get goodsTotalText => goodsTotal.toStringAsFixed(2);

  String get goodsOriginText => goodsOrigin.toStringAsFixed(2);

  String get packFeeText => packFee.toStringAsFixed(2);

  String get deliveryFeeText => deliveryOrigin.toStringAsFixed(2);

  String get redCutText => redCut.toStringAsFixed(2);

  String get onTimeFeeText => onTimeFee.toStringAsFixed(2);

  String get payableText => payable.toStringAsFixed(2);

  String get savedText => saved.toStringAsFixed(2);

  String get payBeforeText => payBefore.toStringAsFixed(2);

  String get payCutText => payCut.toStringAsFixed(2);

  String get orderNo => 'MT20261126200188';

  // =========================================================================
  // 各屏动作
  // =========================================================================

  void selectPlace(int index) {
    placeChoice = index;
    notifyListeners();
  }

  Future<void> chooseCondiment() async {
    final picked = await AppNavigator.showOptionSheet('餐具份数', condimentOptions);
    if (picked == null) return;
    condiment = condimentOptions[picked];
    notifyListeners();
  }

  void selectDeliveryOption(int index) {
    deliveryOption = index;
    notifyListeners();
  }

  void toggleOnTime() {
    onTime = !onTime;
    notifyListeners();
  }

  Future<void> goOrder() async {
    if (!canOrder) {
      await AppNavigator.toast(gapText);
      return;
    }
    cartOpen = false;
    sheetOpen = false;
    notifyListeners();
    AppNavigator.openPage(MpRoutes.waimaiOrder);
  }

  void goPay() {
    AppNavigator.openPage(MpRoutes.waimaiPay);
  }

  void selectPay(String id) {
    payId = id;
    notifyListeners();
  }

  void pay() {
    paidAmount = payableText;
    paidSaved = savedText;
    paid = true;
    lines.clear();
    cartOpen = false;
    notifyListeners();
    AppNavigator.openPage(MpRoutes.waimaiDone);
  }

  /// 成功页「返回首页」：清购物车并 pop 回外卖首页（`/waimai`）。
  void backHome() {
    lines.clear();
    cartOpen = false;
    sheetOpen = false;
    notifyListeners();
    AppNavigator.backTo(MpRoutes.waimai);
  }

  /// 成功页「查看订单」：只在原型里给个提示，不新增订单路由。
  Future<void> viewOrder() async {
    await AppNavigator.toast('订单已提交，可在「订单」里查看配送进度');
  }

  /// 购物车 / 订单页 / 收银台共用的支付方式分组数据。
  dynamic get payGroups => payDoc == null ? null : payDoc['groups'];

  dynamic get payRights => payDoc == null ? null : payDoc['rights'];

  /// 当前支付方式的展示名。
  String get payTitle {
    if (payDoc == null) return '';
    final dynamic groups = payDoc['groups'];
    for (var g = 0; g < groups.length; g++) {
      final dynamic rows = groups[g]['rows'];
      for (var r = 0; r < rows.length; r++) {
        if ('${rows[r]['id']}' == payId) return '${rows[r]['title']}';
      }
    }
    return '';
  }
}

/// 外卖全流程（首页 / 点菜 / 确认订单 / 收银台 / 成功）共用的下单状态。
///
/// 五个页面是五个独立路由、独立 JS 产物，但拿到的是**同一个 [WaimaiVm]**：
/// JS 侧同一模块只求值一次（`G.__modules` 全局表），所以选中的店铺、购物车、
/// 送达方式、支付方式都天然跨页面保留；路由只是换一屏渲染。
class WaimaiStore {
  const WaimaiStore._();

  /// 首次被任一外卖页面访问时（模块只求值一次）就拉取首页数据。
  static final WaimaiVm vm = WaimaiVm()..load();
}
