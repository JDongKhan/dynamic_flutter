// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/viewmodels/massage_vm.dart 自动生成
// 重新生成：dart run build_runner build

import { AppNavigator } from '../base/app_navigator.js';
import { MpRoutes } from '../base/app_navigator.js';
import { ChangeNotifier } from '../../flutter.js';

// 模型 MassageShop
export class MassageShop {
  constructor(args) {
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.name = (args && args.name !== undefined) ? args.name : '';
    this.score = (args && args.score !== undefined) ? args.score : '';
    this.reviews = (args && args.reviews !== undefined) ? args.reviews : '';
    this.cover = (args && args.cover !== undefined) ? args.cover : '';
    this.cat = (args && args.cat !== undefined) ? args.cat : '';
    this.price = (args && args.price !== undefined) ? args.price : 0;
    this.distance = (args && args.distance !== undefined) ? args.distance : '';
    this.tags = (args && args.tags !== undefined) ? args.tags : [];
    this.quote = (args && args.quote !== undefined) ? args.quote : '';
  }
}

// 模型 MassageDeal
export class MassageDeal {
  constructor(args) {
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.title = (args && args.title !== undefined) ? args.title : '';
    this.duration = (args && args.duration !== undefined) ? args.duration : '';
    this.part = (args && args.part !== undefined) ? args.part : '';
    this.price = (args && args.price !== undefined) ? args.price : 0;
    this.old = (args && args.old !== undefined) ? args.old : 0;
    this.sold = (args && args.sold !== undefined) ? args.sold : '';
    this.discount = (args && args.discount !== undefined) ? args.discount : '';
  }
}

// 模型 MassageVm
export class MassageVm extends ChangeNotifier {
  constructor(args) {
    super(args);
    this.shops = [new MassageShop({name: "他秘·泰式抓筋 Spa(新街口店)", score: "3.6", reviews: "32条评价", cover: "assets/spa_room.jpg", cat: "精油SPA", price: 89.4, distance: "9.0km", tags: ["免费停车", "有淋浴房", "可开发票"], quote: "他秘 只做专业养护"}), new MassageShop({name: "愈·古法推拿足疗(珠江路店)", score: "4.8", reviews: "1268条评价", cover: "assets/spa_group.jpg", cat: "推拿/按摩", price: 68.0, distance: "3.2km", tags: ["免费停车", "中式推拿"], quote: "老师傅手法 · 一次到位"}), new MassageShop({name: "轻享·采耳SPA(夫子庙店)", score: "4.7", reviews: "860条评价", cover: "assets/spa_room.jpg", cat: "采耳", price: 45.0, distance: "5.4km", tags: ["有淋浴房", "情侣房"], quote: "安静环境 · 一耳轻松"})];
    this.shopIndex = 0;
    this.tab = 0;
    this.chip = 0;
    this.chips = ["全部", "神券", "推拿/按摩", "SPA", "采耳"];
    this.deals = [new MassageDeal({title: "愈丨男士深层舒缓精油30分钟 SPA", duration: "30分钟", part: "全身", price: 89.4, old: 298, sold: "年售32", discount: "3折"}), new MassageDeal({title: "惠丨额外时间增加30分钟(不可单独使用)", duration: "30分钟", part: "腹部", price: 45.0, old: 99, sold: "年售1", discount: "4.5折"}), new MassageDeal({title: "舒丨中式肩颈推拿 60分钟", duration: "60分钟", part: "肩颈", price: 68.0, old: 168, sold: "年售58", discount: "4折"})];
    this.orderNo = "";
    this.brandLine = "他秘 只做专业养护";
    this.servedTip = "人均累计服务客户超10000+";
    this.openHours = "营业中 08:00-24:00";
    this.rooms = "共4个房间";
    this.park = "免费停车";
    this.shower = "有淋浴房";
    this.address = "朝天宫街道阳光大厦1202";
    this.drive = "距您驾车9.0公里 需26分钟，公交40分钟";
    this.groupTitle = "精油SPA30分钟";
    this.groupQuote = "“服务很棒,技师手法到位”";
    this.groupCount = "可选2个团购";
    this.groupPriceText = "¥89.4起";
    this.groupSold = "年售33";
  }
  get shop() {
    return this.shops[this.shopIndex];
  }
  get shopPriceText() {
    return "¥" + this.shop.price.toStringAsFixed(1) + "起";
  }
  openShop(i) {
    this.shopIndex = i;
    this.tab = 0;
    this.chip = 0;
    AppNavigator.openPage(MpRoutes.massageStore);
  }
  pickTab(i) {
    this.tab = i;
    this.notifyListeners();
  }
  pickChip(i) {
    this.chip = i;
    this.notifyListeners();
  }
  buy(i) {
    this.orderNo = "ZL2611280001";
    this.notifyListeners();
    AppNavigator.openPage(MpRoutes.massageDone);
  }
  get dealPriceText() {
    return "¥" + this.deals[0].price.toStringAsFixed(1);
  }
  get dealOldText() {
    return "¥" + this.deals[0].old.toStringAsFixed(0);
  }
}

// 模型 MassageStore
export class MassageStore {
  constructor() {
  }
  // 命名构造 MassageStore._
  static _(args) {
    const __o = new MassageStore(args);
    return __o;
  }
}
MassageStore.vm = new MassageVm();

