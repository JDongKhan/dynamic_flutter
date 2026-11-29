import 'package:flutter/material.dart';

import '../../base/app_navigator.dart';
import '../../viewmodels/medicine_vm.dart';

/// 顶栏（黄色渐变）：返回 + 标题 + 定位 + 购物车；下面是店内搜索胶囊与页签。
class MedicineTopBar extends StatelessWidget {
  const MedicineTopBar({super.key, required this.vm});

  final MedicineVm vm;

  List<Widget> _tabs(MedicineVm vm) {
    final List<Widget> out = [];
    for (var i = 0; i < vm.tabs.length; i++) {
      final int idx = i;
      final String label = vm.tabs[i];
      final bool on = vm.tab == idx;
      out.add(
        GestureDetector(
          onTap: () => vm.pickTab(idx),
          child: Container(
            margin: const EdgeInsets.only(right: 8),
            padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 5),
            decoration: on
                ? BoxDecoration(
                    color: const Color(0xFFFFFFFF),
                    borderRadius: BorderRadius.circular(16),
                  )
                : null,
            child: Row(
              children: [
                if (on)
                  Container(
                    width: 16,
                    height: 16,
                    decoration: const BoxDecoration(
                      color: Color(0xFFFFC93C),
                      shape: BoxShape.circle,
                    ),
                    alignment: Alignment.center,
                    child: const Text('😊', style: TextStyle(fontSize: 9)),
                  ),
                if (on) const SizedBox(width: 4),
                Text(
                  label,
                  style: TextStyle(
                    fontSize: 14,
                    fontWeight: on ? FontWeight.w700 : FontWeight.w500,
                    color: on
                        ? const Color(0xFF222222)
                        : const Color(0xFF6B5A20),
                  ),
                ),
              ],
            ),
          ),
        ),
      );
    }
    return out;
  }

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: const BoxDecoration(
        gradient: LinearGradient(
          begin: Alignment.topCenter,
          end: Alignment.bottomCenter,
          colors: [Color(0xFFFFE257), Color(0xFFFFF3C4), Color(0xFFFDF8E3)],
        ),
      ),
      // 渐变要一直铺到状态栏下面，内容再按安全区下移：只包内容、不包 Container，
      // 刘海屏上标题和搜索框才不会被状态栏压住。
      padding: const EdgeInsets.fromLTRB(12, 0, 12, 8),
      child: SafeArea(
        bottom: false,
        left: false,
        right: false,
        child: Padding(
          padding: const EdgeInsets.only(top: 8),
          child: Column(
            children: [
              Row(
                children: [
                  InkWell(
                    onTap: () => AppNavigator.back(),
                    child: const Padding(
                      padding: EdgeInsets.all(2),
                      child: Icon(
                        Icons.arrow_back_ios_new_rounded,
                        size: 20,
                        color: Color(0xFF222222),
                      ),
                    ),
                  ),
                  const SizedBox(width: 4),
                  const Text(
                    '看病买药',
                    style: TextStyle(
                      fontSize: 20,
                      fontWeight: FontWeight.w800,
                      color: Color(0xFF1F1F1F),
                    ),
                  ),
                  const SizedBox(width: 6),
                  const Icon(
                    Icons.location_on_outlined,
                    size: 13,
                    color: Color(0xFF4A4A4A),
                  ),
                  const Text(
                    '跃新园小区',
                    style: TextStyle(fontSize: 12, color: Color(0xFF4A4A4A)),
                  ),
                  const Icon(
                    Icons.chevron_right,
                    size: 13,
                    color: Color(0xFF4A4A4A),
                  ),
                  const Spacer(),
                  const Icon(
                    Icons.shopping_cart_outlined,
                    size: 22,
                    color: Color(0xFF222222),
                  ),
                ],
              ),
              const SizedBox(height: 8),
              Container(
                height: 40,
                padding: const EdgeInsets.fromLTRB(12, 0, 6, 0),
                decoration: BoxDecoration(
                  color: const Color(0xFFFFFFFF),
                  borderRadius: BorderRadius.circular(20),
                ),
                child: Row(
                  children: [
                    const Icon(
                      Icons.search,
                      size: 16,
                      color: Color(0xFF9B9B9B),
                    ),
                    const SizedBox(width: 6),
                    const Text(
                      '布洛芬',
                      style: TextStyle(fontSize: 14, color: Color(0xFF9B9B9B)),
                    ),
                    const SizedBox(width: 4),
                    const Text('🔥', style: TextStyle(fontSize: 12)),
                    const Spacer(),
                    const Icon(
                      Icons.photo_camera_outlined,
                      size: 18,
                      color: Color(0xFF6F6F6F),
                    ),
                    const SizedBox(width: 8),
                    const Text(
                      '|',
                      style: TextStyle(fontSize: 12, color: Color(0xFFD5D5D5)),
                    ),
                    const SizedBox(width: 8),
                    const Text(
                      '搜索',
                      style: TextStyle(
                        fontSize: 15,
                        fontWeight: FontWeight.w700,
                        color: Color(0xFF222222),
                      ),
                    ),
                    const SizedBox(width: 4),
                  ],
                ),
              ),
              const SizedBox(height: 10),
              SizedBox(
                height: 28,
                child: ListView(
                  scrollDirection: Axis.horizontal,
                  children: _tabs(vm),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
