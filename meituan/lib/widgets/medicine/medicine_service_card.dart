import 'package:flutter/material.dart';

import '../../viewmodels/medicine_vm.dart';

/// 「24h服务」白卡：标题 + 健康指数胶囊 + 2 行品类图标格 + 分页点。
class MedicineServiceCard extends StatelessWidget {
  const MedicineServiceCard({super.key, required this.vm});

  final MedicineVm vm;

  Widget _cell(MedicineVm vm, int index) {
    final MedicineService svc = vm.services[index];
    final bool hot = svc.badge == '甲乙流';
    return Expanded(
      child: GestureDetector(
        onTap: () {
          vm.openCat(index);
        },
        behavior: HitTestBehavior.opaque,
        child: Column(
          children: [
            SizedBox(
              height: 58,
              child: Stack(
                clipBehavior: Clip.none,
                children: [
                  Container(
                    width: 58,
                    height: 58,
                    decoration: BoxDecoration(color: const Color(0xFFF7F4EA), borderRadius: BorderRadius.circular(12)),
                    alignment: Alignment.center,
                    child: Text(svc.emoji, style: const TextStyle(fontSize: 30)),
                  ),
                  if (svc.badge != '')
                    Positioned(
                      left: 0,
                      top: -4,
                      child: Container(
                        padding: const EdgeInsets.symmetric(horizontal: 4, vertical: 1),
                        decoration: BoxDecoration(
                          color: hot ? const Color(0xFFFF3A26) : const Color(0xFFFFD400),
                          borderRadius: BorderRadius.circular(3),
                        ),
                        child: Text(
                          svc.badge,
                          style: TextStyle(fontSize: 8, color: hot ? Colors.white : const Color(0xFF6B4A00)),
                        ),
                      ),
                    ),
                ],
              ),
            ),
            const SizedBox(height: 6),
            Text(svc.label, style: const TextStyle(fontSize: 11.5, color: Color(0xFF333333))),
          ],
        ),
      ),
    );
  }

  List<Widget> _row(MedicineVm vm, int start) {
    final List<Widget> out = [];
    for (var i = start; i < start + 5; i++) {
      if (i < vm.services.length) {
        out.add(_cell(vm, i));
      }
    }
    return out;
  }

  @override
  Widget build(BuildContext context) {
    return Container(
      margin: const EdgeInsets.fromLTRB(10, 10, 10, 0),
      padding: const EdgeInsets.fromLTRB(12, 12, 12, 10),
      decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(14)),
      child: Column(
        children: [
          Row(
            children: [
              const Text('24h', style: TextStyle(fontSize: 19, fontWeight: FontWeight.w900, color: Color(0xFFFF9500))),
              const Text('服务', style: TextStyle(fontSize: 19, fontWeight: FontWeight.w900, color: Color(0xFF222222))),
              const Spacer(),
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
                decoration: BoxDecoration(color: const Color(0xFFFFF8E0), borderRadius: BorderRadius.circular(12)),
                child: Row(
                  children: [
                    Text(vm.healthIndex, style: const TextStyle(fontSize: 11, color: Color(0xFF8A6B18))),
                    const Icon(Icons.chevron_right, size: 12, color: Color(0xFF8A6B18)),
                  ],
                ),
              ),
            ],
          ),
          const SizedBox(height: 12),
          Row(children: _row(vm, 0)),
          const SizedBox(height: 12),
          Row(children: _row(vm, 5)),
          const SizedBox(height: 8),
          Row(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              Container(width: 12, height: 3, decoration: BoxDecoration(color: const Color(0xFFFFC93C), borderRadius: BorderRadius.circular(2))),
              const SizedBox(width: 4),
              Container(width: 6, height: 3, decoration: BoxDecoration(color: const Color(0xFFEDEDED), borderRadius: BorderRadius.circular(2))),
            ],
          ),
        ],
      ),
    );
  }
}
