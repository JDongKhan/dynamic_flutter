import 'package:flutter/material.dart';

/// 收银台支付方式列表：微信支付 / 支付宝 / 银行卡。
class PayMethods extends StatelessWidget {
  const PayMethods({super.key, required this.method, required this.onPick});

  final int method;
  final ValueChanged<int> onPick;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.fromLTRB(12, 12, 12, 10),
      decoration: BoxDecoration(
        color: const Color(0xFFFFFFFF),
        borderRadius: BorderRadius.circular(14),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const Text('支付方式', style: TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: Color(0xFF111111))),
          const SizedBox(height: 4),
          _PayRow(icon: '💚', title: '微信支付', sub: '推荐 · 亿万用户的选择', active: method == 0, onTap: () => onPick(0)),
          _PayRow(icon: '🔷', title: '支付宝', sub: '花呗可用', active: method == 1, onTap: () => onPick(1)),
          _PayRow(icon: '🏦', title: '银行卡', sub: '储蓄卡 / 信用卡', active: method == 2, onTap: () => onPick(2)),
          const SizedBox(height: 4),
          const Row(
            children: [
              Icon(Icons.lock_outline_rounded, size: 12, color: Color(0xFFAAAAAA)),
              SizedBox(width: 4),
              Text('支付服务由美团支付提供，全程加密', style: TextStyle(fontSize: 10, color: Color(0xFFAAAAAA))),
            ],
          ),
        ],
      ),
    );
  }
}

class _PayRow extends StatelessWidget {
  const _PayRow({
    required this.icon,
    required this.title,
    required this.sub,
    required this.active,
    required this.onTap,
  });

  final String icon;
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
            SizedBox(
              width: 26,
              height: 26,
              child: Center(child: Text(icon, style: const TextStyle(fontSize: 18))),
            ),
            const SizedBox(width: 9),
            Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              mainAxisSize: MainAxisSize.min,
              children: [
                Text(title, style: const TextStyle(fontSize: 13.5, fontWeight: FontWeight.w600, color: Color(0xFF111111))),
                const SizedBox(height: 2),
                Text(sub, style: const TextStyle(fontSize: 10.5, color: Color(0xFF999999))),
              ],
            ),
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
