// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/viewmodels/tuangou_vm.dart 自动生成
// 重新生成：dart run build_runner build

import { AppNavigator } from '../base/app_navigator.js';
import { MpRoutes } from '../base/app_navigator.js';
import { MpApi } from '../base/api_client.js';
import { ChangeNotifier } from '../../flutter.js';

// 模型 TuangouVm
export class TuangouVm extends ChangeNotifier {
  constructor(args) {
    super(args);
    this.feed = null;
    this.detailDoc = null;
    this.failed = false;
    this.dealId = "";
    this.detail = null;
    this.qty = 1;
    this.comboAdded = false;
    this.groupMode = false;
    this.payId = "wechat";
    this.catIndex = 0;
    this.chipIndex = 0;
    this.favorited = false;
  }
  get ready() {
    return ((__nn(this.feed) != null) && (__nn(this.detailDoc) != null));
  }
  get specials() {
    return ((__nn(this.feed) == null) ? null : this.feed["specials"]);
  }
  get cats() {
    return ((__nn(this.feed) == null) ? null : this.feed["cats"]);
  }
  get chips() {
    const out = [];
    if ((__nn(this.feed) == null)) {
      return out;
    }
    const raw = this.feed["chips"];
    if ((__nn(raw) == null)) {
      return out;
    }
    for (let i = 0; (i < raw.length); (i++)) {
      const item = raw[i];
      out.add("" + item);
    }
    return out;
  }
  get deals() {
    return ((__nn(this.feed) == null) ? null : this.feed["deals"]);
  }
  get details() {
    return ((__nn(this.detailDoc) == null) ? null : this.detailDoc["items"]);
  }
  selectCat(index) {
    this.catIndex = index;
    this.notifyListeners();
  }
  selectChip(index) {
    this.chipIndex = index;
    this.notifyListeners();
  }
  openDeal(id) {
    const all = this.details;
    if ((__nn(all) == null)) {
      return;
    }
    const item = all[id];
    if ((__nn(item) == null)) {
      return;
    }
    this.dealId = id;
    this.detail = item;
    this.qty = 1;
    this.comboAdded = false;
    this.groupMode = false;
    this.favorited = false;
    this.notifyListeners();
    AppNavigator.openPage(MpRoutes.tuangouDetail);
  }
  get hero() {
    return ((__nn(this.detail) == null) ? "" : "" + this.detail["hero"]);
  }
  get title() {
    return ((__nn(this.detail) == null) ? "" : "" + this.detail["title"]);
  }
  get tag() {
    return ((__nn(this.detail) == null) ? "" : "" + this.detail["tag"]);
  }
  get sold() {
    return ((__nn(this.detail) == null) ? "" : "" + this.detail["sold"]);
  }
  get discount() {
    return ((__nn(this.detail) == null) ? "" : "" + this.detail["discount"]);
  }
  get service() {
    return ((__nn(this.detail) == null) ? null : this.detail["service"]);
  }
  get store() {
    return ((__nn(this.detail) == null) ? null : this.detail["store"]);
  }
  get recommend() {
    return ((__nn(this.detail) == null) ? null : this.detail["order"]["recommend"]);
  }
  get saveText() {
    return ((__nn(this.detail) == null) ? "" : "" + this.detail["order"]["save"]);
  }
  get expireTip() {
    return ((__nn(this.detail) == null) ? "" : "" + this.detail["order"]["tip"]);
  }
  get unitPrice() {
    if ((__nn(this.detail) == null)) {
      return 0;
    }
    return (this.groupMode ? this.detail["groupPrice"] : this.detail["price"]);
  }
  get unitOrigin() {
    if ((__nn(this.detail) == null)) {
      return 0;
    }
    return this.detail["oldPrice"];
  }
  get unitGroupPrice() {
    if ((__nn(this.detail) == null)) {
      return 0;
    }
    return this.detail["groupPrice"];
  }
  get comboPrice() {
    const r = this.recommend;
    return ((__nn(r) == null) ? 0 : r["price"]);
  }
  get comboOrigin() {
    const r = this.recommend;
    return ((__nn(r) == null) ? 0 : r["oldPrice"]);
  }
  get goodsOriginTotal() {
    return ((__nn(this.detail) == null) ? 0 : ((this.unitOrigin * this.qty) + ((this.comboAdded ? this.comboOrigin : 0))));
  }
  get payableTotal() {
    return ((__nn(this.detail) == null) ? 0 : ((this.unitPrice * this.qty) + ((this.comboAdded ? this.comboPrice : 0))));
  }
  get savedTotal() {
    return (this.goodsOriginTotal - this.payableTotal);
  }
  money(value) {
    const s = value.toStringAsFixed(2);
    if (s.endsWith(".00")) {
      return s.substring(0, (s.length - 3));
    }
    if (s.endsWith("0")) {
      return s.substring(0, (s.length - 1));
    }
    return s;
  }
  get priceText() {
    return this.money(this.unitPrice);
  }
  get originText() {
    return this.money(this.unitOrigin);
  }
  get groupPriceText() {
    return this.money(this.unitGroupPrice);
  }
  get goodsOriginText() {
    return this.money(this.goodsOriginTotal);
  }
  get payableText() {
    return this.money(this.payableTotal);
  }
  get savedText() {
    return this.money(this.savedTotal);
  }
  get comboPriceText() {
    return this.money(this.comboPrice);
  }
  get comboOriginText() {
    return this.money(this.comboOrigin);
  }
  get payTitle() {
    if ((this.payId === "wechat")) {
      return "微信支付";
    }
    if ((this.payId === "alipay")) {
      return "支付宝";
    }
    return "美团余额";
  }
  changeQty(delta) {
    const next = (this.qty + delta);
    if (((next < 1) || (next > 5))) {
      return;
    }
    this.qty = next;
    this.notifyListeners();
  }
  joinGroup() {
    this.groupMode = true;
    this.notifyListeners();
    AppNavigator.openPage(MpRoutes.tuangouOrder);
  }
  buyNow() {
    this.groupMode = false;
    this.notifyListeners();
    AppNavigator.openPage(MpRoutes.tuangouOrder);
  }
  toggleCombo() {
    this.comboAdded = (!this.comboAdded);
    this.notifyListeners();
  }
  async tapFavorite() {
    this.favorited = (!this.favorited);
    this.notifyListeners();
    const message = (this.favorited ? "已收藏该团购" : "已取消收藏");
    await AppNavigator.toast(message);
  }
  async tapShare() {
    await AppNavigator.toast("分享链接已复制，快发给好友一起拼团");
  }
  async tapStore() {
    await AppNavigator.toast("门店详情即将上线，当前套餐 4 家门店通用");
  }
  async tapRules() {
    const steps = ["下单支付", "邀请新用户拼团", "人满成团"];
    const pick = await AppNavigator.showOptionSheet("拼团规则", steps);
    if ((__nn(pick) == null)) {
      return;
    }
    const label = steps[pick];
    await AppNavigator.toast("当前步骤：" + label);
  }
  async tapValidity() {
    await AppNavigator.toast("周一至周日可用，节假日以门店营业情况为准");
  }
  submitOrder() {
    AppNavigator.openPage(MpRoutes.tuangouPay);
  }
  selectPay(id) {
    this.payId = id;
    this.notifyListeners();
  }
  pay() {
    AppNavigator.openPage(MpRoutes.tuangouDone);
  }
  async tapRights() {
    await AppNavigator.toast("评价可得最高 100 积分，投保结果以核销门店为准");
  }
  async tapMoreCombo() {
    await AppNavigator.toast("暂无更多搭配，先去逛逛特价团");
  }
  async viewOrder() {
    await AppNavigator.toast("券码已放入「订单」，到店出示即可核销");
  }
  async copyVoucher() {
    await AppNavigator.toast("券码已复制：" + this.voucherCode);
  }
  goBack() {
    AppNavigator.back();
  }
  backToList() {
    this.qty = 1;
    this.comboAdded = false;
    this.groupMode = false;
    this.notifyListeners();
    AppNavigator.backTo(MpRoutes.tuangou);
  }
  async tapAddress() {
    await AppNavigator.toast("当前收货地址：跃新园小区（点击地址选择可切换）");
  }
  async tapSearch() {
    const keys = ["自助餐", "火锅", "烧烤", "奶茶咖啡"];
    const pick = await AppNavigator.showOptionSheet("搜索团购", keys);
    if ((__nn(pick) == null)) {
      return;
    }
    const label = keys[pick];
    await AppNavigator.toast("搜索：" + label);
  }
  async tapOrder() {
    await AppNavigator.toast("暂无团购订单，先逛逛特价团吧");
  }
  async tapMore() {
    await AppNavigator.toast("已加载全部特价团");
  }
  get voucherCode() {
    return "8823 4567 1209";
  }
  async load() {
    const f = await MpApi.get("assets/api/tuangou/feed.json");
    const d = await MpApi.get("assets/api/tuangou/detail.json");
    this.feed = f;
    this.detailDoc = d;
    this.failed = ((__nn(f) == null) || (__nn(d) == null));
    this.notifyListeners();
  }
}

// 模型 TuangouStore
export class TuangouStore {
  constructor() {
  }
  // 命名构造 TuangouStore._
  static _(args) {
    const __o = new TuangouStore(args);
    return __o;
  }
}
TuangouStore.vm = (() => { const _t = new TuangouVm(); _t.load(); return _t; })();

