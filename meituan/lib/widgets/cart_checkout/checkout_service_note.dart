import 'package:flutter/material.dart';

/// 确认订单页底部服务保障提示。
class CheckoutServiceNote extends StatelessWidget {
  const CheckoutServiceNote({super.key});

  @override
  Widget build(BuildContext context) {
    return const Padding(
      padding: EdgeInsets.fromLTRB(4, 2, 4, 0),
      child: Row(
        children: [
          Icon(Icons.verified_user_rounded, size: 13, color: Color(0xFF999999)),
          SizedBox(width: 4),
          Expanded(
            child: Text(
              '安心购 · 坏损包赔 · 极速退款 · 准时保 · 隐私保护',
              style: TextStyle(fontSize: 10.5, color: Color(0xFF999999)),
            ),
          ),
        ],
      ),
    );
  }
}
