import 'package:flutter/material.dart';

import '../../base/app_navigator.dart';
import '../../viewmodels/medicine_vm.dart';

/// 「秒问医生」行：三甲头像 + 9 秒接诊 + 去问诊。
class MedicineDoctorRow extends StatelessWidget {
  const MedicineDoctorRow({super.key, required this.vm});

  final MedicineVm vm;

  @override
  Widget build(BuildContext context) {
    return Container(
      margin: const EdgeInsets.fromLTRB(10, 10, 10, 0),
      padding: const EdgeInsets.fromLTRB(10, 10, 10, 10),
      decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(14)),
      child: Row(
        children: [
          Stack(
            clipBehavior: Clip.none,
            children: [
              ClipRRect(
                borderRadius: BorderRadius.circular(22),
                child: Image.asset(vm.doctorAvatar, width: 44, height: 44, fit: BoxFit.cover),
              ),
              Positioned(
                left: 0,
                bottom: -3,
                child: Container(
                  padding: const EdgeInsets.symmetric(horizontal: 4, vertical: 1),
                  decoration: BoxDecoration(color: const Color(0xFF19C37D), borderRadius: BorderRadius.circular(6)),
                  child: const Text('三甲', style: TextStyle(fontSize: 8, color: Colors.white)),
                ),
              ),
            ],
          ),
          const SizedBox(width: 10),
          const Text('秒问医生', style: TextStyle(fontSize: 15, fontWeight: FontWeight.w700, color: Color(0xFF222222))),
          const SizedBox(width: 6),
          const Text('⚡9秒接诊', style: TextStyle(fontSize: 12.5, fontWeight: FontWeight.w600, color: Color(0xFFFF6A00))),
          const Spacer(),
          GestureDetector(
            onTap: () {
              AppNavigator.toast('正在为你匹配三甲医生…');
            },
            child: Container(
              padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 7),
              decoration: BoxDecoration(color: const Color(0xFF19C37D), borderRadius: BorderRadius.circular(16)),
              child: const Text('去问诊', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w600, color: Colors.white)),
            ),
          ),
        ],
      ),
    );
  }
}
