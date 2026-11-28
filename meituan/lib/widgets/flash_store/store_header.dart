import 'package:flutter/material.dart';

import '../../viewmodels/flash_store_vm.dart';
import '../../base/app_navigator.dart';
import '../mp_ui.dart';

class TopSearchBar extends StatelessWidget {
  const TopSearchBar({
    super.key,required this.vm});

  final FlashStoreVm vm;

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: const BoxDecoration(
        gradient: LinearGradient(
          begin: Alignment.topLeft,
          end: Alignment.bottomRight,
          colors: [Color(0xFF7A3E1A), Color(0xFFAE7047), Color(0xFFD9AE86)],
        ),
      ),
      child: SafeArea(
        bottom: false,
        child: Padding(
          padding: const EdgeInsets.fromLTRB(6, 6, 8, 10),
          child: Row(
            children: [
              IconButton(
                onPressed: () => AppNavigator.back(),
                icon: const Icon(Icons.chevron_left_rounded, size: 26, color: Colors.white),
              ),
              Expanded(
                child: Container(
                  height: 34,
                  padding: const EdgeInsets.symmetric(horizontal: 12),
                  decoration: BoxDecoration(color: const Color(0xD9FFFFFF), borderRadius: BorderRadius.circular(17)),
                  child: Row(
                    children: [
                      const Text('🔍', style: TextStyle(fontSize: 12)),
                      const SizedBox(width: 6),
                      Expanded(
                        child: Text(
                          vm.searchHint,
                          maxLines: 1,
                          overflow: TextOverflow.ellipsis,
                          style: const TextStyle(fontSize: 12, color: Color(0xFF8C8C8C)),
                        ),
                      ),
                    ],
                  ),
                ),
              ),
              const SizedBox(width: 10),
              const Text('💬', style: TextStyle(fontSize: 16)),
              const SizedBox(width: 10),
              const Text('🛍️', style: TextStyle(fontSize: 16)),
              const SizedBox(width: 8),
              const Text('···', style: TextStyle(fontSize: 13, color: Colors.white)),
            ],
          ),
        ),
      ),
    );
  }
}

class ShopCard extends StatelessWidget {
  const ShopCard({
    super.key,required this.vm});

  final FlashStoreVm vm;

  @override
  Widget build(BuildContext context) {
    final Map<String, dynamic> coupon0 = vm.coupons[0];
    final Map<String, dynamic> coupon1 = vm.coupons[1];
    return Container(
      margin: const EdgeInsets.fromLTRB(8, 8, 8, 0),
      padding: const EdgeInsets.fromLTRB(10, 10, 10, 8),
      decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(14)),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Stack(
                children: [
                  MpThumb(image: vm.shopThumb, width: 58, height: 58, radius: 8),
                  Positioned(
                    left: 0,
                    bottom: 0,
                    child: Container(
                      padding: const EdgeInsets.symmetric(horizontal: 4, vertical: 1),
                      decoration: const BoxDecoration(
                        color: Color(0xCCFF4B2B),
                        borderRadius: BorderRadius.only(bottomLeft: Radius.circular(8), topRight: Radius.circular(6)),
                      ),
                      child: Text(vm.shopThumbBadge, style: const TextStyle(fontSize: 7.5, color: Colors.white)),
                    ),
                  ),
                ],
              ),
              const SizedBox(width: 9),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Row(
                      children: [
                        Container(
                          padding: const EdgeInsets.symmetric(horizontal: 4, vertical: 1.5),
                          decoration: BoxDecoration(color: const Color(0xFFFFF3E0), borderRadius: BorderRadius.circular(3)),
                          child: Text(vm.shopBrand, style: const TextStyle(fontSize: 9, color: Color(0xFFB26A00), fontWeight: FontWeight.w600)),
                        ),
                        const SizedBox(width: 5),
                        Expanded(
                          child: Text(
                            vm.shopName,
                            maxLines: 1,
                            overflow: TextOverflow.ellipsis,
                            style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w800),
                          ),
                        ),
                        const SizedBox(width: 4),
                        Container(
                          padding: const EdgeInsets.symmetric(horizontal: 5, vertical: 2),
                          decoration: BoxDecoration(color: const Color(0xFFF6F0E2), borderRadius: BorderRadius.circular(8)),
                          child: Text(vm.shopNotice, style: const TextStyle(fontSize: 8.5, color: Color(0xFF8A6D3B))),
                        ),
                      ],
                    ),
                    const SizedBox(height: 6),
                    Row(
                      children: [
                        Metric(label: '综合分', value: vm.shopScore, caret: true),
                        const VDivider(),
                        Metric(label: '月售', value: vm.shopSold, caret: false),
                        const VDivider(),
                        Metric(label: '商家自配', value: '30分钟', caret: false),
                      ],
                    ),
                  ],
                ),
              ),
            ],
          ),
          const SizedBox(height: 9),
          Row(
            children: [
              CouponChip(data: coupon0),
              const SizedBox(width: 8),
              CouponChip(data: coupon1),
              const Spacer(),
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 4, vertical: 2),
                decoration: BoxDecoration(color: const Color(0xFFF5F5F5), borderRadius: BorderRadius.circular(8)),
                child: const Text('更多∨', style: TextStyle(fontSize: 9, color: Color(0xFF7A7A7A))),
              ),
            ],
          ),
          const SizedBox(height: 8),
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
            decoration: BoxDecoration(
              color: const Color(0xFFFFFFFF),
              borderRadius: BorderRadius.circular(3),
              border: Border.all(color: const Color(0xFFFFD0D0)),
            ),
            child: Text(vm.newTag, style: const TextStyle(fontSize: 9.5, color: Color(0xFFFF3B2F))),
          ),
        ],
      ),
    );
  }
}

