// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/viewmodels/paotui_vm.dart 自动生成
// 重新生成：dart run build_runner build

import { ChangeNotifier } from '../../flutter.js';

// 模型 PaotuiVm
export class PaotuiVm extends ChangeNotifier {
  constructor(args) {
    super(args);
    this.pills = [new Map([["label", "🧺 帮取送"], ["active", true]]), new Map([["label", "🛍️ 帮我买"], ["active", false]]), new Map([["label", "🙋 帮个忙"], ["active", false], ["badge", "帮搬运"]])];
    this.cars = [new Map([["text", "两轮车"], ["active", true]]), new Map([["text", "汽车"], ["active", false]]), new Map([["text", "地址簿"], ["active", false]])];
    this.addrFrom = new Map([["text", "取"], ["color", 0xFFFF8A00]]);
    this.addrTo = new Map([["text", "收"], ["color", 0xFF00B96B]]);
    this.services = [new Map([["icon", "🎫"], ["label", "帮我办事"], ["badge", "新升级"]]), new Map([["icon", "🍽️"], ["label", "餐厅取号"]]), new Map([["icon", "🧺"], ["label", "点餐帮取"]]), new Map([["icon", "📦"], ["label", "帮取快递"]]), new Map([["icon", "💬"], ["label", "更多服务"]])];
    this.promos = [new Map([["title", "美团跑腿"], ["desc", "神券大抢购"], ["bg", 0xFFFFFFFF], ["descColor", 0xFFFF6B00]]), new Map([["title", "充值赠"], ["desc", "1个红包可用"], ["bg", 0xFFFFF6D6], ["titleColor", 0xFF7A5B00], ["descColor", 0xFFB08200]])];
  }
}

