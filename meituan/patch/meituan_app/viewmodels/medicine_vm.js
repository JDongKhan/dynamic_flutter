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
    this.deals = [new MedicineDeal({image: "assets/melatonin.jpg", title: "褪黑素口服液", price: 28.9, old: 60.0, unit: "瓶"}), new MedicineDeal({image: "assets/ibuprofen.jpg", title: "自营布洛芬", price: 2.9, old: 40.0, unit: "盒"}), new MedicineDeal({image: "assets/checkup_card.jpg", title: "中青年女性体检", price: 154, old: 159, unit: "份"}), new MedicineDeal({image: "assets/ibuprofen.jpg", title: "感冒灵颗粒", price: 13.8, old: 22.8, unit: "盒"}), new MedicineDeal({image: "assets/melatonin.jpg", title: "维生素C泡腾片", price: 19.9, old: 32.0, unit: "瓶"}), new MedicineDeal({image: "assets/checkup_card.jpg", title: "入职体检套餐", price: 99, old: 199, unit: "份"})];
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
        }), new MedicineDrug({
          "name": "小儿止咳糖浆 120ml",
          "spec": "120ml",
          "image": "assets/ibuprofen.jpg",
          "price": 18.9,
          "old": 29.9,
          "tag": "止咳",
          "desc": "缓解儿童咳嗽咳痰",
          "factory": "葵花药业"
        }), new MedicineDrug({
          "name": "小儿感冒颗粒 10袋",
          "spec": "10袋/盒",
          "image": "assets/melatonin.jpg",
          "price": 16.9,
          "old": 25.8,
          "tag": "常备",
          "desc": "疏风解表 · 清热解毒",
          "factory": "华润三九"
        }), new MedicineDrug({
          "name": "儿童健胃消食片 36片",
          "spec": "36片",
          "image": "assets/checkup_card.jpg",
          "price": 13.9,
          "old": 21.9,
          "tag": "消化",
          "desc": "改善儿童积食 · 食欲不振",
          "factory": "江中制药"
        }), new MedicineDrug({
          "name": "儿童维生素D滴剂 30粒",
          "spec": "30粒",
          "image": "assets/melatonin.jpg",
          "price": 29.9,
          "old": 45.0,
          "tag": "营养",
          "desc": "促进钙吸收 · 骨骼发育",
          "factory": "小象大药房"
        }), new MedicineDrug({
          "name": "儿童退热贴 6片",
          "spec": "6片/盒",
          "image": "assets/ibuprofen.jpg",
          "price": 9.9,
          "old": 16.9,
          "tag": "物理降温",
          "desc": "凝胶散热 · 持续 8 小时",
          "factory": "小林制药"
        }), new MedicineDrug({
          "name": "儿童海盐水鼻腔喷雾 60ml",
          "spec": "60ml",
          "image": "assets/checkup_card.jpg",
          "price": 24.9,
          "old": 39.0,
          "tag": "护理",
          "desc": "缓解鼻塞 · 温和不刺激",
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
        }), new MedicineDrug({
          "name": "蒙脱石散 10袋",
          "spec": "10袋/盒",
          "image": "assets/ibuprofen.jpg",
          "price": 12.8,
          "old": 19.9,
          "tag": "止泻",
          "desc": "成人儿童均可使用",
          "factory": "博福-益普生"
        }), new MedicineDrug({
          "name": "奥美拉唑肠溶胶囊 14粒",
          "spec": "14粒/盒",
          "image": "assets/melatonin.jpg",
          "price": 15.9,
          "old": 26.9,
          "tag": "胃药",
          "desc": "缓解胃酸过多 · 胃痛烧心",
          "factory": "小象大药房"
        }), new MedicineDrug({
          "name": "铝碳酸镁咀嚼片 20片",
          "spec": "20片/盒",
          "image": "assets/checkup_card.jpg",
          "price": 21.9,
          "old": 34.9,
          "tag": "胃黏膜",
          "desc": "中和胃酸 · 起效快",
          "factory": "拜耳"
        }), new MedicineDrug({
          "name": "健胃消食片 32片",
          "spec": "32片",
          "image": "assets/ibuprofen.jpg",
          "price": 9.9,
          "old": 15.9,
          "tag": "消食",
          "desc": "健胃消食 · 脘腹胀满",
          "factory": "江中制药"
        }), new MedicineDrug({
          "name": "藿香正气口服液 10支",
          "spec": "10支/盒",
          "image": "assets/melatonin.jpg",
          "price": 16.9,
          "old": 25.9,
          "tag": "常备",
          "desc": "解表化湿 · 夏日必备",
          "factory": "太极集团"
        }), new MedicineDrug({
          "name": "乳果糖口服液 100ml",
          "spec": "100ml",
          "image": "assets/checkup_card.jpg",
          "price": 26.9,
          "old": 42.0,
          "tag": "通便",
          "desc": "温和缓解便秘",
          "factory": "雅培"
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
        }), new MedicineDrug({
          "name": "连花清瘟胶囊 24粒",
          "spec": "24粒/盒",
          "image": "assets/checkup_card.jpg",
          "price": 14.9,
          "old": 24.9,
          "tag": "清瘟",
          "desc": "清瘟解毒 · 宣肺泄热",
          "factory": "以岭药业"
        }), new MedicineDrug({
          "name": "板蓝根颗粒 20袋",
          "spec": "20袋/包",
          "image": "assets/melatonin.jpg",
          "price": 12.9,
          "old": 19.9,
          "tag": "常备",
          "desc": "清热解毒 · 凉血利咽",
          "factory": "白云山"
        }), new MedicineDrug({
          "name": "对乙酰氨基酚片 20片",
          "spec": "20片/盒",
          "image": "assets/ibuprofen.jpg",
          "price": 6.9,
          "old": 12.9,
          "tag": "退热",
          "desc": "普通感冒或流感引起的发热",
          "factory": "小象大药房"
        }), new MedicineDrug({
          "name": "阿莫西林胶囊 24粒",
          "spec": "24粒/盒",
          "image": "assets/checkup_card.jpg",
          "price": 13.9,
          "old": 22.9,
          "tag": "处方药",
          "desc": "需凭处方购买 · 抗菌消炎",
          "factory": "联邦制药"
        }), new MedicineDrug({
          "name": "999感冒灵颗粒 9袋",
          "spec": "9袋/盒",
          "image": "assets/melatonin.jpg",
          "price": 11.9,
          "old": 18.9,
          "tag": "经典",
          "desc": "缓解感冒引起的头痛发热",
          "factory": "华润三九"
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
      }), new MedicineDrug({
        "name": "钙片 60片",
        "spec": "60片/瓶",
        "image": "assets/checkup_card.jpg",
        "price": 39.9,
        "old": 65.0,
        "tag": "补钙",
        "desc": "碳酸钙D3 · 中老年适用",
        "factory": "钙尔奇"
      }), new MedicineDrug({
        "name": "复合维生素 60片",
        "spec": "60片/瓶",
        "image": "assets/melatonin.jpg",
        "price": 49.9,
        "old": 79.0,
        "tag": "综合营养",
        "desc": "多种维生素与矿物质",
        "factory": "善存"
      }), new MedicineDrug({
        "name": "乳清蛋白粉 400g",
        "spec": "400g",
        "image": "assets/checkup_card.jpg",
        "price": 99,
        "old": 159,
        "tag": "营养",
        "desc": "补充优质蛋白 · 增强体质",
        "factory": "汤臣倍健"
      }), new MedicineDrug({
        "name": "深海鱼油 100粒",
        "spec": "100粒/瓶",
        "image": "assets/melatonin.jpg",
        "price": 59.9,
        "old": 99.0,
        "tag": "心脑血管",
        "desc": "富含Omega-3",
        "factory": "小象大药房"
      }), new MedicineDrug({
        "name": "益生菌固体饮料 20袋",
        "spec": "20袋",
        "image": "assets/checkup_card.jpg",
        "price": 45.9,
        "old": 72.0,
        "tag": "肠道",
        "desc": "调节肠道菌群平衡",
        "factory": "合生元"
      }), new MedicineDrug({
        "name": "叶黄素软胶囊 60粒",
        "spec": "60粒/瓶",
        "image": "assets/melatonin.jpg",
        "price": 55.9,
        "old": 89.0,
        "tag": "护眼",
        "desc": "缓解视疲劳 · 上班族适用",
        "factory": "汤臣倍健"
      })];
  }
}

// 模型 MedicineStore
export class MedicineStore {
  constructor() {
  }
}
MedicineStore.vm = new MedicineVm();

