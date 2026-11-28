import 'package:flutter/material.dart';

import '../../viewmodels/flash_store_vm.dart';

/// 分类页左侧竖导航（img/2.jpg）：选中绿字 + 左侧绿条，「车厘子/草莓」带红角标。
class MarketNav extends StatelessWidget {
  const MarketNav({super.key, required this.vm});

  final FlashStoreVm vm;

  List<Widget> _cells(FlashStoreVm vm) {
    final List<Widget> out = [];
    for (var i = 0; i < vm.marketNav.length; i++) {
      final int idx = i;
      final String label = vm.marketNav[i];
      final bool on = vm.marketNavIndex == idx;
      final bool hot = label == '车厘子/草莓';
      out.add(
        GestureDetector(
          onTap: () => vm.pickMarketNav(idx),
          behavior: HitTestBehavior.opaque,
          child: Container(
            height: 46,
            padding: const EdgeInsets.fromLTRB(8, 0, 2, 0),
            child: Row(
              children: [
                if (on)
                  Container(width: 3, height: 14, decoration: BoxDecoration(color: const Color(0xFF2FA34A), borderRadius: BorderRadius.circular(2))),
                if (on) const SizedBox(width: 5),
                Expanded(
                  child: Center(
                    child: Text(
                      label,
                      maxLines: 1,
                      textAlign: TextAlign.center,
                      overflow: TextOverflow.ellipsis,
                      style: TextStyle(
                        fontSize: 12,
                        fontWeight: on ? FontWeight.w700 : FontWeight.w400,
                        color: on ? const Color(0xFF2FA34A) : const Color(0xFF555555),
                      ),
                    ),
                  ),
                ),
                if (hot)
                  Container(
                    margin: const EdgeInsets.only(left: 2),
                    padding: const EdgeInsets.symmetric(horizontal: 3, vertical: 1),
                    decoration: BoxDecoration(color: const Color(0xFFF04A4A), borderRadius: BorderRadius.circular(4)),
                    child: const Text('吃草莓', style: TextStyle(fontSize: 7, color: Colors.white)),
                  ),
                const SizedBox(width: 2),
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
      width: 86,
      color: Colors.white,
      child: ListView(padding: const EdgeInsets.symmetric(vertical: 6), children: _cells(vm)),
    );
  }
}
