// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/viewmodels/flash_vm.dart 自动生成
// 重新生成：dart run build_runner build

import { ChangeNotifier } from '../../flutter.js';

// 模型 FlashVm
export class FlashVm extends ChangeNotifier {
  constructor(args) {
    super(args);
    this.deals = [new Map([["image", "assets/cola.jpg"], ["price", "4.9"]]), new Map([["image", "assets/beer.jpg"], ["price", "7.9"]]), new Map([["image", "assets/drinks_row.jpg"], ["price", "16"]]), new Map([["image", "assets/latte.jpg"], ["price", "4.9"]])];
    this.cats = [new Map([["emoji", "⭐"], ["label", "附近商家"], ["color", 0xFFFFF3D6]]), new Map([["emoji", "🏪"], ["label", "超市便利"], ["color", 0xFFE8F4FF]]), new Map([["emoji", "🥬"], ["label", "蔬菜水果"], ["color", 0xFFE9F8E8]]), new Map([["emoji", "🍷"], ["label", "名酒精酿"], ["color", 0xFFFFEDE6]]), new Map([["emoji", "📱"], ["label", "手机家电"], ["color", 0xFFF0E9FF]]), new Map([["emoji", "💄"], ["label", "美妆个护"], ["color", 0xFFFFE9F3]])];
    this.filters = [new Map([["label", "综合排序"], ["active", false]]), new Map([["label", "神券商家"], ["active", true]]), new Map([["label", "15分钟达"], ["active", false]]), new Map([["label", "免配送费"], ["active", false]]), new Map([["label", "⚙"], ["active", false]])];
    this.stores = [new Map([["thumb", "assets/veg.jpg"], ["thumbBadge", "火锅季"], ["brand", "美团自营"], ["brandColor", 0xFFFF6B00], ["name", "小象超市（玄武红山店）"], ["delivery", "商家自配"], ["rating", "4.6分"], ["start", "起送¥19.8"], ["free", "满¥35免配送费"], ["distance", "3.0km"], ["sold", "月售8000+"], ["coupon", "¥6"], ["couponDesc", "满79可用 · 全店通用"], ["goods", [new Map([["image", "assets/meat_platter.jpg"], ["name", "原切牛肉卷"], ["price", "48.9"], ["oldPrice", "¥68"]]), new Map([["image", "assets/tomato_mix.jpg"], ["name", "缤纷小番茄 400g"], ["price", "17.31"], ["oldPrice", "¥27"]]), new Map([["image", "assets/tomato_plain.jpg"], ["name", "千禧小番茄 500g"], ["price", "4.69"], ["oldPrice", "¥7.9"]]), new Map([["image", "assets/skewers.jpg"], ["name", "烧烤肉串"], ["price", "16.8"], ["oldPrice", "¥28"]])]]]), new Map([["thumb", "assets/burger.jpg"], ["brand", "品牌"], ["brandColor", 0xFF2F7BFF], ["name", "好想来品牌零食（花园路店）"], ["delivery", "美团配送"], ["rating", "4.4分"], ["start", "起送¥20"], ["free", "满¥20免配送费"], ["distance", "1.8km"], ["sold", "月售3000+"], ["goods", [new Map([["image", "assets/lemonade.jpg"], ["name", "冰鲜柠檬水"], ["price", "6.9"]]), new Map([["image", "assets/burger.jpg"], ["name", "香辣鸡腿堡"], ["price", "12.9"]]), new Map([["image", "assets/duck.jpg"], ["name", "烤鸭半只"], ["price", "29.9"]]), new Map([["image", "assets/latte.jpg"], ["name", "茉莉拿铁"], ["price", "9.9"]])]]])];
  }
}

