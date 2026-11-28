import 'package:flutter/material.dart';

/// 确认订单页收货信息卡：姓名 / 标签 / 电话 / 详细地址。
class CheckoutAddress extends StatelessWidget {
  const CheckoutAddress({
    super.key,
    required this.name,
    required this.phone,
    required this.label,
    required this.detail,
  });

  final String name;
  final String phone;
  final String label;
  final String detail;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.fromLTRB(12, 14, 12, 14),
      decoration: BoxDecoration(
        color: const Color(0xFFFFFFFF),
        borderRadius: BorderRadius.circular(14),
      ),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Container(
            width: 28,
            height: 28,
            decoration: BoxDecoration(
              color: const Color(0xFFFFF4C9),
              borderRadius: BorderRadius.circular(14),
            ),
            child: const Icon(Icons.location_on_rounded, size: 16, color: Color(0xFFB07800)),
          ),
          const SizedBox(width: 10),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    Text(name, style: const TextStyle(fontSize: 15, fontWeight: FontWeight.w700, color: Color(0xFF111111))),
                    const SizedBox(width: 6),
                    Container(
                      padding: const EdgeInsets.symmetric(horizontal: 5, vertical: 1),
                      decoration: BoxDecoration(
                        color: const Color(0xFFEAF3FF),
                        borderRadius: BorderRadius.circular(4),
                      ),
                      child: Text(label, style: const TextStyle(fontSize: 9, color: Color(0xFF2F7BFF))),
                    ),
                    const SizedBox(width: 6),
                    Text(phone, style: const TextStyle(fontSize: 12, color: Color(0xFF666666))),
                  ],
                ),
                const SizedBox(height: 5),
                Text(detail, style: const TextStyle(fontSize: 12.5, color: Color(0xFF333333), height: 1.35)),
              ],
            ),
          ),
          const Padding(
            padding: EdgeInsets.only(top: 6),
            child: Icon(Icons.chevron_right, size: 20, color: Color(0xFFBBBBBB)),
          ),
        ],
      ),
    );
  }
}
