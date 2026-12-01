import 'package:flutter/foundation.dart';

import '../base/app_navigator.dart';

/// 24h 服务里的一个品类入口。
class MedicineService {
  MedicineService({required this.emoji, required this.label, required this.badge, required this.key});

  final String emoji;
  final String label;
  final String badge;
  final String key;
}

/// 美团补贴里的一个商品。
class MedicineDeal {
  MedicineDeal({required this.image, required this.title, required this.price, required this.old, required this.unit});

  final String image;
  final String title;
  final num price;
  final num old;
  final String unit;
}

/// 药品列表 / 详情用的一个药品。
class MedicineDrug {
  MedicineDrug({required this.name, required this.spec, required this.image, required this.price, required this.old, required this.tag, required this.desc, required this.factory});

  final String name;
  final String spec;
  final String image;
  final num price;
  final num old;
  final String tag;
  final String desc;
  final String factory;
}

/// 购药车里的一行。
class MedicineCartLine {
  MedicineCartLine({required this.name, required this.image, required this.spec, required this.price, this.qty = 1});

  final String name;
  final String image;
  final String spec;
  final num price;
  final int qty;
}

/// 看病买药（`/medicine`）：二级页 + 药品列表 + 药品详情 + 支付成功，共用一个实例。
class MedicineVm extends ChangeNotifier {
  /// 顶部页签：0 推荐 / 1 问医生 / 2 做检测 / 3 成人情趣 / 4 滋补保健。
  int tab = 0;
  final List<String> tabs = const ['推荐', '问医生', '做检测', '成人情趣', '滋补保健'];

  /// 24h 服务两行品类（2 行 × 6 列，第二列起是半露的）。
  final List<MedicineService> services = [
    MedicineService(emoji: '🍃', label: '感冒发烧', badge: '甲乙流', key: 'cold'),
    MedicineService(emoji: '👦', label: '儿童用药', badge: '', key: 'kid'),
    MedicineService(emoji: '💊', label: '男科用药', badge: '', key: 'male'),
    MedicineService(emoji: '🍼', label: '避孕测孕', badge: '', key: 'birth'),
    MedicineService(emoji: '🦠', label: '肠胃消化', badge: '', key: 'stomach'),
    MedicineService(emoji: '🍑', label: '咳嗽咳痰', badge: '', key: 'cough'),
    MedicineService(emoji: '🏪', label: '自营大药房', badge: '自营', key: 'store'),
    MedicineService(emoji: '🧪', label: '原研药', badge: '原研', key: 'origin'),
    MedicineService(emoji: '🦷', label: '口腔/看牙', badge: '', key: 'tooth'),
    MedicineService(emoji: '🤰', label: '妇儿医院', badge: '', key: 'women'),
    MedicineService(emoji: '👁️', label: '眼科/配镜', badge: '', key: 'eye'),
    MedicineService(emoji: '🌿', label: '中医调理', badge: '', key: 'tcm'),
  ];

  /// 美团补贴商品。
  final List<MedicineDeal> deals = [
    MedicineDeal(image: 'assets/melatonin.jpg', title: '褪黑素口服液', price: 28.9, old: 60.0, unit: '瓶'),
    MedicineDeal(image: 'assets/ibuprofen.jpg', title: '自营布洛芬', price: 2.9, old: 40.0, unit: '盒'),
    MedicineDeal(image: 'assets/checkup_card.jpg', title: '中青年女性体检', price: 154, old: 159, unit: '份'),
    MedicineDeal(image: 'assets/ibuprofen.jpg', title: '感冒灵颗粒', price: 13.8, old: 22.8, unit: '盒'),
    MedicineDeal(image: 'assets/melatonin.jpg', title: '维生素C泡腾片', price: 19.9, old: 32.0, unit: '瓶'),
    MedicineDeal(image: 'assets/checkup_card.jpg', title: '入职体检套餐', price: 99, old: 199, unit: '份'),
  ];

  /// 秒问医生头像。
  final String doctorAvatar = 'assets/doctor.jpg';

  /// 右侧三精蓝瓶 banner。
  final String bannerImage = 'assets/cold_banner.jpg';

