// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/viewmodels/mine_vm.dart 自动生成
// 重新生成：dart run build_runner build

import { ChangeNotifier } from '../../flutter.js';

// 模型 MineVm
export class MineVm extends ChangeNotifier {
  constructor(args) {
    super(args);
    this.headerActions = [new Map([["icon", "🎧"], ["label", "客服"]]), new Map([["icon", "⚙️"], ["label", "设置"]])];
    this.goldTiles = [new Map([["emoji", "🎁"], ["label", "惊喜多选1"]]), new Map([["emoji", "💰"], ["label", "会员神券包"]]), new Map([["emoji", "🕒"], ["label", "延迟退房"]])];
    this.goldCells = [new Map([["price", "12"], ["label", "外卖大额神券"]]), new Map([["price", "12"], ["label", "堂食膨胀神券"]]), new Map([["price", "9"], ["label", "堂食神券"]])];
    this.serviceItems = [new Map([["emoji", "⭐"], ["label", "收藏"]]), new Map([["emoji", "🕘"], ["label", "浏览记录"]]), new Map([["emoji", "🎫"], ["label", "红包卡券"]]), new Map([["emoji", "🪙"], ["label", "美团币"], ["badge", "25"]])];
    this.orderItems = [new Map([["emoji", "📋"], ["label", "全部订单"], ["dot", false]]), new Map([["emoji", "🕐"], ["label", "待收货/使用"], ["dot", false]]), new Map([["emoji", "💬"], ["label", "待评价"], ["dot", true]]), new Map([["emoji", "💴"], ["label", "退款售后"], ["dot", false]])];
    this.walletLeft = new Map([["title", "美团 借钱"], ["tag", "推荐"], ["amount", "8,600"], ["unit", "元"], ["desc", "点击领：14天免息券"], ["descColor", 0xFFFF6B00]]);
    this.walletRight = new Map([["title", "美团月付"], ["amount", "3"], ["unit", "张"], ["desc", "现金券待领"], ["descColor", 0xFF999999]]);
    this.tools = [new Map([["emoji", "🧾"], ["label", "开发票"]]), new Map([["emoji", "👥"], ["label", "小美评审团"]]), new Map([["emoji", "🤝"], ["label", "我的公益"]]), new Map([["emoji", "🍱"], ["label", "员工餐补"]]), new Map([["emoji", "🏷️"], ["label", "入驻美团"]]), new Map([["emoji", "🏪"], ["label", "我的店铺"]]), new Map([["emoji", "➕"], ["label", "添加商户"]]), new Map([["emoji", "▦"], ["label", "更多工具"]]), new Map([["emoji", "📒"], ["label", "记账本"]]), new Map([["emoji", "💳"], ["label", "银行卡"]]), new Map([["emoji", "🎧"], ["label", "客服中心"]]), new Map([["emoji", "✍️"], ["label", "意见反馈"]])];
  }
}

