import 'package:flutter/material.dart';

/// 确认订单页底部：合计金额 + 提交订单。
class CheckoutFooter extends StatelessWidget {
  const CheckoutFooter({super.key, required this.pay, required this.count, required this.onSubmit});

  final String pay;
  final int count;
  final VoidCallback onSubmit;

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
          padding: const EdgeInsets.fromLTRB(14, 8, 12, 8),
          child: Row(
            children: [
              Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                mainAxisSize: MainAxisSize.min,
                children: [
                  Row(
                    crossAxisAlignment: CrossAxisAlignment.end,
                    children: [
                      const Text('合计 ', style: TextStyle(fontSize: 11, color: Color(0xFF666666))),
                      Text(pay, style: const TextStyle(fontSize: 19, color: Color(0xFFFF3B2F), fontWeight: FontWeight.w700, height: 1.1)),
                    ],
                  ),
                  const SizedBox(height: 2),
                  Text('共 $count 件', style: const TextStyle(fontSize: 10.5, color: Color(0xFF999999))),
                ],
              ),
              const Spacer(),
              InkWell(
                onTap: onSubmit,
                borderRadius: BorderRadius.circular(21),
                child: Container(
                  height: 42,
                  padding: const EdgeInsets.symmetric(horizontal: 30),
                  decoration: BoxDecoration(
                    color: const Color(0xFFFFD400),
                    borderRadius: BorderRadius.circular(21),
                  ),
                  child: const Center(
                    child: Text('提交订单', style: TextStyle(fontSize: 15, fontWeight: FontWeight.w700, color: Color(0xFF201A00))),
                  ),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
