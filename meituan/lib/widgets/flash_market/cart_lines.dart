import 'package:flutter/material.dart';

import '../../viewmodels/flash_store_vm.dart';

/// 购物车商品行（img/3.jpg）：勾选 + 图 + 名称 + 降价提示 + 价格 + 数量器。
class CartLineRow extends StatelessWidget {
  const CartLineRow({super.key, required this.vm, required this.index});

  final FlashStoreVm vm;
  final int index;

  @override
  Widget build(BuildContext context) {
    final FlashCartLine line = vm.cart[index];
    final String priceText = '¥${line.price.toStringAsFixed(2)}';
    final String qtyText = '${line.qty}';
    final bool on = line.checked;
    return Container(
      margin: const EdgeInsets.fromLTRB(10, 0, 10, 8),
      padding: const EdgeInsets.fromLTRB(8, 12, 10, 12),
      decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(10)),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          GestureDetector(
            onTap: () => vm.toggleLine(index),
            child: Container(
              width: 22,
              height: 22,
              margin: const EdgeInsets.only(right: 6),
              decoration: BoxDecoration(
                color: on ? const Color(0xFF2FA34A) : Colors.white,
                shape: BoxShape.circle,
                border: Border.all(color: on ? const Color(0xFF2FA34A) : const Color(0xFFDDDDDD), width: 1.5),
              ),
              alignment: Alignment.center,
              child: Icon(Icons.check, size: 13, color: on ? Colors.white : const Color(0x00000000)),
            ),
          ),
          Stack(
            children: [
              ClipRRect(
                borderRadius: BorderRadius.circular(8),
                child: Image.asset(line.image, width: 76, height: 76, fit: BoxFit.cover),
              ),
              if (line.tag != '')
                Positioned(
                  left: 0,
                  top: 0,
                  child: Container(
                    padding: const EdgeInsets.symmetric(horizontal: 3, vertical: 1),
                    decoration: const BoxDecoration(
                      color: Color(0xFFE23A2E),
                      borderRadius: BorderRadius.only(topLeft: Radius.circular(8), bottomRight: Radius.circular(6)),
                    ),
                    child: Text(line.tag, style: const TextStyle(fontSize: 8.5, color: Colors.white)),
                  ),
                ),
            ],
          ),
          const SizedBox(width: 10),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    if (index == 0)
                      Container(
                        margin: const EdgeInsets.only(right: 4),
                        padding: const EdgeInsets.symmetric(horizontal: 3, vertical: 1),
                        decoration: BoxDecoration(color: const Color(0xFFFFF0F3), borderRadius: BorderRadius.circular(3)),
                        child: const Text('秒杀价', style: TextStyle(fontSize: 8.5, color: Color(0xFFE23A2E))),
                      ),
                    Expanded(
                      child: Text(line.name, maxLines: 2, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w600, color: Color(0xFF222222))),
                    ),
                  ],
                ),
                const SizedBox(height: 3),
                Text(
                  index == 0 ? '重量不足退差价 ⓘ' : '↘ 比加入时降 ¥0.41',
                  style: TextStyle(fontSize: 10.5, color: index == 0 ? const Color(0xFF999999) : const Color(0xFFE23A2E)),
                ),
                const SizedBox(height: 8),
                Row(
                  crossAxisAlignment: CrossAxisAlignment.end,
                  children: [
                    Text(priceText, style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w800, color: Color(0xFFE23A2E))),
                    const Text('/份', style: TextStyle(fontSize: 9, color: Color(0xFF999999))),
                    const Spacer(),
                    GestureDetector(
                      onTap: () => vm.decLine(index),
                      child: Container(
                        width: 26,
                        height: 26,
                        alignment: Alignment.center,
                        decoration: BoxDecoration(border: Border.all(color: const Color(0xFFE5E5E5)), borderRadius: BorderRadius.circular(4)),
                        child: const Icon(Icons.remove, size: 14, color: Color(0xFF666666)),
                      ),
                    ),
                    SizedBox(
                      width: 34,
                      height: 26,
                      child: Center(child: Text(qtyText, style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w600))),
                    ),
                    GestureDetector(
                      onTap: () => vm.incLine(index),
                      child: Container(
                        width: 26,
                        height: 26,
                        alignment: Alignment.center,
                        decoration: BoxDecoration(border: Border.all(color: const Color(0xFFE5E5E5)), borderRadius: BorderRadius.circular(4)),
                        child: const Icon(Icons.add, size: 14, color: Color(0xFF666666)),
                      ),
                    ),
                  ],
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

