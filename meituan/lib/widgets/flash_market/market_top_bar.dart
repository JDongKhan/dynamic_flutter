import 'package:flutter/material.dart';

import '../../base/app_navigator.dart';
import '../../viewmodels/flash_store_vm.dart';

/// 分类页顶栏（浅绿渐变）：返回 + 搜索胶囊 + 购物车；下面是圆形品类横条。
class MarketTopBar extends StatelessWidget {
  const MarketTopBar({super.key, required this.vm});

  final FlashStoreVm vm;

  List<Widget> _cats(FlashStoreVm vm) {
    final List<Widget> out = [];
    for (var i = 0; i < vm.marketCats.length; i++) {
      final int idx = i;
      final MarketCat cat = vm.marketCats[i];
      final bool on = vm.marketNavIndex == idx;
      out.add(
        GestureDetector(
          onTap: () => vm.pickMarketNav(idx),
          behavior: HitTestBehavior.opaque,
          child: Container(
            width: 62,
            margin: const EdgeInsets.only(right: 4),
            child: Column(
              children: [
                Container(
                  width: 54,
                  height: 54,
                  decoration: BoxDecoration(
                    color: const Color(0xFFF2F8F0),
                    shape: BoxShape.circle,
                    border: Border.all(color: on ? const Color(0xFF2FA34A) : const Color(0x00000000), width: 2),
                  ),
                  alignment: Alignment.center,
                  child: Text(cat.emoji, style: const TextStyle(fontSize: 26)),
                ),
                const SizedBox(height: 4),
                Container(
                  padding: const EdgeInsets.symmetric(horizontal: 4, vertical: 1),
                  decoration: on ? BoxDecoration(color: const Color(0xFF2FA34A), borderRadius: BorderRadius.circular(6)) : null,
                  child: Text(
                    cat.label,
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                    style: TextStyle(fontSize: 10.5, fontWeight: on ? FontWeight.w700 : FontWeight.w500, color: on ? Colors.white : const Color(0xFF333333)),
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
          colors: [Color(0xFFE9F6E7), Color(0xFFF6FBF4), Color(0xFFFFFFFF)],
        ),
      ),
      padding: const EdgeInsets.fromLTRB(10, 6, 8, 6),
      child: SafeArea(
        bottom: false,
        left: false,
        right: false,
        child: Column(
        children: [
          Row(
            children: [
              InkWell(
                onTap: () => AppNavigator.back(),
                child: const Padding(
                  padding: EdgeInsets.all(2),
                  child: Icon(Icons.arrow_back_ios_new_rounded, size: 20, color: Color(0xFF222222)),
                ),
              ),
              const SizedBox(width: 4),
              Expanded(
                child: Container(
                  height: 40,
                  padding: const EdgeInsets.fromLTRB(12, 0, 4, 0),
                  decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(20)),
                  child: Row(
                    children: [
                      const Icon(Icons.search, size: 16, color: Color(0xFF9B9B9B)),
                      const SizedBox(width: 6),
                      Expanded(
                        child: Text(vm.marketHint, maxLines: 1, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 13, color: Color(0xFF9B9B9B))),
                      ),
                      const SizedBox(width: 6),
                      const Text('搜索', style: TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: Color(0xFF2FA34A))),
                      const SizedBox(width: 6),
                    ],
                  ),
                ),
              ),
              const SizedBox(width: 10),
              GestureDetector(
                onTap: () => vm.openCartPage(),
                behavior: HitTestBehavior.opaque,
                child: Stack(
                clipBehavior: Clip.none,
                children: [
                  const Icon(Icons.shopping_cart_outlined, size: 24, color: Color(0xFF222222)),
                  Positioned(
                    right: -6,
                    top: -4,
                    child: Container(
                      padding: const EdgeInsets.symmetric(horizontal: 4, vertical: 0),
                      decoration: BoxDecoration(color: const Color(0xFFFF3B2F), borderRadius: BorderRadius.circular(8)),
                      child: Text(vm.checkedCountText, style: const TextStyle(fontSize: 9, color: Colors.white)),
                    ),
                  ),
                ],
                ),
              ),
            ],
          ),
          const SizedBox(height: 8),
          SizedBox(
            height: 78,
            child: Row(
              children: [
                Expanded(
                  child: ListView(scrollDirection: Axis.horizontal, children: _cats(vm)),
                ),
                const SizedBox(width: 4),
                const SizedBox(
                  width: 24,
                  child: Column(
                    mainAxisAlignment: MainAxisAlignment.center,
                    children: [
                      Icon(Icons.unfold_more, size: 16, color: Color(0xFF666666)),
                      Text('展开', style: TextStyle(fontSize: 9, color: Color(0xFF666666))),
                    ],
                  ),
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
