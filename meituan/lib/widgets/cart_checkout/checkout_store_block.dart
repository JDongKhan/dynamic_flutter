import 'package:flutter/material.dart';

import '../../viewmodels/cart_vm.dart';

/// 确认订单页的一个店铺分组：店铺头 + 勾选商品行（只读，数量不可改）。
class CheckoutStoreBlock extends StatelessWidget {
  const CheckoutStoreBlock({super.key, required this.store});

  final CheckoutStore store;

  @override
  Widget build(BuildContext context) {
    final lines = store.lines;
    return Container(
      margin: const EdgeInsets.only(bottom: 10),
      padding: const EdgeInsets.fromLTRB(12, 12, 12, 10),
      decoration: BoxDecoration(
        color: const Color(0xFFFFFFFF),
        borderRadius: BorderRadius.circular(14),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              const Icon(Icons.storefront_rounded, size: 15, color: Color(0xFF333333)),
              const SizedBox(width: 6),
              Text(store.name, style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: Color(0xFF111111))),
              const SizedBox(width: 6),
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 5, vertical: 1),
                decoration: BoxDecoration(
                  color: const Color(0xFFFFF4C9),
                  borderRadius: BorderRadius.circular(4),
                ),
                child: Text(store.tag, style: const TextStyle(fontSize: 9, color: Color(0xFF9A6B00))),
              ),
            ],
          ),
          for (var j = 0; j < lines.length; j++)
            _CheckoutLine(line: lines[j]),
        ],
      ),
    );
  }
}

class _CheckoutLine extends StatelessWidget {
  const _CheckoutLine({required this.line});

  final dynamic line;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.only(top: 12),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          ClipRRect(
            borderRadius: BorderRadius.circular(8),
            child: Image.asset(line['image'], width: 56, height: 56, fit: BoxFit.cover),
          ),
          const SizedBox(width: 9),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  '${line['name']}',
                  maxLines: 2,
                  overflow: TextOverflow.ellipsis,
                  style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w600, height: 1.35, color: Color(0xFF111111)),
                ),
                const SizedBox(height: 4),
                Text(
                  '${line['desc']}',
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: const TextStyle(fontSize: 10.5, color: Color(0xFF999999)),
                ),
                const SizedBox(height: 8),
                Row(
                  crossAxisAlignment: CrossAxisAlignment.end,
                  children: [
                    const Text('¥', style: TextStyle(fontSize: 10, color: Color(0xFFFF3B2F), fontWeight: FontWeight.w700)),
                    Text(
                      '${line['price']}',
                      style: const TextStyle(fontSize: 16, color: Color(0xFFFF3B2F), fontWeight: FontWeight.w700, height: 1.1),
                    ),
                    const Spacer(),
                    Text(
                      '×${line['count']}',
                      style: const TextStyle(fontSize: 12, color: Color(0xFF666666)),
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
