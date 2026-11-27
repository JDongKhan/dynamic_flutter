// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/viewmodels/message_vm.dart 自动生成
// 重新生成：dart run build_runner build

import { ChangeNotifier } from '../../flutter.js';

// 模型 MessageVm
export class MessageVm extends ChangeNotifier {
  constructor(args) {
    super(args);
    this.quickCards = [new Map([["title", "订单动态"], ["color", 0xFF2F7BFF], ["bg1", 0xFFEEF4FF], ["bg2", 0xFFE3EDFF], ["icon", "⚡"], ["name", "美团闪购"], ["desc", "商品已送达"], ["wide", false]]), new Map([["title", "服务提醒"], ["color", 0xFFFF4D6D], ["bg1", 0xFFFFF0F3], ["bg2", 0xFFFFE7EC], ["icon", "💳"], ["name", "美团钱包"], ["desc", "您月付11月账单…"], ["wide", false]]), new Map([["title", "粉丝福利"], ["color", 0xFFE09A00], ["bg1", 0xFFFFF8E3], ["bg2", 0xFFFFF2CC], ["icon", "🎁"], ["name", "曼玲粥（墨香路…"], ["desc", "您收到一张满35…"], ["wide", true]])];
    this.recent = [new Map([["image", "assets/food_table.jpg"], ["title", "李真彪盆盆水煮鱼(月苑店)"], ["desc", "[优惠券] 您收到一张满25减2的李真彪…"], ["date", "26/11/10"], ["orange", false]]), new Map([["image", "assets/buffet.jpg"], ["title", "锅圈食汇火锅烧烤超市(板仓…"], ["desc", "[邀您点评] 订单已送达，来评价一下吧～"], ["date", "26/11/08"], ["orange", false]])];
    this.earlier = [new Map([["emoji", "💬"], ["avatarBg", 0xFFDDF7E3], ["title", "已结束聊天"], ["desc", "您的订单已送达，如有配送问题，可先联…"], ["date", "26/11/08"], ["orange", false]]), new Map([["emoji", "🏪"], ["avatarBg", 0xFFFFE2CE], ["title", "美团官方补贴店"], ["desc", "[请您核对订单信息]"], ["date", "26/10/08"], ["orange", true]]), new Map([["emoji", "🛒"], ["avatarBg", 0xFFE3F3E6], ["title", "邻里生活万人药房旗舰店(快…"], ["desc", "[请您核对订单信息]"], ["date", "26/10/02"], ["orange", false]])];
    this.scale = [new Map([["score", "1"], ["label", "非常困难"]]), new Map([["score", "2"], ["label", "比较困难"]]), new Map([["score", "3"], ["label", "一般"]]), new Map([["score", "4"], ["label", "比较容易"]]), new Map([["score", "5"], ["label", "非常容易"]])];
  }
}

