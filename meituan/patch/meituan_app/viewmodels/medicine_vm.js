// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/viewmodels/medicine_vm.dart 自动生成
// 重新生成：dart run build_runner build

import { AppNavigator } from '../base/app_navigator.js';
import { MpRoutes } from '../base/app_navigator.js';
import { ChangeNotifier } from '../../flutter.js';

// 模型 MedicineService
export class MedicineService {
  constructor(args) {
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.emoji = (args && args.emoji !== undefined) ? args.emoji : '';
    this.label = (args && args.label !== undefined) ? args.label : '';
    this.badge = (args && args.badge !== undefined) ? args.badge : '';
    this.key = (args && args.key !== undefined) ? args.key : '';
  }
}

// 模型 MedicineDeal
export class MedicineDeal {
  constructor(args) {
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.image = (args && args.image !== undefined) ? args.image : '';
    this.title = (args && args.title !== undefined) ? args.title : '';
    this.price = (args && args.price !== undefined) ? args.price : 0;
    this.old = (args && args.old !== undefined) ? args.old : 0;
    this.unit = (args && args.unit !== undefined) ? args.unit : '';
  }
}

// 模型 MedicineDrug
export class MedicineDrug {
  constructor(args) {
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.name = (args && args.name !== undefined) ? args.name : '';
    this.spec = (args && args.spec !== undefined) ? args.spec : '';
    this.image = (args && args.image !== undefined) ? args.image : '';
    this.price = (args && args.price !== undefined) ? args.price : 0;
    this.old = (args && args.old !== undefined) ? args.old : 0;
    this.tag = (args && args.tag !== undefined) ? args.tag : '';
    this.desc = (args && args.desc !== undefined) ? args.desc : '';
    this.factory = (args && args.factory !== undefined) ? args.factory : '';
  }
}

// 模型 MedicineCartLine
export class MedicineCartLine {
  constructor(args) {
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.name = (args && args.name !== undefined) ? args.name : '';
    this.image = (args && args.image !== undefined) ? args.image : '';
    this.spec = (args && args.spec !== undefined) ? args.spec : '';
    this.price = (args && args.price !== undefined) ? args.price : 0;
    this.qty = (args && args.qty !== undefined) ? args.qty : 1;
  }
}

