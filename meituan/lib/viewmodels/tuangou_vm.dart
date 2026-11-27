/// 团购流程的共享 VM + 五屏页面各自的路由动作。
///
/// **页面拆分**（每屏一个 `@PatchEntry` 页面，路由跳转，不再单页切 step）：
///   列表 `/tuangou` → 详情 `/tuangou/detail` → 确认订单 `/tuangou/order`
///   → 收银台 `/tuangou/pay` → 支付成功 `/tuangou/done`。
/// 五个页面共用 [TuangouStore.vm]（与外卖流程同款）：页面只负责渲染，
/// 选中商品 / 数量 / 支付方式等状态都在这里。
///
/// 数据来自 assets：
/// - `assets/api/tuangou/feed.json`：特价团 / 分类 / 筛选条 / 商品列表；
/// - `assets/api/tuangou/detail.json`：按商品 id 索引的详情（门店 / 拼团 / 下单）。
library;

import 'package:flutter/foundation.dart';

import '../base/api_client.dart';
import '../base/app_navigator.dart';

class TuangouVm extends ChangeNotifier {
  dynamic feed;
  dynamic detailDoc;

  bool failed = false;

  /// 当前商品 id / 详情。
  String dealId = '';
  dynamic detail;

  /// 购买数量（1~5）、是否加购锅底、是否走拼团价。
  int qty = 1;
  bool comboAdded = false;
  bool groupMode = false;

  /// 收银台选中的支付方式。
  String payId = 'wechat';

  /// 列表页交互状态：选中的分类 / 筛选条 / 收藏。
  int catIndex = 0;
  int chipIndex = 0;
  bool favorited = false;

  bool get ready => feed != null && detailDoc != null;

  dynamic get specials => feed == null ? null : feed['specials'];

  dynamic get cats => feed == null ? null : feed['cats'];

  /// 筛选条文案：JSON 解出来是 `List<dynamic>`，这里显式转成 `List<String>`
  /// （`MpChipRow` 的形参是 `List<String>`，原生下不能直接吃 JSON 列表）。
  List<String> get chips {
    final List<String> out = [];
    if (feed == null) return out;
    final dynamic raw = feed['chips'];
    if (raw == null) return out;
    for (var i = 0; i < raw.length; i++) {
      final dynamic item = raw[i];
      out.add('$item');
    }
    return out;
  }

  dynamic get deals => feed == null ? null : feed['deals'];

  dynamic get details => detailDoc == null ? null : detailDoc['items'];

  // ---------------------------------------------------------------- 列表交互

  void selectCat(int index) {
    catIndex = index;
    notifyListeners();
  }

  void selectChip(int index) {
    chipIndex = index;
    notifyListeners();
  }

  /// 打开商品详情：选中商品 → 重置数量 / 加购 / 拼团状态 → push 详情页。
  void openDeal(String id) {
    final dynamic all = details;
    if (all == null) return;
    final dynamic item = all[id];
    if (item == null) return;
    dealId = id;
    detail = item;
    qty = 1;
    comboAdded = false;
    groupMode = false;
    favorited = false;
    notifyListeners();
    AppNavigator.openPage(MpRoutes.tuangouDetail);
  }

  // ---------------------------------------------------------------- 详情数据

  String get hero => detail == null ? '' : '${detail['hero']}';

  String get title => detail == null ? '' : '${detail['title']}';

  String get tag => detail == null ? '' : '${detail['tag']}';

  String get sold => detail == null ? '' : '${detail['sold']}';

  String get discount => detail == null ? '' : '${detail['discount']}';

  dynamic get service => detail == null ? null : detail['service'];

  dynamic get store => detail == null ? null : detail['store'];

  dynamic get recommend => detail == null ? null : detail['order']['recommend'];

  String get saveText => detail == null ? '' : '${detail['order']['save']}';

  String get expireTip => detail == null ? '' : '${detail['order']['tip']}';

  // ---------------------------------------------------------------- 金额计算

  num get unitPrice {
    if (detail == null) return 0;
    return groupMode ? detail['groupPrice'] : detail['price'];
  }

  num get unitOrigin {
    if (detail == null) return 0;
    return detail['oldPrice'];
  }

  num get unitGroupPrice {
    if (detail == null) return 0;
    return detail['groupPrice'];
  }

  num get comboPrice {
    final dynamic r = recommend;
    return r == null ? 0 : r['price'];
  }

  num get comboOrigin {
    final dynamic r = recommend;
    return r == null ? 0 : r['oldPrice'];
  }

  num get goodsOriginTotal =>
      detail == null ? 0 : unitOrigin * qty + (comboAdded ? comboOrigin : 0);

  num get payableTotal =>
      detail == null ? 0 : unitPrice * qty + (comboAdded ? comboPrice : 0);

  num get savedTotal => goodsOriginTotal - payableTotal;

  /// 金额展示：整数不带小数，非整数保留两位（55.30 → 55.3）。
  String money(num value) {
    final String s = value.toStringAsFixed(2);
    if (s.endsWith('.00')) return s.substring(0, s.length - 3);
    if (s.endsWith('0')) return s.substring(0, s.length - 1);
    return s;
  }

