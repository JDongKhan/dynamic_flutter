// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/viewmodels/message_detail_vm.dart 自动生成
// 重新生成：dart run build_runner build

import { AppNavigator } from '../base/app_navigator.js';
import { ChangeNotifier } from '../../flutter.js';

// 模型 MessageDetailVm
export class MessageDetailVm extends ChangeNotifier {
  constructor(args) {
    super(args);
    this.title = "美团官方客服";
    this.desc = "";
    this.date = "";
    this.kind = "chat";
    this.left = [];
    this.right = [];
  }
  get ready() {
    return (this.title !== "");
  }
  select(t, d, dt, k) {
    this.title = ((t === "") ? "美团官方客服" : t);
    this.desc = d;
    this.date = ((dt === "") ? "今天 12:30" : dt);
    this.kind = ((k === "") ? "chat" : k);
    this.left.clear();
    this.right.clear();
    if ((this.kind === "order")) {
      this.left.add("您好，您有一笔订单已送达，点击下方「查看订单」可以看到完整进度。");
      this.left.add(this.desc);
      this.right.add("好的，谢谢");
    } else {
      if ((this.kind === "coupon")) {
        this.left.add("您有一张新的优惠券到账：满 35 减 8，有效期 7 天，下单时自动抵扣。");
        this.right.add("收到，这就去用");
      } else {
        this.left.add(((this.desc === "") ? "您好，请问有什么可以帮您？" : this.desc));
        this.left.add("已为您转接人工客服，稍后会有专员跟进处理。");
        this.right.add("好的，麻烦尽快");
      }
    }
    this.notifyListeners();
  }
  open(t, d, dt, k) {
    this.select(t, d, dt, k);
    AppNavigator.openPage("/message/detail");
  }
  send(text) {
    if ((text === "")) {
      return;
    }
    this.right.add(text);
    this.left.add("已收到您的消息，客服正在处理中～");
    this.notifyListeners();
    AppNavigator.toast("已发送");
  }
}

// 模型 MessageDetailStore
export class MessageDetailStore {
  constructor() {
  }
  // 命名构造 MessageDetailStore._
  static _(args) {
    const __o = new MessageDetailStore(args);
    return __o;
  }
}
MessageDetailStore.vm = new MessageDetailVm();

