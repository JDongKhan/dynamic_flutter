import 'package:flutter/material.dart';

import '../../base/app_navigator.dart';
import '../../viewmodels/flash_store_vm.dart';

/// 购物车页顶部（img/3.jpg）：返回/定位/常买优惠券管理 + 会员开卡条 + 全场换购 + 满赠。
class CartHeader extends StatelessWidget {
  const CartHeader({super.key, required this.vm});

  final FlashStoreVm vm;

  List<Widget> _swaps(FlashStoreVm vm) {
    final List<Widget> out = [];
    for (var i = 0; i < vm.swapItems.length; i++) {
      final int idx = i;
      final SwapItem it = vm.swapItems[i];
      final String priceText = '¥${it.price.toStringAsFixed(1)}';
      final String oldText = '¥${it.old.toStringAsFixed(1)}';
      out.add(
        Container(
          width: 86,
          margin: const EdgeInsets.only(right: 8),
          child: Column(
            children: [
              Stack(
                clipBehavior: Clip.none,
                children: [
                  ClipRRect(
                    borderRadius: BorderRadius.circular(8),
                    child: Image.asset(it.image, width: 86, height: 86, fit: BoxFit.cover),
                  ),
                  Positioned(
                    left: 2,
                    bottom: 2,
                    child: Container(
                      padding: const EdgeInsets.symmetric(horizontal: 3, vertical: 1),
                      decoration: BoxDecoration(color: const Color(0xFFF04A4A), borderRadius: BorderRadius.circular(3)),
                      child: Text(it.discount, style: const TextStyle(fontSize: 8, color: Colors.white)),
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 3),
              Text(oldText, style: const TextStyle(fontSize: 9, color: Color(0xFFB0B0B0), decoration: TextDecoration.lineThrough)),
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Text(priceText, style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w800, color: Color(0xFFE23A2E))),
                  GestureDetector(
                    onTap: () => vm.addMarketItem(idx),
                    child: Container(
                      width: 20,
                      height: 20,
                      decoration: const BoxDecoration(color: Color(0xFF2FA34A), shape: BoxShape.circle),
                      alignment: Alignment.center,
                      child: const Icon(Icons.add, size: 12, color: Colors.white),
                    ),
                  ),
                ],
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
    return Container(
      color: Colors.white,
      child: SafeArea(
        bottom: false,
        child: Column(
        children: [
          Padding(
            padding: const EdgeInsets.fromLTRB(10, 8, 10, 8),
            child: Row(
              children: [
                InkWell(
                  onTap: () => AppNavigator.back(),
                  child: const Padding(
                    padding: EdgeInsets.all(2),
                    child: Icon(Icons.arrow_back_ios_new_rounded, size: 20, color: Color(0xFF222222)),
                  ),
                ),
                const SizedBox(width: 4),
                const Icon(Icons.location_on_outlined, size: 14, color: Color(0xFF333333)),
                const SizedBox(width: 2),
                const Text('跃新园小区-4栋', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w600, color: Color(0xFF222222))),
                const Icon(Icons.keyboard_arrow_down, size: 14, color: Color(0xFF333333)),
                const Spacer(),
                const Text('常买', style: TextStyle(fontSize: 12, color: Color(0xFF333333))),
                const SizedBox(width: 12),
                const Text('优惠券', style: TextStyle(fontSize: 12, color: Color(0xFF333333))),
                const SizedBox(width: 12),
                const Text('管理', style: TextStyle(fontSize: 12, color: Color(0xFF333333))),
              ],
            ),
          ),
          Container(
            margin: const EdgeInsets.fromLTRB(10, 0, 10, 8),
            padding: const EdgeInsets.fromLTRB(4, 8, 10, 8),
            decoration: BoxDecoration(
              gradient: const LinearGradient(colors: [Color(0xFFFBEFE2), Color(0xFFFDF6EE)]),
              borderRadius: BorderRadius.circular(8),
            ),
            child: Row(
              children: [
                const Icon(Icons.close, size: 14, color: Color(0xFFB0A090)),
                const SizedBox(width: 4),
                const Text('👑', style: TextStyle(fontSize: 13)),
                const SizedBox(width: 4),
                const Text('开卡立减', style: TextStyle(fontSize: 12, color: Color(0xFF8A6A50))),
                const Text('49元', style: TextStyle(fontSize: 12, fontWeight: FontWeight.w800, color: Color(0xFFE23A2E))),
                const Text('，每月花4元省85!', style: TextStyle(fontSize: 12, color: Color(0xFF8A6A50))),
                const Spacer(),
                const Text('去开卡', style: TextStyle(fontSize: 12, color: Color(0xFFC08A5A))),
                const Icon(Icons.chevron_right, size: 12, color: Color(0xFFC08A5A)),
              ],
            ),
          ),
          Container(
            margin: const EdgeInsets.fromLTRB(10, 0, 10, 8),
            padding: const EdgeInsets.fromLTRB(10, 10, 10, 10),
            decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(10), border: Border.all(color: const Color(0xFFF2F2F2))),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    Container(
                      padding: const EdgeInsets.symmetric(horizontal: 4, vertical: 1),
                      decoration: BoxDecoration(color: const Color(0xFFE23A2E), borderRadius: BorderRadius.circular(3)),
                      child: const Text('全场换购', style: TextStyle(fontSize: 9, color: Colors.white)),
                    ),
                    const SizedBox(width: 6),
                    const Expanded(
                      child: Text('已满9.9元，享超值换购，已换购0/5件', style: TextStyle(fontSize: 11.5, color: Color(0xFF333333))),
                    ),
                    const Text('去换购', style: TextStyle(fontSize: 11, color: Color(0xFF999999))),
                    const Icon(Icons.chevron_right, size: 12, color: Color(0xFF999999)),
                  ],
                ),
                const SizedBox(height: 8),
                SizedBox(height: 124, child: ListView(scrollDirection: Axis.horizontal, children: _swaps(vm))),
              ],
            ),
          ),
          Container(
            margin: const EdgeInsets.fromLTRB(10, 0, 10, 10),
            padding: const EdgeInsets.fromLTRB(10, 10, 10, 10),
            decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(10), border: Border.all(color: const Color(0xFFF2F2F2))),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    Container(
                      padding: const EdgeInsets.symmetric(horizontal: 4, vertical: 1),
                      decoration: BoxDecoration(color: const Color(0xFFE23A2E), borderRadius: BorderRadius.circular(3)),
                      child: const Text('满赠', style: TextStyle(fontSize: 9, color: Colors.white)),
                    ),
                    const SizedBox(width: 6),
                    Expanded(
                      child: Text(vm.giftTip, style: const TextStyle(fontSize: 11.5, color: Color(0xFF333333), height: 1.4)),
                    ),
                    const SizedBox(width: 4),
                    const Text('去选赠品', style: TextStyle(fontSize: 11, color: Color(0xFFE23A2E))),
                    const Icon(Icons.chevron_right, size: 12, color: Color(0xFFE23A2E)),
                  ],
                ),
                const SizedBox(height: 10),
                Row(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Container(
                      width: 22,
                      height: 22,
                      decoration: BoxDecoration(shape: BoxShape.circle, border: Border.all(color: const Color(0xFFDDDDDD), width: 1.5)),
                    ),
                    const SizedBox(width: 8),
                    Stack(
                      children: [
                        ClipRRect(
                          borderRadius: BorderRadius.circular(6),
                          child: Image.asset('assets/checkup_card.jpg', width: 60, height: 60, fit: BoxFit.cover),
                        ),
                        Positioned.fill(
                          child: Container(
                            decoration: BoxDecoration(color: const Color(0x66000000), borderRadius: BorderRadius.circular(6)),
                            alignment: Alignment.center,
                            child: const Text('未达门槛', style: TextStyle(fontSize: 8, color: Colors.white)),
                          ),
                        ),
                      ],
                    ),
                    const SizedBox(width: 8),
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Row(
                            children: [
                              Container(
                                padding: const EdgeInsets.symmetric(horizontal: 3, vertical: 1),
                                decoration: BoxDecoration(color: const Color(0xFFFFF0F3), borderRadius: BorderRadius.circular(3)),
                                child: const Text('赠品', style: TextStyle(fontSize: 8.5, color: Color(0xFFE23A2E))),
                              ),
                              const SizedBox(width: 4),
                              Expanded(
                                child: Text(vm.giftName, maxLines: 2, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 11.5, color: Color(0xFF333333))),
                              ),
                            ],
                          ),
                          const SizedBox(height: 4),
                          Row(
                            children: [
                              const Text('¥0', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w800, color: Color(0xFF333333))),
                              const Text('/组', style: TextStyle(fontSize: 9, color: Color(0xFF999999))),
                              const SizedBox(width: 6),
                              const Text('¥25.9', style: TextStyle(fontSize: 9, color: Color(0xFFB0B0B0), decoration: TextDecoration.lineThrough)),
                              const Spacer(),
                              const Text('×1', style: TextStyle(fontSize: 11, color: Color(0xFF999999))),
                            ],
                          ),
                        ],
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
