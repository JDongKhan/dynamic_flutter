/// 购物车 VM：按店铺分组的商品数据 + 勾选 / 全选 / 数量 / 合计 / 结算。
///
/// 数据来自 `assets/api/cart.json`；勾选与数量只在内存里改，随后 `notifyListeners`
/// 让 View 重算合计。页面不再持有任何状态。
library;

import 'package:flutter/foundation.dart';

import '../base/api_client.dart';
import '../base/app_navigator.dart';

class CartVm extends ChangeNotifier {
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

  Future<void> settle() async {
    final n = checkedCount;
    if (n == 0) {
      await AppNavigator.toast('请先选择要结算的商品');
      return;
    }
    await AppNavigator.toast('已选 $n 件，合计 ¥$totalText');
  }
}
