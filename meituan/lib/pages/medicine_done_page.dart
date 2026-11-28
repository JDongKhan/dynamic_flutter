import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../base/app_navigator.dart';
import '../viewmodels/medicine_vm.dart';
import '../widgets/mp_ui.dart';

/// 购药支付成功页（`/medicine/done`）。
@PatchEntry()
class MedicineDonePage extends StatelessWidget {
  const MedicineDonePage({super.key});

  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider<MedicineVm>.value(
      value: MedicineStore.vm,
      child: const MedicineDoneView(),
    );
  }
}

class MedicineDoneView extends StatelessWidget {
  const MedicineDoneView({super.key});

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
    final vm = context.watch<MedicineVm>();
    final String amountText = vm.qtyTotalText;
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
                      const Text('支付成功', style: TextStyle(fontSize: 18, fontWeight: FontWeight.w700)),
                      const SizedBox(height: 6),
                      Text(amountText, style: const TextStyle(fontSize: 22, fontWeight: FontWeight.w800, color: Color(0xFFFF3B2F))),
                      const SizedBox(height: 4),
                      const Text('药师正在审核，预计 30 分钟内送达', style: TextStyle(fontSize: 11.5, color: Color(0xFF999999))),
                    ],
                  ),
                ),
                const SizedBox(height: 8),
                Container(
                  margin: const EdgeInsets.fromLTRB(10, 0, 10, 0),
                  padding: const EdgeInsets.fromLTRB(14, 12, 14, 12),
                  decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(12)),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      const Text('订单信息', style: TextStyle(fontSize: 14, fontWeight: FontWeight.w700)),
                      const SizedBox(height: 8),
                      _line('订单号', vm.orderNo),
                      _line('药品', vm.current.name),
                      _line('规格', vm.current.spec),
                      _line('数量', '${vm.qty} 件'),
                      _line('门店', '小象大药房（玄武红山店）'),
                      _line('收货地址', '跃新园小区-4栋 3单元306'),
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
                          onTap: () => AppNavigator.backTo(MpRoutes.medicine),
                          child: Container(
                            height: 42,
                            alignment: Alignment.center,
                            decoration: BoxDecoration(color: const Color(0xFFFFD400), borderRadius: BorderRadius.circular(21)),
                            child: const Text('继续买药', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w700, color: Color(0xFF3A2D00))),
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
