// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/viewmodels/goods_vm.dart 自动生成
// 重新生成：dart run build_runner build

import { AppNavigator } from '../base/app_navigator.js';
import { CartStore } from 'cart_vm.js';
import { ChangeNotifier } from '../../flutter.js';

// 模型 GoodsVm
export class GoodsVm extends ChangeNotifier {
  constructor(args) {
    super(args);
    this.title = "";
    this.image = "assets/food_table.jpg";
    this.tag = "团购";
    this.desc = "";
    this.store = "美团优选（月苑店）";
    this.price = 0;
    this.spec = 0;
    this.added = false;
  }
  get ready() {
    return (this.title !== "");
  }
  get priceText() {
    if ((this.price <= 0)) {
      return "到店专享";
    }
    if ((__mod(this.price, 1) === 0)) {
      return "¥" + this.price;
    }
    return "¥" + this.price.toStringAsFixed(1);
  }
  get specLabel() {
    return ((this.spec === 0) ? "单人餐" : "双人餐");
  }
  select(t, img, tg, d, s, p) {
    this.title = t;
    this.image = ((img === "") ? "assets/food_table.jpg" : img);
    this.tag = ((tg === "") ? "团购" : tg);
    this.desc = d;
    this.store = ((s === "") ? "美团优选（月苑店）" : s);
    this.price = p;
    this.spec = 0;
    this.added = false;
    this.notifyListeners();
  }
  open(t, img, tg, d, s, p) {
    this.select(t, img, tg, d, s, p);
    AppNavigator.openPage("/goods");
  }
  selectSpec(index) {
    this.spec = index;
    this.notifyListeners();
  }
  addToCart() {
    this._add();
  }
  async _add() {
    const ok = await CartStore.vm.addGoods({ "name": this.title, "desc": this.desc, "image": this.image, "price": ((this.price <= 0) ? 0 : this.price) });
    this.added = ok;
    this.notifyListeners();
    AppNavigator.toast((ok ? "已加入购物车" : "购物车还没加载好，稍后再试"));
  }
}

// 模型 GoodsStore
export class GoodsStore {
  constructor() {
  }
  // 命名构造 GoodsStore._
  static _(args) {
    const __o = new GoodsStore(args);
    return __o;
  }
}
GoodsStore.vm = new GoodsVm();