  String get priceText => money(unitPrice);

  String get originText => money(unitOrigin);

  String get groupPriceText => money(unitGroupPrice);

  String get goodsOriginText => money(goodsOriginTotal);

  String get payableText => money(payableTotal);

  String get savedText => money(savedTotal);

  String get comboPriceText => money(comboPrice);

  String get comboOriginText => money(comboOrigin);

  String get payTitle {
    if (payId == 'wechat') return '微信支付';
    if (payId == 'alipay') return '支付宝';
    return '美团余额';
  }

  // ---------------------------------------------------------------- 详情页动作

  void changeQty(int delta) {
    final int next = qty + delta;
    if (next < 1 || next > 5) return;
    qty = next;
    notifyListeners();
  }

  /// 「2 人拼团」：按拼团价 → push 确认订单。
  void joinGroup() {
    groupMode = true;
    notifyListeners();
    AppNavigator.openPage(MpRoutes.tuangouOrder);
  }

  /// 「直接购买」：按原价 → push 确认订单。
  void buyNow() {
    groupMode = false;
    notifyListeners();
    AppNavigator.openPage(MpRoutes.tuangouOrder);
  }

  void toggleCombo() {
    comboAdded = !comboAdded;
    notifyListeners();
  }

  Future<void> tapFavorite() async {
    favorited = !favorited;
    notifyListeners();
    final String message = favorited ? '已收藏该团购' : '已取消收藏';
    await AppNavigator.toast(message);
  }

  Future<void> tapShare() async {
    await AppNavigator.toast('分享链接已复制，快发给好友一起拼团');
  }

  Future<void> tapStore() async {
    await AppNavigator.toast('门店详情即将上线，当前套餐 4 家门店通用');
  }

  Future<void> tapRules() async {
    final List<String> steps = ['下单支付', '邀请新用户拼团', '人满成团'];
    final int? pick = await AppNavigator.showOptionSheet('拼团规则', steps);
    if (pick == null) return;
    final String label = steps[pick];
    await AppNavigator.toast('当前步骤：$label');
  }

  Future<void> tapValidity() async {
    await AppNavigator.toast('周一至周日可用，节假日以门店营业情况为准');
  }

  // ---------------------------------------------------------------- 订单 / 支付

  /// 确认订单 → push 收银台。
  void submitOrder() {
    AppNavigator.openPage(MpRoutes.tuangouPay);
  }

  void selectPay(String id) {
    payId = id;
    notifyListeners();
  }

  /// 支付成功 → push 券码页。
  void pay() {
    AppNavigator.openPage(MpRoutes.tuangouDone);
  }

  Future<void> tapRights() async {
    await AppNavigator.toast('评价可得最高 100 积分，投保结果以核销门店为准');
  }

  Future<void> tapMoreCombo() async {
    await AppNavigator.toast('暂无更多搭配，先去逛逛特价团');
  }

  // ---------------------------------------------------------------- 成功页 / 列表

  Future<void> viewOrder() async {
    await AppNavigator.toast('券码已放入「订单」，到店出示即可核销');
  }

  Future<void> copyVoucher() async {
    await AppNavigator.toast('券码已复制：$voucherCode');
  }

  /// 返回上一页（详情 / 订单 / 收银台共用）。
  void goBack() {
    AppNavigator.back();
  }

  /// 返回团购首页：关掉详情 / 订单 / 收银台 / 成功页，回到列表。
  void backToList() {
    qty = 1;
    comboAdded = false;
    groupMode = false;
    notifyListeners();
    AppNavigator.backTo(MpRoutes.tuangou);
  }

  // ---------------------------------------------------------------- 列表按钮

  Future<void> tapAddress() async {
    await AppNavigator.toast('当前收货地址：跃新园小区（点击地址选择可切换）');
  }

  Future<void> tapSearch() async {
    final List<String> keys = ['自助餐', '火锅', '烧烤', '奶茶咖啡'];
    final int? pick = await AppNavigator.showOptionSheet('搜索团购', keys);
    if (pick == null) return;
    final String label = keys[pick];
    await AppNavigator.toast('搜索：$label');
  }

  Future<void> tapOrder() async {
    await AppNavigator.toast('暂无团购订单，先逛逛特价团吧');
  }

  Future<void> tapMore() async {
    await AppNavigator.toast('已加载全部特价团');
  }

  /// 券码（演示用固定值）。
  String get voucherCode => '8823 4567 1209';

  Future<void> load() async {
    final dynamic f = await MpApi.get('assets/api/tuangou/feed.json');
    final dynamic d = await MpApi.get('assets/api/tuangou/detail.json');
    feed = f;
    detailDoc = d;
    failed = f == null || d == null;
    notifyListeners();
  }
}

/// 团购五屏共享的 VM 单例（模块只求值一次）。
class TuangouStore {
  const TuangouStore._();

  static final TuangouVm vm = TuangouVm()..load();
}
