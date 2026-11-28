import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../viewmodels/cart_vm.dart';
import '../widgets/cart_checkout/checkout_address.dart';
import '../widgets/cart_checkout/checkout_amount.dart';
import '../widgets/cart_checkout/checkout_delivery.dart';
import '../widgets/cart_checkout/checkout_footer.dart';
import '../widgets/cart_checkout/checkout_service_note.dart';
import '../widgets/cart_checkout/checkout_store_block.dart';
import '../widgets/cart_checkout/checkout_top_bar.dart';

/// 确认订单页（`/cart/confirm`）：收货信息 / 配送方式 / 商品清单 / 金额 / 提交。
///
/// **MVVM**：状态在共享的 [CartVm]，页面只负责组装区块。
@PatchEntry()
class CartConfirmPage extends StatelessWidget {
  const CartConfirmPage({super.key});

  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider<CartVm>(
      create: (_) => CartStore.vm,
      child: const _ConfirmView(),
    );
  }
}

class _ConfirmView extends StatelessWidget {
  const _ConfirmView();

  @override
  Widget build(BuildContext context) {
    final vm = context.watch<CartVm>();
    final stores = vm.checkedStores;
    return Scaffold(
      backgroundColor: const Color(0xFFF5F5F5),
      body: Column(
        children: [
          const CheckoutTopBar(title: '确认订单'),
          Expanded(
            child: ListView(
              padding: const EdgeInsets.fromLTRB(10, 10, 10, 14),
              children: [
                CheckoutAddress(
                  name: vm.addressName,
                  phone: vm.addressPhone,
                  label: vm.addressLabel,
                  detail: vm.addressDetail,
                ),
                const SizedBox(height: 10),
                CheckoutDelivery(
                  mode: vm.deliveryMode,
                  eta: vm.etaText,
                  onPick: (m) => vm.pickDelivery(m),
                ),
                const SizedBox(height: 10),
                for (var i = 0; i < stores.length; i++)
                  CheckoutStoreBlock(store: stores[i]),
                const SizedBox(height: 2),
                CheckoutAmount(
                  goods: vm.goodsText,
                  pack: vm.packText,
                  coupon: vm.couponText,
                  couponName: vm.couponName,
                  pay: vm.payText,
                  count: vm.checkedQty,
                ),
                const SizedBox(height: 10),
                const CheckoutServiceNote(),
              ],
            ),
          ),
          CheckoutFooter(
            pay: vm.payText,
            count: vm.checkedQty,
            onSubmit: () => vm.submitOrder(),
          ),
        ],
      ),
    );
  }
}
