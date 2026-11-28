import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../base/app_navigator.dart';
import '../viewmodels/flash_store_vm.dart';
import '../widgets/mp_ui.dart';

/// 闪购支付成功（`/flash/done`）。
@PatchEntry()
class FlashDonePage extends StatelessWidget {
  const FlashDonePage({super.key});

  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider<FlashStoreVm>.value(
      value: FlashStore.vm,
      child: const _DoneView(),
    );
  }
}

class _DoneView extends StatelessWidget {
  const _DoneView();

  Widget _line(String label, String value) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 4),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          SizedBox(width: 62, child: Text(label, style: const TextStyle(fontSize: 11.5, color: Color(0xFF888888)))),
          Expanded(child: Text(value, style: const TextStyle(fontSize: 12, color: Color(0xFF333333)))),
        ],
      ),
    );
  }

  List<Widget> _goods(FlashStoreVm vm) {
    final List<Widget> out = [];
    for (var i = 0; i < vm.cart.length; i++) {
      final FlashCartLine item = vm.cart[i];
      if (i > 0) out.add(const SizedBox(height: 6));
      out.add(_line('商品${i + 1}', '${item.name}  x1'));
    }
    return out;
  }

  @override
  Widget build(BuildContext context) {
    final vm = context.watch<FlashStoreVm>();
    return Scaffold(
      backgroundColor: MpColors.bg,
      body: Column(
        children: [
          const MpSubHeader(title: '支付结果', background: Color(0xFFFFFFFF)),
          Expanded(
            child: ListView(
              padding: const EdgeInsets.only(bottom: 16),
              children: [
                Container(
                  color: const Color(0xFFFFFFFF),
                  padding: const EdgeInsets.fromLTRB(16, 26, 16, 18),
                  child: Column(
                    children: [
                      Container(
                        width: 46,
                        height: 46,
                        decoration: const BoxDecoration(color: Color(0xFF00B96B), shape: BoxShape.circle),
                        alignment: Alignment.center,
                        child: const Icon(Icons.check_rounded, size: 28, color: Color(0xFFFFFFFF)),
                      ),
                      const SizedBox(height: 10),
                      const Text('支付成功', style: TextStyle(fontSize: 18, fontWeight: FontWeight.w700)),
                      const SizedBox(height: 4),
                      Row(
                        mainAxisAlignment: MainAxisAlignment.center,
                        crossAxisAlignment: CrossAxisAlignment.end,
                        children: [
                          const Text('￥', style: TextStyle(fontSize: 11, color: Color(0xFFE23A1E), fontWeight: FontWeight.w600)),
                          Text(vm.payAmountText, style: const TextStyle(fontSize: 22, color: Color(0xFFE23A1E), fontWeight: FontWeight.w700)),
                        ],
                      ),
                      const SizedBox(height: 4),
                      const Text('商家正在备货，骑手 30 分钟内送达', style: TextStyle(fontSize: 10.5, color: Color(0xFF999999))),
                    ],
                  ),
                ),
                MpSection(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      const Text('订单信息', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w700)),
                      const SizedBox(height: 6),
                      _line('订单号', vm.orderNo),
                      _line('店铺', vm.shopName),
                      _line('收货地址', vm.address),
                      _line('收货人', vm.receiver),
                      _line('配送', '商家自配 · 约30分钟送达'),
                      _line('商品件数', '共${vm.qtyCount}件'),
                      const SizedBox(height: 4),
                      Column(crossAxisAlignment: CrossAxisAlignment.start, children: _goods(vm)),
                    ],
                  ),
                ),
                Padding(
                  padding: const EdgeInsets.fromLTRB(8, 14, 8, 0),
                  child: Row(
                    children: [
                      Expanded(
                        child: InkWell(
                          onTap: () => AppNavigator.toast('订单详情页尚未实现，订单号：${vm.orderNo}'),
                          child: Container(
                            padding: const EdgeInsets.symmetric(vertical: 11),
                            decoration: BoxDecoration(
                              color: const Color(0xFFFFFFFF),
                              borderRadius: BorderRadius.circular(20),
                              border: Border.all(color: const Color(0xFFDDDDDD), width: 0.8),
                            ),
                            alignment: Alignment.center,
                            child: const Text('查看订单', style: TextStyle(fontSize: 13, color: Color(0xFF444444))),
                          ),
                        ),
                      ),
                      const SizedBox(width: 10),
                      Expanded(
                        child: InkWell(
                          onTap: () => AppNavigator.backTo(MpRoutes.flash),
                          child: Container(
                            padding: const EdgeInsets.symmetric(vertical: 11),
                            decoration: BoxDecoration(color: MpColors.yellow, borderRadius: BorderRadius.circular(20)),
                            alignment: Alignment.center,
                            child: const Text('再逛逛', style: TextStyle(fontSize: 13, color: Color(0xFF111111), fontWeight: FontWeight.w600)),
                          ),
                        ),
                      ),
                    ],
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
