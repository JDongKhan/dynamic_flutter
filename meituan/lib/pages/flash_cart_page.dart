import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../viewmodels/flash_store_vm.dart';
import '../widgets/flash_market/cart_header.dart';
import '../widgets/flash_market/cart_lines.dart';

/// 小象超市购物车（`/flash/cart`，原型 `img/3.jpg`）：会员条 + 全场换购 + 满赠
/// + 勾选后的商品行 + 凑单助手 + 底部全选/合计/结算。
@PatchEntry()
class FlashCartPage extends StatelessWidget {
  const FlashCartPage({super.key});

  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider<FlashStoreVm>.value(
      value: FlashStore.vm,
      child: const FlashCartView(),
    );
  }
}

class FlashCartView extends StatelessWidget {
  const FlashCartView({super.key});

  List<Widget> lines(FlashStoreVm vm) {
    final List<Widget> out = [];
    for (var i = 0; i < vm.cart.length; i++) {
      final int idx = i;
      out.add(CartLineRow(vm: vm, index: idx));
    }
    return out;
  }

  @override
  Widget build(BuildContext context) {
    final vm = context.watch<FlashStoreVm>();
    vm.seedCartIfEmpty();
    return Scaffold(
      backgroundColor: const Color(0xFFF5F5F5),
      body: Column(
        children: [
          CartHeader(vm: vm),
          Expanded(
            child: ListView(
              padding: EdgeInsets.zero,
              children: [
                const SizedBox(height: 8),
                Column(children: lines(vm)),
                CartAssistantBar(vm: vm),
              ],
            ),
          ),
          CartSettleBar(vm: vm),
        ],
      ),
    );
  }
}