  /// 底部红包条文案。
  final String redPacketText = '1张4元红包待使用';

  /// 健康指数。
  final String healthIndex = '甲流易感·健康指数93';

  /// 当前品类（列表页标题）。
  String catName = '感冒发烧';

  /// 药品列表。
  List<MedicineDrug> drugs = [];

  /// 购药车。
  final List<MedicineCartLine> cart = [];

  /// 详情页当前药品下标。
  int drugIndex = 0;

  /// 下单数量。
  int qty = 1;

  /// 订单号。
  String orderNo = '';

  /// 是否要求处方才展示的处方药提示。
  final String rxTip = '处方药需凭处方购买，下单后由药师审核';

  int get totalCount {
    int total = 0;
    for (var i = 0; i < cart.length; i++) {
      total = total + cart[i].qty;
    }
    return total;
  }

  num get cartTotal {
    num total = 0;
    for (var i = 0; i < cart.length; i++) {
      total = total + cart[i].price * cart[i].qty;
    }
    return total;
  }

  String get cartTotalText => '¥${cartTotal.toStringAsFixed(1)}';

  MedicineDrug get current => drugs[drugIndex];

  String get currentPriceText => '¥${current.price.toStringAsFixed(1)}';
  String get currentOldText => '¥${current.old.toStringAsFixed(1)}';
  String get qtyTotalText => '¥${(current.price * qty).toStringAsFixed(1)}';

  void pickTab(int i) {
    tab = i;
    notifyListeners();
  }

  /// 从 24h 服务九个品类里选一个，进入药品列表。
  void openCat(int i) {
    final MedicineService svc = services[i];
    catName = svc.label;
    drugs = _buildDrugs(svc.key);
    drugIndex = 0;
    qty = 1;
    AppNavigator.openPage(MpRoutes.medicineList);
  }

  /// 点补贴商品 → 进同一个药品列表（用补贴品作为列表内容）。
  void openDeal(int i) {
    final MedicineDeal deal = deals[i];
    catName = deal.title;
    drugs = [
      MedicineDrug(name: deal.title, spec: '标准装', image: deal.image, price: deal.price, old: deal.old, tag: '美团补贴', desc: '自营正品 · 假一赔十', factory: '小象大药房'),
      MedicineDrug(name: '${deal.title} 2件装', spec: '2件装', image: deal.image, price: deal.price * 2, old: deal.old * 2, tag: '多买更省', desc: '一次囤够 · 省心省力', factory: '小象大药房'),
    ];
    drugIndex = 0;
    qty = 1;
    AppNavigator.openPage(MpRoutes.medicineList);
  }

  void openDrug(int i) {
    drugIndex = i;
    qty = 1;
    AppNavigator.openPage(MpRoutes.medicineDetail);
  }

  void incQty() {
    qty = qty + 1;
    notifyListeners();
  }

  void decQty() {
    if (qty > 1) {
      qty = qty - 1;
      notifyListeners();
    }
  }

  /// 加入购药车。
  void addCart() {
    final MedicineDrug d = current;
    final String image = d.image;
    final String name = d.name;
    final String spec = d.spec;
    final num price = d.price;
    for (var i = 0; i < qty; i++) {
      cart.add(MedicineCartLine(name: name, image: image, spec: spec, price: price));
    }
    AppNavigator.toast('已加入购药车');
    notifyListeners();
  }

  /// 立即购买 → 支付成功页。
  void buyNow() {
    orderNo = 'YP2611280001';
    notifyListeners();
    AppNavigator.openPage(MpRoutes.medicineDone);
  }

