// ignore_for_file: must_call_super
/// 购物车 VM：按店铺分组的商品数据 + 勾选 / 全选 / 数量 / 合计 / 结算。
///
/// 数据来自 `assets/api/cart.json`；勾选与数量只在内存里改，随后 `notifyListeners`
/// 让 View 重算合计。页面不再持有任何状态。
library;

import 'package:flutter/foundation.dart';

import '../base/api_client.dart';
import '../base/app_navigator.dart';

class CartVm extends ChangeNotifier {
  // 单例由 [CartStore] 持有、随 App 存活：页面卸载时 Provider 会调 dispose，
  // 这里刻意不调 super（否则之后再 notifyListeners 会抛「已销毁」），状态保留。
  @override
  void dispose() {}

  dynamic data;
  bool failed = false;

  /// 顶部筛选：0 全部 / 1 收藏 / 2 常购。
  int chip = 0;

  bool get ready => data != null;

  dynamic get stores => data['stores'];

  int get lineCount {
    int n = 0;
    for (var i = 0; i < stores.length; i++) {
      final lines = stores[i]['lines'];
      for (var j = 0; j < lines.length; j++) {
        n = n + 1;
      }
    }
    return n;
  }

  int get checkedCount {
    int n = 0;
    for (var i = 0; i < stores.length; i++) {
      final lines = stores[i]['lines'];
      for (var j = 0; j < lines.length; j++) {
        if (lines[j]['checked'] == true) n = n + 1;
      }
    }
    return n;
  }

  bool get allChecked {
    bool all = true;
    for (var i = 0; i < stores.length; i++) {
      final lines = stores[i]['lines'];
      for (var j = 0; j < lines.length; j++) {
        if (lines[j]['checked'] != true) all = false;
      }
    }
    return all;
  }

  double get total {
    double sum = 0;
    for (var i = 0; i < stores.length; i++) {
      final lines = stores[i]['lines'];
      for (var j = 0; j < lines.length; j++) {
        if (lines[j]['checked'] == true) {
          sum = sum + lines[j]['price'] * lines[j]['count'];
        }
      }
    }
    return sum;
  }

  String get totalText => total.toStringAsFixed(2);

  Future<void> load() async {
    data = await MpApi.get('assets/api/cart.json');
    failed = data == null;
    chip = 0;
    notifyListeners();
  }

  void selectChip(int index) {
    chip = index;
    notifyListeners();
  }

  void toggleLine(dynamic line) {
    line['checked'] = line['checked'] != true;
    notifyListeners();
  }

  void toggleStore(dynamic store) {
    final lines = store['lines'];
    bool all = true;
    for (var i = 0; i < lines.length; i++) {
      if (lines[i]['checked'] != true) all = false;
    }
    for (var i = 0; i < lines.length; i++) {
      lines[i]['checked'] = !all;
    }
    notifyListeners();
  }

  void changeCount(dynamic line, int delta) {
    final next = line['count'] + delta;
    if (next < 1) return;
    line['count'] = next;
    notifyListeners();
  }

  /// 商品详情页「加入购物车」：并进「小象超市」分组，同名商品累加数量。
  ///
  /// 新行交给宿主构造（[MpApi.buildCartLine]）：Dart 的 `{}` 在 JS 产物里是
  /// 原生 Map，与 cart.json 解析出的普通对象承载不同，混在同一个数组里会让
  /// 购物车页里「原样下标」的读取取不到值，所以统一用宿主回填的普通对象。
  Future<bool> addGoods({
    required String name,
    required String desc,
    required String image,
    required num price,
  }) async {
    if (data == null) return false;
    final stores = data['stores'];
    // ignore: avoid_init_to_null
    dynamic target = null;
    for (var i = 0; i < stores.length; i++) {
      if ('${stores[i]['name']}' == '小象超市') target = stores[i];
    }
    if (target == null) return false;
    final lines = target['lines'];
    for (var j = 0; j < lines.length; j++) {
      if ('${lines[j]['name']}' == name) {
        lines[j]['count'] = lines[j]['count'] + 1;
        lines[j]['checked'] = true;
        notifyListeners();
        return true;
      }
    }
    final Object? line = await MpApi.buildCartLine(image, name, desc, price);
    if (line == null) return false;
    lines.add(line);
    notifyListeners();
    return true;
  }

  void toggleAll() {
    final bool target = !allChecked;
    for (var i = 0; i < stores.length; i++) {
      final lines = stores[i]['lines'];
      for (var j = 0; j < lines.length; j++) {
        lines[j]['checked'] = target;
      }
    }
    notifyListeners();
  }

  // =========================================================================
  // 结算流程（购物车 → 确认订单 → 收银台 → 支付成功）
  // =========================================================================

  /// 收货信息（确认订单页首卡）。
  String addressName = '李女士';
  String addressPhone = '138****8899';
  String addressLabel = '家';
  String addressDetail = '南京市玄武区锁金村 4 号 3 栋 502 室';

  /// 配送方式：0 即时配送 / 1 到店自取。
  int deliveryMode = 0;