class VDivider extends StatelessWidget {
  const VDivider({super.key});

  @override
  Widget build(BuildContext context) {
    return Container(
      width: 1,
      height: 22,
      margin: const EdgeInsets.symmetric(horizontal: 14),
      color: const Color(0xFFF0F0F0),
    );
  }
}

class Metric extends StatelessWidget {
  const Metric({
    super.key,required this.label, required this.value, required this.caret});

  final String label;
  final String value;
  final bool caret;

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(label, style: const TextStyle(fontSize: 9.5, color: Color(0xFF9A9A9A))),
        const SizedBox(height: 1),
        Row(
          children: [
            Text(value, style: const TextStyle(fontSize: 12.5, fontWeight: FontWeight.w700, color: Color(0xFF333333))),
            if (caret) const Icon(Icons.chevron_right, size: 12, color: Color(0xFFB5B5B5)),
          ],
        ),
      ],
    );
  }
}

class CouponChip extends StatelessWidget {
  const CouponChip({
    super.key,required this.data});

  final Map<String, dynamic> data;

  @override
  Widget build(BuildContext context) {
    final String amount = '${data['amount']}';
    final String desc = '${data['desc']}';
    final String action = '${data['action']}';
    final bool done = data['done'] == true;
    return Container(
      padding: const EdgeInsets.fromLTRB(5, 3, 8, 3),
      decoration: BoxDecoration(
        color: const Color(0xFFFFF2F3),
        borderRadius: BorderRadius.circular(6),
        border: Border.all(color: const Color(0xFFFFC7CE)),
      ),
      child: Row(
        children: [
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 3, vertical: 1),
            decoration: BoxDecoration(color: const Color(0xFFFF5B6E), borderRadius: BorderRadius.circular(3)),
            child: const Text('神券', style: TextStyle(fontSize: 8, color: Colors.white)),
          ),
          const SizedBox(width: 4),
          Text(amount, style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w800, color: Color(0xFFFF3B2F))),
          const SizedBox(width: 3),
          Text(desc, style: const TextStyle(fontSize: 9, color: Color(0xFF8C8C8C))),
          const SizedBox(width: 6),
          Text(
            action,
            style: TextStyle(fontSize: 9.5, fontWeight: FontWeight.w600, color: done ? const Color(0xFFB5B5B5) : const Color(0xFFFF3B2F)),
          ),
        ],
      ),
    );
  }
}
