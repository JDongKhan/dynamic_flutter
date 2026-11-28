import 'package:flutter/material.dart';

/// 支付成功页顶部黄底结果卡。
class DoneSummary extends StatelessWidget {
  const DoneSummary({
    super.key,
    required this.amount,
    required this.eta,
    required this.method,
  });

  final String amount;
  final String eta;
  final String method;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.fromLTRB(16, 22, 16, 22),
      decoration: const BoxDecoration(
        gradient: LinearGradient(
          begin: Alignment.topLeft,
          end: Alignment.bottomRight,
          colors: [Color(0xFFFFE86B), Color(0xFFFFD400)],
        ),
        borderRadius: BorderRadius.vertical(bottom: Radius.circular(18)),
      ),
      child: Column(
        children: [
          Container(
            width: 46,
            height: 46,
            decoration: const BoxDecoration(color: Color(0xFFFFFFFF), shape: BoxShape.circle),
            child: const Icon(Icons.check_rounded, size: 28, color: Color(0xFF00B96B)),
          ),
          const SizedBox(height: 10),
          const Text('支付成功', style: TextStyle(fontSize: 18, fontWeight: FontWeight.w700, color: Color(0xFF201A00))),
          const SizedBox(height: 6),
          Text(
            amount,
            style: const TextStyle(fontSize: 26, fontWeight: FontWeight.w700, color: Color(0xFF201A00), height: 1.1),
          ),
          const SizedBox(height: 8),
          Text('$method 已支付 · $eta', style: const TextStyle(fontSize: 11.5, color: Color(0xFF6B5A00))),
        ],
      ),
    );
  }
}
