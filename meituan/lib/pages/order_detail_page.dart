import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../base/app_navigator.dart';
import '../viewmodels/message_detail_vm.dart';
import '../viewmodels/orders_vm.dart';
import '../widgets/mp_ui.dart';

/// 订单详情页（`/orders/detail`）：状态 / 单号 / 商品 / 金额 / 常用操作。
///
/// 订单列表点一条后进来（`OrderStore.vm.openDetail(order)`）。
@PatchEntry()
class OrderDetailPage extends StatelessWidget {
  const OrderDetailPage({super.key});

  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider<OrdersVm>.value(
      value: OrderStore.vm,
      child: const _OrderDetailView(),
    );
  }
}

class _OrderDetailView extends StatelessWidget {
  const _OrderDetailView();

  @override
  Widget build(BuildContext context) {
    final vm = context.watch<OrdersVm>();
    final Map<String, dynamic>? order = vm.detail;
    if (order == null) {
      return Scaffold(
        backgroundColor: MpColors.bg,
        body: Column(
          children: [
            const MpSubHeader(title: '订单详情', background: Color(0xFFFFFFFF)),
            const Expanded(
              child: Center(
                child: Text(
                  '订单信息已失效，请返回订单列表重新进入',
                  style: TextStyle(fontSize: 13, color: Color(0xFF888888)),
                ),
              ),
            ),
          ],
        ),
      );
    }
    final String statusText = '${order['statusText']}';
    final String tip = '${order['tip']}';
    final String no = '${order['no']}';
    final String store = '${order['store']}';
    final String title = '${order['title']}';
    final String image = '${order['image']}';
    final String amount = '${order['amount']}';
    final String time = '${order['time']}';
    return Scaffold(
      backgroundColor: MpColors.bg,
      body: Column(
        children: [
          const MpSubHeader(title: '订单详情', background: Color(0xFFFFFFFF)),
          Expanded(
            child: ListView(
              padding: EdgeInsets.zero,
              children: [
                _statusCard(statusText, tip),
                _goodsCard(store, title, image, amount),
                _amountCard(amount),
                _infoCard(no, time),
                const SizedBox(height: 10),
              ],
            ),
          ),
          _actionBar(store, title),
        ],
      ),
    );
  }

