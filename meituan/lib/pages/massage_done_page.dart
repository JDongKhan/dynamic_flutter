import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../base/app_navigator.dart';
import '../viewmodels/massage_vm.dart';
import '../widgets/mp_ui.dart';

/// 团购购买成功页（`/massage/done`）：到店出示券码。
@PatchEntry()
class MassageDonePage extends StatelessWidget {
  const MassageDonePage({super.key});

  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider<MassageVm>.value(
      value: MassageStore.vm,
      child: const MassageDoneView(),
    );
  }
}

class MassageDoneView extends StatelessWidget {
  const MassageDoneView({super.key});

  Widget _line(String label, String value) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 5),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          SizedBox(width: 62, child: Text(label, style: const TextStyle(fontSize: 11.5, color: Color(0xFF888888)))),
          Expanded(child: Text(value, style: const TextStyle(fontSize: 12, color: Color(0xFF333333)))),
        ],
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final vm = context.watch<MassageVm>();
    final String amountText = vm.dealPriceText;
    return Scaffold(
      backgroundColor: MpColors.bg,
      body: Column(
        children: [
          const MpSubHeader(title: '购买结果', background: Color(0xFFFFFFFF)),
          Expanded(
            child: ListView(
              padding: const EdgeInsets.only(bottom: 16),
              children: [
                Container(
                  color: Colors.white,
                  padding: const EdgeInsets.fromLTRB(16, 26, 16, 18),
                  child: Column(
                    children: [
                      Container(
                        width: 46,
                        height: 46,
                        decoration: const BoxDecoration(color: Color(0xFF00B96B), shape: BoxShape.circle),
                        alignment: Alignment.center,
                        child: const Icon(Icons.check_rounded, size: 28, color: Colors.white),
                      ),
                      const SizedBox(height: 10),
                      const Text('购买成功', style: TextStyle(fontSize: 18, fontWeight: FontWeight.w700)),
                      const SizedBox(height: 6),
                      Text(amountText, style: const TextStyle(fontSize: 22, fontWeight: FontWeight.w800, color: Color(0xFFE8542F))),
                      const SizedBox(height: 12),
                      Container(
                        padding: const EdgeInsets.symmetric(horizontal: 18, vertical: 10),
                        decoration: BoxDecoration(color: const Color(0xFFFFF6EC), borderRadius: BorderRadius.circular(10)),
                        child: const Column(
                          children: [
                            Text('券码', style: TextStyle(fontSize: 10, color: Color(0xFFB08A5A))),
                            SizedBox(height: 4),
                            Text('8823 4417 9056', style: TextStyle(fontSize: 16, fontWeight: FontWeight.w800, letterSpacing: 2, color: Color(0xFF8A5A2B))),
                          ],
                        ),
                      ),
                      const SizedBox(height: 8),
                      const Text('到店出示券码核销，无需预约', style: TextStyle(fontSize: 11, color: Color(0xFF999999))),
                    ],
                  ),
                ),
                const SizedBox(height: 8),
                Container(
                  margin: const EdgeInsets.symmetric(horizontal: 10),
                  padding: const EdgeInsets.fromLTRB(14, 12, 14, 12),
                  decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(12)),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      const Text('订单信息', style: TextStyle(fontSize: 14, fontWeight: FontWeight.w700)),
                      const SizedBox(height: 8),
                      _line('订单号', vm.orderNo),
                      _line('门店', vm.shop.name),
                      _line('套餐', vm.deals[0].title),
                      _line('时长', vm.deals[0].duration),
                      _line('地址', vm.address),
                      _line('有效期', '购买后 30 天内有效'),
                    ],
                  ),
                ),
                const SizedBox(height: 12),
                Padding(
                  padding: const EdgeInsets.symmetric(horizontal: 10),
                  child: Row(
                    children: [
                      Expanded(
                        child: GestureDetector(
                          onTap: () => AppNavigator.toast('订单详情待接入'),
                          child: Container(
                            height: 42,
                            alignment: Alignment.center,
                            decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(21), border: Border.all(color: const Color(0xFFE3E3E3))),
                            child: const Text('查看订单', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w600)),
                          ),
                        ),
                      ),
                      const SizedBox(width: 10),
                      Expanded(
                        child: GestureDetector(
                          onTap: () => AppNavigator.backTo(MpRoutes.leisure),
                          child: Container(
                            height: 42,
                            alignment: Alignment.center,
                            decoration: BoxDecoration(color: const Color(0xFF3A2318), borderRadius: BorderRadius.circular(21)),
                            child: const Text('再逛逛', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w700, color: Colors.white)),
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
