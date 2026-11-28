import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../base/app_navigator.dart';
import '../viewmodels/cart_vm.dart';
import '../widgets/cart_checkout/done_order_info.dart';
import '../widgets/cart_checkout/done_summary.dart';

/// 支付成功页（`/cart/done`）：结果卡 / 订单信息 / 返回入口。
@PatchEntry()
class CartDonePage extends StatelessWidget {
  const CartDonePage({super.key});

  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider<CartVm>(
      create: (_) => CartStore.vm,
      child: const _DoneView(),
    );
  }
}

class _DoneView extends StatelessWidget {
  const _DoneView();

  @override
  Widget build(BuildContext context) {
    final vm = context.watch<CartVm>();
    return Scaffold(
      backgroundColor: const Color(0xFFF5F5F5),
      body: Column(
        children: [
          Expanded(
            child: ListView(
              padding: EdgeInsets.zero,
              children: [
                DoneSummary(amount: vm.paidText, eta: vm.etaText, method: vm.payMethodName),
                DoneOrderInfo(
                  orderNo: vm.orderNo,
                  delivery: vm.deliveryText,
                  address: vm.addressDetail,
                  count: vm.paidQty,
                ),
                const SizedBox(height: 12),
                const _DoneTips(),
              ],
            ),
          ),
          const _DoneActions(),
        ],
      ),
    );
  }
}

class _DoneTips extends StatelessWidget {
  const _DoneTips();

  @override
  Widget build(BuildContext context) {
    return Container(
      margin: const EdgeInsets.fromLTRB(12, 12, 12, 0),
      padding: const EdgeInsets.fromLTRB(13, 12, 13, 12),
      decoration: BoxDecoration(
        color: const Color(0xFFFFFFFF),
        borderRadius: BorderRadius.circular(14),
      ),
      child: const Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Icon(Icons.notifications_active_rounded, size: 14, color: Color(0xFFFF8A00)),
              SizedBox(width: 5),
              Text('配送进度', style: TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: Color(0xFF111111))),
            ],
          ),
          SizedBox(height: 8),
          Text(
            '商家已接单，正在拣货打包。骑手取货后可在「我的-订单」查看实时位置。',
            style: TextStyle(fontSize: 11.5, color: Color(0xFF666666), height: 1.45),
          ),
        ],
      ),
    );
  }
}

class _DoneActions extends StatelessWidget {
  const _DoneActions();

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: const BoxDecoration(
        color: Color(0xFFFFFFFF),
        border: Border(top: BorderSide(color: Color(0xFFF0F0F0), width: 0.6)),
      ),
      child: SafeArea(
        top: false,
        child: Padding(
          padding: const EdgeInsets.fromLTRB(14, 9, 14, 9),
          child: Row(
            children: [
              Expanded(
                child: InkWell(
                  onTap: () => AppNavigator.openTab(MpRoutes.home),
                  borderRadius: BorderRadius.circular(21),
                  child: Container(
                    height: 42,
                    decoration: BoxDecoration(
                      color: const Color(0xFFFFFFFF),
                      borderRadius: BorderRadius.circular(21),
                      border: Border.all(color: const Color(0xFFDDDDDD), width: 0.8),
                    ),
                    child: const Center(
                      child: Text('返回首页', style: TextStyle(fontSize: 14, color: Color(0xFF333333))),
                    ),
                  ),
                ),
              ),
              const SizedBox(width: 10),
              Expanded(
                child: InkWell(
                  onTap: () => AppNavigator.openTab(MpRoutes.cart),
                  borderRadius: BorderRadius.circular(21),
                  child: Container(
                    height: 42,
                    decoration: BoxDecoration(
                      color: const Color(0xFFFFD400),
                      borderRadius: BorderRadius.circular(21),
                    ),
                    child: const Center(
                      child: Text('继续购物', style: TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: Color(0xFF201A00))),
                    ),
                  ),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
