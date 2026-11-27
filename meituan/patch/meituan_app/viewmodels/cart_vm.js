// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/viewmodels/cart_vm.dart 自动生成
// 重新生成：dart run build_runner build

import { MpApi } from '../base/api_client.js';
import { AppNavigator } from '../base/app_navigator.js';
import { ChangeNotifier } from '../../flutter.js';

// 模型 CartVm
export class CartVm extends ChangeNotifier {
  constructor(args) {
    super(args);
    this.data = null;
    this.failed = false;
    this.chip = 0;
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
  async settle() {
    const n = this.checkedCount;
    if ((n === 0)) {
      await AppNavigator.toast("请先选择要结算的商品");
      return;
    }
    await AppNavigator.toast("已选 " + n + " 件，合计 ¥" + this.totalText);
  }
}

