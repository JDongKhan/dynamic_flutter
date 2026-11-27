// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/viewmodels/market_vm.dart 自动生成
// 重新生成：dart run build_runner build

import { ChangeNotifier } from '../../flutter.js';

// 模型 MarketVm
export class MarketVm extends ChangeNotifier {
  constructor(args) {
    super(args);
    this.navItems = ["👍|推荐", "▦|分类", "🛡️|不回本包退", "🛒|购物车", "🙂|我的"];
    this.navActive = 0;
    this.header = new Map([["title", "小象超市"], ["location", "📍 跃新园小区-4栋"], ["hint", "车厘子礼盒139.9元"], ["search", "搜索"]]);
    this.member = new Map([["title", "小象会员专享权益"], ["sub", "预计年省1025元，不回本包退"], ["cta", "去开卡"]]);
    this.memberTiles = [new Map([["emoji", "🏷️"], ["label", "会员折上折"]]), new Map([["emoji", "🚚"], ["label", "周周免运费"]]), new Map([["emoji", "🛡️"], ["label", "不回本包退"]]), new Map([["emoji", "🎧"], ["label", "专属客服"]])];
    this.cats = [new Map([["emoji", "🍒"], ["label", "水果鲜花"], ["color", 0xFFFFF4E6]]), new Map([["emoji", "🥦"], ["label", "蔬菜豆制品"], ["color", 0xFFEFF8E9]]), new Map([["emoji", "🥩"], ["label", "肉禽蛋"], ["color", 0xFFEAF4FF]]), new Map([["emoji", "🐟"], ["label", "海鲜水产"], ["color", 0xFFFFEFEF]]), new Map([["emoji", "🥛"], ["label", "乳品烘焙"], ["color", 0xFFFFF4E6]]), new Map([["emoji", "🍱"], ["label", "熟食快手菜"], ["color", 0xFFEFF8E9]]), new Map([["emoji", "🥟"], ["label", "冻品面点"], ["color", 0xFFEAF4FF]]), new Map([["emoji", "🍺"], ["label", "酒水饮料"], ["color", 0xFFFFEFEF]]), new Map([["emoji", "🍪"], ["label", "休闲零食"], ["color", 0xFFFFF4E6]]), new Map([["emoji", "🍚"], ["label", "粮油调味"], ["color", 0xFFEFF8E9]]), new Map([["emoji", "🍲"], ["label", "火锅到家"], ["color", 0xFFEAF4FF]]), new Map([["emoji", "🐘"], ["label", "小象独家"], ["color", 0xFFFFEFEF]]), new Map([["emoji", "🧴"], ["label", "日用清洁"], ["color", 0xFFFFF4E6]]), new Map([["emoji", "💄"], ["label", "个护美妆"], ["color", 0xFFEFF8E9]]), new Map([["emoji", "🥗"], ["label", "轻食沙拉"], ["color", 0xFFEAF4FF]])];
    this.banner = new Map([["image", "assets/cherries.jpg"], ["label", "GO ›"]]);
    this.columns = [new Map([["title", "🌙 夜场秒杀"], ["sub", "每晚6点 准时开抢"], ["images", ["assets/tomato_mix.jpg", "assets/veg.jpg"]]]), new Map([["title", "✅ 严选好物"], ["sub", "品质保障 · 假一赔十"], ["images", ["assets/latte.jpg", "assets/tomato_plain.jpg"]]])];
    this.coupon = new Map([["title", "🎫 领券"], ["sub", "福利中心 · 每天领"], ["emoji", "🧧"]]);
  }
}

