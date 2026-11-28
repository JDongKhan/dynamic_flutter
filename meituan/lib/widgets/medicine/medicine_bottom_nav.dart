import 'package:flutter/material.dart';

import '../../base/app_navigator.dart';
import '../../viewmodels/medicine_vm.dart';

/// 医药频道自己的底部三页签：买药（选中）/ 对症找药 / 我的。
class MedicineBottomNav extends StatelessWidget {
  const MedicineBottomNav({super.key, required this.vm});

  final MedicineVm vm;

  Widget _tab(String label, String emoji, bool on, String tip) {
    return Expanded(
      child: GestureDetector(
        onTap: () => AppNavigator.toast(tip),
        behavior: HitTestBehavior.opaque,
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Container(
              width: 34,
              height: 34,
              decoration: on
                  ? const BoxDecoration(color: Color(0xFFFFD400), shape: BoxShape.circle)
                  : null,
              alignment: Alignment.center,
              child: Text(emoji, style: const TextStyle(fontSize: 16)),
            ),
            const SizedBox(height: 2),
            Text(
              label,
              style: TextStyle(
                fontSize: 11.5,
                fontWeight: on ? FontWeight.w700 : FontWeight.w500,
                color: on ? const Color(0xFF222222) : const Color(0xFF555555),
              ),
            ),
          ],
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: const BoxDecoration(
        color: Colors.white,
        border: Border(top: BorderSide(color: Color(0xFFEFEFEF))),
      ),
      child: SafeArea(
        top: false,
        child: SizedBox(
          height: 56,
          child: Row(
            children: [
              _tab('买药', '💊', true, '当前已在买药频道'),
              _tab('对症找药', '💬', false, '按症状描述为你匹配药品'),
              _tab('我的', '🙂', false, '查看我的问诊与订单'),
            ],
          ),
        ),
      ),
    );
  }
}
