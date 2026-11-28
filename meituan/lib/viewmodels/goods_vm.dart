/// 商品详情页的传参与加购状态（首页任意卡片点进来共用这一份）。
///
/// 为什么用单例而不是 query 传参：标题 / 店铺名是中文，走路由 query 要反复
/// 编解码；项目里其它详情页（团购、闪购）也都是「列表页先 select，详情页读
/// Store」的同一套做法，行为一致。
library;

import 'package:flutter/foundation.dart';

import '../base/app_navigator.dart';
import 'cart_vm.dart';

class GoodsVm extends ChangeNotifier {
  /// 当前选中的商品。
  String title = '';
  String image = 'assets/food_table.jpg';
  String tag = '团购';
  String desc = '';
  String store = '美团优选（月苑店）';
  num price = 0;

  /// 规格下标：0 单人餐 / 1 双人餐（价格按份数翻倍只影响展示，不改购物车）。
  int spec = 0;

  /// 已加入购物车（底部条换成「去购物车」）。
  bool added = false;

  bool get ready => title != '';

  /// 「¥139」或「到店专享」（无价格的到店套餐）。
  String get priceText {
    if (price <= 0) return '到店专享';
    if (price % 1 == 0) return '¥$price';
    return '¥${price.toStringAsFixed(1)}';
  }

  String get specLabel => spec == 0 ? '单人餐' : '双人餐';

  /// 首页列表页点卡片：把卡片数据塞进来再 push 详情页。
  void select(String t, String img, String tg, String d, String s, num p) {
    title = t;
    image = img == '' ? 'assets/food_table.jpg' : img;
    tag = tg == '' ? '团购' : tg;
    desc = d;
    store = s == '' ? '美团优选（月苑店）' : s;
    price = p;
    spec = 0;
    added = false;
    notifyListeners();
  }

  /// 列表页点卡片：带参数选中商品并进详情页（页面里 onTap 保持单表达式）。
  void open(String t, String img, String tg, String d, String s, num p) {
    select(t, img, tg, d, s, p);
    AppNavigator.openPage('/goods');
  }

  void selectSpec(int index) {
    spec = index;
    notifyListeners();
  }

  /// 加入购物车（并进购物车 tab 的「小象超市」分组）。
  ///
  /// 页面里没有 async（项目约定：页面不出现 await），所以这里 fire-and-forget，
  /// 完成后再把结果写回状态并提示。
  void addToCart() {
    _add();
  }

  Future<void> _add() async {
    final bool ok = await CartStore.vm.addGoods(
      name: title,
      desc: desc,
      image: image,
      price: price <= 0 ? 0 : price,
    );
    added = ok;
    notifyListeners();
    AppNavigator.toast(ok ? '已加入购物车' : '购物车还没加载好，稍后再试');
  }
}

/// 详情页与首页共用的一份实例（与 [CartStore] 同样的单例约定）。
class GoodsStore {
  const GoodsStore._();

  static final GoodsVm vm = GoodsVm();
}
