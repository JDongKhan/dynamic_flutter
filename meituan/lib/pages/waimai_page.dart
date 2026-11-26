import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../base/app_navigator.dart';
import '../viewmodels/waimai_vm.dart';
import '../widgets/mp_ui.dart';

/// 外卖场景页（同一份代码同时产出原生与 JS 版本）。
///
/// **一条完整的下单链路**：
/// 外卖首页（附近商家列表 = 选店）→ 店铺点菜页（分类 / 菜品 / 规格弹层 /
/// 购物车）→ 确认订单（地址 / 送达方式 / 餐具 / 费用明细）→ 收银台（支付方式）
/// → 支付成功。每一屏都由 [WaimaiVm.step] 决定，页面本身只负责渲染。
///
/// **MVVM + 楼层化**：首页数据由 [WaimaiVm] 提供（地址 + 楼层），页面按楼层
/// 类型渲染：金刚区（左右翻页）/ 双卡 / 活动横幅 / 楼层标题 / 商家列表。
@PatchEntry()
class WaimaiPage extends StatelessWidget {
  const WaimaiPage({super.key});

  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider<WaimaiVm>(
      create: (_) => WaimaiVm()..load(),
      child: const _WaimaiView(),
    );
  }
}

class _WaimaiView extends StatelessWidget {
  const _WaimaiView();

  @override
  Widget build(BuildContext context) {
    final vm = context.watch<WaimaiVm>();
    if (!vm.ready) {
      return Scaffold(
        backgroundColor: MpColors.bg,
        body: Center(
          child: vm.failed
              ? InkWell(
                  onTap: () => vm.load(),
                  child: const Padding(
                    padding: EdgeInsets.all(16),
                    child: Text(
                      '数据加载失败，点此重试',
                      style: TextStyle(fontSize: 13, color: Color(0xFF888888)),
                    ),
                  ),
                )
              : const Text(
                  '加载中…',
                  style: TextStyle(fontSize: 13, color: Color(0xFF888888)),
                ),
        ),
      );
    }
    // 五屏共用一层 Stack：规格弹层作为覆盖层压在最上面。
    return Stack(
      children: [
        if (vm.step == WaimaiVm.stepHome) _home(vm),
        if (vm.step == WaimaiVm.stepShop) _shop(vm),
        if (vm.step == WaimaiVm.stepOrder) _order(vm),
        if (vm.step == WaimaiVm.stepPay) _pay(vm),
        if (vm.step == WaimaiVm.stepDone) _done(vm),
        if (vm.sheetOpen)
          Positioned.fill(
            child: GestureDetector(
              onTap: () => vm.closeSheet(),
              child: Container(color: const Color(0x66000000)),
            ),
          ),
        if (vm.sheetOpen)
          Positioned(
            left: 0,
            right: 0,
            bottom: 0,
            height: 600,
            child: Material(color: Colors.transparent, child: _sheet(vm)),
          ),
      ],
    );
  }

  // =========================================================================
  // 一、外卖首页（选店）
  // =========================================================================

  Widget _home(WaimaiVm vm) {
    return Scaffold(
      backgroundColor: MpColors.bg,
      body: Column(
        children: [
          _WaimaiHeader(
            addressName: vm.addressName,
            onTapAddress: () => vm.openAddressSheet(),
          ),
          Expanded(
            child: ListView(
              padding: const EdgeInsets.only(bottom: 10),
              children: _floors(vm),
            ),
          ),
          MpSubNav(items: vm.subNav, active: 0),
        ],
      ),
    );
  }

  /// 按 `floors.json` 的顺序把每个楼层渲染成 widget（楼层数据在 `floorData[i]`）。
  List<Widget> _floors(WaimaiVm vm) {
    final List<Widget> out = [];
    final floors = vm.floors;
    for (var i = 0; i < floors.length; i++) {
      final dynamic floor = floors[i];
      final dynamic data = vm.floorData[i];
      final String type = '${floor['type']}';
      if (type == 'cats') {
        final dynamic catItems = data['items'];
        final dynamic pageSize = data['pageSize'];
        out.add(_CatPager(items: catItems, pageSize: pageSize));
      } else if (type == 'promos') {
        final dynamic cards = data['cards'];
        out.add(_DualCards(items: cards));
      } else if (type == 'banner') {
        out.add(_PromoBanner(data: data));
      } else if (type == 'sectionTitle') {
        out.add(
          _SectionTitle(
            title: '${floor['title']}',
            subtitle: '${floor['subtitle']}',
            badge: '${floor['badge']}',
          ),
        );
      } else if (type == 'merchants') {
        final items = data['items'];
        for (var j = 0; j < items.length; j++) {
          final dynamic merchant = items[j];
          out.add(
            _MerchantCard(data: merchant, onTap: () => vm.openStore(merchant)),
          );
        }
      }
    }
    return out;
  }

  // =========================================================================
  // 二、店铺点菜页（加购物车）
  // =========================================================================

  Widget _shop(WaimaiVm vm) {
    return Scaffold(
      backgroundColor: MpColors.bg,
      body: Column(
        children: [
          Container(
            color: const Color(0xFFFFFFFF),
            child: SafeArea(
              bottom: false,
              child: Column(
                children: [
                  _shopHero(vm),
                  _shopInfo(vm),
                  _shopMode(vm),
                  _shopCoupons(vm),
                  _shopTabs(),
                ],
              ),
            ),
          ),
          Expanded(
            child: Row(
              children: [
                SizedBox(
                  width: 84,
                  child: Container(
                    color: const Color(0xFFF6F6F6),
                    child: ListView(children: _catCells(vm)),
                  ),
                ),
                Expanded(
                  child: Container(
                    color: const Color(0xFFFFFFFF),
                    child: ListView(
                      padding: const EdgeInsets.only(bottom: 8),
                      children: _dishCells(vm),
                    ),
                  ),
                ),
              ],
            ),
          ),
          if (vm.cartOpen) _cartPanel(vm),
          _cartBar(vm),
        ],
      ),
    );
  }

