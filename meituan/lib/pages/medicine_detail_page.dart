import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../viewmodels/medicine_vm.dart';
import '../widgets/mp_ui.dart';

/// 药品详情页（`/medicine/detail`）：大图 + 名称 + 规格 + 说明 + 数量器 + 购买条。
@PatchEntry()
class MedicineDetailPage extends StatelessWidget {
  const MedicineDetailPage({super.key});

  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider<MedicineVm>.value(
      value: MedicineStore.vm,
      child: const MedicineDetailView(),
    );
  }
}

class MedicineDetailView extends StatelessWidget {
  const MedicineDetailView({super.key});

  @override
  Widget build(BuildContext context) {
    final vm = context.watch<MedicineVm>();
    final MedicineDrug drug = vm.current;
    final String qtyText = '${vm.qty}';
    final String buyText = '立即购买 ${vm.qtyTotalText}';
    return Scaffold(
      backgroundColor: const Color(0xFFF5F5F5),
      body: Column(
        children: [
          const MpSubHeader(title: '药品详情', background: Color(0xFFFFFFFF)),
          Expanded(
            child: ListView(
              padding: EdgeInsets.zero,
              children: [
                Container(color: Colors.white, padding: const EdgeInsets.all(14), child: Image.asset(drug.image, height: 200, fit: BoxFit.contain)),
                Container(
                  color: Colors.white,
                  padding: const EdgeInsets.fromLTRB(14, 0, 14, 14),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Row(
                        children: [
                          Container(
                            padding: const EdgeInsets.symmetric(horizontal: 5, vertical: 1),
                            decoration: BoxDecoration(color: const Color(0xFFFFF1E8), borderRadius: BorderRadius.circular(3)),
                            child: Text(drug.tag, style: const TextStyle(fontSize: 9, color: Color(0xFFFF6A00))),
                          ),
                          const SizedBox(width: 6),
                          Text(drug.factory, style: const TextStyle(fontSize: 10.5, color: Color(0xFF999999))),
                        ],
                      ),
                      const SizedBox(height: 8),
                      Text(drug.name, style: const TextStyle(fontSize: 17, fontWeight: FontWeight.w700, color: Color(0xFF1F1F1F))),
                      const SizedBox(height: 6),
                      Text(drug.desc, style: const TextStyle(fontSize: 12, color: Color(0xFF777777))),
                      const SizedBox(height: 10),
                      Row(
                        crossAxisAlignment: CrossAxisAlignment.end,
                        children: [
                          Text(vm.currentPriceText, style: const TextStyle(fontSize: 24, fontWeight: FontWeight.w900, color: Color(0xFFFF3B2F))),
                          const SizedBox(width: 6),
                          Padding(
                            padding: const EdgeInsets.only(bottom: 3),
                            child: Text(vm.currentOldText, style: const TextStyle(fontSize: 11.5, color: Color(0xFFB0B0B0), decoration: TextDecoration.lineThrough)),
                          ),
                        ],
                      ),
                    ],
                  ),
                ),
                const SizedBox(height: 8),
                MpSection(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      const Text('规格', style: TextStyle(fontSize: 14, fontWeight: FontWeight.w700)),
                      const SizedBox(height: 8),
                      Container(
                        padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
                        decoration: BoxDecoration(color: const Color(0xFFFFF3E0), borderRadius: BorderRadius.circular(6), border: Border.all(color: const Color(0xFFFFB300))),
                        child: Text(drug.spec, style: const TextStyle(fontSize: 12.5, color: Color(0xFFE65100))),
                      ),
                      const SizedBox(height: 14),
                      const Text('用药提示', style: TextStyle(fontSize: 14, fontWeight: FontWeight.w700)),
                      const SizedBox(height: 6),
                      Text(vm.rxTip, style: const TextStyle(fontSize: 12, color: Color(0xFF777777), height: 1.6)),
                    ],
                  ),
                ),
                const SizedBox(height: 8),
              ],
            ),
          ),
          Container(
            decoration: const BoxDecoration(color: Colors.white, border: Border(top: BorderSide(color: Color(0xFFEFEFEF))),
            ),
            padding: const EdgeInsets.fromLTRB(14, 8, 12, 8),
            child: SafeArea(
              top: false,
              child: Row(
                children: [
                  GestureDetector(
                    onTap: () => vm.decQty(),
                    child: Container(
                      width: 28,
                      height: 28,
                      alignment: Alignment.center,
                      decoration: BoxDecoration(color: const Color(0xFFF5F5F5), borderRadius: BorderRadius.circular(6)),
                      child: const Icon(Icons.remove, size: 16, color: Color(0xFF333333)),
                    ),
                  ),
                  Container(
                    width: 38,
                    alignment: Alignment.center,
                    child: Text(qtyText, style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w600)),
                  ),
                  GestureDetector(
                    onTap: () => vm.incQty(),
                    child: Container(
                      width: 28,
                      height: 28,
                      alignment: Alignment.center,
                      decoration: BoxDecoration(color: const Color(0xFFF5F5F5), borderRadius: BorderRadius.circular(6)),
                      child: const Icon(Icons.add, size: 16, color: Color(0xFF333333)),
                    ),
                  ),
                  const SizedBox(width: 10),
                  Expanded(
                    child: GestureDetector(
                      onTap: () => vm.addCart(),
                      child: Container(
                        height: 40,
                        alignment: Alignment.center,
                        decoration: BoxDecoration(color: const Color(0xFFFFF1D6), borderRadius: BorderRadius.circular(20)),
                        child: const Text('加入购药车', style: TextStyle(fontSize: 13.5, fontWeight: FontWeight.w600, color: Color(0xFF9A6B00))),
                      ),
                    ),
                  ),
                  const SizedBox(width: 8),
                  Expanded(
                    child: GestureDetector(
                      onTap: () => vm.buyNow(),
                      child: Container(
                        height: 40,
                        alignment: Alignment.center,
                        decoration: BoxDecoration(color: const Color(0xFFFFD400), borderRadius: BorderRadius.circular(20)),
                        child: Text(buyText, style: const TextStyle(fontSize: 13.5, fontWeight: FontWeight.w800, color: Color(0xFF3A2D00))),
                      ),
                    ),
                  ),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }
}
