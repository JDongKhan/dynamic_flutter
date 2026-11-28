import 'package:flutter/material.dart';

/// 收银台金额卡：需支付金额 / 倒计时 / 订单号。
class PayAmountCard extends StatelessWidget {
  const PayAmountCard({
    super.key,
    required this.amount,
    required this.orderNo,
    required this.count,
    required this.method,
  });

  final String amount;
  final String orderNo;
  final int count;
  final String method;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.fromLTRB(16, 18, 16, 16),
      decoration: BoxDecoration(
        color: const Color(0xFFFFFFFF),
        borderRadius: BorderRadius.circular(14),
      ),
      child: Column(
        children: [
          const Text('需支付', style: TextStyle(fontSize: 12, color: Color(0xFF888888))),
          const SizedBox(height: 6),
          Text(
            amount,
            style: const TextStyle(fontSize: 34, fontWeight: FontWeight.w700, color: Color(0xFF111111), height: 1.1),
          ),
          const SizedBox(height: 8),
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
            decoration: BoxDecoration(
              color: const Color(0xFFFFF4E8),
              borderRadius: BorderRadius.circular(10),
            ),
            child: const Text(
              '支付剩余 14:52',
              style: TextStyle(fontSize: 11, color: Color(0xFFE8641E)),
            ),
          ),
          const Padding(
            padding: EdgeInsets.symmetric(vertical: 13),
            child: Divider(height: 0.6, color: Color(0xFFF1F1F1)),
          ),
          Row(
            children: [
              const Text('订单号', style: TextStyle(fontSize: 12, color: Color(0xFF888888))),
              const SizedBox(width: 8),
              Expanded(
                child: Text(orderNo, style: const TextStyle(fontSize: 12, color: Color(0xFF333333))),
              ),
              Text('共 $count 件 · $method', style: const TextStyle(fontSize: 11, color: Color(0xFF999999))),
            ],
          ),
        ],
      ),
    );
  }
}
