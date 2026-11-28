import 'package:flutter/material.dart';

import '../../viewmodels/medicine_vm.dart';

/// 美团补贴（左） + 三精蓝瓶 banner（右），等高并排。
class MedicineDealRow extends StatelessWidget {
  const MedicineDealRow({super.key, required this.vm});

  final MedicineVm vm;

  List<Widget> _deals(MedicineVm vm) {
    final List<Widget> out = [];
    for (var i = 0; i < vm.deals.length; i++) {
      final int idx = i;
      final MedicineDeal deal = vm.deals[i];
      final String oldText = '¥${deal.old.toStringAsFixed(1)}';
      final String priceText = '¥${deal.price.toStringAsFixed(1)}';
      if (i > 0) out.add(const SizedBox(height: 10));
      out.add(
        GestureDetector(
          onTap: () {
            vm.openDeal(idx);
          },
          behavior: HitTestBehavior.opaque,
          child: Row(
            children: [
              ClipRRect(
                borderRadius: BorderRadius.circular(6),
                child: Image.asset(deal.image, width: 40, height: 40, fit: BoxFit.cover),
              ),
              const SizedBox(width: 8),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(deal.title, maxLines: 1, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 12.5, color: Color(0xFF333333))),
                    const SizedBox(height: 2),
                    Text(oldText, style: const TextStyle(fontSize: 10, color: Color(0xFFB0B0B0), decoration: TextDecoration.lineThrough)),
                  ],
                ),
              ),
              const SizedBox(width: 6),
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 5),
                decoration: BoxDecoration(color: const Color(0xFFFFF0F3), borderRadius: BorderRadius.circular(12)),
                child: Text(priceText, style: const TextStyle(fontSize: 15, fontWeight: FontWeight.w800, color: Color(0xFFFF3B57))),
              ),
            ],
          ),
        ),
      );
    }
    return out;
  }

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.fromLTRB(10, 10, 10, 0),
      child: IntrinsicHeight(
        child: Row(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Expanded(
              flex: 5,
              child: Container(
                padding: const EdgeInsets.fromLTRB(10, 10, 10, 10),
                decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(14)),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Row(
                      children: [
                        const Text('美团补贴', style: TextStyle(fontSize: 15, fontWeight: FontWeight.w800, color: Color(0xFF222222))),
                        const SizedBox(width: 6),
                        Container(
                          padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
                          decoration: BoxDecoration(color: const Color(0xFFFF3B2F), borderRadius: BorderRadius.circular(8)),
                          child: const Text('抢大额券', style: TextStyle(fontSize: 9, color: Colors.white)),
                        ),
                      ],
                    ),
                    const SizedBox(height: 8),
                    Column(children: _deals(vm)),
                  ],
                ),
              ),
            ),
            const SizedBox(width: 8),
            Expanded(
              flex: 5,
              child: ClipRRect(
                borderRadius: BorderRadius.circular(14),
                child: Stack(
                  children: [
                    Positioned.fill(child: Image.asset(vm.bannerImage, fit: BoxFit.cover)),
                    Positioned(
                      left: 0,
                      right: 0,
                      bottom: 8,
                      child: Row(
                        mainAxisAlignment: MainAxisAlignment.center,
                        children: [
                          Container(width: 12, height: 3, decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(2))),
                          const SizedBox(width: 4),
                          Container(width: 4, height: 3, decoration: BoxDecoration(color: const Color(0x99FFFFFF), borderRadius: BorderRadius.circular(2))),
                          const SizedBox(width: 4),
                          Container(width: 4, height: 3, decoration: BoxDecoration(color: const Color(0x99FFFFFF), borderRadius: BorderRadius.circular(2))),
                        ],
                      ),
                    ),
                  ],
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }
}
