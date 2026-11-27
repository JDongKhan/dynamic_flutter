// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/viewmodels/leisure_vm.dart 自动生成
// 重新生成：dart run build_runner build

import { ChangeNotifier } from '../../flutter.js';

// 模型 LeisureVm
export class LeisureVm extends ChangeNotifier {
  constructor(args) {
    super(args);
    this.navItems = ["🎡|休闲玩乐", "🎟️|优惠", "✦|小团", "📍|附近活动", "📋|订单"];
    this.navActive = 0;
    this.header = new Map([["title", "休闲玩乐"], ["location", "📍 跃新园小区"], ["hintIcon", "🔥"], ["hint", "密室主题榜全新发布"], ["search", "搜索"], ["image", "assets/escape.jpg"]]);
    this.cats = [new Map([["emoji", "👍"], ["label", "推荐"]]), new Map([["emoji", "💆"], ["label", "按摩足疗"]]), new Map([["emoji", "🛁"], ["label", "洗浴汗蒸"]]), new Map([["emoji", "🎤"], ["label", "KTV"]]), new Map([["emoji", "💻"], ["label", "网吧电竞"]]), new Map([["emoji", "🎬"], ["label", "私人影院"]]), new Map([["emoji", "🎱"], ["label", "台球馆"]]), new Map([["emoji", "🃏"], ["label", "棋牌室"]]), new Map([["emoji", "🧩"], ["label", "组局活动"]]), new Map([["emoji", "🎭"], ["label", "演出赛事"]])];
    this.filters = [new Map([["text", "全部"], ["active", true]]), new Map([["text", "推拿养生"], ["active", false]]), new Map([["text", "SPA"], ["active", false]]), new Map([["text", "休闲足浴"], ["active", false]])];
    this.sorts = [new Map([["text", "附近"], ["color", 0xFF555555]]), new Map([["text", "智能排序"], ["color", 0xFF555555]]), new Map([["text", "筛选"], ["color", 0xFF555555]]), new Map([["text", "🕐 1小时内可订"], ["color", 0xFFFF6B2C]]), new Map([["text", "神券"], ["color", 0xFFFF6B2C]])];
    this.stores = [new Map([["image", "assets/spa.jpg"], ["name", "洛尘轩轻奢SPA养生"], ["rating", "3.4分"], ["sold", "400+人消费"], ["tags", ["精油SPA", "珠江路沿线"]], ["distance", "直线 5.2km"], ["deals", [new Map([["price", "215"], ["discount", "6.6折"], ["old", "¥329"], ["desc", "【手艺绽放】镇店团队"]]), new Map([["price", "194"], ["discount", "4.9折"], ["old", "¥399"], ["desc", "【即刻预约】过程很放松"]])]]]), new Map([["image", "assets/spa.jpg"], ["name", "凯康盲人推拿"], ["rating", "暂无星级"], ["sold", "3人消费"], ["tags", ["推拿养生", "鼓楼区"]], ["distance", "直线 4.2km"], ["deals", [new Map([["price", "14.9"], ["discount", "2.8折"], ["old", "¥53.6"], ["desc", "除湿拔罐 15 分钟"]]), new Map([["price", "23.8"], ["discount", "4.2折"], ["old", "¥58"], ["desc", "全身任选刮痧 | 祛湿刮痧"]])]]])];
  }
}