  Widget _statusCard(String statusText, String tip) {
    return Container(
      color: const Color(0xFFFFFFFF),
      padding: const EdgeInsets.fromLTRB(14, 14, 14, 16),
      child: Row(
        children: [
          const Text('📦', style: TextStyle(fontSize: 26)),
          const SizedBox(width: 10),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  statusText,
                  style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700),
                ),
                const SizedBox(height: 4),
                Text(
                  tip,
                  style: const TextStyle(fontSize: 11, color: Color(0xFF888888), height: 1.5),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }

  Widget _goodsCard(String store, String title, String image, String amount) {
    return MpSection(
      padding: const EdgeInsets.fromLTRB(12, 12, 12, 12),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Expanded(
                child: Text(
                  store,
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w700),
                ),
              ),
              const Icon(Icons.chevron_right, size: 15, color: Color(0xFFCCCCCC)),
            ],
          ),
          const SizedBox(height: 9),
          Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              MpThumb(image: image, width: 64, height: 64, radius: 8),
              const SizedBox(width: 9),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      title,
                      maxLines: 2,
                      overflow: TextOverflow.ellipsis,
                      style: const TextStyle(fontSize: 12.5, height: 1.35),
                    ),
                    const SizedBox(height: 6),
                    const Text('× 1', style: TextStyle(fontSize: 10.5, color: Color(0xFF999999))),
                  ],
                ),
              ),
              Text(
                '¥$amount',
                style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w600),
              ),
            ],
          ),
        ],
      ),
    );
  }

  Widget _amountCard(String amount) {
    return MpSection(
      padding: const EdgeInsets.fromLTRB(12, 12, 12, 12),
      child: Column(
        children: [
          _amountRow('商品金额', '¥$amount'),
          const SizedBox(height: 8),
          _amountRow('配送费 / 服务费', '¥0.00'),
          const SizedBox(height: 8),
          _amountRow('优惠', '-¥5.00'),
          const SizedBox(height: 9),
          Container(height: 0.6, color: const Color(0xFFF0F0F0)),
          const SizedBox(height: 9),
          Row(
            children: [
              const Spacer(),
              const Text('实付 ', style: TextStyle(fontSize: 11.5, color: Color(0xFF666666))),
              Text(
                '¥$amount',
                style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w800, color: Color(0xFFE23A1E)),
              ),
            ],
          ),
        ],
      ),
    );
  }

  Widget _amountRow(String label, String value) {
    return Row(
      children: [
        Text(label, style: const TextStyle(fontSize: 12, color: Color(0xFF666666))),
        const Spacer(),
        Text(value, style: const TextStyle(fontSize: 12, color: Color(0xFF333333))),
      ],
    );
  }

  Widget _infoCard(String no, String time) {
    return MpSection(
      padding: const EdgeInsets.fromLTRB(12, 12, 12, 12),
      child: Column(
        children: [
          Row(
            children: [
              const Text('订单号', style: TextStyle(fontSize: 12, color: Color(0xFF666666))),
              const Spacer(),
              Text(no, style: const TextStyle(fontSize: 11.5, color: Color(0xFF333333))),
              const SizedBox(width: 6),
              InkWell(
                onTap: () => AppNavigator.toast('订单号已复制：$no'),
                child: const Text('复制', style: TextStyle(fontSize: 11, color: Color(0xFF2F6BFF))),
              ),
            ],
          ),
          const SizedBox(height: 9),
          Row(
            children: [
              const Text('下单时间', style: TextStyle(fontSize: 12, color: Color(0xFF666666))),
              const Spacer(),
              Text(time, style: const TextStyle(fontSize: 11.5, color: Color(0xFF333333))),
            ],
          ),
        ],
      ),
    );
  }

  Widget _actionBar(String store, String title) {
    return Container(
      color: const Color(0xFFFFFFFF),
      padding: const EdgeInsets.fromLTRB(10, 8, 10, 8),
      child: SafeArea(
        top: false,
        child: Row(
          children: [
            Expanded(
              child: InkWell(
                onTap: () => MessageDetailStore.vm.open(
                  store,
                  '关于订单 $title 的进度，我来帮您查询。',
                  '刚刚',
                  'order',
                ),
                child: Container(
                  height: 40,
                  decoration: BoxDecoration(
                    borderRadius: BorderRadius.circular(20),
                    border: Border.all(color: const Color(0xFFDDDDDD), width: 0.8),
                  ),
                  alignment: Alignment.center,
                  child: const Text('联系商家', style: TextStyle(fontSize: 12.5, color: Color(0xFF555555))),
                ),
              ),
            ),
            const SizedBox(width: 8),
            Expanded(
              child: InkWell(
                onTap: () => AppNavigator.toast('退款申请已提交，预计 1-3 个工作日处理'),
                child: Container(
                  height: 40,
                  decoration: BoxDecoration(
                    borderRadius: BorderRadius.circular(20),
                    border: Border.all(color: const Color(0xFFDDDDDD), width: 0.8),
                  ),
                  alignment: Alignment.center,
                  child: const Text('申请退款', style: TextStyle(fontSize: 12.5, color: Color(0xFF555555))),
                ),
              ),
            ),
            const SizedBox(width: 8),
            Expanded(
              child: InkWell(
                onTap: () => AppNavigator.openTab('/home'),
                child: Container(
                  height: 40,
                  decoration: BoxDecoration(
                    color: MpColors.yellow,
                    borderRadius: BorderRadius.circular(20),
                  ),
                  alignment: Alignment.center,
                  child: const Text(
                    '再来一单',
                    style: TextStyle(fontSize: 12.5, fontWeight: FontWeight.w700, color: Color(0xFF3D2F00)),
                  ),
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }
}
