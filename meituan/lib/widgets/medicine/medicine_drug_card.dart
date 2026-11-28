import 'package:flutter/material.dart';

import '../../viewmodels/medicine_vm.dart';

/// 药品列表里的一张卡：图 + 名称 + 规格 + 标签 + 价格 + 加入购药车。
class MedicineDrugCard extends StatelessWidget {
  const MedicineDrugCard({super.key, required this.vm, required this.index});

  final MedicineVm vm;
  final int index;

  @override
  Widget build(BuildContext context) {
    final MedicineDrug drug = vm.drugs[index];
    final String priceText = '¥${drug.price.toStringAsFixed(1)}';
    final String oldText = '¥${drug.old.toStringAsFixed(1)}';
    return Container(
      margin: const EdgeInsets.fromLTRB(10, 0, 10, 10),
      padding: const EdgeInsets.all(10),
      decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(12)),
      child: GestureDetector(
        onTap: () {
          vm.openDrug(index);
        },
        behavior: HitTestBehavior.opaque,
        child: Row(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            ClipRRect(
              borderRadius: BorderRadius.circular(8),
              child: Image.asset(drug.image, width: 78, height: 78, fit: BoxFit.cover),
            ),
            const SizedBox(width: 10),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(drug.name, maxLines: 2, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 13.5, fontWeight: FontWeight.w600, color: Color(0xFF222222))),
                  const SizedBox(height: 3),
                  Row(
                    children: [
                      Container(
                        padding: const EdgeInsets.symmetric(horizontal: 4, vertical: 1),
                        decoration: BoxDecoration(color: const Color(0xFFFFF1E8), borderRadius: BorderRadius.circular(3)),
                        child: Text(drug.tag, style: const TextStyle(fontSize: 8.5, color: Color(0xFFFF6A00))),
                      ),
                      const SizedBox(width: 5),
                      Expanded(
                        child: Text(drug.spec, maxLines: 1, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 10.5, color: Color(0xFF999999))),
                      ),
                    ],
                  ),
                  const SizedBox(height: 3),
                  Text(drug.desc, maxLines: 1, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 10.5, color: Color(0xFF999999))),
                  const SizedBox(height: 6),
                  Row(
                    children: [
                      Text(priceText, style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w800, color: Color(0xFFFF3B2F))),
                      const SizedBox(width: 4),
                      Text(oldText, style: const TextStyle(fontSize: 10, color: Color(0xFFB0B0B0), decoration: TextDecoration.lineThrough)),
                      const Spacer(),
                      GestureDetector(
                        onTap: () {
                          vm.openDrug(index);
                        },
                        child: Container(
                          padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 6),
                          decoration: BoxDecoration(color: const Color(0xFFFFD400), borderRadius: BorderRadius.circular(14)),
                          child: const Text('买', style: TextStyle(fontSize: 12, fontWeight: FontWeight.w700, color: Color(0xFF3A2D00))),
                        ),
                      ),
                    ],
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}
