import 'package:flutter/material.dart';

/// 确认订单页金额明细：商品 / 包装 / 配送 / 优惠 / 合计。
class CheckoutAmount extends StatelessWidget {
  const CheckoutAmount({
    super.key,
    required this.goods,
    required this.pack,
    required this.coupon,
    required this.couponName,
    required this.pay,
    required this.count,
  });

  final String goods;
  final String pack;
  final String coupon;
  final String couponName;
  final String pay;
  final int count;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.fromLTRB(12, 12, 12, 12),
      decoration: BoxDecoration(
        color: const Color(0xFFFFFFFF),
        borderRadius: BorderRadius.circular(14),
      ),
      child: Column(
        children: [
          Row(
            children: [
              const Text('商品金额', style: TextStyle(fontSize: 12.5, color: Color(0xFF333333))),
              const Spacer(),
              Text(goods, style: const TextStyle(fontSize: 12.5, color: Color(0xFF333333))),
            ],
          ),
          const SizedBox(height: 9),
          Row(
            children: [
              const Text('包装费', style: TextStyle(fontSize: 12.5, color: Color(0xFF333333))),
              const Spacer(),
              Text(pack, style: const TextStyle(fontSize: 12.5, color: Color(0xFF333333))),
            ],
          ),
          const SizedBox(height: 9),
          Row(
            children: [
              const Text('配送费', style: TextStyle(fontSize: 12.5, color: Color(0xFF333333))),
              const Spacer(),
              const Text('免配送费', style: TextStyle(fontSize: 12.5, color: Color(0xFF00B96B))),
            ],
          ),
          const SizedBox(height: 9),
          Row(
            children: [
              Expanded(
                child: Text(
                  '优惠券 · $couponName',
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: const TextStyle(fontSize: 12.5, color: Color(0xFF333333)),
                ),
              ),
              const SizedBox(width: 8),
              Text(coupon, style: const TextStyle(fontSize: 12.5, color: Color(0xFFFF3B2F))),
            ],
          ),
          const Padding(
            padding: EdgeInsets.symmetric(vertical: 11),
            child: Divider(height: 0.6, color: Color(0xFFF1F1F1)),
          ),
          Row(
            crossAxisAlignment: CrossAxisAlignment.end,
            children: [
              const Text('合计', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w600, color: Color(0xFF111111))),
              const Spacer(),
              Text(pay, style: const TextStyle(fontSize: 18, color: Color(0xFFFF3B2F), fontWeight: FontWeight.w700, height: 1.1)),
            ],
          ),
          const SizedBox(height: 6),
          Row(
            children: [
              const Spacer(),
              Text('共 $count 件，已优惠 ¥5.00', style: const TextStyle(fontSize: 10.5, color: Color(0xFF999999))),
            ],
          ),
        ],
      ),
    );
  }
}
