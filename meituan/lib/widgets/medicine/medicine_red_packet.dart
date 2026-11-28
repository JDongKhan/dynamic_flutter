import 'package:flutter/material.dart';

import '../../base/app_navigator.dart';
import '../../viewmodels/medicine_vm.dart';

/// 底部红包条：¥ 图标 + 待使用文案 + 查看 + 关闭。
class MedicineRedPacketBar extends StatelessWidget {
  const MedicineRedPacketBar({super.key, required this.vm});

  final MedicineVm vm;

  @override
  Widget build(BuildContext context) {
    return Container(
      color: const Color(0xFFFFF4F4),
      padding: const EdgeInsets.fromLTRB(10, 8, 10, 8),
      child: Row(
        children: [
          Container(
            width: 30,
            height: 30,
            decoration: BoxDecoration(color: const Color(0xFFF23C3C), borderRadius: BorderRadius.circular(8)),
            alignment: Alignment.center,
            child: const Text('¥', style: TextStyle(fontSize: 15, fontWeight: FontWeight.w800, color: Colors.white)),
          ),
          const SizedBox(width: 8),
          Expanded(
            child: Text(vm.redPacketText, style: const TextStyle(fontSize: 13, color: Color(0xFF333333))),
          ),
          GestureDetector(
            onTap: () {
              AppNavigator.toast('红包已放入卡包');
            },
            child: Container(
              padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 5),
              decoration: BoxDecoration(color: const Color(0xFFFF7A2F), borderRadius: BorderRadius.circular(14)),
              child: const Text('查看', style: TextStyle(fontSize: 12.5, color: Colors.white)),
            ),
          ),
          const SizedBox(width: 8),
          const Icon(Icons.close, size: 16, color: Color(0xFFB0B0B0)),
        ],
      ),
    );
}
}
