import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../viewmodels/flash_store_vm.dart';
import '../widgets/flash_store/cart_sheet.dart';
import '../widgets/flash_store/shelf_section.dart';
import '../widgets/flash_store/spot_row.dart';
import '../widgets/flash_store/store_bottom_bar.dart';
import '../widgets/flash_store/store_header.dart';
import '../widgets/flash_store/store_nav.dart';

/// 闪购店铺页（`/flash/store`）：`img/1.jpg` 店铺首页 → `img/2.jpg` 商品瀑布
/// → `img/3.jpg` 购物车结算浮层。
@PatchEntry()
class FlashStorePage extends StatelessWidget {
  const FlashStorePage({super.key});

  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider<FlashStoreVm>.value(
      value: FlashStore.vm,
      child: const _FlashStoreView(),
    );
  }
}

class _FlashStoreView extends StatelessWidget {
  const _FlashStoreView();

  /// 首页内容：店招 → 页签 → 品类 → 横幅 → 两个专题卡 → 商品楼层。
  List<Widget> _sections(FlashStoreVm vm) {
    final List<Widget> out = [];
    out.add(ShopCard(vm: vm));
    out.add(ShopTabs(vm: vm));
    out.add(CatGrid(items: vm.cats));
    out.add(ShopBanner(vm: vm));
    out.add(SpotRow(vm: vm));
    for (var i = 0; i < vm.shelves.length; i++) {
      final int idx = i;
      out.add(ShelfSection(vm: vm, shelf: idx));
    }
    out.add(const SizedBox(height: 12));
    return out;
  }

  @override
  Widget build(BuildContext context) {
    final vm = context.watch<FlashStoreVm>();
    return Scaffold(
      backgroundColor: const Color(0xFFF5F5F5),
      body: Stack(
        children: [
          Column(
            children: [
              TopSearchBar(vm: vm),
              Expanded(
                child: ListView(
                  padding: EdgeInsets.zero,
                  children: _sections(vm),
                ),
              ),
              BottomBar(vm: vm),
            ],
          ),
          if (vm.cartOpen) Positioned.fill(child: CartSheet(vm: vm)),
        ],
      ),
    );
  }
}