  String get deliveryText => deliveryMode == 0 ? '即时配送' : '到店自取';
  String get etaText => deliveryMode == 0 ? '预计 12:45 送达' : '预计 12:50 可取';

  /// 优惠与费用。
  num couponCut = 5;
  num packFee = 2;
  String couponName = '小象超市满 30 减 5';

  /// 订单备注（确认页填写，收银台/结果页只读）。
  String remark = '';

  /// 支付方式：0 微信支付 / 1 支付宝 / 2 银行卡。
  int payMethod = 0;
  String orderNo = '';
  bool paid = false;

  /// 支付时刻的实付金额与件数快照（支付后购物车勾选会被清掉，结果页只认快照）。
  num paidAmount = 0;
  int paidQty = 0;
  int _orderSeq = 0;

  /// 只保留有勾选商品的店铺（确认订单页的清单源）。
  List<CheckoutStore> get checkedStores {
    final List<CheckoutStore> out = <CheckoutStore>[];
    for (var i = 0; i < stores.length; i++) {
      final store = stores[i];
      final lines = store['lines'];
      final List<dynamic> picked = <dynamic>[];
      for (var j = 0; j < lines.length; j++) {
        if (lines[j]['checked'] == true) picked.add(lines[j]);
      }
      if (picked.isNotEmpty) {
        out.add(CheckoutStore(
          name: '${store['name']}',
          tag: '${store['tag']}',
          lines: picked,
        ));
      }
    }
    return out;
  }

  /// 已勾选商品总额。
  num get goodsAmount {
    num sum = 0;
    final List<CheckoutStore> list = checkedStores;
    for (var i = 0; i < list.length; i++) {
      final lines = list[i].lines;
      for (var j = 0; j < lines.length; j++) {
        if (lines[j]['checked'] == true) {
          sum = sum + lines[j]['price'] * lines[j]['count'];
        }
      }
    }
    return sum;
  }

  /// 已勾选商品件数（含数量）。
  int get checkedQty {
    int n = 0;
    final List<CheckoutStore> list = checkedStores;
    for (var i = 0; i < list.length; i++) {
      final lines = list[i].lines;
      for (var j = 0; j < lines.length; j++) {
        if (lines[j]['checked'] == true) {
          final int c = lines[j]['count'];
          n = n + c;
        }
      }
    }
    return n;
  }

  int get storeCount => checkedStores.length;

  /// 实付金额 = 商品 + 包装费 - 优惠（不减到负数）。
  num get payAmount {
    num v = goodsAmount + packFee - couponCut;
    if (v < 0) v = 0;
    return v;
  }

  String get goodsText => '¥${goodsAmount.toStringAsFixed(2)}';
  String get packText => '¥${packFee.toStringAsFixed(2)}';
  String get couponText => '-¥${couponCut.toStringAsFixed(2)}';
  String get payText => '¥${payAmount.toStringAsFixed(2)}';
  String get paidText => '¥${paidAmount.toStringAsFixed(2)}';

  String get payMethodName {
    if (payMethod == 1) return '支付宝';
    if (payMethod == 2) return '银行卡';
    return '微信支付';
  }

  void pickDelivery(int mode) {
    deliveryMode = mode;
    notifyListeners();
  }

  void pickPay(int mode) {
    payMethod = mode;
    notifyListeners();
  }

  /// 购物车「结算」：有勾选才进确认订单页。
  void settle() {
    if (checkedCount == 0) {
      AppNavigator.toast('请先选择要结算的商品');
      return;
    }
    deliveryMode = 0;
    AppNavigator.openPage(MpRoutes.cartConfirm);
  }

  /// 确认订单页「提交订单」→ 生成单号进收银台。
  void submitOrder() {
    _orderSeq = _orderSeq + 1;
    final int seq = _orderSeq;
    orderNo = 'XC261128000$seq';
    paid = false;
    AppNavigator.openPage(MpRoutes.cartPay);
  }

  /// 收银台「确认支付」→ 已支付的行取消勾选（留在列表里，可再次加购）。
  void pay() {
    paidAmount = payAmount;
    paidQty = checkedQty;
    paid = true;
    final List<CheckoutStore> list = checkedStores;
    for (var i = 0; i < list.length; i++) {
      final lines = list[i].lines;
      for (var j = 0; j < lines.length; j++) {
        lines[j]['checked'] = false;
      }
    }
    notifyListeners();
    AppNavigator.openPage(MpRoutes.cartDone);
  }
}

/// 确认订单页的一个店铺分组（勾选行快照，行对象仍指向购物车数据）。
class CheckoutStore {
  CheckoutStore({required this.name, required this.tag, required this.lines});

  final String name;
  final String tag;
  final List<dynamic> lines;
}

/// 购物车全流程共用的唯一 VM：购物车 tab 与后面三屏拿同一个实例，
/// 勾选 / 数量 / 地址 / 支付方式天然跨页面保留。
class CartStore {
  const CartStore._();

  static final CartVm vm = CartVm()..load();
}
