import 'package:flutter/material.dart';

import '../../viewmodels/flash_store_vm.dart';
import '../mp_ui.dart';

class BottomBar extends StatelessWidget {
  const BottomBar({
    super.key,required this.vm});

  final FlashStoreVm vm;

  @override
  Widget build(BuildContext context) {
    final int count = vm.qtyCount;
    return Container(
      decoration: const BoxDecoration(
        color: Colors.white,
        border: Border(top: BorderSide(color: Color(0xFFEDEDED))),
      ),
      padding: const EdgeInsets.fromLTRB(12, 8, 10, 8),
      child: SafeArea(
        top: false,
        child: Row(
          children: [
            GestureDetector(
              onTap: () => vm.openCartPage(),
              child: const Row(
                children: [
                  Text('🛍️', style: TextStyle(fontSize: 20)),
                  SizedBox(width: 8),
                ],
              ),
            ),
            const Expanded(
              child: Text(
                '配送¥3(满35免配送费)|打包费¥0起',
                maxLines: 1,
                overflow: TextOverflow.ellipsis,
                style: TextStyle(fontSize: 9.5, color: Color(0xFF7A7A7A)),
              ),
            ),
            const SizedBox(width: 8),
            if (count == 0)
              Container(
                height: 34,
                padding: const EdgeInsets.symmetric(horizontal: 16),
                alignment: Alignment.center,
                decoration: BoxDecoration(color: const Color(0xFFF2F2F2), borderRadius: BorderRadius.circular(17)),
                child: Text(vm.startPrice, style: const TextStyle(fontSize: 12.5, color: Color(0xFF9A9A9A))),
              ),
            if (count > 0)
              InkWell(
                onTap: () => vm.openCart(),
                child: Container(
                  height: 34,
                  padding: const EdgeInsets.symmetric(horizontal: 14),
                  alignment: Alignment.center,
                  decoration: BoxDecoration(color: MpColors.yellow, borderRadius: BorderRadius.circular(17)),
                  child: Row(
                    children: [
                      Text('购物车 $count', style: const TextStyle(fontSize: 12.5, fontWeight: FontWeight.w700, color: Color(0xFF3A2D00))),
                      const SizedBox(width: 4),
                      Text(vm.payAmountText, style: const TextStyle(fontSize: 12.5, fontWeight: FontWeight.w800, color: Color(0xFF3A2D00))),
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
