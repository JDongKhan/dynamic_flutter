// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/viewmodels/cart_vm.dart 自动生成
// 重新生成：dart run build_runner build

import { MpApi } from '../base/api_client.js';
import { AppNavigator } from '../base/app_navigator.js';
import { MpRoutes } from '../base/app_navigator.js';
import { ChangeNotifier } from '../../flutter.js';

// 模型 CartVm
export class CartVm extends ChangeNotifier {
  constructor(args) {
    super(args);
    this.data = null;
    this.failed = false;
    this.chip = 0;
    this.addressName = "李女士";
    this.addressPhone = "138****8899";
    this.addressLabel = "家";
    this.addressDetail = "南京市玄武区锁金村 4 号 3 栋 502 室";
    this.deliveryMode = 0;
    this.couponCut = 5;
    this.packFee = 2;
    this.couponName = "小象超市满 30 减 5";
    this.remark = "";
    this.payMethod = 0;
    this.orderNo = "";
    this.paid = false;
    this.paidAmount = 0;
    this.paidQty = 0;
    this._orderSeq = 0;
  }
  dispose() {

  }
  get ready() {
    return (__nn(this.data) != null);
  }
  get stores() {
    return this.data["stores"];
  }
  get lineCount() {
    let n = 0;
    for (let i = 0; (i < this.stores.length); (i++)) {
      const lines = this.stores[i]["lines"];
      for (let j = 0; (j < lines.length); (j++)) {
        n = (n + 1);
      }
    }
    return n;
  }
  get checkedCount() {
    let n = 0;
    for (let i = 0; (i < this.stores.length); (i++)) {
      const lines = this.stores[i]["lines"];
      for (let j = 0; (j < lines.length); (j++)) {
        if ((lines[j]["checked"] === true)) {
          n = (n + 1);
        }
      }
    }
    return n;
  }
  get allChecked() {
    let all = true;
    for (let i = 0; (i < this.stores.length); (i++)) {
      const lines = this.stores[i]["lines"];
      for (let j = 0; (j < lines.length); (j++)) {
        if ((lines[j]["checked"] !== true)) {
          all = false;
        }
      }
    }
    return all;
  }
  get total() {
    let sum = 0;
    for (let i = 0; (i < this.stores.length); (i++)) {
      const lines = this.stores[i]["lines"];
      for (let j = 0; (j < lines.length); (j++)) {
        if ((lines[j]["checked"] === true)) {
          sum = (sum + (lines[j]["price"] * lines[j]["count"]));
        }
      }
    }
    return sum;
  }
  get totalText() {
    return this.total.toStringAsFixed(2);
  }
  async load() {
    this.data = await MpApi.get("assets/api/cart.json");
    this.failed = (__nn(this.data) == null);
    this.chip = 0;
    this.notifyListeners();
  }
  selectChip(index) {
    this.chip = index;
    this.notifyListeners();
  }
  toggleLine(line) {
    line["checked"] = (line["checked"] !== true);
    this.notifyListeners();
  }
  toggleStore(store) {
    const lines = store["lines"];
    let all = true;
    for (let i = 0; (i < lines.length); (i++)) {
      if ((lines[i]["checked"] !== true)) {
        all = false;
      }
    }
    for (let i = 0; (i < lines.length); (i++)) {
      lines[i]["checked"] = (!all);
    }
    this.notifyListeners();
  }
  changeCount(line, delta) {
    const next = (line["count"] + delta);
    if ((next < 1)) {
      return;
    }
    line["count"] = next;
    this.notifyListeners();
  }
  async addGoods(__o) {
    let name = (__o && __o.name !== undefined) ? __o.name : null;
    let desc = (__o && __o.desc !== undefined) ? __o.desc : null;
    let image = (__o && __o.image !== undefined) ? __o.image : null;
    let price = (__o && __o.price !== undefined) ? __o.price : null;
    if ((__nn(this.data) == null)) {
      return false;
    }
    const stores = this.data["stores"];
    let target = null;
    for (let i = 0; (i < stores.length); (i++)) {
      if (("" + stores[i]["name"] === "小象超市")) {
        target = stores[i];
      }
    }
    if ((__nn(target) == null)) {
      return false;
    }
    const lines = target["lines"];
    for (let j = 0; (j < lines.length); (j++)) {
      if (("" + lines[j]["name"] === name)) {
        lines[j]["count"] = (lines[j]["count"] + 1);
        lines[j]["checked"] = true;
        this.notifyListeners();
        return true;
      }
    }
    const line = await MpApi.buildCartLine(image, name, desc, price);
    if ((__nn(line) == null)) {
      return false;
    }
    lines.add(line);
    this.notifyListeners();
    return true;
  }
  toggleAll() {
    const target = (!this.allChecked);
    for (let i = 0; (i < this.stores.length); (i++)) {
      const lines = this.stores[i]["lines"];
      for (let j = 0; (j < lines.length); (j++)) {
        lines[j]["checked"] = target;
      }
    }
    this.notifyListeners();
  }
  get deliveryText() {
    return ((this.deliveryMode === 0) ? "即时配送" : "到店自取");
  }
  get etaText() {
    return ((this.deliveryMode === 0) ? "预计 12:45 送达" : "预计 12:50 可取");
  }
  get checkedStores() {
    const out = [];
    for (let i = 0; (i < this.stores.length); (i++)) {
      const store = this.stores[i];
      const lines = store["lines"];
      const picked = [];
      for (let j = 0; (j < lines.length); (j++)) {
        if ((lines[j]["checked"] === true)) {
          picked.add(lines[j]);
        }
      }
      if (picked.isNotEmpty) {
        out.add(new CheckoutStore({
          "name": "" + store["name"],
          "tag": "" + store["tag"],
          "lines": picked
        }));
      }
    }
    return out;
  }
  get goodsAmount() {
    let sum = 0;
    const list = this.checkedStores;
    for (let i = 0; (i < list.length); (i++)) {
      const lines = list[i].lines;
      for (let j = 0; (j < lines.length); (j++)) {
        if ((lines[j]["checked"] === true)) {
          sum = (sum + (lines[j]["price"] * lines[j]["count"]));
        }
      }
    }
    return sum;
  }
  get checkedQty() {
    let n = 0;
    const list = this.checkedStores;
    for (let i = 0; (i < list.length); (i++)) {
      const lines = list[i].lines;
      for (let j = 0; (j < lines.length); (j++)) {
        if ((lines[j]["checked"] === true)) {
          const c = lines[j]["count"];
          n = (n + c);
        }
      }
    }
    return n;
  }
  get storeCount() {
    return this.checkedStores.length;
  }
  get payAmount() {
    let v = ((this.goodsAmount + this.packFee) - this.couponCut);
    if ((v < 0)) {
      v = 0;
    }
    return v;
  }
  get goodsText() {
    return "¥" + this.goodsAmount.toStringAsFixed(2);
  }
  get packText() {
    return "¥" + this.packFee.toStringAsFixed(2);
  }
  get couponText() {
    return "-¥" + this.couponCut.toStringAsFixed(2);
  }
  get payText() {
    return "¥" + this.payAmount.toStringAsFixed(2);
  }
  get paidText() {
    return "¥" + this.paidAmount.toStringAsFixed(2);
  }
  get payMethodName() {
    if ((this.payMethod === 1)) {
      return "支付宝";
    }
    if ((this.payMethod === 2)) {
      return "银行卡";
    }
    return "微信支付";
  }
  pickDelivery(mode) {
    this.deliveryMode = mode;
    this.notifyListeners();
  }
  pickPay(mode) {
    this.payMethod = mode;
    this.notifyListeners();
  }
  settle() {
    if ((this.checkedCount === 0)) {
      AppNavigator.toast("请先选择要结算的商品");
      return;
    }
    this.deliveryMode = 0;
    AppNavigator.openPage(MpRoutes.cartConfirm);
  }
  submitOrder() {
    this._orderSeq = (this._orderSeq + 1);
    const seq = this._orderSeq;
    this.orderNo = "XC261128000" + seq;
    this.paid = false;
    AppNavigator.openPage(MpRoutes.cartPay);
  }
  pay() {
    this.paidAmount = this.payAmount;
    this.paidQty = this.checkedQty;
    this.paid = true;
    const list = this.checkedStores;
    for (let i = 0; (i < list.length); (i++)) {
      const lines = list[i].lines;
      for (let j = 0; (j < lines.length); (j++)) {
        lines[j]["checked"] = false;
      }
    }
    this.notifyListeners();
    AppNavigator.openPage(MpRoutes.cartDone);
  }
}

// 模型 CheckoutStore
export class CheckoutStore {
  constructor(args) {
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.name = (args && args.name !== undefined) ? args.name : '';
    this.tag = (args && args.tag !== undefined) ? args.tag : '';
    this.lines = (args && args.lines !== undefined) ? args.lines : [];
  }
}

// 模型 CartStore
export class CartStore {
  constructor() {
  }
  // 命名构造 CartStore._
  static _(args) {
    const __o = new CartStore(args);
    return __o;
  }
}
CartStore.vm = (() => { const _t = new CartVm(); _t.load(); return _t; })();

