import 'package:flutter/material.dart';

/// 支付成功页订单信息卡：订单号 / 配送方式 / 收货地址。
class DoneOrderInfo extends StatelessWidget {
  const DoneOrderInfo({
    super.key,
    required this.orderNo,
    required this.delivery,
    required this.address,
    required this.count,
  });

  final String orderNo;
  final String delivery;
  final String address;
  final int count;

  @override
  Widget build(BuildContext context) {
    return Container(
      margin: const EdgeInsets.fromLTRB(12, 12, 12, 0),
      padding: const EdgeInsets.fromLTRB(13, 13, 13, 13),
      decoration: BoxDecoration(
        color: const Color(0xFFFFFFFF),
        borderRadius: BorderRadius.circular(14),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const Text('订单信息', style: TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: Color(0xFF111111))),
          const SizedBox(height: 10),
          _InfoRow(label: '订单号', value: orderNo),
          _InfoRow(label: '配送方式', value: delivery),
          _InfoRow(label: '商品件数', value: '共 $count 件'),
          _InfoRow(label: '收货地址', value: address),
        ],
      ),
    );
  }
}

class _InfoRow extends StatelessWidget {
  const _InfoRow({required this.label, required this.value});

  final String label;
  final String value;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 8),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          SizedBox(
            width: 68,
            child: Text(label, style: const TextStyle(fontSize: 11.5, color: Color(0xFF999999))),
          ),
          Expanded(
            child: Text(value, style: const TextStyle(fontSize: 11.5, color: Color(0xFF333333), height: 1.35)),
          ),
        ],
      ),
    );
  }
}