  /// 门店大图 + 顶部操作条（返回 / 搜索 / 收藏 / 预订 / 拼单 / 更多）。
  Widget _shopHero(WaimaiVm vm) {
    return SizedBox(
      height: 96,
      child: Stack(
        children: [
          Positioned.fill(child: Image.asset(vm.storeLogo, fit: BoxFit.cover)),
          Positioned.fill(child: Container(color: const Color(0x99000000))),
          Positioned(
            top: 0,
            left: 0,
            right: 0,
            height: 48,
            child: Row(
              children: [
                IconButton(
                  onPressed: () => vm.goBack(),
                  icon: const Icon(
                    Icons.arrow_back_ios_new_rounded,
                    size: 18,
                    color: Colors.white,
                  ),
                ),
                const Spacer(),
                IconButton(
                  onPressed: () {},
                  icon: const Icon(Icons.search, size: 21, color: Colors.white),
                ),
                IconButton(
                  onPressed: () {},
                  icon: const Icon(
                    Icons.star_border_rounded,
                    size: 21,
                    color: Colors.white,
                  ),
                ),
                _heroPill('预订'),
                _heroPill('拼单'),
                IconButton(
                  onPressed: () {},
                  icon: const Icon(
                    Icons.more_horiz,
                    size: 21,
                    color: Colors.white,
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }

  Widget _heroPill(String text) {
    return Container(
      margin: const EdgeInsets.only(right: 6),
      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 5),
      decoration: BoxDecoration(
        color: const Color(0x33FFFFFF),
        borderRadius: BorderRadius.circular(14),
        border: Border.all(color: const Color(0x4DFFFFFF), width: 0.8),
      ),
      child: Text(
        text,
        style: const TextStyle(fontSize: 11, color: Colors.white),
      ),
    );
  }

  Widget _shopInfo(WaimaiVm vm) {
    return Padding(
      padding: const EdgeInsets.fromLTRB(12, 10, 12, 10),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          ClipRRect(
            borderRadius: BorderRadius.circular(10),
            child: Image.asset(
              vm.storeLogo,
              width: 58,
              height: 58,
              fit: BoxFit.cover,
            ),
          ),
          const SizedBox(width: 10),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  vm.storeName,
                  maxLines: 2,
                  overflow: TextOverflow.ellipsis,
                  style: const TextStyle(
                    fontSize: 18,
                    fontWeight: FontWeight.w700,
                  ),
                ),
                const SizedBox(height: 6),
                Row(
                  children: [
                    Text(
                      '${vm.storeRating}分',
                      style: const TextStyle(
                        fontSize: 11,
                        fontWeight: FontWeight.w700,
                        color: Color(0xFFFF6B00),
                      ),
                    ),
                    const SizedBox(width: 10),
                    Text(
                      vm.storeSales,
                      style: const TextStyle(
                        fontSize: 10.5,
                        color: Color(0xFF888888),
                      ),
                    ),
                    const SizedBox(width: 10),
                    Text(
                      '${vm.storeDelivery} ${vm.storeTime}',
                      style: const TextStyle(
                        fontSize: 10.5,
                        color: Color(0xFF888888),
                      ),
                    ),
                  ],
                ),
              ],
            ),
          ),
          const SizedBox(width: 8),
          const Padding(
            padding: EdgeInsets.only(top: 18),
            child: Text(
              '店铺实拍',
              style: TextStyle(fontSize: 10, color: Color(0xFF999999)),
            ),
          ),
        ],
      ),
    );
  }

  /// 外送 / 自取 二选一（自取会去掉打包费与配送费）。
  Widget _shopMode(WaimaiVm vm) {
    return Container(
      margin: const EdgeInsets.symmetric(horizontal: 12),
      height: 36,
      decoration: BoxDecoration(
        color: const Color(0xFFFFF6CC),
        borderRadius: BorderRadius.circular(18),
        border: Border.all(color: const Color(0xFFFFDF6B), width: 0.8),
      ),
      child: Row(
        children: [
          Expanded(
            child: InkWell(
              onTap: () => vm.setDeliveryMode(0),
              borderRadius: BorderRadius.circular(18),
              child: Container(
                height: 36,
                alignment: Alignment.center,
                decoration: BoxDecoration(
                  color: vm.deliveryMode == 0
                      ? const Color(0xFFFFE14D)
                      : const Color(0x00FFFFFF),
                  borderRadius: BorderRadius.circular(18),
                ),
                child: const Text(
                  '外送',
                  style: TextStyle(
                    fontSize: 13,
                    fontWeight: FontWeight.w700,
                    color: Color(0xFF5A4300),
                  ),
                ),
              ),
            ),
          ),
          Expanded(
            child: InkWell(
              onTap: () => vm.setDeliveryMode(1),
              borderRadius: BorderRadius.circular(18),
              child: Container(
                height: 36,
                alignment: Alignment.center,
                decoration: BoxDecoration(
                  color: vm.deliveryMode == 1
                      ? const Color(0xFFFFE14D)
                      : const Color(0x00FFFFFF),
                  borderRadius: BorderRadius.circular(18),
                ),
                child: Text(
                  '自取 ${vm.storeDistance}',
                  style: const TextStyle(
                    fontSize: 13,
                    fontWeight: FontWeight.w700,
                    color: Color(0xFF5A4300),
                  ),
                ),
              ),
            ),
          ),
        ],
      ),
    );
  }

  Widget _shopCoupons(WaimaiVm vm) {
    final dynamic coupons = vm.storeCoupons;
    final dynamic promos = vm.storePromos;
    final List<Widget> couponChips = [];
    if (coupons != null) {
      for (var i = 0; i < coupons.length; i++) {
        couponChips.add(
          _couponTag(
            '${coupons[i]['title']}',
            '${coupons[i]['amount']}',
            '${coupons[i]['cond']}',
          ),
        );
      }
    }
    final List<Widget> promoChips = [];
    if (promos != null) {
      for (var i = 0; i < promos.length; i++) {
        final dynamic promo = promos[i];
        promoChips.add(
          Container(
            margin: const EdgeInsets.only(right: 6),
            padding: const EdgeInsets.symmetric(horizontal: 7, vertical: 3),
            decoration: BoxDecoration(
              borderRadius: BorderRadius.circular(4),
              border: Border.all(color: const Color(0xFFFFC7C2), width: 0.6),
            ),
            child: Text(
              '$promo',
              style: const TextStyle(fontSize: 10, color: Color(0xFFE2371E)),
            ),
          ),
        );
      }
    }
    promoChips.add(
      const Padding(
        padding: EdgeInsets.only(left: 2),
        child: Text(
          '全部 ∨',
          style: TextStyle(fontSize: 10, color: Color(0xFF999999)),
        ),
      ),
    );
    return Padding(
      padding: const EdgeInsets.fromLTRB(12, 10, 12, 8),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(children: couponChips),
          const SizedBox(height: 8),
          SingleChildScrollView(
            scrollDirection: Axis.horizontal,
            child: Row(children: promoChips),
          ),
          const SizedBox(height: 8),
          Row(
            children: [
              Expanded(
                child: Text(
                  '开发票 · ${vm.storeNotice}',
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: const TextStyle(
                    fontSize: 10,
                    color: Color(0xFF999999),
                  ),
                ),
              ),
            ],
          ),
        ],
      ),
    );
  }

  Widget _couponTag(String title, String amount, String cond) {
    return Container(
      margin: const EdgeInsets.only(right: 8),
      padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 3),
      decoration: BoxDecoration(
        color: const Color(0xFFFFF4F1),
        borderRadius: BorderRadius.circular(4),
        border: Border.all(color: const Color(0xFFFFD1C6), width: 0.6),
      ),
      child: Row(
        children: [
          Text(
            title,
            style: const TextStyle(fontSize: 10, color: Color(0xFFE2371E)),
          ),
          const SizedBox(width: 3),
          Text(
            amount,
            style: const TextStyle(
              fontSize: 12,
              fontWeight: FontWeight.w700,
              color: Color(0xFFE2371E),
            ),
          ),
          if (cond != '')
            Padding(
              padding: const EdgeInsets.only(left: 3),
              child: Text(
                cond,
                style: const TextStyle(fontSize: 9.5, color: Color(0xFFE2371E)),
              ),
            ),
        ],
      ),
    );
  }

  Widget _shopTabs() {
    return Padding(
      padding: const EdgeInsets.fromLTRB(12, 2, 12, 0),
      child: Row(
        children: [
          Column(
            children: [
              const Text(
                '点菜',
                style: TextStyle(fontSize: 15, fontWeight: FontWeight.w700),
              ),
              Container(
                width: 20,
                height: 2.5,
                margin: const EdgeInsets.only(top: 4),
                color: const Color(0xFFFFC400),
              ),
            ],
          ),
          const SizedBox(width: 22),
          const Padding(
            padding: EdgeInsets.only(bottom: 6),
            child: Text(
              '超优惠',
              style: TextStyle(fontSize: 13, color: Color(0xFF666666)),
            ),
          ),
          const SizedBox(width: 22),
          const Padding(
            padding: EdgeInsets.only(bottom: 6),
            child: Text(
              '评价 147',
              style: TextStyle(fontSize: 13, color: Color(0xFF666666)),
            ),
          ),
          const SizedBox(width: 22),
          const Padding(
            padding: EdgeInsets.only(bottom: 6),
            child: Text(
              '商家',
              style: TextStyle(fontSize: 13, color: Color(0xFF666666)),
            ),
          ),
        ],
      ),
    );
  }

  List<Widget> _catCells(WaimaiVm vm) {
    final List<Widget> out = [];
    final dynamic cats = vm.storeCategories;
    if (cats == null) return out;
    for (var i = 0; i < cats.length; i++) {
      final int index = i;
      out.add(_catCell(cats[i], index, vm.shopCat, vm));
    }
    return out;
  }

  Widget _catCell(dynamic cat, int index, int active, WaimaiVm vm) {
    final bool on = index == active;
    return InkWell(
      onTap: () => vm.selectCat(index),
      child: Container(
        height: 56,
        color: on ? const Color(0xFFFFFFFF) : const Color(0x00FFFFFF),
        child: Row(
          children: [
            Container(
              width: 3,
              height: 16,
              color: on ? const Color(0xFFFFC400) : const Color(0x00FFFFFF),
            ),
            const SizedBox(width: 8),
            Expanded(
              child: Text(
                '${cat['name']}',
                maxLines: 1,
                overflow: TextOverflow.ellipsis,
                style: TextStyle(
                  fontSize: 12.5,
                  fontWeight: on ? FontWeight.w700 : FontWeight.w400,
                  color: on ? const Color(0xFF111111) : const Color(0xFF777777),
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }

  List<Widget> _dishCells(WaimaiVm vm) {
    final List<Widget> out = [];
    for (var i = 0; i < vm.visibleDishes.length; i++) {
      out.add(_dishCell(vm, vm.visibleDishes[i]));
    }
    return out;
  }

  Widget _dishCell(WaimaiVm vm, dynamic dish) {
    return _DishRow(
      data: dish,
      count: vm.countOf('${dish['id']}'),
      onOpen: () => vm.openSheet(dish),
      onAdd: () => vm.addDish(dish),
    );
  }

  Widget _cartPanel(WaimaiVm vm) {
    final List<Widget> rows = [];
    for (var i = 0; i < vm.lines.length; i++) {
      rows.add(_cartLineRow(vm, i));
    }
    return Container(
      color: const Color(0xFFFFFFFF),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          Padding(
            padding: const EdgeInsets.fromLTRB(12, 9, 12, 3),
            child: Row(
              children: [
                const Text(
                  '已选商品',
                  style: TextStyle(fontSize: 12, color: Color(0xFF666666)),
                ),
                const Spacer(),
                InkWell(
                  onTap: () => vm.clearCart(),
                  child: const Row(
                    children: [
                      Icon(
                        Icons.delete_outline,
                        size: 14,
                        color: Color(0xFF999999),
                      ),
                      SizedBox(width: 3),
                      Text(
                        '清空',
                        style: TextStyle(
                          fontSize: 11,
                          color: Color(0xFF999999),
                        ),
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),
          ConstrainedBox(
            constraints: const BoxConstraints(maxHeight: 300),
            child: SingleChildScrollView(child: Column(children: rows)),
          ),
        ],
      ),
    );
  }

  Widget _cartLineRow(WaimaiVm vm, int index) {
    final dynamic line = vm.lines[index];
    final int i = index;
    return Container(
      padding: const EdgeInsets.fromLTRB(12, 7, 12, 7),
      decoration: const BoxDecoration(
        border: Border(top: BorderSide(color: Color(0xFFF4F4F4), width: 0.5)),
      ),
      child: Row(
        children: [
          MpThumb(image: '${line.image}', width: 42, height: 42, radius: 8),
          const SizedBox(width: 8),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  '${line.name}',
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: const TextStyle(
                    fontSize: 12.5,
                    fontWeight: FontWeight.w500,
                  ),
                ),
                if ('${line.spec}' != '')
                  Padding(
                    padding: const EdgeInsets.only(top: 2),
                    child: Text(
                      '${line.spec}',
                      style: const TextStyle(
                        fontSize: 10,
                        color: Color(0xFF999999),
                      ),
                    ),
                  ),
              ],
            ),
          ),
          const SizedBox(width: 8),
          Text(
            '¥${line.price}',
            style: const TextStyle(
              fontSize: 12.5,
              fontWeight: FontWeight.w700,
              color: Color(0xFFFF3B2F),
            ),
          ),
          const SizedBox(width: 10),
          _Step(
            count: '${line.count}',
            onMinus: () => vm.changeLine(i, -1),
            onPlus: () => vm.changeLine(i, 1),
          ),
        ],
      ),
    );
  }

  Widget _cartBar(WaimaiVm vm) {
    final int count = vm.cartCount;
    return Container(
      padding: const EdgeInsets.fromLTRB(12, 8, 12, 8),
      decoration: const BoxDecoration(
        color: Color(0xFFFFFFFF),
        border: Border(top: BorderSide(color: Color(0xFFEFEFEF), width: 0.5)),
      ),
      child: SafeArea(
        top: false,
        child: Row(
          children: [
            InkWell(
              onTap: () => vm.toggleCart(),
              child: Stack(
                clipBehavior: Clip.none,
                children: [
                  Container(
                    width: 46,
                    height: 46,
                    decoration: BoxDecoration(
                      color: count > 0
                          ? const Color(0xFF2B2B2B)
                          : const Color(0xFFEDEDED),
                      shape: BoxShape.circle,
                    ),
                    alignment: Alignment.center,
                    child: Icon(
                      Icons.shopping_cart_outlined,
                      size: 23,
                      color: count > 0
                          ? const Color(0xFFFFD400)
                          : const Color(0xFF999999),
                    ),
                  ),
                  if (count > 0)
                    Positioned(
                      top: -3,
                      right: -3,
                      child: Container(
                        padding: const EdgeInsets.symmetric(
                          horizontal: 5,
                          vertical: 1,
                        ),
                        decoration: BoxDecoration(
                          color: const Color(0xFFFF3B30),
                          borderRadius: BorderRadius.circular(9),
                          border: Border.all(color: Colors.white, width: 0.8),
                        ),
                        child: Text(
                          '$count',
                          style: const TextStyle(
                            fontSize: 9,
                            color: Colors.white,
                          ),
                        ),
                      ),
                    ),
                ],
              ),
            ),
            const SizedBox(width: 10),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    '¥${vm.cartTotalText}',
                    style: const TextStyle(
                      fontSize: 20,
                      fontWeight: FontWeight.w800,
                    ),
                  ),
                  if (!vm.canOrder)
                    Text(
                      vm.gapText,
                      style: const TextStyle(
                        fontSize: 10.5,
                        color: Color(0xFF999999),
                      ),
                    ),
                ],
              ),
            ),
            InkWell(
              onTap: () => vm.goOrder(),
              borderRadius: BorderRadius.circular(22),
              child: Container(
                padding: const EdgeInsets.symmetric(
                  horizontal: 24,
                  vertical: 11,
                ),
                decoration: BoxDecoration(
                  color: vm.canOrder
                      ? const Color(0xFFFFD400)
                      : const Color(0xFFE9E9E9),
                  borderRadius: BorderRadius.circular(22),
                ),
                child: Text(
                  vm.canOrder ? '去结算' : '${vm.minFee}元起送',
                  style: TextStyle(
                    fontSize: 14,
                    fontWeight: FontWeight.w700,
                    color: vm.canOrder
                        ? const Color(0xFF3A2B00)
                        : const Color(0xFFAAAAAA),
                  ),
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }

  // =========================================================================
  // 三、规格 / 套餐弹层
  // =========================================================================

  Widget _sheet(WaimaiVm vm) {
    return Container(
      decoration: const BoxDecoration(
        color: Color(0xFFFFFFFF),
        borderRadius: BorderRadius.vertical(top: Radius.circular(16)),
      ),
      child: Column(
        children: [
          Padding(
            padding: const EdgeInsets.fromLTRB(16, 14, 10, 8),
            child: Row(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Expanded(
                  child: Text(
                    vm.sheetTitle,
                    maxLines: 2,
                    style: const TextStyle(
                      fontSize: 17,
                      fontWeight: FontWeight.w700,
                    ),
                  ),
                ),
                InkWell(
                  onTap: () => vm.closeSheet(),
                  child: const Padding(
                    padding: EdgeInsets.only(left: 8, top: 2),
                    child: Icon(
                      Icons.close_rounded,
                      size: 20,
                      color: Color(0xFF999999),
                    ),
                  ),
                ),
              ],
            ),
          ),
          Expanded(
            child: ListView(
              padding: const EdgeInsets.fromLTRB(16, 0, 16, 10),
              children: _sheetBody(vm),
            ),
          ),
          _sheetBar(vm),
        ],
      ),
    );
  }

  List<Widget> _sheetBody(WaimaiVm vm) {
    final List<Widget> out = [];
    final dynamic combo = vm.sheetCombo;
    final dynamic specs = vm.sheetSpecs;
    if (combo != null) {
      out.add(
        const Padding(
          padding: EdgeInsets.only(top: 2, bottom: 6),
          child: Text(
            '套餐包含',
            style: TextStyle(fontSize: 12, color: Color(0xFF888888)),
          ),
        ),
      );
      for (var i = 0; i < combo.length; i++) {
        out.add(_comboRow(combo[i]));
      }
    }
    if (specs != null) {
      out.add(
        const Padding(
          padding: EdgeInsets.only(top: 12, bottom: 8),
          child: Text(
            '选择规格',
            style: TextStyle(fontSize: 12, color: Color(0xFF888888)),
          ),
        ),
      );
      final List<Widget> chips = [];
      for (var i = 0; i < specs.length; i++) {
        final int index = i;
        final bool on = vm.sheetSpec == index;
        chips.add(
          InkWell(
            onTap: () => vm.pickSpec(index),
            borderRadius: BorderRadius.circular(8),
            child: Container(
              margin: const EdgeInsets.only(right: 8),
              padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
              decoration: BoxDecoration(
                color: on ? const Color(0xFFFFF7D6) : const Color(0xFFF6F6F6),
                borderRadius: BorderRadius.circular(8),
                border: Border.all(
                  color: on ? const Color(0xFFFFC400) : const Color(0xFFEDEDED),
                  width: on ? 1.2 : 0.8,
                ),
              ),
              child: Row(
                children: [
                  Text(
                    '${specs[i]['name']}',
                    style: TextStyle(
                      fontSize: 13,
                      fontWeight: on ? FontWeight.w700 : FontWeight.w400,
                      color: const Color(0xFF222222),
                    ),
                  ),
                  const SizedBox(width: 6),
                  Text(
                    '¥${specs[i]['price']}',
                    style: const TextStyle(
                      fontSize: 12,
                      color: Color(0xFFFF3B2F),
                    ),
                  ),
                ],
              ),
            ),
          ),
        );
      }
      out.add(
        SingleChildScrollView(
          scrollDirection: Axis.horizontal,
          child: Row(children: chips),
        ),
      );
    }
    out.add(
      Padding(
        padding: const EdgeInsets.only(top: 18, bottom: 4),
        child: Row(
          children: [
            const Text(
              '数量',
              style: TextStyle(fontSize: 13, color: Color(0xFF666666)),
            ),
            const Spacer(),
            _Step(
              count: '${vm.sheetCount}',
              onMinus: () => vm.changeSheetCount(-1),
              onPlus: () => vm.changeSheetCount(1),
            ),
          ],
        ),
      ),
    );
    if (combo != null) {
      out.add(
        const Padding(
          padding: EdgeInsets.only(top: 8),
          child: Text(
            '套餐内商品为固定搭配，如需更换请在备注里说明',
            style: TextStyle(fontSize: 10.5, color: Color(0xFFAAAAAA)),
          ),
        ),
      );
    }
    out.add(const SizedBox(height: 16));
    return out;
  }

  Widget _comboRow(dynamic item) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 12),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          MpThumb(image: '${item['image']}', width: 52, height: 52, radius: 8),
          const SizedBox(width: 10),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  '${item['name']}',
                  style: const TextStyle(
                    fontSize: 14,
                    fontWeight: FontWeight.w500,
                  ),
                ),
                const SizedBox(height: 3),
                Text(
                  '${item['spec']}',
                  style: const TextStyle(
                    fontSize: 11,
                    color: Color(0xFF999999),
                  ),
                ),
              ],
            ),
          ),
          const Padding(
            padding: EdgeInsets.only(left: 6),
            child: Text(
              'x 1',
              style: TextStyle(fontSize: 12, color: Color(0xFF999999)),
            ),
          ),
        ],
      ),
    );
  }

  Widget _sheetBar(WaimaiVm vm) {
    return Container(
      padding: const EdgeInsets.fromLTRB(16, 10, 16, 10),
      decoration: const BoxDecoration(
        border: Border(top: BorderSide(color: Color(0xFFF0F0F0), width: 0.5)),
      ),
      child: SafeArea(
        top: false,
        child: Row(
          children: [
            Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text.rich(
                  TextSpan(
                    children: [
                      const TextSpan(text: '¥', style: TextStyle(fontSize: 12)),
                      TextSpan(text: '${vm.sheetPrice}'),
                    ],
                  ),
                  style: const TextStyle(
                    fontSize: 20,
                    fontWeight: FontWeight.w800,
                    color: Color(0xFF1A1A1A),
                  ),
                ),
                Text(
                  '已选${vm.sheetCount}份',
                  style: const TextStyle(
                    fontSize: 10,
                    color: Color(0xFF999999),
                  ),
                ),
              ],
            ),
            const Spacer(),
            InkWell(
              onTap: () => vm.confirmSheet(),
              borderRadius: BorderRadius.circular(24),
              child: Container(
                padding: const EdgeInsets.symmetric(
                  horizontal: 34,
                  vertical: 12,
                ),
                decoration: BoxDecoration(
                  color: const Color(0xFFFFD400),
                  borderRadius: BorderRadius.circular(24),
                ),
                child: const Text(
                  '加入购物车',
                  style: TextStyle(
                    fontSize: 15,
                    fontWeight: FontWeight.w700,
                    color: Color(0xFF3A2B00),
                  ),
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }

  // =========================================================================
  // 四、确认订单
  // =========================================================================

  Widget _order(WaimaiVm vm) {
    return Scaffold(
      backgroundColor: MpColors.bg,
      body: Column(
        children: [
          _subHeader('确认订单', vm),
          Expanded(
            child: ListView(
              padding: const EdgeInsets.only(bottom: 10),
              children: [
                _modeTabs(vm),
                if (vm.deliveryMode == 0)
                  _orderInfoCard(vm)
                else
                  _pickupCard(vm),
                if (vm.deliveryMode == 0) _deliveryCard(vm),
                if (vm.deliveryMode == 0) _onTimeCard(vm),
                _envHint(),
                _itemsCard(vm),
                _feeCard(vm),
              ],
            ),
          ),
          _orderBar(vm),
        ],
      ),
    );
  }

  Widget _subHeader(String title, WaimaiVm vm) {
    return Container(
      color: const Color(0xFFFFFFFF),
      child: SafeArea(
        bottom: false,
        child: SizedBox(
          height: 48,
          child: Stack(
            children: [
              Align(
                alignment: Alignment.centerLeft,
                child: IconButton(
                  onPressed: () => vm.goBack(),
                  icon: const Icon(
                    Icons.chevron_left_rounded,
                    size: 28,
                    color: Color(0xFF1A1A1A),
                  ),
                ),
              ),
              Align(
                alignment: Alignment.center,
                child: Text(
                  title,
                  style: const TextStyle(
                    fontSize: 16.5,
                    fontWeight: FontWeight.w700,
                  ),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }

  Widget _modeTabs(WaimaiVm vm) {
    return Container(
      color: const Color(0xFFFFFFFF),
      padding: const EdgeInsets.only(top: 4),
      child: Row(
        children: [
          Expanded(child: _modeTab('外卖配送', vm.deliveryMode == 0, vm, 0)),
          Expanded(child: _modeTab('到店自取', vm.deliveryMode == 1, vm, 1)),
        ],
      ),
    );
  }

  Widget _modeTab(String text, bool active, WaimaiVm vm, int mode) {
    return InkWell(
      onTap: () => vm.setDeliveryMode(mode),
      child: Container(
        padding: const EdgeInsets.symmetric(vertical: 10),
        child: Column(
          children: [
            Text(
              text,
              style: TextStyle(
                fontSize: 14.5,
                fontWeight: active ? FontWeight.w700 : FontWeight.w400,
                color: active
                    ? const Color(0xFF111111)
                    : const Color(0xFF777777),
              ),
            ),
            const SizedBox(height: 5),
            Container(
              width: 24,
              height: 2.5,
              color: active ? const Color(0xFFFFC400) : const Color(0x00FFFFFF),
            ),
          ],
        ),
      ),
    );
  }

  /// 到店自取的门店卡（自取时替换掉收货地址卡）。
  Widget _pickupCard(WaimaiVm vm) {
    return MpSection(
      padding: const EdgeInsets.fromLTRB(12, 12, 12, 12),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              const Icon(Icons.storefront, size: 17, color: Color(0xFFFF6B00)),
              const SizedBox(width: 6),
              Expanded(
                child: Text(
                  vm.storeName,
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: const TextStyle(
                    fontSize: 15,
                    fontWeight: FontWeight.w700,
                  ),
                ),
              ),
              Text(
                '距您 ${vm.storeDistance}',
                style: const TextStyle(fontSize: 11, color: Color(0xFF888888)),
              ),
            ],
          ),
          const SizedBox(height: 6),
          const Text(
            '到店自取 · 免打包费 · 免配送费',
            style: TextStyle(fontSize: 11.5, color: Color(0xFF888888)),
          ),
        ],
      ),
    );
  }

  Widget _orderInfoCard(WaimaiVm vm) {
    final List<Widget> placeChips = [];
    for (var i = 0; i < vm.placeOptions.length; i++) {
      final int index = i;
      final bool on = vm.placeChoice == index;
      placeChips.add(
        InkWell(
          onTap: () => vm.selectPlace(index),
          borderRadius: BorderRadius.circular(12),
          child: Container(
            margin: const EdgeInsets.only(right: 6),
            padding: const EdgeInsets.symmetric(horizontal: 9, vertical: 4),
            decoration: BoxDecoration(
              color: on ? const Color(0xFFF6F6F6) : const Color(0x00FFFFFF),
              borderRadius: BorderRadius.circular(12),
              border: Border.all(color: const Color(0xFFEDEDED), width: 0.8),
            ),
            child: Text(
              vm.placeOptions[index],
              style: TextStyle(
                fontSize: 11,
                fontWeight: on ? FontWeight.w600 : FontWeight.w400,
                color: const Color(0xFF555555),
              ),
            ),
          ),
        ),
      );
    }
    return MpSection(
      padding: const EdgeInsets.fromLTRB(12, 12, 12, 8),
      child: Column(
        children: [
          InkWell(
            onTap: () => vm.openAddressSheet(),
            child: Row(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Padding(
                  padding: EdgeInsets.only(top: 2),
                  child: Icon(
                    Icons.location_on,
                    size: 15,
                    color: Color(0xFF333333),
                  ),
                ),
                const SizedBox(width: 4),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        vm.addressName,
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                        style: const TextStyle(
                          fontSize: 16,
                          fontWeight: FontWeight.w700,
                        ),
                      ),
                      const SizedBox(height: 3),
                      Text(
                        '${vm.addressContact}  ${vm.addressPhone}',
                        style: const TextStyle(
                          fontSize: 11.5,
                          color: Color(0xFF888888),
                        ),
                      ),
                    ],
                  ),
                ),
                const Padding(
                  padding: EdgeInsets.only(top: 8),
                  child: Icon(
                    Icons.chevron_right,
                    size: 18,
                    color: Color(0xFFBBBBBB),
                  ),
                ),
              ],
            ),
          ),
          const SizedBox(height: 12),
          Row(
            children: [
              const Text(
                '联系不上放指定地点',
                style: TextStyle(fontSize: 11.5, color: Color(0xFF666666)),
              ),
              const SizedBox(width: 8),
              Expanded(
                child: SingleChildScrollView(
                  scrollDirection: Axis.horizontal,
                  child: Row(children: placeChips),
                ),
              ),
            ],
          ),
          const SizedBox(height: 6),
          InkWell(
            onTap: () => vm.chooseCondiment(),
            child: Container(
              padding: const EdgeInsets.symmetric(vertical: 8),
              decoration: const BoxDecoration(
                border: Border(
                  top: BorderSide(color: Color(0xFFF4F4F4), width: 0.5),
                ),
              ),
              child: Row(
                children: [
                  const Text(
                    '餐具',
                    style: TextStyle(fontSize: 12, color: Color(0xFF333333)),
                  ),
                  const Spacer(),
                  Text(
                    vm.condiment,
                    style: const TextStyle(
                      fontSize: 11.5,
                      color: Color(0xFFFF6B00),
                    ),
                  ),
                  const Icon(
                    Icons.chevron_right,
                    size: 16,
                    color: Color(0xFFBBBBBB),
                  ),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }

  Widget _deliveryCard(WaimaiVm vm) {
    return MpSection(
      padding: const EdgeInsets.fromLTRB(12, 4, 12, 4),
      child: Column(
        children: [
          _deliveryRow(vm, 0, '立即配送', '预计 ${vm.eta} 送达', '⚡ ${vm.avgEta}'),
          _deliveryRow(vm, 1, '1对1急送 ⚡', '预计 20:10-20:20 送达', '¥2 用券后免费'),
          _deliveryRow(vm, 2, '预约配送', '选择时间', ''),
        ],
      ),
    );
  }

  Widget _deliveryRow(
    WaimaiVm vm,
    int index,
    String title,
    String sub,
    String note,
  ) {
    final bool on = vm.deliveryOption == index;
    return InkWell(
      onTap: () => vm.selectDeliveryOption(index),
      child: Container(
        margin: const EdgeInsets.symmetric(vertical: 6),
        padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 9),
        decoration: BoxDecoration(
          color: on ? const Color(0xFFFFFDF2) : const Color(0xFFF7F7F7),
          borderRadius: BorderRadius.circular(9),
          border: Border.all(
            color: on ? const Color(0xFFFFD66B) : const Color(0x00FFFFFF),
            width: 1,
          ),
        ),
        child: Row(
          children: [
            Text(
              title,
              style: TextStyle(
                fontSize: 13,
                fontWeight: FontWeight.w700,
                color: on ? const Color(0xFFFF6B00) : const Color(0xFF333333),
              ),
            ),
            const SizedBox(width: 10),
            Expanded(
              child: Text(
                sub,
                style: TextStyle(
                  fontSize: 11.5,
                  color: on ? const Color(0xFFFF6B00) : const Color(0xFF666666),
                ),
              ),
            ),
            if (note != '')
              Container(
                margin: const EdgeInsets.only(left: 4),
                padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
                decoration: BoxDecoration(
                  color: on ? const Color(0xFFFF7A1A) : const Color(0x00FFFFFF),
                  borderRadius: BorderRadius.circular(4),
                ),
                child: Text(
                  note,
                  style: TextStyle(
                    fontSize: 9.5,
                    color: on
                        ? const Color(0xFFFFFFFF)
                        : const Color(0xFFFF6B00),
                  ),
                ),
              ),
          ],
        ),
      ),
    );
  }

  Widget _onTimeCard(WaimaiVm vm) {
    return MpSection(
      padding: const EdgeInsets.fromLTRB(12, 10, 12, 10),
      child: Row(
        children: [
          const Text(
            '准时宝',
            style: TextStyle(fontSize: 12.5, fontWeight: FontWeight.w500),
          ),
          const SizedBox(width: 6),
          const Expanded(
            child: Text(
              '超过 20:21 起赔，最高赔 25.76 元',
              style: TextStyle(fontSize: 10.5, color: Color(0xFF888888)),
            ),
          ),
          const Text(
            '¥0.73',
            style: TextStyle(fontSize: 12.5, color: Color(0xFF333333)),
          ),
          const SizedBox(width: 8),
          _RadioDot(checked: vm.onTime, onTap: () => vm.toggleOnTime()),
        ],
      ),
    );
  }

  Widget _envHint() {
    return const Padding(
      padding: EdgeInsets.fromLTRB(14, 10, 14, 0),
      child: Row(
        children: [
          Text('🔊', style: TextStyle(fontSize: 13)),
          SizedBox(width: 6),
          Text(
            '点餐请适量，环保又健康',
            style: TextStyle(fontSize: 11, color: Color(0xFF999999)),
          ),
        ],
      ),
    );
  }

  Widget _itemsCard(WaimaiVm vm) {
    final List<Widget> rows = [];
    for (var i = 0; i < vm.lines.length; i++) {
      final dynamic line = vm.lines[i];
      rows.add(
        Padding(
          padding: const EdgeInsets.only(top: 10),
          child: Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              MpThumb(image: '${line.image}', width: 52, height: 52, radius: 8),
              const SizedBox(width: 9),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      '${line.name}',
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                      style: const TextStyle(
                        fontSize: 13.5,
                        fontWeight: FontWeight.w500,
                      ),
                    ),
                    if ('${line.spec}' != '')
                      Padding(
                        padding: const EdgeInsets.only(top: 2),
                        child: Text(
                          '${line.spec}',
                          style: const TextStyle(
                            fontSize: 10.5,
                            color: Color(0xFF999999),
                          ),
                        ),
                      ),
                  ],
                ),
              ),
              const SizedBox(width: 8),
              Column(
                crossAxisAlignment: CrossAxisAlignment.end,
                children: [
                  Text(
                    '¥${line.price}',
                    style: const TextStyle(
                      fontSize: 12.5,
                      fontWeight: FontWeight.w700,
                    ),
                  ),
                  const SizedBox(height: 2),
                  Text(
                    'x${line.count}',
                    style: const TextStyle(
                      fontSize: 10.5,
                      color: Color(0xFF999999),
                    ),
                  ),
                ],
              ),
            ],
          ),
        ),
      );
    }
    return MpSection(
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Expanded(
                child: Text(
                  vm.storeName,
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: const TextStyle(
                    fontSize: 13.5,
                    fontWeight: FontWeight.w700,
                  ),
                ),
              ),
              const MpTag(
                text: '美团快送',
                bg: Color(0xFFFFF6E5),
                fg: Color(0xFFFF8A00),
              ),
            ],
          ),
          if (rows.isEmpty)
            const Padding(
              padding: EdgeInsets.only(top: 10),
              child: Text(
                '购物车是空的',
                style: TextStyle(fontSize: 12, color: Color(0xFF999999)),
              ),
            )
          else
            Column(children: rows),
        ],
      ),
    );
  }

  Widget _feeCard(WaimaiVm vm) {
    return MpSection(
      padding: const EdgeInsets.fromLTRB(12, 10, 12, 12),
      child: Column(
        children: [
          _feeRow(
            '商品原价',
            '¥${vm.goodsOriginText}',
            const Color(0xFF333333),
            false,
          ),
          if (vm.deliveryMode == 0)
            _feeRow(
              '打包费',
              '¥${vm.packFeeText}',
              const Color(0xFF333333),
              false,
            ),
          if (vm.deliveryMode == 0) _deliveryFeeRow(vm),
          _feeRow('美团红包', '-¥${vm.redCutText}', const Color(0xFFFF3B2F), false),
          if (vm.onTime)
            _feeRow(
              '准时宝',
              '¥${vm.onTimeFeeText}',
              const Color(0xFF333333),
              false,
            ),
          const Divider(height: 18, thickness: 0.5, color: Color(0xFFF0F0F0)),
          _feeRow('实付', '¥${vm.payableText}', const Color(0xFFFF3B2F), true),
        ],
      ),
    );
  }

  Widget _feeRow(String label, String value, Color color, bool bold) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 5),
      child: Row(
        children: [
          Text(
            label,
            style: const TextStyle(fontSize: 12.5, color: Color(0xFF333333)),
          ),
          const Spacer(),
          Text(
            value,
            style: TextStyle(
              fontSize: bold ? 14.5 : 12.5,
              fontWeight: bold ? FontWeight.w700 : FontWeight.w400,
              color: color,
            ),
          ),
        ],
      ),
    );
  }

  Widget _deliveryFeeRow(WaimaiVm vm) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 5),
      child: Row(
        children: [
          const Text(
            '用户配送费',
            style: TextStyle(fontSize: 12.5, color: Color(0xFF333333)),
          ),
          const Spacer(),
          if (vm.freeDelivery)
            Padding(
              padding: const EdgeInsets.only(right: 6),
              child: Text(
                '¥${vm.deliveryFeeText}',
                style: const TextStyle(
                  fontSize: 11,
                  color: Color(0xFF999999),
                  decoration: TextDecoration.lineThrough,
                ),
              ),
            ),
          Text(
            vm.freeDelivery ? '免配送费' : '¥${vm.deliveryFeeText}',
            style: TextStyle(
              fontSize: 12.5,
              color: vm.freeDelivery
                  ? const Color(0xFFFF3B2F)
                  : const Color(0xFF333333),
            ),
          ),
        ],
      ),
    );
  }

  Widget _orderBar(WaimaiVm vm) {
    return Container(
      color: const Color(0xFFFFFFFF),
      padding: const EdgeInsets.fromLTRB(14, 8, 12, 8),
      child: SafeArea(
        top: false,
        child: Row(
          children: [
            Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text.rich(
                  TextSpan(
                    children: [
                      const TextSpan(
                        text: '券后 ',
                        style: TextStyle(fontSize: 12),
                      ),
                      TextSpan(text: '¥${vm.payableText}'),
                    ],
                  ),
                  style: const TextStyle(
                    fontSize: 20,
                    fontWeight: FontWeight.w800,
                    color: Color(0xFFFF3B2F),
                  ),
                ),
                Text(
                  '共减 ¥${vm.savedText}',
                  style: const TextStyle(
                    fontSize: 10.5,
                    color: Color(0xFF888888),
                  ),
                ),
              ],
            ),
            const Spacer(),
            InkWell(
              onTap: () => vm.goPay(),
              borderRadius: BorderRadius.circular(24),
              child: Container(
                padding: const EdgeInsets.symmetric(
                  horizontal: 36,
                  vertical: 12,
                ),
                decoration: BoxDecoration(
                  color: const Color(0xFFFFD400),
                  borderRadius: BorderRadius.circular(24),
                ),
                child: const Text(
                  '立即支付',
                  style: TextStyle(
                    fontSize: 15,
                    fontWeight: FontWeight.w700,
                    color: Color(0xFF3A2B00),
                  ),
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }

  // =========================================================================
  // 五、收银台
  // =========================================================================

  Widget _pay(WaimaiVm vm) {
    return Scaffold(
      backgroundColor: MpColors.bg,
      body: Column(
        children: [
          _subHeader('收银台', vm),
          Expanded(
            child: ListView(
              padding: const EdgeInsets.only(bottom: 10),
              children: [
                _modeTabs(vm),
                _payGroups(vm),
                _invoiceCard(),
                _rightsCard(vm),
                _payHint(vm),
              ],
            ),
          ),
          _payBar(vm),
        ],
      ),
    );
  }

  Widget _payGroups(WaimaiVm vm) {
    final dynamic groups = vm.payGroups;
    final List<Widget> cards = [];
    if (groups != null) {
      for (var g = 0; g < groups.length; g++) {
        cards.add(_payGroupCard(vm, groups[g]));
      }
    }
    return Column(children: cards);
  }

  Widget _payGroupCard(WaimaiVm vm, dynamic group) {
    final dynamic rows = group['rows'];
    final String title = '${group['title']}';
    final dynamic more = group['more'];
    final List<Widget> out = [];
    if (title != '') {
      out.add(
        Padding(
          padding: const EdgeInsets.only(top: 2, bottom: 2),
          child: Row(
            children: [
              Text(
                title,
                style: const TextStyle(
                  fontSize: 13,
                  fontWeight: FontWeight.w600,
                  color: Color(0xFF333333),
                ),
              ),
            ],
          ),
        ),
      );
    }
    for (var r = 0; r < rows.length; r++) {
      out.add(_payRow(vm, rows[r], r > 0 || title != ''));
    }
    if (more != null) {
      out.add(
        InkWell(
          onTap: () {},
          child: Container(
            padding: const EdgeInsets.symmetric(vertical: 10),
            child: Center(
              child: Text(
                '$more  ›',
                style: const TextStyle(
                  fontSize: 11.5,
                  color: Color(0xFF999999),
                ),
              ),
            ),
          ),
        ),
      );
    }
    return MpSection(
      padding: const EdgeInsets.fromLTRB(12, 10, 12, 4),
      child: Column(children: out),
    );
  }

  Widget _payRow(WaimaiVm vm, dynamic row, bool divider) {
    final String id = '${row['id']}';
    final bool on = vm.payId == id;
    final String tag = '${row['tag']}';
    final String desc = '${row['desc']}';
    final num cut = row['cut'];
    return InkWell(
      onTap: () => vm.selectPay(id),
      child: Container(
        padding: const EdgeInsets.symmetric(vertical: 11),
        decoration: BoxDecoration(
          border: divider
              ? const Border(
                  top: BorderSide(color: Color(0xFFF4F4F4), width: 0.5),
                )
              : null,
        ),
        child: Row(
          children: [
            Container(
              width: 22,
              height: 22,
              decoration: BoxDecoration(
                color: const Color(0xFFFFF6D2),
                borderRadius: BorderRadius.circular(5),
              ),
              alignment: Alignment.center,
              child: Text(tag, style: const TextStyle(fontSize: 10)),
            ),
            const SizedBox(width: 9),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    '${row['title']}',
                    style: const TextStyle(
                      fontSize: 14,
                      color: Color(0xFF222222),
                    ),
                  ),
                  if (desc != '')
                    Padding(
                      padding: const EdgeInsets.only(top: 2),
                      child: Text(
                        desc,
                        style: const TextStyle(
                          fontSize: 10.5,
                          color: Color(0xFF999999),
                        ),
                      ),
                    ),
                ],
              ),
            ),
            if (cut > 0)
              Text(
                '-¥${cut.toStringAsFixed(2)}',
                style: const TextStyle(fontSize: 12, color: Color(0xFFFF3B2F)),
              ),
            const SizedBox(width: 10),
            _RadioDot(checked: on, onTap: () => vm.selectPay(id)),
          ],
        ),
      ),
    );
  }

  Widget _invoiceCard() {
    return const MpSection(
      padding: EdgeInsets.fromLTRB(12, 12, 12, 12),
      child: Row(
        children: [
          Text('开发票', style: TextStyle(fontSize: 13)),
          Spacer(),
          Text(
            '未选择',
            style: TextStyle(fontSize: 11.5, color: Color(0xFF999999)),
          ),
          Icon(Icons.chevron_right, size: 16, color: Color(0xFFBBBBBB)),
        ],
      ),
    );
  }

  Widget _rightsCard(WaimaiVm vm) {
    final dynamic rights = vm.payRights;
    final List<Widget> chips = [];
    if (rights != null) {
      for (var i = 0; i < rights.length; i++) {
        chips.add(
          Container(
            margin: const EdgeInsets.only(left: 10),
            child: Text(
              '✓ ${rights[i]}',
              style: const TextStyle(fontSize: 10.5, color: Color(0xFF666666)),
            ),
          ),
        );
      }
    }
    return MpSection(
      padding: const EdgeInsets.fromLTRB(12, 10, 12, 10),
      child: Row(
        children: [
          const Text(
            '可享权益',
            style: TextStyle(fontSize: 11.5, color: Color(0xFF666666)),
          ),
          const Spacer(),
          Row(children: chips),
        ],
      ),
    );
  }

  Widget _payHint(WaimaiVm vm) {
    final bool quick = vm.payId == 'quick';
    return Padding(
      padding: const EdgeInsets.fromLTRB(8, 10, 8, 0),
      child: InkWell(
        onTap: () => vm.selectPay('quick'),
        child: Container(
          padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 9),
          decoration: BoxDecoration(
            color: const Color(0xFFFFF7D6),
            borderRadius: BorderRadius.circular(8),
          ),
          child: Row(
            children: [
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 3, vertical: 1),
                decoration: BoxDecoration(
                  color: const Color(0xFFFF7A1A),
                  borderRadius: BorderRadius.circular(3),
                ),
                child: const Text(
                  '省',
                  style: TextStyle(fontSize: 9, color: Colors.white),
                ),
              ),
              const SizedBox(width: 6),
              const Expanded(
                child: Text(
                  '使用极速支付支付再减¥0.02',
                  style: TextStyle(fontSize: 11.5, color: Color(0xFF7A5B00)),
                ),
              ),
              _RadioDot(checked: quick, onTap: () => vm.selectPay('quick')),
            ],
          ),
        ),
      ),
    );
  }

  Widget _payBar(WaimaiVm vm) {
    return Container(
      color: const Color(0xFFFFFFFF),
      padding: const EdgeInsets.fromLTRB(14, 8, 12, 8),
      child: SafeArea(
        top: false,
        child: Row(
          children: [
            Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text.rich(
                  TextSpan(
                    children: [
                      const TextSpan(
                        text: '券前 ',
                        style: TextStyle(fontSize: 12),
                      ),
                      TextSpan(text: '¥${vm.payBeforeText}'),
                    ],
                  ),
                  style: const TextStyle(
                    fontSize: 20,
                    fontWeight: FontWeight.w800,
                    color: Color(0xFFFF3B2F),
                  ),
                ),
                Text(
                  '共减 ¥${vm.savedText}',
                  style: const TextStyle(
                    fontSize: 10.5,
                    color: Color(0xFF888888),
                  ),
                ),
              ],
            ),
            const Spacer(),
            InkWell(
              onTap: () => vm.pay(),
              borderRadius: BorderRadius.circular(24),
              child: Container(
                padding: const EdgeInsets.symmetric(
                  horizontal: 36,
                  vertical: 12,
                ),
                decoration: BoxDecoration(
                  color: const Color(0xFFFFD400),
                  borderRadius: BorderRadius.circular(24),
                ),
                child: const Text(
                  '立即支付',
                  style: TextStyle(
                    fontSize: 15,
                    fontWeight: FontWeight.w700,
                    color: Color(0xFF3A2B00),
                  ),
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }

  // =========================================================================
  // 六、支付成功
  // =========================================================================

  Widget _done(WaimaiVm vm) {
    return Scaffold(
      backgroundColor: const Color(0xFFFFFFFF),
      body: SafeArea(
        child: Column(
          children: [
            const SizedBox(height: 48),
            Container(
              width: 66,
              height: 66,
              decoration: const BoxDecoration(
                color: Color(0xFFFFD400),
                shape: BoxShape.circle,
              ),
              alignment: Alignment.center,
              child: const Icon(
                Icons.check_rounded,
                size: 38,
                color: Color(0xFF1A1A1A),
              ),
            ),
            const SizedBox(height: 16),
            const Text(
              '支付成功',
              style: TextStyle(fontSize: 22, fontWeight: FontWeight.w700),
            ),
            const SizedBox(height: 6),
            Text(
              '实付 ¥${vm.paidAmount}，已减 ¥${vm.paidSaved}',
              style: const TextStyle(fontSize: 13, color: Color(0xFF888888)),
            ),
            const SizedBox(height: 22),
            MpSection(
              padding: const EdgeInsets.fromLTRB(14, 12, 14, 12),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    children: [
                      const Text(
                        '配送信息',
                        style: TextStyle(
                          fontSize: 11.5,
                          color: Color(0xFF888888),
                        ),
                      ),
                      const Spacer(),
                      Text(
                        '预计 ${vm.eta} 送达',
                        style: const TextStyle(
                          fontSize: 11.5,
                          color: Color(0xFFFF6B00),
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 10),
                  Text(
                    vm.addressName,
                    style: const TextStyle(
                      fontSize: 15,
                      fontWeight: FontWeight.w600,
                    ),
                  ),
                  const SizedBox(height: 4),
                  Text(
                    '${vm.addressContact}  ${vm.addressPhone}',
                    style: const TextStyle(
                      fontSize: 11.5,
                      color: Color(0xFF888888),
                    ),
                  ),
                  const Divider(
                    height: 20,
                    thickness: 0.5,
                    color: Color(0xFFF0F0F0),
                  ),
                  _doneRow('商家', vm.storeName),
                  _doneRow('订单号', vm.orderNo),
                ],
              ),
            ),
            const Spacer(),
            Padding(
              padding: const EdgeInsets.fromLTRB(16, 0, 16, 16),
              child: Row(
                children: [
                  Expanded(
                    child: InkWell(
                      onTap: () => vm.viewOrder(),
                      borderRadius: BorderRadius.circular(22),
                      child: Container(
                        height: 44,
                        alignment: Alignment.center,
                        decoration: BoxDecoration(
                          borderRadius: BorderRadius.circular(22),
                          border: Border.all(
                            color: const Color(0xFFDDDDDD),
                            width: 0.8,
                          ),
                        ),
                        child: const Text(
                          '查看订单',
                          style: TextStyle(
                            fontSize: 14,
                            color: Color(0xFF333333),
                          ),
                        ),
                      ),
                    ),
                  ),
                  const SizedBox(width: 10),
                  Expanded(
                    child: InkWell(
                      onTap: () => vm.backHome(),
                      borderRadius: BorderRadius.circular(22),
                      child: Container(
                        height: 44,
                        alignment: Alignment.center,
                        decoration: BoxDecoration(
                          color: const Color(0xFFFFD400),
                          borderRadius: BorderRadius.circular(22),
                        ),
                        child: const Text(
                          '返回首页',
                          style: TextStyle(
                            fontSize: 14,
                            fontWeight: FontWeight.w700,
                            color: Color(0xFF3A2B00),
                          ),
                        ),
                      ),
                    ),
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _doneRow(String label, String value) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 6),
      child: Row(
        children: [
          Text(
            label,
            style: const TextStyle(fontSize: 11.5, color: Color(0xFF888888)),
          ),
          const Spacer(),
          Text(
            value,
            style: const TextStyle(fontSize: 11.5, color: Color(0xFF333333)),
          ),
        ],
      ),
    );
  }
}

/// 顶部：返回 + **居中的「首页 / 自取」tab** + 消息入口；下面一行是地址与搜索。
class _WaimaiHeader extends StatelessWidget {
  const _WaimaiHeader({required this.addressName, required this.onTapAddress});

  final String addressName;
  final VoidCallback onTapAddress;

  @override
  Widget build(BuildContext context) {
    return Container(
      color: const Color(0xFFFFD83A),
      child: SafeArea(
        bottom: false,
        child: Column(
          children: [
            SizedBox(
              width: double.infinity,
              height: 42,
              child: Stack(
                children: [
                  Align(
                    alignment: Alignment.centerLeft,
                    child: IconButton(
                      onPressed: () => AppNavigator.back(),
                      icon: const Icon(
                        Icons.chevron_left_rounded,
                        size: 28,
                        color: Color(0xFF1A1A1A),
                      ),
                    ),
                  ),
                  const Center(child: _HeadTabs()),
                  const Align(
                    alignment: Alignment.centerRight,
                    child: Padding(
                      padding: EdgeInsets.only(right: 12),
                      child: _ChatFab(),
                    ),
                  ),
                ],
              ),
            ),
            Padding(
              padding: const EdgeInsets.fromLTRB(14, 0, 14, 10),
              child: Column(
                children: [
                  Row(
                    children: [
                      InkWell(
                        onTap: onTapAddress,
                        borderRadius: BorderRadius.circular(6),
                        child: Padding(
                          padding: const EdgeInsets.symmetric(vertical: 2),
                          child: Row(
                            mainAxisSize: MainAxisSize.min,
                            children: [
                              const Icon(
                                Icons.location_on,
                                size: 14,
                                color: Color(0xFF4A3700),
                              ),
                              const SizedBox(width: 2),
                              Text(
                                addressName,
                                style: const TextStyle(
                                  fontSize: 12.5,
                                  color: Color(0xFF3A2D00),
                                ),
                              ),
                              const Icon(
                                Icons.chevron_right,
                                size: 15,
                                color: Color(0xFF3A2D00),
                              ),
                            ],
                          ),
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 8),
                  Row(
                    children: [
                      Expanded(
                        child: SizedBox(
                          height: 38,
                          child: DecoratedBox(
                            decoration: const BoxDecoration(
                              color: Color(0xFFFFFFFF),
                              borderRadius: BorderRadius.all(
                                Radius.circular(19),
                              ),
                            ),
                            child: const Padding(
                              padding: EdgeInsets.symmetric(horizontal: 12),
                              child: Row(
                                children: [
                                  Text('🔍', style: TextStyle(fontSize: 13)),
                                  SizedBox(width: 6),
                                  Text(
                                    '杨枝甘露',
                                    style: TextStyle(
                                      fontSize: 13,
                                      color: Color(0xFF9A9A9A),
                                    ),
                                  ),
                                ],
                              ),
                            ),
                          ),
                        ),
                      ),
                      const SizedBox(width: 8),
                      SizedBox(
                        height: 34,
                        child: DecoratedBox(
                          decoration: const BoxDecoration(
                            color: Color(0xFFFFF0A8),
                            borderRadius: BorderRadius.all(Radius.circular(17)),
                          ),
                          child: const Padding(
                            padding: EdgeInsets.symmetric(horizontal: 17),
                            child: Center(
                              child: Text(
                                '搜索',
                                style: TextStyle(
                                  fontSize: 13,
                                  fontWeight: FontWeight.w700,
                                  color: Color(0xFF3D2F00),
                                ),
                              ),
                            ),
                          ),
                        ),
                      ),
                    ],
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}

/// 顶部居中的「首页 / 自取」。
class _HeadTabs extends StatelessWidget {
  const _HeadTabs();

  @override
  Widget build(BuildContext context) {
    return Row(
      mainAxisSize: MainAxisSize.min,
      crossAxisAlignment: CrossAxisAlignment.end,
      children: [
        Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            const Text(
              '首页',
              style: TextStyle(fontSize: 15, fontWeight: FontWeight.w700),
            ),
            Container(
              width: 18,
              height: 2.5,
              margin: const EdgeInsets.only(top: 3),
              color: const Color(0xFF111111),
            ),
          ],
        ),
        const SizedBox(width: 16),
        const Padding(
          padding: EdgeInsets.only(bottom: 6),
          child: Text(
            '自取',
            style: TextStyle(fontSize: 15, color: Color(0xFF6B5A00)),
          ),
        ),
      ],
    );
  }
}

class _ChatFab extends StatelessWidget {
  const _ChatFab();

  @override
  Widget build(BuildContext context) {
    return Stack(
      clipBehavior: Clip.none,
      children: [
        Container(
          width: 30,
          height: 30,
          decoration: const BoxDecoration(
            color: Color(0xFFFF5A7A),
            shape: BoxShape.circle,
          ),
          alignment: Alignment.center,
          child: const Text('💬', style: TextStyle(fontSize: 13)),
        ),
        Positioned(
          top: -5,
          right: -5,
          child: Container(
            padding: const EdgeInsets.symmetric(horizontal: 3, vertical: 1),
            decoration: BoxDecoration(
              color: const Color(0xFFFF3B30),
              borderRadius: BorderRadius.circular(7),
              border: Border.all(color: Colors.white, width: 0.8),
            ),
            child: const Text(
              '27',
              style: TextStyle(fontSize: 8, color: Colors.white),
            ),
          ),
        ),
      ],
    );
  }
}

/// 金刚区：每页 [pageSize] 项（5 列 × 2 行），左右翻页 + 底部指示点。
class _CatPager extends StatefulWidget {
  const _CatPager({required this.items, required this.pageSize});

  final dynamic items;
  final dynamic pageSize;

  @override
  State<_CatPager> createState() => _CatPagerState();
}

class _CatPagerState extends State<_CatPager> {
  int _page = 0;

  int _pageCount() {
    final int size = widget.pageSize;
    if (size <= 0) return 1;
    return (widget.items.length + size - 1) ~/ size;
  }

  List<Widget> _dots(int pages) {
    final List<Widget> out = [];
    for (var p = 0; p < pages; p++) {
      final Color dot = _page == p
          ? const Color(0xFFFFC400)
          : const Color(0xFFEDEDED);
      out.add(
        Container(
          width: 12,
          height: 3,
          margin: const EdgeInsets.symmetric(horizontal: 2),
          decoration: BoxDecoration(
            color: dot,
            borderRadius: BorderRadius.circular(2),
          ),
        ),
      );
    }
    return out;
  }

  @override
  Widget build(BuildContext context) {
    final int size = widget.pageSize;
    final pages = _pageCount();
    return Container(
      color: const Color(0xFFFFFFFF),
      padding: const EdgeInsets.fromLTRB(4, 10, 4, 6),
      child: Column(
        children: [
          SizedBox(
            height: 168,
            child: PageView(
              onPageChanged: (i) => setState(() => _page = i),
              children: [
                for (var p = 0; p < pages; p++)
                  _CatPage(items: widget.items, start: p * size, count: size),
              ],
            ),
          ),
          const SizedBox(height: 6),
          Row(
            mainAxisAlignment: MainAxisAlignment.center,
            children: _dots(pages),
          ),
        ],
      ),
    );
  }
}

class _CatPage extends StatelessWidget {
  const _CatPage({
    required this.items,
    required this.start,
    required this.count,
  });

  final dynamic items;
  final int start;
  final int count;

  List<Widget> _cells(int row) {
    final List<Widget> out = [];
    for (var c = 0; c < 5; c++) {
      final index = start + row * 5 + c;
      if (index < items.length) {
        final dynamic item = items[index];
        out.add(
          Expanded(
            child: _WaimaiCat(data: item, index: index % 20),
          ),
        );
      } else {
        out.add(const Expanded(child: SizedBox()));
      }
    }
    return out;
  }

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 6),
      child: Column(
        children: [
          Row(children: _cells(0)),
          const SizedBox(height: 8),
          Row(children: _cells(1)),
        ],
      ),
    );
  }
}

class _WaimaiCats {
  const _WaimaiCats._();

  /// 金刚区图标渐变（20 组 `linear-gradient(150deg, 浅, 深)`）。
  static const List<List<int>> gradients = [
    [0xFFFFE9C9, 0xFFFFD08A],
    [0xFFFFE4EF, 0xFFFFC0D8],
    [0xFFE6F2FF, 0xFFBBD8FF],
    [0xFFE6F8E7, 0xFFB7E8BA],
    [0xFFFFF4D6, 0xFFFFDD8A],
    [0xFFEEE7FF, 0xFFCFC3FF],
    [0xFFFFEFE3, 0xFFFFC9A8],
    [0xFFFFE7E5, 0xFFFFBDB8],
    [0xFFFFECF4, 0xFFFFC2DA],
    [0xFFFFE8F3, 0xFFFFC0DC],
    [0xFFFFF0DC, 0xFFFFD79A],
    [0xFFE9F6FF, 0xFFBEE0FF],
    [0xFFFFF2E0, 0xFFFFD3A6],
    [0xFFFFF6D9, 0xFFFFE08F],
    [0xFFEFF7E6, 0xFFC9E9AE],
    [0xFFF0ECFF, 0xFFD2C8FF],
    [0xFFFFF0EA, 0xFFFFCBBC],
    [0xFFE8F7F4, 0xFFB9E6DD],
    [0xFFF3F0FF, 0xFFD8D0FF],
    [0xFFFFF1F0, 0xFFFFC7C2],
  ];
}

class _WaimaiCat extends StatelessWidget {
  const _WaimaiCat({required this.data, required this.index});

  final Map<String, dynamic> data;
  final int index;

  void _open() {
    final String route = '${data['route'] ?? ''}';
    if (route != '') {
      AppNavigator.openPage(route);
    }
  }

  @override
  Widget build(BuildContext context) {
    final String emoji = '${data['emoji']}';
    final String label = '${data['label']}';
    final List<int> gradient = _WaimaiCats.gradients[index];
    final Color c1 = Color(gradient[0]);
    final Color c2 = Color(gradient[1]);
    return InkWell(
      onTap: _open,
      child: Padding(
        padding: const EdgeInsets.symmetric(vertical: 4),
        child: Column(
          children: [
            Container(
              width: 44,
              height: 44,
              decoration: BoxDecoration(
                gradient: LinearGradient(
                  begin: Alignment.topLeft,
                  end: Alignment.bottomRight,
                  colors: [c1, c2],
                ),
                borderRadius: BorderRadius.circular(14),
              ),
              alignment: Alignment.center,
              child: Text(emoji, style: const TextStyle(fontSize: 24)),
            ),
            const SizedBox(height: 5),
            Text(
              label,
              maxLines: 1,
              style: const TextStyle(fontSize: 10.5, color: Color(0xFF333333)),
            ),
          ],
        ),
      ),
    );
  }
}

/// 双卡楼层：左右两张卡，每张卡带标题 / 副标题 / 两个商品。
class _DualCards extends StatelessWidget {
  const _DualCards({required this.items});

  final List<Map<String, dynamic>> items;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.fromLTRB(8, 8, 8, 0),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Expanded(child: _GCard(data: items[0])),
          const SizedBox(width: 8),
          Expanded(child: _GCard(data: items[1])),
        ],
      ),
    );
  }
}

class _GCard extends StatelessWidget {
  const _GCard({required this.data});

  final Map<String, dynamic> data;

  @override
  Widget build(BuildContext context) {
    final List<Map<String, dynamic>> rows = data['items'];
    final String title = '${data['title']}';
    final String sub = '${data['sub']}';
    return Container(
      padding: const EdgeInsets.all(10),
      decoration: BoxDecoration(
        color: const Color(0xFFFFFFFF),
        borderRadius: BorderRadius.circular(12),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            crossAxisAlignment: CrossAxisAlignment.end,
            children: [
              Text(
                title,
                style: const TextStyle(
                  fontSize: 14.5,
                  fontWeight: FontWeight.w700,
                ),
              ),
              const SizedBox(width: 4),
              Expanded(
                child: Text(
                  sub,
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: const TextStyle(fontSize: 9, color: Color(0xFFFF6B00)),
                ),
              ),
            ],
          ),
          for (var i = 0; i < rows.length; i++) _GItem(data: rows[i]),
        ],
      ),
    );
  }
}

class _GItem extends StatelessWidget {
  const _GItem({required this.data});

  final Map<String, dynamic> data;

  @override
  Widget build(BuildContext context) {
    final bool free = data['free'] == true;
    final String image = '${data['image']}';
    final String name = '${data['name']}';
    final String desc = '${data['desc']}';
    final String price = '${data['price']}';
    final String note = '${data['note']}';
    return Padding(
      padding: const EdgeInsets.only(top: 7),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          MpThumb(image: image, width: 52, height: 52, radius: 7),
          const SizedBox(width: 6),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    if (free)
                      Container(
                        margin: const EdgeInsets.only(right: 3),
                        padding: const EdgeInsets.symmetric(
                          horizontal: 3,
                          vertical: 1,
                        ),
                        decoration: BoxDecoration(
                          color: const Color(0xFFFF4B2B),
                          borderRadius: BorderRadius.circular(3),
                        ),
                        child: const Text(
                          '免配送费',
                          style: TextStyle(fontSize: 7.5, color: Colors.white),
                        ),
                      ),
                    Expanded(
                      child: Text(
                        name,
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                        style: const TextStyle(
                          fontSize: 11.5,
                          fontWeight: FontWeight.w500,
                        ),
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 2),
                Text(
                  desc,
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: const TextStyle(
                    fontSize: 10,
                    color: Color(0xFF888888),
                  ),
                ),
                const SizedBox(height: 2),
                Text.rich(
                  TextSpan(
                    children: [
                      const TextSpan(text: '¥', style: TextStyle(fontSize: 9)),
                      TextSpan(text: price),
                      TextSpan(
                        text: ' $note',
                        style: const TextStyle(
                          fontSize: 8,
                          fontWeight: FontWeight.w400,
                          color: Color(0xFF999999),
                        ),
                      ),
                    ],
                  ),
                  style: const TextStyle(
                    fontSize: 13,
                    color: Color(0xFFFF3B2F),
                    fontWeight: FontWeight.w700,
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

/// 活动横幅楼层（大牌咖啡 5 折）。
class _PromoBanner extends StatelessWidget {
  const _PromoBanner({required this.data});

  final Map<String, dynamic> data;

  @override
  Widget build(BuildContext context) {
    final String emoji = '${data['emoji']}';
    final String text1 = '${data['text1']}';
    final String highlight = '${data['highlight']}';
    final String text2 = '${data['text2']}';
    final String action = '${data['action']}';
    return Container(
      margin: const EdgeInsets.fromLTRB(8, 8, 8, 0),
      padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 9),
      decoration: BoxDecoration(
        gradient: const LinearGradient(
          colors: [Color(0xFFFFF0C2), Color(0xFFFFD84D)],
        ),
        borderRadius: BorderRadius.circular(12),
      ),
      child: Row(
        children: [
          Text(emoji, style: const TextStyle(fontSize: 26)),
          const SizedBox(width: 8),
          Expanded(
            child: Text.rich(
              TextSpan(
                children: [
                  TextSpan(text: text1),
                  TextSpan(
                    text: highlight,
                    style: const TextStyle(color: Color(0xFFE2371E)),
                  ),
                  TextSpan(text: text2),
                ],
              ),
              style: const TextStyle(
                fontSize: 15,
                fontWeight: FontWeight.w800,
                color: Color(0xFF5A3D00),
              ),
            ),
          ),
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 5),
            decoration: BoxDecoration(
              borderRadius: BorderRadius.circular(14),
              border: Border.all(color: const Color(0xFF7A5C00), width: 0.6),
            ),
            child: Text(
              action,
              style: const TextStyle(
                fontSize: 11.5,
                fontWeight: FontWeight.w600,
                color: Color(0xFF5A3D00),
              ),
            ),
          ),
        ],
      ),
    );
  }
}

/// 楼层标题（附近商家 …）。
class _SectionTitle extends StatelessWidget {
  const _SectionTitle({
    required this.title,
    required this.subtitle,
    required this.badge,
  });

  final String title;
  final String subtitle;
  final String badge;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.fromLTRB(12, 12, 12, 0),
      child: Row(
        children: [
          Text(
            title,
            style: const TextStyle(fontSize: 17, fontWeight: FontWeight.w700),
          ),
          const SizedBox(width: 6),
          Text(
            subtitle,
            style: const TextStyle(fontSize: 10.5, color: Color(0xFFFF6B00)),
          ),
          const SizedBox(width: 6),
          MpTag(text: badge),
          const Spacer(),
          const Icon(Icons.more_horiz, size: 18, color: Color(0xFF999999)),
        ],
      ),
    );
  }
}

/// 商家卡片（附近商家列表的一项）＝ 选店入口。
class _MerchantCard extends StatelessWidget {
  const _MerchantCard({required this.data, required this.onTap});

  final Map<String, dynamic> data;
  final VoidCallback onTap;

  List<Widget> _tags(List<Map<String, dynamic>> tags) {
    final List<Widget> out = [];
    for (var i = 0; i < tags.length; i++) {
      final Map<String, dynamic> tag = tags[i];
      final String text = '${tag['text']}';
      final String kind = '${tag['kind'] ?? ''}';
      Color bg = const Color(0xFFFFF1E6);
      Color fg = const Color(0xFFFF6B00);
      if (kind == 'green') {
        bg = const Color(0xFFE8F8EF);
        fg = const Color(0xFF0B9A58);
      } else if (kind == 'red') {
        bg = const Color(0xFFFFF1F0);
        fg = const Color(0xFFFF3B2F);
      }
      out.add(MpTag(text: text, bg: bg, fg: fg));
    }
    return out;
  }

  @override
  Widget build(BuildContext context) {
    final String image = '${data['image']}';
    final String name = '${data['name']}';
    final String rating = '${data['rating']}';
    final String sales = '${data['sales']}';
    final String avg = '${data['avg']}';
    final String minOrder = '${data['minOrder']}';
    final bool free = data['free'] == true;
    final String distance = '${data['distance']}';
    final String time = '${data['time']}';
    final String delivery = '${data['delivery']}';
    final List<Map<String, dynamic>> tags = data['tags'];
    return Container(
      margin: const EdgeInsets.fromLTRB(8, 8, 8, 0),
      clipBehavior: Clip.antiAlias,
      decoration: BoxDecoration(
        color: const Color(0xFFFFFFFF),
        borderRadius: BorderRadius.circular(12),
      ),
      child: InkWell(
        onTap: onTap,
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Image.asset(
              image,
              width: double.infinity,
              height: 142,
              fit: BoxFit.cover,
            ),
            Padding(
              padding: const EdgeInsets.fromLTRB(10, 9, 10, 10),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    name,
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                    style: const TextStyle(
                      fontSize: 15.5,
                      fontWeight: FontWeight.w700,
                    ),
                  ),
                  const SizedBox(height: 5),
                  Row(
                    children: [
                      Text(
                        '$rating分',
                        style: const TextStyle(
                          fontSize: 10.5,
                          color: Color(0xFFFF6B00),
                          fontWeight: FontWeight.w700,
                        ),
                      ),
                      const SizedBox(width: 8),
                      Text(
                        sales,
                        style: const TextStyle(
                          fontSize: 10.5,
                          color: Color(0xFF777777),
                        ),
                      ),
                      const SizedBox(width: 8),
                      Text(
                        avg,
                        style: const TextStyle(
                          fontSize: 10.5,
                          color: Color(0xFF777777),
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 4),
                  Row(
                    children: [
                      Text(
                        minOrder,
                        style: const TextStyle(
                          fontSize: 10.5,
                          color: Color(0xFF777777),
                        ),
                      ),
                      const SizedBox(width: 8),
                      if (free)
                        const Padding(
                          padding: EdgeInsets.only(right: 8),
                          child: Text(
                            '免配送费',
                            style: TextStyle(
                              fontSize: 10.5,
                              color: Color(0xFF777777),
                            ),
                          ),
                        ),
                      const Spacer(),
                      Text(
                        distance,
                        style: const TextStyle(
                          fontSize: 10.5,
                          color: Color(0xFF777777),
                        ),
                      ),
                      const SizedBox(width: 6),
                      Text(
                        '⚡ $time',
                        style: const TextStyle(
                          fontSize: 10.5,
                          color: Color(0xFFFF6B00),
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 4),
                  Row(
                    children: [
                      Text(
                        delivery,
                        style: const TextStyle(
                          fontSize: 10.5,
                          color: Color(0xFF2F7BFF),
                        ),
                      ),
                      const Spacer(),
                      Text(
                        sales,
                        style: const TextStyle(
                          fontSize: 10.5,
                          color: Color(0xFF777777),
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 8),
                  Wrap(spacing: 4, runSpacing: 4, children: _tags(tags)),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}

/// 菜单菜品行（点菜页右侧列表）。
class _DishRow extends StatelessWidget {
  const _DishRow({
    required this.data,
    required this.count,
    required this.onOpen,
    required this.onAdd,
  });

  final dynamic data;
  final int count;
  final VoidCallback onOpen;
  final VoidCallback onAdd;

  List<Widget> _tags() {
    final List<Widget> out = [];
    final dynamic tags = data['tags'];
    if (tags != null) {
      for (var i = 0; i < tags.length; i++) {
        final dynamic tag = tags[i];
        out.add(MpTag(text: '$tag'));
      }
    }
    return out;
  }

  @override
  Widget build(BuildContext context) {
    final String image = '${data['image']}';
    final String name = '${data['name']}';
    final String desc = '${data['desc']}';
    final String sales = '${data['sales']}';
    final String button = '${data['button']}';
    final String price = '${data['price']}';
    final String origin = '${data['origin']}';
    return Container(
      padding: const EdgeInsets.fromLTRB(10, 12, 10, 12),
      decoration: const BoxDecoration(
        border: Border(
          bottom: BorderSide(color: Color(0xFFF2F2F2), width: 0.5),
        ),
      ),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          InkWell(
            onTap: onOpen,
            child: MpThumb(image: image, width: 92, height: 92, radius: 9),
          ),
          const SizedBox(width: 10),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                InkWell(
                  onTap: onOpen,
                  child: Text(
                    name,
                    maxLines: 2,
                    overflow: TextOverflow.ellipsis,
                    style: const TextStyle(
                      fontSize: 14.5,
                      fontWeight: FontWeight.w600,
                    ),
                  ),
                ),
                const SizedBox(height: 3),
                Text(
                  '$sales · $desc',
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: const TextStyle(
                    fontSize: 10.5,
                    color: Color(0xFF999999),
                  ),
                ),
                const SizedBox(height: 4),
                Wrap(spacing: 4, runSpacing: 4, children: _tags()),
                const SizedBox(height: 6),
                Row(
                  crossAxisAlignment: CrossAxisAlignment.end,
                  children: [
                    Expanded(
                      child: Text.rich(
                        TextSpan(
                          children: [
                            const TextSpan(
                              text: '¥',
                              style: TextStyle(fontSize: 10),
                            ),
                            TextSpan(text: price),
                            TextSpan(
                              text: ' ¥$origin',
                              style: const TextStyle(
                                fontSize: 9.5,
                                fontWeight: FontWeight.w400,
                                color: Color(0xFF999999),
                                decoration: TextDecoration.lineThrough,
                              ),
                            ),
                          ],
                        ),
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                        style: const TextStyle(
                          fontSize: 15,
                          fontWeight: FontWeight.w700,
                          color: Color(0xFFFF3B2F),
                        ),
                      ),
                    ),
                    if (button != '')
                      InkWell(
                        onTap: onOpen,
                        borderRadius: BorderRadius.circular(13),
                        child: Container(
                          padding: const EdgeInsets.symmetric(
                            horizontal: 10,
                            vertical: 5,
                          ),
                          decoration: BoxDecoration(
                            color: const Color(0xFFFFD400),
                            borderRadius: BorderRadius.circular(13),
                          ),
                          child: Text(
                            button,
                            style: const TextStyle(
                              fontSize: 11,
                              fontWeight: FontWeight.w600,
                              color: Color(0xFF3A2B00),
                            ),
                          ),
                        ),
                      )
                    else
                      _AddButton(count: count, onTap: onAdd),
                  ],
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

/// 菜品卡片右下角圆形「+」，已加购时显示份数气泡。
class _AddButton extends StatelessWidget {
  const _AddButton({required this.count, required this.onTap});

  final int count;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    return Stack(
      clipBehavior: Clip.none,
      children: [
        InkWell(
          onTap: onTap,
          borderRadius: BorderRadius.circular(13),
          child: Container(
            width: 26,
            height: 26,
            decoration: BoxDecoration(
              color: const Color(0xFFFFD400),
              borderRadius: BorderRadius.circular(13),
            ),
            alignment: Alignment.center,
            child: const Icon(Icons.add, size: 17, color: Color(0xFF1A1A1A)),
          ),
        ),
        if (count > 0)
          Positioned(
            top: -5,
            right: -5,
            child: Container(
              padding: const EdgeInsets.symmetric(horizontal: 4, vertical: 1),
              decoration: BoxDecoration(
                color: const Color(0xFFFF3B30),
                borderRadius: BorderRadius.circular(8),
                border: Border.all(color: Colors.white, width: 0.8),
              ),
              child: Text(
                '$count',
                style: const TextStyle(fontSize: 9, color: Colors.white),
              ),
            ),
          ),
      ],
    );
  }
}

/// 数量步进器。
class _Step extends StatelessWidget {
  const _Step({
    required this.count,
    required this.onMinus,
    required this.onPlus,
  });

  final String count;
  final VoidCallback onMinus;
  final VoidCallback onPlus;

  @override
  Widget build(BuildContext context) {
    return Container(
      height: 24,
      decoration: BoxDecoration(
        border: Border.all(color: const Color(0xFFE5E5E5), width: 0.6),
        borderRadius: BorderRadius.circular(6),
      ),
      child: Row(
        children: [
          InkWell(
            onTap: onMinus,
            child: Container(
              width: 24,
              height: 23,
              color: const Color(0xFFF7F7F7),
              alignment: Alignment.center,
              child: const Text(
                '−',
                style: TextStyle(fontSize: 13, color: Color(0xFF555555)),
              ),
            ),
          ),
          Container(
            width: 26,
            alignment: Alignment.center,
            decoration: const BoxDecoration(
              border: Border(
                left: BorderSide(color: Color(0xFFEEEEEE), width: 0.5),
                right: BorderSide(color: Color(0xFFEEEEEE), width: 0.5),
              ),
            ),
            child: Text(count, style: const TextStyle(fontSize: 11)),
          ),
          InkWell(
            onTap: onPlus,
            child: Container(
              width: 24,
              height: 23,
              color: const Color(0xFFF7F7F7),
              alignment: Alignment.center,
              child: const Text(
                '+',
                style: TextStyle(fontSize: 13, color: Color(0xFF555555)),
              ),
            ),
          ),
        ],
      ),
    );
  }
}

/// 圆形单选点（收银台 / 准时宝共用）。
class _RadioDot extends StatelessWidget {
  const _RadioDot({required this.checked, required this.onTap});

  final bool checked;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    return InkWell(
      onTap: onTap,
      borderRadius: BorderRadius.circular(11),
      child: Container(
        width: 21,
        height: 21,
        decoration: BoxDecoration(
          color: checked ? const Color(0xFFFFD400) : const Color(0x00FFFFFF),
          shape: BoxShape.circle,
          border: Border.all(
            color: checked ? const Color(0xFFFFD400) : const Color(0xFFDDDDDD),
            width: 1,
          ),
        ),
        alignment: Alignment.center,
        child: checked
            ? const Icon(
                Icons.check_rounded,
                size: 14,
                color: Color(0xFF1A1A1A),
              )
            : const SizedBox(width: 0, height: 0),
      ),
    );
  }
}