// 模型 MedicineVm
export class MedicineVm extends ChangeNotifier {
  constructor(args) {
    super(args);
    this.tab = 0;
    this.tabs = ["推荐", "问医生", "做检测", "成人情趣", "滋补保健"];
    this.services = [new MedicineService({emoji: "🍃", label: "感冒发烧", badge: "甲乙流", key: "cold"}), new MedicineService({emoji: "👦", label: "儿童用药", badge: "", key: "kid"}), new MedicineService({emoji: "💊", label: "男科用药", badge: "", key: "male"}), new MedicineService({emoji: "🍼", label: "避孕测孕", badge: "", key: "birth"}), new MedicineService({emoji: "🦠", label: "肠胃消化", badge: "", key: "stomach"}), new MedicineService({emoji: "🍑", label: "咳嗽咳痰", badge: "", key: "cough"}), new MedicineService({emoji: "🏪", label: "自营大药房", badge: "自营", key: "store"}), new MedicineService({emoji: "🧪", label: "原研药", badge: "原研", key: "origin"}), new MedicineService({emoji: "🦷", label: "口腔/看牙", badge: "", key: "tooth"}), new MedicineService({emoji: "🤰", label: "妇儿医院", badge: "", key: "women"}), new MedicineService({emoji: "👁️", label: "眼科/配镜", badge: "", key: "eye"}), new MedicineService({emoji: "🌿", label: "中医调理", badge: "", key: "tcm"})];
    this.deals = [new MedicineDeal({image: "assets/melatonin.jpg", title: "褪黑素口服液", price: 28.9, old: 60.0, unit: "瓶"}), new MedicineDeal({image: "assets/ibuprofen.jpg", title: "自营布洛芬", price: 2.9, old: 40.0, unit: "盒"}), new MedicineDeal({image: "assets/checkup_card.jpg", title: "中青年女性体检", price: 154, old: 159, unit: "份"})];
    this.doctorAvatar = "assets/doctor.jpg";
    this.bannerImage = "assets/cold_banner.jpg";
    this.redPacketText = "1张4元红包待使用";
    this.healthIndex = "甲流易感·健康指数93";
    this.catName = "感冒发烧";
    this.drugs = [];
    this.cart = [];
    this.drugIndex = 0;
    this.qty = 1;
    this.orderNo = "";
    this.rxTip = "处方药需凭处方购买，下单后由药师审核";
  }
  get totalCount() {
    let total = 0;
    for (let i = 0; (i < this.cart.length); (i++)) {
      total = (total + this.cart[i].qty);
    }
    return total;
  }
  get cartTotal() {
    let total = 0;
    for (let i = 0; (i < this.cart.length); (i++)) {
      total = (total + (this.cart[i].price * this.cart[i].qty));
    }
    return total;
  }
  get cartTotalText() {
    return "¥" + this.cartTotal.toStringAsFixed(1);
  }
  get current() {
    return this.drugs[this.drugIndex];
  }
  get currentPriceText() {
    return "¥" + this.current.price.toStringAsFixed(1);
  }
  get currentOldText() {
    return "¥" + this.current.old.toStringAsFixed(1);
  }
  get qtyTotalText() {
    return "¥" + ((this.current.price * this.qty)).toStringAsFixed(1);
  }
  pickTab(i) {
    this.tab = i;
    this.notifyListeners();
  }
  openCat(i) {
    const svc = this.services[i];
    this.catName = svc.label;
    this.drugs = this._buildDrugs(svc.key);
    this.drugIndex = 0;
    this.qty = 1;
    AppNavigator.openPage(MpRoutes.medicineList);
  }
  openDeal(i) {
    const deal = this.deals[i];
    this.catName = deal.title;
    this.drugs = [new MedicineDrug({
        "name": deal.title,
        "spec": "标准装",
        "image": deal.image,
        "price": deal.price,
        "old": deal.old,
        "tag": "美团补贴",
        "desc": "自营正品 · 假一赔十",
        "factory": "小象大药房"
      }), new MedicineDrug({
        "name": deal.title + " 2件装",
        "spec": "2件装",
        "image": deal.image,
        "price": (deal.price * 2),
        "old": (deal.old * 2),
        "tag": "多买更省",
        "desc": "一次囤够 · 省心省力",
        "factory": "小象大药房"
      })];
    this.drugIndex = 0;
    this.qty = 1;
    AppNavigator.openPage(MpRoutes.medicineList);
  }
  openDrug(i) {
    this.drugIndex = i;
    this.qty = 1;
    AppNavigator.openPage(MpRoutes.medicineDetail);
  }
  incQty() {
    this.qty = (this.qty + 1);
    this.notifyListeners();
  }
  decQty() {
    if ((this.qty > 1)) {
      this.qty = (this.qty - 1);
      this.notifyListeners();
    }
  }
  addCart() {
    const d = this.current;
    const image = this.current.image;
    const name = this.current.name;
    const spec = this.current.spec;
    const price = this.current.price;
    for (let i = 0; (i < this.qty); (i++)) {
      this.cart.add(new MedicineCartLine({
        "name": this.current.name,
        "image": this.current.image,
        "spec": this.current.spec,
        "price": this.current.price
      }));
    }
    AppNavigator.toast("已加入购药车");
    this.notifyListeners();
  }
  buyNow() {
    this.orderNo = "YP2611280001";
    this.notifyListeners();
    AppNavigator.openPage(MpRoutes.medicineDone);
  }
  _buildDrugs(key) {
    if ((key === "kid")) {
      return [new MedicineDrug({
          "name": "小儿氨酚黄那敏颗粒 10袋",
          "spec": "10袋/盒",
          "image": "assets/ibuprofen.jpg",
          "price": 12.9,
          "old": 19.8,
          "tag": "儿科常用",
          "desc": "缓解儿童发热 · 鼻塞流涕",
          "factory": "三精制药"
        }), new MedicineDrug({
          "name": "儿童布洛芬混悬液 100ml",
          "spec": "100ml",
          "image": "assets/melatonin.jpg",
          "price": 15.8,
          "old": 26.0,
          "tag": "自营",
          "desc": "6个月以上儿童可用",
          "factory": "小象大药房"
        })];
    }
    if ((key === "stomach")) {
      return [new MedicineDrug({
          "name": "肠炎宁片 48片",
          "spec": "48片/盒",
          "image": "assets/ibuprofen.jpg",
          "price": 18.5,
          "old": 29.9,
          "tag": "肠胃用药",
          "desc": "清热利湿 · 急性肠胃炎",
          "factory": "康恩贝"
        }), new MedicineDrug({
          "name": "益生菌冻干粉 20袋",
          "spec": "20袋",
          "image": "assets/checkup_card.jpg",
          "price": 39.9,
          "old": 68.0,
          "tag": "调理",
          "desc": "调节肠道菌群",
          "factory": "合生元"
        })];
    }
    if (((key === "store") || (key === "cold"))) {
      return [new MedicineDrug({
          "name": "复方氨酚烷胺片 12片",
          "spec": "12片/盒",
          "image": "assets/ibuprofen.jpg",
          "price": 9.9,
          "old": 15.9,
          "tag": "甲乙流",
          "desc": "缓解发热头痛 · 鼻塞咽痛",
          "factory": "小象大药房"
        }), new MedicineDrug({
          "name": "感冒灵颗粒 10袋",
          "spec": "10袋",
          "image": "assets/melatonin.jpg",
          "price": 13.8,
          "old": 22.8,
          "tag": "销量榜",
          "desc": "辛凉解表 · 清热解毒",
          "factory": "华润三九"
        }), new MedicineDrug({
          "name": "布洛芬缓释胶囊 20粒",
          "spec": "20粒/盒",
          "image": "assets/ibuprofen.jpg",
          "price": 2.9,
          "old": 40.0,
          "tag": "美团补贴",
          "desc": "退热镇痛 · 12小时缓释",
          "factory": "小象大药房"
        })];
    }
    return [new MedicineDrug({
        "name": "维生素C泡腾片 20片",
        "spec": "20片",
        "image": "assets/melatonin.jpg",
        "price": 19.9,
        "old": 32.0,
        "tag": "滋补保健",
        "desc": "增强免疫 · 酸甜好喝",
        "factory": "小象大药房"
      }), new MedicineDrug({
        "name": "褪黑素口服液 6支",
        "spec": "6支/盒",
        "image": "assets/melatonin.jpg",
        "price": 28.9,
        "old": 60.0,
        "tag": "助眠",
        "desc": "改善睡眠 · 不含激素",
        "factory": "小象大药房"
      })];
  }
}

// 模型 MedicineStore
export class MedicineStore {
  constructor() {
  }
}
MedicineStore.vm = new MedicineVm();