/// 凑单助手条（img/3.jpg）。
class CartAssistantBar extends StatelessWidget {
  const CartAssistantBar({super.key, required this.vm});

  final FlashStoreVm vm;

  @override
  Widget build(BuildContext context) {
    return Container(
      margin: const EdgeInsets.fromLTRB(10, 2, 10, 10),
      padding: const EdgeInsets.fromLTRB(10, 8, 8, 8),
      decoration: BoxDecoration(color: const Color(0xFFFFF7F4), borderRadius: BorderRadius.circular(8)),
      child: Row(
        children: [
          const Text('凑单助手', style: TextStyle(fontSize: 12.5, fontWeight: FontWeight.w800, color: Color(0xFFE23A2E))),
          const SizedBox(width: 6),
          const Text('|', style: TextStyle(fontSize: 11, color: Color(0xFFE0C8C0))),
          const SizedBox(width: 6),
          Expanded(child: Text(vm.giftGap, style: const TextStyle(fontSize: 11, color: Color(0xFF8A6A50)))),
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 4),
            decoration: BoxDecoration(border: Border.all(color: const Color(0xFFE23A2E)), borderRadius: BorderRadius.circular(12)),
            child: const Text('去凑单', style: TextStyle(fontSize: 11, color: Color(0xFFE23A2E))),
          ),
        ],
      ),
    );
  }
}

/// 购物车底部结算条（img/3.jpg）。
class CartSettleBar extends StatelessWidget {
  const CartSettleBar({super.key, required this.vm});

  final FlashStoreVm vm;

  @override
  Widget build(BuildContext context) {
    final String countText = '结算(${vm.checkedCountText})';
    return Container(
      decoration: const BoxDecoration(color: Colors.white, border: Border(top: BorderSide(color: Color(0xFFEDEDED)))),
      padding: const EdgeInsets.fromLTRB(12, 8, 10, 8),
      child: SafeArea(
        top: false,
        child: Row(
          children: [
            GestureDetector(
              onTap: () => vm.toggleAll(),
              child: Row(
                children: [
                  Container(
                    width: 21,
                    height: 21,
                    decoration: BoxDecoration(
                      color: vm.allChecked ? const Color(0xFF2FA34A) : Colors.white,
                      shape: BoxShape.circle,
                      border: Border.all(color: vm.allChecked ? const Color(0xFF2FA34A) : const Color(0xFFDDDDDD), width: 1.5),
                    ),
                    alignment: Alignment.center,
                    child: Icon(Icons.check, size: 12, color: vm.allChecked ? Colors.white : const Color(0x00000000)),
                  ),
                  const SizedBox(width: 6),
                  const Text('全选', style: TextStyle(fontSize: 13, color: Color(0xFF333333))),
                ],
              ),
            ),
            const Spacer(),
            Column(
              crossAxisAlignment: CrossAxisAlignment.end,
              children: [
                Row(
                  crossAxisAlignment: CrossAxisAlignment.end,
                  children: [
                    const Text('合计:', style: TextStyle(fontSize: 11.5, color: Color(0xFF333333))),
                    Text(vm.cartPayText, style: const TextStyle(fontSize: 19, fontWeight: FontWeight.w800, color: Color(0xFFE23A2E))),
                    const SizedBox(width: 4),
                    const Text('明细', style: TextStyle(fontSize: 10.5, color: Color(0xFF666666))),
                    const Icon(Icons.keyboard_arrow_up, size: 12, color: Color(0xFF666666)),
                  ],
                ),
                const Text('免配送费', style: TextStyle(fontSize: 9.5, color: Color(0xFF9A9A9A))),
              ],
            ),
            const SizedBox(width: 8),
            GestureDetector(
              onTap: () => vm.cartSettle(),
              child: Container(
                height: 40,
                padding: const EdgeInsets.symmetric(horizontal: 22),
                alignment: Alignment.center,
                decoration: BoxDecoration(color: const Color(0xFFF5651E), borderRadius: BorderRadius.circular(20)),
                child: Text(countText, style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: Colors.white)),
              ),
            ),
          ],
        ),
      ),
    );
  }
}
