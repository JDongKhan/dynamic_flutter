import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../viewmodels/cart_vm.dart';
import '../widgets/cart_checkout/checkout_top_bar.dart';
import '../widgets/cart_checkout/pay_amount_card.dart';
import '../widgets/cart_checkout/pay_footer.dart';
import '../widgets/cart_checkout/pay_methods.dart';

/// 收银台（`/cart/pay`）：需支付金额 / 支付方式 / 确认支付。
@PatchEntry()
class CartPayPage extends StatelessWidget {
  const CartPayPage({super.key});

  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider<CartVm>(
      create: (_) => CartStore.vm,
      child: const _PayView(),
    );
  }
}

class _PayView extends StatelessWidget {
  const _PayView();

  @override
  Widget build(BuildContext context) {
    final vm = context.watch<CartVm>();
    return Scaffold(
      backgroundColor: const Color(0xFFF5F5F5),
      body: Column(
        children: [
          const CheckoutTopBar(title: '收银台'),
          Expanded(
            child: ListView(
              padding: const EdgeInsets.fromLTRB(10, 10, 10, 14),
              children: [
                PayAmountCard(
                  amount: vm.payText,
                  orderNo: vm.orderNo,
                  count: vm.checkedQty,
                  method: vm.payMethodName,
                ),
                const SizedBox(height: 10),
                PayMethods(
                  method: vm.payMethod,
                  onPick: (m) => vm.pickPay(m),
                ),
                const SizedBox(height: 12),
                const Center(
                  child: Text(
                    '收货后确认 · 不满意可申请极速退款',
                    style: TextStyle(fontSize: 10.5, color: Color(0xFF999999)),
                  ),
                ),
              ],
            ),
          ),
          PayFooter(amount: vm.payText, onPay: () => vm.pay()),
        ],
      ),
    );
  }
}
