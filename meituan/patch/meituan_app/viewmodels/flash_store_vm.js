// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/viewmodels/flash_store_vm.dart 自动生成
// 重新生成：dart run build_runner build

import { AppNavigator } from '../base/app_navigator.js';
import { MpRoutes } from '../base/app_navigator.js';
import { ChangeNotifier } from '../../flutter.js';

// 模型 FlashStoreVm
export class FlashStoreVm extends ChangeNotifier {
  constructor(args) {
    super(args);
    this.searchHint = "搜索店内商品，约8000件";
    this.shopThumb = "assets/veg.jpg";
    this.shopThumbBadge = "火锅季";
    this.shopBrand = "美团自营";
    this.shopName = "小象超市（玄武红山店）";
    this.shopNotice = "包装完好";
    this.shopScore = "4.6";
    this.shopSold = "8000+";
    this.shopDelivery = "商家自配 30分钟";
    this.coupons = [new Map([["amount", "¥5"], ["desc", "无门槛"], ["action", "已领"], ["done", true]]), new Map([["amount", "¥15"], ["desc", "满89元可用"], ["action", "领"], ["done", false]])];
    this.newTag = "新客立减1";
    this.tabs = ["首页", "全部商品", "评价 2010"];
    this.tabIndex = 0;
    this.cats = [new Map([["emoji", "🍒"], ["label", "水果果切"], ["color", 0xFFFFF0F3]]), new Map([["emoji", "🥩"], ["label", "肉禽蛋"], ["color", 0xFFFFF3EC]]), new Map([["emoji", "🥬"], ["label", "蔬菜豆..."], ["color", 0xFFEFF8E9]]), new Map([["emoji", "🫙"], ["label", "粮油调味"], ["color", 0xFFFFF7E6]]), new Map([["emoji", "🥛"], ["label", "乳品烘焙"], ["color", 0xFFF4F6FF]]), new Map([["emoji", "🐟"], ["label", "海鲜水产"], ["color", 0xFFEAF4FF]]), new Map([["emoji", "🥟"], ["label", "冻品面点"], ["color", 0xFFFFF0E9]]), new Map([["emoji", "🍱"], ["label", "快手熟食"], ["color", 0xFFFDF1E6]]), new Map([["emoji", "🥤"], ["label", "水饮茶咖"], ["color", 0xFFEFF8E9]]), new Map([["emoji", "🍶"], ["label", "中外名酒"], ["color", 0xFFFFEDEF]])];
    this.bannerImage = "assets/veg.jpg";
    this.bannerTitle = "霜打菜 分外甜";
    this.bannerSub = "淀粉冻成糖 甜进心间";
    this.deals = [new Map([["image", "assets/pineapple.jpg"], ["price", "¥18.9"], ["old", "¥20.9"]]), new Map([["image", "assets/meat_platter.jpg"], ["price", "¥39.9"], ["old", "¥42.9"]])];
    this.seasonImage = "assets/cherry_berry.jpg";
    this.seasonTitle = "时令上新";
    this.seasonSub = "车厘子草莓";
    this.shelves = [new Map([["title", "水果肉禽"], ["items", [new Map([["id", "egg30"], ["image", "assets/eggs.jpg"], ["name", "【安心蛋】保鲜鸡蛋 30枚"], ["price", 15.8], ["old", 24.9], ["tag", "神券"], ["spec", "30枚"], ["weight", "约1.5kg"]]), new Map([["id", "beefroll"], ["image", "assets/meat_platter.jpg"], ["name", "火锅肥牛卷 300g"], ["price", 13.9], ["old", 28.5], ["tag", "神券"], ["spec", "300g"], ["weight", "约300g"]]), new Map([["id", "rib"], ["image", "assets/ribs.jpg"], ["name", "优质冷鲜纯肋 400g"], ["price", 19.9], ["old", 35.9], ["tag", "神券"], ["spec", "400g"], ["weight", "约400g"]]), new Map([["id", "melon"], ["image", "assets/watermelon.jpg"], ["name", "美都切半麒麟 约2.5kg"], ["price", 22.9], ["old", 50.9], ["tag", "神券"], ["spec", "约2.5kg"], ["weight", "约2.5kg"]]), new Map([["id", "porkfront"], ["image", "assets/ribs.jpg"], ["name", "优质冷鲜猪前 500g"], ["price", 13.9], ["old", 16.9], ["tag", ""], ["spec", "500g"], ["weight", "约500g"]]), new Map([["id", "egg20"], ["image", "assets/eggs.jpg"], ["name", "小象富硒可生 20枚"], ["price", 13.8], ["old", 24.9], ["tag", "神券"], ["spec", "20枚"], ["weight", "约1.0kg"]]), new Map([["id", "pear"], ["image", "assets/pear.jpg"], ["name", "新鲜雪梨 2粒装"], ["price", 9.9], ["old", 15.9], ["tag", "神券"], ["spec", "2粒"], ["weight", "约600g"]]), new Map([["id", "grape"], ["image", "assets/grapes.jpg"], ["name", "阳光玫瑰青提 500g"], ["price", 25.9], ["old", 39.9], ["tag", "神券"], ["spec", "500g"], ["weight", "约500g"]]), new Map([["id", "egg12"], ["image", "assets/eggs.jpg"], ["name", "富硒谷物鸡蛋 12枚"], ["price", 12.8], ["old", 19.9], ["tag", "神券"], ["spec", "12枚"], ["weight", "约0.6kg"]])]]]), new Map([["title", "粮油调味"], ["items", [new Map([["id", "tomato_mix"], ["image", "assets/tomato_mix.jpg"], ["name", "缤纷小番茄 400g"], ["price", 17.3], ["old", 27.0], ["tag", "神券"], ["spec", "400g"], ["weight", "约400g"]]), new Map([["id", "tomato_plain"], ["image", "assets/tomato_plain.jpg"], ["name", "千禧小番茄 500g"], ["price", 4.7], ["old", 7.9], ["tag", ""], ["spec", "500g"], ["weight", "约500g"]]), new Map([["id", "skewers"], ["image", "assets/skewers.jpg"], ["name", "烧烤肉串 10串"], ["price", 16.8], ["old", 28.0], ["tag", "神券"], ["spec", "10串"], ["weight", "约350g"]])]]])];
    this.address = "跃新园小区-4栋 3单元306";
    this.receiver = "金东 先生 18551823061";
    this.deliveryTime = "立即送出(大约08:15送达)";
    this.deliveryMode = "商家自配";
    this.receiveSetting = "允许打电话；允许敲门/按门铃";
    this.doorTip = "若联系不上您时，可直接放家门口";
    this.packFee = 0.5;
    this.deliveryFee = 3;
    this.startPrice = "¥19.8起送";
    this.cart = [];
    this.cartOpen = false;
    this.orderNo = "";
    this.allowDoor = false;
    this.marketCats = [new MarketCat({emoji: "🍒", label: "水果鲜花"}), new MarketCat({emoji: "🥬", label: "蔬菜豆制品"}), new MarketCat({emoji: "🥩", label: "肉禽蛋"}), new MarketCat({emoji: "🐟", label: "海鲜水产"}), new MarketCat({emoji: "🥛", label: "乳品烘焙"}), new MarketCat({emoji: "🍱", label: "熟食快餐"})];
    this.marketNav = ["时令推荐", "会员折扣", "鲜花绿植", "车厘子/草莓", "柑/桔/橙/柚", "蓝莓/奇异果", "苹果/梨/蕉", "果切", "严选", "葡提/小番茄", "榴莲/热带果", "柿子/枣/李", "西瓜/蜜瓜", "进口水果"];
    this.marketNavIndex = 0;
    this.marketChips = ["全部", "省心价", "小象独家", "地标认证"];
    this.marketChip = 0;
    this.marketSort = 0;
    this.marketBanner = "assets/strawberry_banner.jpg";
    this.marketHint = "实现榴莲自由啦!";
    this.marketItems = [new MarketItem({image: "assets/cherry_berry.jpg", name: "【空运尝鲜】智利车厘子4J 250g", sub: "超大果径｜南半球直采", price: 59.8, old: 79.8, badge: "4J", tag: "严选", hot: "", notes: ["时令"]}), new MarketItem({image: "assets/cherry_berry.jpg", name: "【空运尝鲜】智利车厘子3J 250g", sub: "果大过瘾｜南半球直采", price: 45.79, old: 59.9, badge: "3J", tag: "时令", hot: "2万人好评", notes: ["秒杀价"]}), new MarketItem({image: "assets/cherry_berry.jpg", name: "丹东99红颜草莓300g（单果15g起）", sub: "地标｜298项检测｜蜜蜂授粉", price: 29.89, old: 39.9, badge: "草莓季", tag: "时令", hot: "5万人好评", notes: ["38%人回购", "榜单 时令上新榜第1名"]}), new MarketItem({image: "assets/mandarins.jpg", name: "临海蜜橘950g(果径50mm起)", sub: "地标｜仅售11-12月｜千年特产", price: 9.9, old: 11.5, badge: "蜜橘", tag: "地标", hot: "", notes: []})];
    this.swapItems = [new SwapItem({image: "assets/lemons.jpg", price: 9.9, old: 12.9, discount: "7.7折"}), new SwapItem({image: "assets/bananas.jpg", price: 8.2, old: 8.8, discount: "9.3折"}), new SwapItem({image: "assets/watermelon.jpg", price: 25.9, old: 29.9, discount: "8.7折"}), new SwapItem({image: "assets/cherry_berry.jpg", price: 18.9, old: 21.9, discount: "8.6折"}), new SwapItem({image: "assets/mandarins.jpg", price: 10.9, old: 11.9, discount: "9.2折"})];
    this.giftTip = "满199/269元可选赠品(赠完即止)，还差153.21元，可获得满199元的赠品";
    this.giftName = "小象 × 它基金联名粘毛器1+3组合(180张)";
    this.giftGap = "还差153.21元可选赠品";
  }
  pickTab(index) {
    this.tabIndex = index;
    if ((index === 1)) {
      this.notifyListeners();
      AppNavigator.openPage(MpRoutes.flashCategory);
      return;
    }
    this.notifyListeners();
  }
  toggleDoor() {
    this.allowDoor = (!this.allowDoor);
    this.notifyListeners();
  }
  seedCartIfEmpty() {
    if (this.cart.isNotEmpty) {
      return;
    }
    this.cart.add(new FlashCartLine({
      "image": "assets/cherry_berry.jpg",
      "name": "智利车厘子 3J 250g",
      "spec": "250g/份",
      "price": 45.79,
      "old": 59.8,
      "tag": "3J"
    }));
    this.cart.add(new FlashCartLine({
      "image": "assets/grapes.jpg",
      "name": "缤纷什锦小番茄 400g",
      "spec": "400g/份",
      "price": 10.9,
      "old": 11.31,
      "checked": false
    }));
  }
  openCart() {
    this.cartOpen = true;
    this.notifyListeners();
  }
  closeCart() {
    this.cartOpen = false;
    this.notifyListeners();
  }
  addShelf(shelfIndex, itemIndex) {
    if (((shelfIndex < 0) || (shelfIndex >= this.shelves.length))) {
      return;
    }
    const shelf = this.shelves[shelfIndex];
    const items = __nn(__idx(shelf, "items"));
    if (((itemIndex < 0) || (itemIndex >= items.length))) {
      return;
    }
    this._add(items[itemIndex]);
    this.notifyListeners();
  }
  _add(goods) {
    const image = "" + __nn(__idx(goods, "image"));
    const name = "" + __nn(__idx(goods, "name"));
    const spec = "" + __nn(__idx(goods, "spec"));
    const price = __nn(__idx(goods, "price"));
    const old = __nn(__idx(goods, "old"));
    this.cart.add(new FlashCartLine({
      "image": image,
      "name": name,
      "spec": spec,
      "price": price,
      "old": old
    }));
  }
  get qtyCount() {
    let total = 0;
    for (let i = 0; (i < this.cart.length); (i++)) {
      total = (total + this.cart[i].qty);
    }
    return total;
  }
  get goodsTotal() {
    let total = 0;
    for (let i = 0; (i < this.cart.length); (i++)) {
      total = (total + (this.cart[i].old * this.cart[i].qty));
    }
    return total;
  }
  get redPacket() {
    return (this.cart.isEmpty ? 0 : 5);
  }
  get promo() {
    const diff = ((this.goodsTotal - this.goodsNowTotal) - this.redPacket);
    return ((diff < 0) ? 0 : diff);
  }
  get goodsNowTotal() {
    let total = 0;
    for (let i = 0; (i < this.cart.length); (i++)) {
      total = (total + (this.cart[i].price * this.cart[i].qty));
    }
    return total;
  }
  get savedAmount() {
    return (this.goodsTotal - this.goodsNowTotal);
  }
  get payAmount() {
    if (this.cart.isEmpty) {
      return 0;
    }
    const total = ((((this.goodsTotal + this.packFee) + this.deliveryFee) - this.promo) - this.redPacket);
    return ((total < 0) ? 0 : total);
  }
  get goodsTotalText() {
    return "¥" + this.goodsTotal.toStringAsFixed(1);
  }
  get promoText() {
    return "-¥" + this.promo.toStringAsFixed(1);
  }
  get redPacketText() {
    return "-¥" + this.redPacket.toStringAsFixed(0);
  }
  get packFeeText() {
    return "¥" + this.packFee.toStringAsFixed(1);
  }
  get deliveryFeeText() {
    return "¥" + this.deliveryFee.toStringAsFixed(1);
  }
  get payAmountText() {
    return "¥" + this.payAmount.toStringAsFixed(1);
  }
  get savedText() {
    return "¥" + this.savedAmount.toStringAsFixed(1);
  }
  pickMarketNav(i) {
    this.marketNavIndex = i;
    this.notifyListeners();
  }
  pickMarketChip(i) {
    this.marketChip = i;
    this.notifyListeners();
  }
  pickMarketSort(i) {
    this.marketSort = i;
    this.notifyListeners();
  }
  openCategory() {
    AppNavigator.openPage(MpRoutes.flashCategory);
  }
  openCartPage() {
    AppNavigator.openPage(MpRoutes.flashCart);
  }
  addMarketItem(i) {
    const it = this.marketItems[i];
    this.cart.add(new FlashCartLine({
      "image": it.image,
      "name": it.name,
      "spec": "1份",
      "price": it.price,
      "old": it.old
    }));
    AppNavigator.toast("已加入购物车");
    this.notifyListeners();
  }
  goCategory() {
    AppNavigator.openPage(MpRoutes.flashCategory);
  }
  get checkedTotal() {
    let total = 0;
    for (let i = 0; (i < this.cart.length); (i++)) {
      if (this.cart[i].checked) {
        total = (total + (this.cart[i].price * this.cart[i].qty));
      }
    }
    return total;
  }
  get cartPackFee() {
    return (this.cart.isEmpty ? 0 : 0.5);
  }
  get cartPayTotal() {
    return (this.checkedTotal + this.cartPackFee);
  }
  get cartPayText() {
    return "¥" + this.cartPayTotal.toStringAsFixed(2);
  }
  get checkedCount() {
    let total = 0;
    for (let i = 0; (i < this.cart.length); (i++)) {
      if (this.cart[i].checked) {
        total = (total + 1);
      }
    }
    return total;
  }
  get checkedCountText() {
    return "" + this.checkedCount;
  }
  get allChecked() {
    if (this.cart.isEmpty) {
      return false;
    }
    for (let i = 0; (i < this.cart.length); (i++)) {
      if ((!this.cart[i].checked)) {
        return false;
      }
    }
    return true;
  }
  toggleLine(i) {
    this.cart[i].checked = (!this.cart[i].checked);
    this.notifyListeners();
  }
  incLine(i) {
    const old = this.cart[i];
    this.cart[i] = new FlashCartLine({
      "image": old.image,
      "name": old.name,
      "spec": old.spec,
      "price": old.price,
      "old": old.old,
      "qty": (old.qty + 1),
      "checked": old.checked
    });
    this.notifyListeners();
  }
  decLine(i) {
    const old = this.cart[i];
    if ((old.qty <= 1)) {
      return;
    }
    this.cart[i] = new FlashCartLine({
      "image": old.image,
      "name": old.name,
      "spec": old.spec,
      "price": old.price,
      "old": old.old,
      "qty": (old.qty - 1),
      "checked": old.checked
    });
    this.notifyListeners();
  }
  toggleAll() {
    const next = (!this.allChecked);
    for (let i = 0; (i < this.cart.length); (i++)) {
      this.cart[i].checked = next;
    }
    this.notifyListeners();
  }
  cartSettle() {
    if ((this.checkedTotal <= 0)) {
      AppNavigator.toast("请先勾选要结算的商品");
      return;
    }
    this.orderNo = "SG2611280002";
    this.notifyListeners();
    AppNavigator.openPage(MpRoutes.flashDone);
  }
  payFlash() {
    this.orderNo = "SG2611280001";
    this.cartOpen = false;
    this.notifyListeners();
    AppNavigator.openPage(MpRoutes.flashDone);
  }
}