  List<MedicineDrug> _buildDrugs(String key) {
    if (key == 'kid') {
      return [
        MedicineDrug(name: '小儿氨酚黄那敏颗粒 10袋', spec: '10袋/盒', image: 'assets/ibuprofen.jpg', price: 12.9, old: 19.8, tag: '儿科常用', desc: '缓解儿童发热 · 鼻塞流涕', factory: '三精制药'),
        MedicineDrug(name: '儿童布洛芬混悬液 100ml', spec: '100ml', image: 'assets/melatonin.jpg', price: 15.8, old: 26.0, tag: '自营', desc: '6个月以上儿童可用', factory: '小象大药房'),
        MedicineDrug(name: '小儿止咳糖浆 120ml', spec: '120ml', image: 'assets/ibuprofen.jpg', price: 18.9, old: 29.9, tag: '止咳', desc: '缓解儿童咳嗽咳痰', factory: '葵花药业'),
        MedicineDrug(name: '小儿感冒颗粒 10袋', spec: '10袋/盒', image: 'assets/melatonin.jpg', price: 16.9, old: 25.8, tag: '常备', desc: '疏风解表 · 清热解毒', factory: '华润三九'),
        MedicineDrug(name: '儿童健胃消食片 36片', spec: '36片', image: 'assets/checkup_card.jpg', price: 13.9, old: 21.9, tag: '消化', desc: '改善儿童积食 · 食欲不振', factory: '江中制药'),
        MedicineDrug(name: '儿童维生素D滴剂 30粒', spec: '30粒', image: 'assets/melatonin.jpg', price: 29.9, old: 45.0, tag: '营养', desc: '促进钙吸收 · 骨骼发育', factory: '小象大药房'),
        MedicineDrug(name: '儿童退热贴 6片', spec: '6片/盒', image: 'assets/ibuprofen.jpg', price: 9.9, old: 16.9, tag: '物理降温', desc: '凝胶散热 · 持续 8 小时', factory: '小林制药'),
        MedicineDrug(name: '儿童海盐水鼻腔喷雾 60ml', spec: '60ml', image: 'assets/checkup_card.jpg', price: 24.9, old: 39.0, tag: '护理', desc: '缓解鼻塞 · 温和不刺激', factory: '小象大药房'),
      ];
    }
    if (key == 'stomach') {
      return [
        MedicineDrug(name: '肠炎宁片 48片', spec: '48片/盒', image: 'assets/ibuprofen.jpg', price: 18.5, old: 29.9, tag: '肠胃用药', desc: '清热利湿 · 急性肠胃炎', factory: '康恩贝'),
        MedicineDrug(name: '益生菌冻干粉 20袋', spec: '20袋', image: 'assets/checkup_card.jpg', price: 39.9, old: 68.0, tag: '调理', desc: '调节肠道菌群', factory: '合生元'),
        MedicineDrug(name: '蒙脱石散 10袋', spec: '10袋/盒', image: 'assets/ibuprofen.jpg', price: 12.8, old: 19.9, tag: '止泻', desc: '成人儿童均可使用', factory: '博福-益普生'),
        MedicineDrug(name: '奥美拉唑肠溶胶囊 14粒', spec: '14粒/盒', image: 'assets/melatonin.jpg', price: 15.9, old: 26.9, tag: '胃药', desc: '缓解胃酸过多 · 胃痛烧心', factory: '小象大药房'),
        MedicineDrug(name: '铝碳酸镁咀嚼片 20片', spec: '20片/盒', image: 'assets/checkup_card.jpg', price: 21.9, old: 34.9, tag: '胃黏膜', desc: '中和胃酸 · 起效快', factory: '拜耳'),
        MedicineDrug(name: '健胃消食片 32片', spec: '32片', image: 'assets/ibuprofen.jpg', price: 9.9, old: 15.9, tag: '消食', desc: '健胃消食 · 脘腹胀满', factory: '江中制药'),
        MedicineDrug(name: '藿香正气口服液 10支', spec: '10支/盒', image: 'assets/melatonin.jpg', price: 16.9, old: 25.9, tag: '常备', desc: '解表化湿 · 夏日必备', factory: '太极集团'),
        MedicineDrug(name: '乳果糖口服液 100ml', spec: '100ml', image: 'assets/checkup_card.jpg', price: 26.9, old: 42.0, tag: '通便', desc: '温和缓解便秘', factory: '雅培'),
      ];
    }
    if (key == 'store' || key == 'cold') {
      return [
        MedicineDrug(name: '复方氨酚烷胺片 12片', spec: '12片/盒', image: 'assets/ibuprofen.jpg', price: 9.9, old: 15.9, tag: '甲乙流', desc: '缓解发热头痛 · 鼻塞咽痛', factory: '小象大药房'),
        MedicineDrug(name: '感冒灵颗粒 10袋', spec: '10袋', image: 'assets/melatonin.jpg', price: 13.8, old: 22.8, tag: '销量榜', desc: '辛凉解表 · 清热解毒', factory: '华润三九'),
        MedicineDrug(name: '布洛芬缓释胶囊 20粒', spec: '20粒/盒', image: 'assets/ibuprofen.jpg', price: 2.9, old: 40.0, tag: '美团补贴', desc: '退热镇痛 · 12小时缓释', factory: '小象大药房'),
        MedicineDrug(name: '连花清瘟胶囊 24粒', spec: '24粒/盒', image: 'assets/checkup_card.jpg', price: 14.9, old: 24.9, tag: '清瘟', desc: '清瘟解毒 · 宣肺泄热', factory: '以岭药业'),
        MedicineDrug(name: '板蓝根颗粒 20袋', spec: '20袋/包', image: 'assets/melatonin.jpg', price: 12.9, old: 19.9, tag: '常备', desc: '清热解毒 · 凉血利咽', factory: '白云山'),
        MedicineDrug(name: '对乙酰氨基酚片 20片', spec: '20片/盒', image: 'assets/ibuprofen.jpg', price: 6.9, old: 12.9, tag: '退热', desc: '普通感冒或流感引起的发热', factory: '小象大药房'),
        MedicineDrug(name: '阿莫西林胶囊 24粒', spec: '24粒/盒', image: 'assets/checkup_card.jpg', price: 13.9, old: 22.9, tag: '处方药', desc: '需凭处方购买 · 抗菌消炎', factory: '联邦制药'),
        MedicineDrug(name: '999感冒灵颗粒 9袋', spec: '9袋/盒', image: 'assets/melatonin.jpg', price: 11.9, old: 18.9, tag: '经典', desc: '缓解感冒引起的头痛发热', factory: '华润三九'),
      ];
    }
    return [
      MedicineDrug(name: '维生素C泡腾片 20片', spec: '20片', image: 'assets/melatonin.jpg', price: 19.9, old: 32.0, tag: '滋补保健', desc: '增强免疫 · 酸甜好喝', factory: '小象大药房'),
      MedicineDrug(name: '褪黑素口服液 6支', spec: '6支/盒', image: 'assets/melatonin.jpg', price: 28.9, old: 60.0, tag: '助眠', desc: '改善睡眠 · 不含激素', factory: '小象大药房'),
      MedicineDrug(name: '钙片 60片', spec: '60片/瓶', image: 'assets/checkup_card.jpg', price: 39.9, old: 65.0, tag: '补钙', desc: '碳酸钙D3 · 中老年适用', factory: '钙尔奇'),
      MedicineDrug(name: '复合维生素 60片', spec: '60片/瓶', image: 'assets/melatonin.jpg', price: 49.9, old: 79.0, tag: '综合营养', desc: '多种维生素与矿物质', factory: '善存'),
      MedicineDrug(name: '乳清蛋白粉 400g', spec: '400g', image: 'assets/checkup_card.jpg', price: 99, old: 159, tag: '营养', desc: '补充优质蛋白 · 增强体质', factory: '汤臣倍健'),
      MedicineDrug(name: '深海鱼油 100粒', spec: '100粒/瓶', image: 'assets/melatonin.jpg', price: 59.9, old: 99.0, tag: '心脑血管', desc: '富含Omega-3', factory: '小象大药房'),
      MedicineDrug(name: '益生菌固体饮料 20袋', spec: '20袋', image: 'assets/checkup_card.jpg', price: 45.9, old: 72.0, tag: '肠道', desc: '调节肠道菌群平衡', factory: '合生元'),
      MedicineDrug(name: '叶黄素软胶囊 60粒', spec: '60粒/瓶', image: 'assets/melatonin.jpg', price: 55.9, old: 89.0, tag: '护眼', desc: '缓解视疲劳 · 上班族适用', factory: '汤臣倍健'),
    ];
  }
}

/// 单例（同一模块只求值一次，多个页面共享购药车）。
class MedicineStore {
  static final MedicineVm vm = MedicineVm();
}
