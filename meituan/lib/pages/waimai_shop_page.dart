import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../base/app_navigator.dart';
import '../viewmodels/waimai_vm.dart';
import '../widgets/mp_ui.dart';

/// 店铺点菜页（`/waimai/shop`）：门店信息 + 分类 + 菜品 + 规格弹层 + 购物车。
///
/// 结算按钮由 [WaimaiVm.goOrder] 校验起送价后 push 到确认订单页
/// `/waimai/order`；弹层是页内的 Stack 覆盖层（不是路由）。
@PatchEntry()
class WaimaiShopPage extends StatelessWidget {
  const WaimaiShopPage({super.key});

  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider<WaimaiVm>.value(
      value: WaimaiStore.vm,
      child: const _ShopView(),
    );
  }
}

class _ShopView extends StatelessWidget {
  const _ShopView();

  @override
  Widget build(BuildContext context) {
    final vm = context.watch<WaimaiVm>();
    return Stack(
      children: [
        _shop(context, vm),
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

  Widget _shop(BuildContext context, WaimaiVm vm) {
    return Scaffold(
      backgroundColor: MpColors.bg,
      body: Column(
        children: [
          // 店招图要铺到状态栏下面（沉浸式），安全区只作用在顶部的返回/操作行。
          _shopHero(context, vm),
          Container(
            color: const Color(0xFFFFFFFF),
            child: Column(
              children: [
                _shopInfo(vm),
                _shopMode(vm),
                _shopCoupons(vm),
                _shopTabs(),
              ],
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

  Widget _shopHero(BuildContext context, WaimaiVm vm) {
    // 图片铺满含状态栏的整个头部，操作行随安全区下移。
    final double topPadding = MediaQuery.paddingOf(context).top;
    return SizedBox(
      height: 96 + topPadding,
      child: Stack(
        children: [
          Positioned.fill(child: Image.asset(vm.storeLogo, fit: BoxFit.cover)),
          Positioned.fill(child: Container(color: const Color(0x99000000))),
          Positioned(
            top: topPadding,
            left: 0,
            right: 0,
            height: 48,
            child: Row(
              children: [
                IconButton(
                  onPressed: () => AppNavigator.back(),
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

  Widget _shopMode(WaimaiVm vm) {
    return Container(
      margin: const EdgeInsets.symmetric(horizontal: 12),
      decoration: BoxDecoration(
        color: const Color(0xFFFFF6CC),
        borderRadius: BorderRadius.circular(18),
        border: Border.all(color: const Color(0xFFFFDF6B), width: 0.8),
      ),
      child: Row(
        children: [
          Expanded(child: _shopModeTab('外送', vm, 0)),
          Expanded(child: _shopModeTab('自取 ${vm.storeDistance}', vm, 1)),
        ],
      ),
    );
  }

  Widget _shopModeTab(String text, WaimaiVm vm, int mode) {
    final bool active = vm.deliveryMode == mode;
    return GestureDetector(
      behavior: HitTestBehavior.opaque,
      onTap: () => vm.setDeliveryMode(mode),
      child: Container(
        padding: const EdgeInsets.symmetric(vertical: 9),
        decoration: BoxDecoration(
          color: active ? const Color(0xFFFFE14D) : const Color(0x00000000),
          borderRadius: BorderRadius.circular(18),
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.center,
          children: [
            Text(
              text,
              style: const TextStyle(
                fontSize: 13,
                fontWeight: FontWeight.w700,
                color: Color(0xFF5A4300),
              ),
            ),
          ],
        ),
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
}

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
