import 'package:flutter/material.dart';

/// 配送方式卡：即时配送 / 到店自取（单选）。
class CheckoutDelivery extends StatelessWidget {
  const CheckoutDelivery({super.key, required this.mode, required this.eta, required this.onPick});

  final int mode;
  final String eta;
  final ValueChanged<int> onPick;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.fromLTRB(12, 2, 12, 2),
      decoration: BoxDecoration(
        color: const Color(0xFFFFFFFF),
        borderRadius: BorderRadius.circular(14),
      ),
      child: Column(
        children: [
          _DeliveryRow(title: '即时配送', sub: eta, active: mode == 0, onTap: () => onPick(0)),
          Container(height: 0.6, color: const Color(0xFFF1F1F1)),
          _DeliveryRow(title: '到店自取', sub: '到店出示订单码自提', active: mode == 1, onTap: () => onPick(1)),
        ],
      ),
    );
  }
}

class _DeliveryRow extends StatelessWidget {
  const _DeliveryRow({required this.title, required this.sub, required this.active, required this.onTap});

  final String title;
  final String sub;
  final bool active;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    return InkWell(
      onTap: onTap,
      child: Padding(
        padding: const EdgeInsets.symmetric(vertical: 11),
        child: Row(
          children: [
            Text(title, style: const TextStyle(fontSize: 13.5, fontWeight: FontWeight.w600, color: Color(0xFF111111))),
            const SizedBox(width: 8),
            Text(sub, style: const TextStyle(fontSize: 11.5, color: Color(0xFF888888))),
            const Spacer(),
            Container(
              width: 18,
              height: 18,
              decoration: BoxDecoration(
                color: active ? const Color(0xFFFFD400) : const Color(0xFFFFFFFF),
                borderRadius: BorderRadius.circular(9),
                border: Border.all(
                  color: active ? const Color(0xFFFFD400) : const Color(0xFFCCCCCC),
                  width: 0.8,
                ),
              ),
              child: active
                  ? const Icon(Icons.check, size: 12, color: Color(0xFF3A2C00))
                  : const SizedBox.shrink(),
            ),
          ],
        ),
      ),
    );
  }
}
