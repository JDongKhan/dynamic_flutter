import 'package:flutter/material.dart';

/// 收银台底部：确认支付按钮。
class PayFooter extends StatelessWidget {
  const PayFooter({super.key, required this.amount, required this.onPay});

  final String amount;
  final VoidCallback onPay;

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: const BoxDecoration(
        color: Color(0xFFFFFFFF),
        border: Border(top: BorderSide(color: Color(0xFFF0F0F0), width: 0.6)),
      ),
      child: SafeArea(
        top: false,
        child: Padding(
          padding: const EdgeInsets.fromLTRB(14, 9, 14, 9),
          child: InkWell(
            onTap: onPay,
            borderRadius: BorderRadius.circular(23),
            child: Container(
              height: 46,
              decoration: BoxDecoration(
                color: const Color(0xFFFFD400),
                borderRadius: BorderRadius.circular(23),
              ),
              child: Center(
                child: Text(
                  '确认支付 $amount',
                  style: const TextStyle(fontSize: 15, fontWeight: FontWeight.w700, color: Color(0xFF201A00)),
                ),
              ),
            ),
          ),
        ),
      ),
    );
  }
}
