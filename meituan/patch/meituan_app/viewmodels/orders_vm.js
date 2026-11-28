// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/viewmodels/orders_vm.dart 自动生成
// 重新生成：dart run build_runner build

import { AppNavigator } from '../base/app_navigator.js';
import { ChangeNotifier } from '../../flutter.js';

// 模型 OrdersVm
export class OrdersVm extends ChangeNotifier {
  constructor(args) {
    super(args);
    this.chip = 0;
    this.selectedNo = "";
    this.chips = ["全部", "待付款", "待收货", "待评价", "退款售后"];
    this.orders = [new Map([["no", "XC2611280001"], ["status", 2], ["statusText", "待收货"], ["store", "小象超市"], ["title", "缤纷什锦小番茄 400g 等 2 件"], ["image", "assets/tomato_mix.jpg"], ["amount", "177.87"], ["time", "今天 12:20"], ["tip", "骑手正在配送，预计 12:45 送达"]]), new Map([["no", "TG2611270009"], ["status", 2], ["statusText", "待收货"], ["store", "宝记烧烤（月苑店）"], ["title", "【吃肉吃到爽】3-4 人餐"], ["image", "assets/skewers.jpg"], ["amount", "139.00"], ["time", "11-27 19:32"], ["tip", "到店出示券码即可核销，有效期至 12-31"]]), new Map([["no", "WM2611260142"], ["status", 3], ["statusText", "待评价"], ["store", "清味小厨（月苑店）"], ["title", "神券 | 清味小厨 3-4 人餐"], ["image", "assets/food_table.jpg"], ["amount", "139.00"], ["time", "11-26 18:05"], ["tip", "评价可得 50 美团币，晒图再得 5 元券"]]), new Map([["no", "CT2611250088"], ["status", 1], ["statusText", "待付款"], ["store", "小象超市"], ["title", "国产千禧小番茄 500g × 3"], ["image", "assets/tomato_plain.jpg"], ["amount", "20.97"], ["time", "11-25 09:14"], ["tip", "订单将在 15 分钟后自动取消"]]), new Map([["no", "RF2611200071"], ["status", 4], ["statusText", "退款中"], ["store", "美团优选"], ["title", "退款：双层芝士牛肉堡 + 可乐"], ["image", "assets/burger.jpg"], ["amount", "25.90"], ["time", "11-20 12:40"], ["tip", "退款审核中，预计 1-3 个工作日原路退回"]])];
  }
  get visible() {
    if ((this.chip === 0)) {
      return this.orders;
    }
    const out = [];
    for (let i = 0; (i < this.orders.length); (i++)) {
      if ((this.orders[i]["status"] === this.chip)) {
        out.add(this.orders[i]);
      }
    }
    return out;
  }
  selectChip(index) {
    this.chip = index;
    this.notifyListeners();
  }
  openList(chipIndex) {
    this.selectChip(chipIndex);
    AppNavigator.openPage("/orders");
  }
  openDetail(no) {
    this.select(no);
    AppNavigator.openPage("/orders/detail");
  }
  select(no) {
    this.selectedNo = no;
    this.notifyListeners();
  }
  get detail() {
    for (let i = 0; (i < this.orders.length); (i++)) {
      if (("" + this.orders[i]["no"] === this.selectedNo)) {
        return this.orders[i];
      }
    }
    return null;
  }
  get selectedTip() {
    const order = this.detail;
    return ((__nn(order) == null) ? "" : "" + __nn(__idx(order, "tip")));
  }
}

// 模型 OrderStore
export class OrderStore {
  constructor() {
  }
  // 命名构造 OrderStore._
  static _(args) {
    const __o = new OrderStore(args);
    return __o;
  }
}
OrderStore.vm = new OrdersVm();