// 模型 MarketCat
export class MarketCat {
  constructor(args) {
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.emoji = (args && args.emoji !== undefined) ? args.emoji : '';
    this.label = (args && args.label !== undefined) ? args.label : '';
  }
}

// 模型 FlashCartLine
export class FlashCartLine {
  constructor(args) {
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.tag = (args && args.tag !== undefined) ? args.tag : "";
    this.image = (args && args.image !== undefined) ? args.image : '';
    this.name = (args && args.name !== undefined) ? args.name : '';
    this.spec = (args && args.spec !== undefined) ? args.spec : '';
    this.price = (args && args.price !== undefined) ? args.price : 0;
    this.old = (args && args.old !== undefined) ? args.old : 0;
    this.qty = (args && args.qty !== undefined) ? args.qty : 1;
    this.checked = (args && args.checked !== undefined) ? args.checked : true;
  }
}

// 模型 MarketItem
export class MarketItem {
  constructor(args) {
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.image = (args && args.image !== undefined) ? args.image : '';
    this.name = (args && args.name !== undefined) ? args.name : '';
    this.sub = (args && args.sub !== undefined) ? args.sub : '';
    this.price = (args && args.price !== undefined) ? args.price : 0;
    this.old = (args && args.old !== undefined) ? args.old : 0;
    this.badge = (args && args.badge !== undefined) ? args.badge : '';
    this.tag = (args && args.tag !== undefined) ? args.tag : '';
    this.hot = (args && args.hot !== undefined) ? args.hot : '';
    this.notes = (args && args.notes !== undefined) ? args.notes : [];
  }
}

// 模型 SwapItem
export class SwapItem {
  constructor(args) {
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.image = (args && args.image !== undefined) ? args.image : '';
    this.price = (args && args.price !== undefined) ? args.price : 0;
    this.old = (args && args.old !== undefined) ? args.old : 0;
    this.discount = (args && args.discount !== undefined) ? args.discount : '';
  }
}

// 模型 FlashStore
export class FlashStore {
  constructor() {
  }
  // 命名构造 FlashStore._
  static _(args) {
    const __o = new FlashStore(args);
    return __o;
  }
}
FlashStore.vm = new FlashStoreVm();

