// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/viewmodels/waimai_vm.dart 自动生成
// 重新生成：dart run build_runner build

import { MpApi } from '../base/api_client.js';
import { AppNavigator } from '../base/app_navigator.js';
import { ChangeNotifier } from '../flutter.js';

// 模型 WaimaiCartLine
export class WaimaiCartLine {
  constructor(args) {
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.key = (args && args.key !== undefined) ? args.key : '';
    this.dishId = (args && args.dishId !== undefined) ? args.dishId : '';
    this.name = (args && args.name !== undefined) ? args.name : '';
    this.image = (args && args.image !== undefined) ? args.image : '';
    this.spec = (args && args.spec !== undefined) ? args.spec : '';
    this.price = (args && args.price !== undefined) ? args.price : 0;
    this.origin = (args && args.origin !== undefined) ? args.origin : 0;
    this.count = (args && args.count !== undefined) ? args.count : 1;
  }
}

// 模型 WaimaiVm
export class WaimaiVm extends ChangeNotifier {
  constructor(args) {
    super(args);
    this.address = null;
    this.floors = null;
    this.floorData = [];
    this.failed = false;
    this.addressIndex = 0;
    this.subNav = ["🥡|外卖", "🎟️|神券", "📋|订单", "🙂|我的"];
    this.step = 0;
    this.storeDoc = null;
    this.payDoc = null;
    this.store = null;
    this.merchant = null;
    this.visibleDishes = [];
    this.shopCat = 0;
    this.deliveryMode = 0;
    this.sheetOpen = false;
    this.sheetDish = null;
    this.sheetSpec = 0;
    this.sheetCount = 1;
    this.lines = [];
    this.cartOpen = false;
    this.placeChoice = 0;
    this.placeOptions = ["家门口", "门把手", "单元楼"];
    this.condiment = "请选择";
    this.condimentOptions = ["不需要餐具", "1份餐具", "2份餐具", "3份餐具"];
    this.deliveryOption = 0;
    this.onTime = false;
    this.payId = "monthly";
    this.paid = false;
    this.paidAmount = "0.00";
    this.paidSaved = "0.00";
  }
  get ready() {
    return ((__nn(this.address) != null) && (__nn(this.floors) != null));
  }
  get addresses() {
    return this.address["addresses"];
  }
  get addressName() {
    return "" + this.addresses[this.addressIndex]["name"];
  }
  get addressDetail() {
    return "" + this.addresses[this.addressIndex]["detail"];
  }
  get addressContact() {
    return "" + this.addresses[this.addressIndex]["contact"];
  }
  get addressPhone() {
    return "" + this.addresses[this.addressIndex]["phone"];
  }
  async load() {
    const a = await MpApi.get("assets/api/waimai/address.json");
    const f = await MpApi.get("assets/api/waimai/floors.json");
    this.address = a;
    this.floors = ((__nn(f) == null) ? null : f["floors"]);
    this.addressIndex = ((__nn(a) == null) ? 0 : a["selected"]);
    this.floorData.clear();
    if ((__nn(this.floors) != null)) {
      for (let i = 0; (i < this.floors.length); (i++)) {
        const def = this.floors[i];
        const file = def["file"];
        let data = null;
        if ((__nn(file) != null)) {
          data = await MpApi.get(file);
        }
        this.floorData.add(data);
      }
    }
    this.failed = ((__nn(a) == null) || (__nn(f) == null));
    this.notifyListeners();
  }
  async openAddressSheet() {
    const picked = await AppNavigator.openAddressSheet(this.addresses, this.addressIndex);
    if ((__nn(picked) == null)) {
      return;
    }
    this.addressIndex = picked;
    this.notifyListeners();
  }
  setDeliveryMode(mode) {
    this.deliveryMode = mode;
    this.notifyListeners();
  }
  get storeName() {
    return ((__nn(this.merchant) == null) ? "" : "" + this.merchant["name"]);
  }
  get storeLogo() {
    return ((__nn(this.merchant) == null) ? "assets/duck.jpg" : "" + this.merchant["image"]);
  }
  get storeRating() {
    return ((__nn(this.merchant) == null) ? "" : "" + this.merchant["rating"]);
  }
  get storeSales() {
    return ((__nn(this.merchant) == null) ? "" : "" + this.merchant["sales"]);
  }
  get storeTime() {
    return ((__nn(this.merchant) == null) ? "" : "" + this.merchant["time"]);
  }
  get storeDistance() {
    return ((__nn(this.merchant) == null) ? "" : "" + this.merchant["distance"]);
  }
  get storeDelivery() {
    return ((__nn(this.merchant) == null) ? "" : "" + this.merchant["delivery"]);
  }
  get storeNotice() {
    return ((__nn(this.store) == null) ? "" : "" + this.store["notice"]);
  }
  get storeCoupons() {
    return ((__nn(this.store) == null) ? null : this.store["coupons"]);
  }
  get storePromos() {
    return ((__nn(this.store) == null) ? null : this.store["promos"]);
  }
  get storeCategories() {
    return ((__nn(this.store) == null) ? null : this.store["categories"]);
  }
  get eta() {
    return ((__nn(this.store) == null) ? "" : "" + this.store["eta"]);
  }
  get avgEta() {
    return ((__nn(this.store) == null) ? "" : "" + this.store["avgEta"]);
  }
  get minFee() {
    return ((__nn(this.merchant) == null) ? 0 : this.merchant["minFee"]);
  }
  async openStore(item) {
    this.merchant = item;
    this.storeDoc ??= await MpApi.get("assets/api/waimai/store.json");
    this.payDoc ??= await MpApi.get("assets/api/waimai/pay.json");
    this.store = null;
    if ((__nn(this.storeDoc) != null)) {
      const menus = this.storeDoc["menus"];
      const byMenu = menus["" + item["menu"]];
      this.store = (byMenu ?? menus["lucai"]);
    }
    this.shopCat = 0;
    this.lines.clear();
    this.cartOpen = false;
    this.sheetOpen = false;
    this.sheetDish = null;
    this.condiment = "请选择";
    this.placeChoice = 0;
    this.deliveryOption = 0;
    this.onTime = false;
    this.paid = false;
    this._rebuildDishes();
    this.step = WaimaiVm.stepShop;
    this.notifyListeners();
  }
  selectCat(index) {
    this.shopCat = index;
    this._rebuildDishes();
    this.notifyListeners();
  }
  _rebuildDishes() {
    this.visibleDishes.clear();
    if ((__nn(this.store) == null)) {
      return;
    }
    const cats = this.store["categories"];
    const dishes = this.store["dishes"];
    const catId = "" + cats[this.shopCat]["id"];
    for (let i = 0; (i < dishes.length); (i++)) {
      const dish = dishes[i];
      if ((catId === "rec")) {
        if ((dish["rec"] === true)) {
          this.visibleDishes.add(dish);
        }
      } else {
        if (("" + dish["cat"] === catId)) {
          this.visibleDishes.add(dish);
        }
      }
    }
  }
  openSheet(dish) {
    this.sheetDish = dish;
    this.sheetSpec = 0;
    this.sheetCount = 1;
    this.sheetOpen = true;
    this.notifyListeners();
  }
  closeSheet() {
    this.sheetOpen = false;
    this.notifyListeners();
  }
  pickSpec(index) {
    this.sheetSpec = index;
    this.notifyListeners();
  }
  changeSheetCount(delta) {
    const next = (this.sheetCount + delta);
    if ((next < 1)) {
      return;
    }
    this.sheetCount = next;
    this.notifyListeners();
  }
  get sheetPrice() {
    if ((__nn(this.sheetDish) == null)) {
      return 0;
    }
    const specs = this.sheetDish["specs"];
    if ((__nn(specs) != null)) {
      return specs[this.sheetSpec]["price"];
    }
    return this.sheetDish["price"];
  }
  get sheetOrigin() {
    if ((__nn(this.sheetDish) == null)) {
      return 0;
    }
    const specs = this.sheetDish["specs"];
    if ((__nn(specs) != null)) {
      return specs[this.sheetSpec]["origin"];
    }
    return this.sheetDish["origin"];
  }
  get sheetTitle() {
    return ((__nn(this.sheetDish) == null) ? "" : "" + this.sheetDish["name"]);
  }
  get sheetCombo() {
    return ((__nn(this.sheetDish) == null) ? null : this.sheetDish["combo"]);
  }
  get sheetSpecs() {
    return ((__nn(this.sheetDish) == null) ? null : this.sheetDish["specs"]);
  }
  confirmSheet() {
    if ((__nn(this.sheetDish) == null)) {
      return;
    }
    const specs = this.sheetDish["specs"];
    let specText = "";
    if ((__nn(specs) != null)) {
      specText = "" + specs[this.sheetSpec]["name"];
    } else {
      const combo = this.sheetDish["combo"];
      if ((__nn(combo) != null)) {
        specText = "套餐 · 含" + combo.length + "件";
      }
    }
    this._put(this.sheetDish["id"] + "#" + this.sheetSpec, "" + this.sheetDish["id"], "" + this.sheetDish["name"], "" + this.sheetDish["image"], specText, this.sheetPrice, this.sheetOrigin, this.sheetCount);
    this.sheetOpen = false;
    this.cartOpen = true;
    this.notifyListeners();
  }
  addDish(dish) {
    this._put(dish["id"] + "#-1", "" + dish["id"], "" + dish["name"], "" + dish["image"], "", dish["price"], dish["origin"], 1);
    this.cartOpen = true;
    this.notifyListeners();
  }
  _put(key, dishId, name, image, spec, price, origin, count) {
    let found = (-1);
    for (let i = 0; (i < this.lines.length); (i++)) {
      if ((this.lines[i].key === key)) {
        found = i;
      }
    }
    if ((found >= 0)) {
      this.lines[found].count = (this.lines[found].count + count);
      return;
    }
    this.lines.add(new WaimaiCartLine({
      "dishId": dishId,
      "name": name,
      "image": image,
      "spec": spec,
      "price": price,
      "origin": origin,
      "count": count,
      "key": key
    }));
  }
  countOf(dishId) {
    let n = 0;
    for (let i = 0; (i < this.lines.length); (i++)) {
      if ((this.lines[i].dishId === dishId)) {
        n = (n + this.lines[i].count);
      }
    }
    return n;
  }
  toggleCart() {
    this.cartOpen = (!this.cartOpen);
    this.notifyListeners();
  }
  changeLine(index, delta) {
    const next = (this.lines[index].count + delta);
    if ((next <= 0)) {
      this.lines.removeAt(index);
      if (this.lines.isEmpty) {
        this.cartOpen = false;
      }
    } else {
      this.lines[index].count = next;
    }
    this.notifyListeners();
  }
  clearCart() {
    this.lines.clear();
    this.cartOpen = false;
    this.notifyListeners();
  }
  get cartCount() {
    let n = 0;
    for (let i = 0; (i < this.lines.length); (i++)) {
      n = (n + this.lines[i].count);
    }
    return n;
  }
  get cartTotal() {
    let sum = 0;
    for (let i = 0; (i < this.lines.length); (i++)) {
      sum = (sum + (this.lines[i].price * this.lines[i].count));
    }
    return sum;
  }
  get cartOrigin() {
    let sum = 0;
    for (let i = 0; (i < this.lines.length); (i++)) {
      sum = (sum + (this.lines[i].origin * this.lines[i].count));
    }
    return sum;
  }
  get cartTotalText() {
    return this.cartTotal.toStringAsFixed(2);
  }
  get canOrder() {
    return (this.cartTotal >= this.minFee);
  }
  get gapText() {
    return "还差 ¥" + ((this.minFee - this.cartTotal)).toStringAsFixed(1) + " 起送";
  }
  get goodsTotal() {
    return this.cartTotal;
  }
  get goodsOrigin() {
    return this.cartOrigin;
  }
  get dishCut() {
    return (this.goodsOrigin - this.goodsTotal);
  }
  get packFee() {
    return ((((this.deliveryMode === 1) || (__nn(this.store) == null))) ? 0 : this.store["packFee"]);
  }
  get freeDelivery() {
    return ((__nn(this.merchant) != null) && (this.merchant["free"] === true));
  }
  get deliveryOrigin() {
    return ((((this.deliveryMode === 1) || (__nn(this.store) == null))) ? 0 : this.store["deliveryFee"]);
  }
  get deliveryFee() {
    return (this.freeDelivery ? 0 : this.deliveryOrigin);
  }
  get redCut() {
    if (((__nn(this.payDoc) == null) || (this.goodsTotal <= 0))) {
      return 0;
    }
    const rp = this.payDoc["redPacket"];
    return ((__nn(rp) == null) ? 0 : rp["amount"]);
  }
  get onTimeFee() {
    return (this.onTime ? 0.73 : 0);
  }
  get payCut() {
    if ((__nn(this.payDoc) == null)) {
      return 0;
    }
    const groups = this.payDoc["groups"];
    for (let g = 0; (g < groups.length); (g++)) {
      const rows = groups[g]["rows"];
      for (let r = 0; (r < rows.length); (r++)) {
        if (("" + rows[r]["id"] === this.payId)) {
          return rows[r]["cut"];
        }
      }
    }
    return 0;
  }
  get payable() {
    let value = (((((this.goodsTotal + this.packFee) + this.deliveryFee) + this.onTimeFee) - this.redCut) - this.payCut);
    if ((value < 0)) {
      value = 0;
    }
    return value;
  }
  get payBefore() {
    return (((this.goodsOrigin + this.packFee) + this.deliveryOrigin) + this.onTimeFee);
  }
  get saved() {
    return (((this.dishCut + this.redCut) + this.payCut) + ((this.freeDelivery ? this.deliveryOrigin : 0)));
  }
  get goodsTotalText() {
    return this.goodsTotal.toStringAsFixed(2);
  }
  get goodsOriginText() {
    return this.goodsOrigin.toStringAsFixed(2);
  }
  get packFeeText() {
    return this.packFee.toStringAsFixed(2);
  }
  get deliveryFeeText() {
    return this.deliveryOrigin.toStringAsFixed(2);
  }
  get redCutText() {
    return this.redCut.toStringAsFixed(2);
  }
  get onTimeFeeText() {
    return this.onTimeFee.toStringAsFixed(2);
  }
  get payableText() {
    return this.payable.toStringAsFixed(2);
  }
  get savedText() {
    return this.saved.toStringAsFixed(2);
  }
  get payBeforeText() {
    return this.payBefore.toStringAsFixed(2);
  }
  get payCutText() {
    return this.payCut.toStringAsFixed(2);
  }
  get orderNo() {
    return "MT20261126200188";
  }
  selectPlace(index) {
    this.placeChoice = index;
    this.notifyListeners();
  }
  async chooseCondiment() {
    const picked = await AppNavigator.showOptionSheet("餐具份数", this.condimentOptions);
    if ((__nn(picked) == null)) {
      return;
    }
    this.condiment = this.condimentOptions[picked];
    this.notifyListeners();
  }
  selectDeliveryOption(index) {
    this.deliveryOption = index;
    this.notifyListeners();
  }
  toggleOnTime() {
    this.onTime = (!this.onTime);
    this.notifyListeners();
  }
  async goOrder() {
    if ((!this.canOrder)) {
      await AppNavigator.toast(this.gapText);
      return;
    }
    this.cartOpen = false;
    this.sheetOpen = false;
    this.step = WaimaiVm.stepOrder;
    this.notifyListeners();
  }
  goPay() {
    this.step = WaimaiVm.stepPay;
    this.notifyListeners();
  }
  selectPay(id) {
    this.payId = id;
    this.notifyListeners();
  }
  pay() {
    this.paidAmount = this.payableText;
    this.paidSaved = this.savedText;
    this.paid = true;
    this.step = WaimaiVm.stepDone;
    this.lines.clear();
    this.cartOpen = false;
    this.notifyListeners();
  }
  backHome() {
    this.step = WaimaiVm.stepHome;
    this.lines.clear();
    this.cartOpen = false;
    this.sheetOpen = false;
    this.notifyListeners();
  }
  async viewOrder() {
    await AppNavigator.toast("订单已提交，可在「订单」里查看配送进度");
  }
  goBack() {
    if ((this.step === WaimaiVm.stepDone)) {
      this.step = WaimaiVm.stepHome;
      this.notifyListeners();
      return;
    }
    if ((this.step > WaimaiVm.stepHome)) {
      this.step = (this.step - 1);
      this.sheetOpen = false;
      this.notifyListeners();
      return;
    }
    AppNavigator.back();
  }
  get payGroups() {
    return ((__nn(this.payDoc) == null) ? null : this.payDoc["groups"]);
  }
  get payRights() {
    return ((__nn(this.payDoc) == null) ? null : this.payDoc["rights"]);
  }
  get payTitle() {
    if ((__nn(this.payDoc) == null)) {
      return "";
    }
    const groups = this.payDoc["groups"];
    for (let g = 0; (g < groups.length); (g++)) {
      const rows = groups[g]["rows"];
      for (let r = 0; (r < rows.length); (r++)) {
        if (("" + rows[r]["id"] === this.payId)) {
          return "" + rows[r]["title"];
        }
      }
    }
    return "";
  }
}
WaimaiVm.stepHome = 0;
WaimaiVm.stepShop = 1;
WaimaiVm.stepOrder = 2;
WaimaiVm.stepPay = 3;
WaimaiVm.stepDone = 4;

