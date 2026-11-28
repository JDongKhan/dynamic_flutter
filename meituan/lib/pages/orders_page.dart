import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../base/app_navigator.dart';
import '../viewmodels/orders_vm.dart';
import '../widgets/mp_ui.dart';

/// 订单列表页（`/orders`）：全部 / 待付款 / 待收货 / 待评价 / 退款 五档筛选。
///
/// 「我的」页的订单入口、消息详情的「查看订单」都跳这里；再点一条进详情。
@PatchEntry()
class OrdersPage extends StatelessWidget {
  const OrdersPage({super.key});

  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider<OrdersVm>.value(
      value: OrderStore.vm,
      child: const _OrdersView(),
    );
  }
}

class _OrdersView extends StatelessWidget {
  const _OrdersView();

  @override
  Widget build(BuildContext context) {
    final vm = context.watch<OrdersVm>();
    final List<Map<String, dynamic>> items = vm.visible;
    return Scaffold(
      backgroundColor: MpColors.bg,
      body: Column(
        children: [
          MpSubHeader(
            title: '我的订单',
            background: const Color(0xFFFFFFFF),
            trailing: InkWell(
              onTap: () => AppNavigator.toast('搜索订单功能开发中'),
              child: const Padding(
                padding: EdgeInsets.symmetric(horizontal: 6, vertical: 4),
                child: Icon(Icons.search_rounded, size: 19, color: Color(0xFF666666)),
              ),
            ),
          ),
          Container(
            color: const Color(0xFFFFFFFF),
            padding: const EdgeInsets.fromLTRB(10, 0, 10, 10),
            child: Row(
              children: [
                for (var i = 0; i < vm.chips.length; i++) _chip(vm, i),
              ],
            ),
          ),
          Expanded(
            child: items.isEmpty
                ? Center(
                    child: Column(
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        const Text('📭', style: TextStyle(fontSize: 40)),
                        const SizedBox(height: 8),
                        Text(
                          '暂无「${vm.chips[vm.chip]}」订单',
                          style: const TextStyle(fontSize: 12.5, color: Color(0xFF999999)),
                        ),
                        const SizedBox(height: 12),
                        InkWell(
                          onTap: () => AppNavigator.openTab('/home'),
                          child: Container(
                            padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
                            decoration: BoxDecoration(
                              color: MpColors.yellow,
                              borderRadius: BorderRadius.circular(16),
                            ),
                            child: const Text(
                              '去首页逛逛',
                              style: TextStyle(fontSize: 12, fontWeight: FontWeight.w700, color: Color(0xFF3D2F00)),
                            ),
                          ),
                        ),
                      ],
                    ),
                  )
                : ListView(
                    padding: const EdgeInsets.fromLTRB(8, 8, 8, 10),
                    children: [
                      for (var i = 0; i < items.length; i++) _card(items[i]),
                    ],
                  ),
          ),
        ],
      ),
    );
  }

  Widget _chip(OrdersVm vm, int index) {
    final bool on = vm.chip == index;
    return Expanded(
      child: InkWell(
        onTap: () => vm.selectChip(index),
        child: Container(
          padding: const EdgeInsets.symmetric(vertical: 7, horizontal: 2),
          alignment: Alignment.center,
          child: Column(
            children: [
              Text(
                vm.chips[index],
                style: TextStyle(
                  fontSize: 12,
                  fontWeight: on ? FontWeight.w700 : FontWeight.w400,
                  color: on ? const Color(0xFF222222) : const Color(0xFF777777),
                ),
              ),
              const SizedBox(height: 3),
              Container(
                width: on ? 18 : 0,
                height: 2,
                decoration: BoxDecoration(
                  color: MpColors.yellow,
                  borderRadius: BorderRadius.circular(1),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }

  Widget _card(Map<String, dynamic> order) {
    final String statusText = '${order['statusText']}';
    final String no = '${order['no']}';
    final String image = '${order['image']}';
    final String store = '${order['store']}';
    final String title = '${order['title']}';
    final String amount = '${order['amount']}';
    final String time = '${order['time']}';
    return Padding(
      padding: const EdgeInsets.only(bottom: 8),
      child: InkWell(
        onTap: () => OrderStore.vm.openDetail(no),
        child: Container(
          padding: const EdgeInsets.fromLTRB(12, 11, 12, 12),
          decoration: BoxDecoration(
            color: const Color(0xFFFFFFFF),
            borderRadius: BorderRadius.circular(12),
          ),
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
                  Text(
                    statusText,
                    style: TextStyle(
                      fontSize: 12,
                      fontWeight: FontWeight.w600,
                      color: order['status'] == 1 ? const Color(0xFFE23A1E) : const Color(0xFF12A05C),
                    ),
                  ),
                  const Icon(Icons.chevron_right, size: 15, color: Color(0xFFCCCCCC)),
                ],
              ),
              const SizedBox(height: 8),
              Row(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  MpThumb(image: image, width: 58, height: 58, radius: 8),
                  const SizedBox(width: 9),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          title,
                          maxLines: 2,
                          overflow: TextOverflow.ellipsis,
                          style: const TextStyle(fontSize: 12.5, height: 1.35, color: Color(0xFF333333)),
                        ),
                        const SizedBox(height: 5),
                        Text(
                          time,
                          style: const TextStyle(fontSize: 10, color: Color(0xFF999999)),
                        ),
                      ],
                    ),
                  ),
                  Column(
                    crossAxisAlignment: CrossAxisAlignment.end,
                    children: [
                      Text(
                        '¥$amount',
                        style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w700),
                      ),
                      const SizedBox(height: 6),
                      const Text(
                        '1 件',
                        style: TextStyle(fontSize: 10, color: Color(0xFF999999)),
                      ),
                    ],
                  ),
                ],
              ),
              const SizedBox(height: 10),
              Row(
                mainAxisAlignment: MainAxisAlignment.end,
                children: [
                  Container(
                    padding: const EdgeInsets.symmetric(horizontal: 11, vertical: 5),
                    decoration: BoxDecoration(
                      borderRadius: BorderRadius.circular(13),
                      border: Border.all(color: const Color(0xFFDDDDDD), width: 0.8),
                    ),
                    child: const Text('联系商家', style: TextStyle(fontSize: 11, color: Color(0xFF555555))),
                  ),
                  const SizedBox(width: 8),
                  Container(
                    padding: const EdgeInsets.symmetric(horizontal: 11, vertical: 5),
                    decoration: BoxDecoration(
                      color: MpColors.yellow,
                      borderRadius: BorderRadius.circular(13),
                    ),
                    child: const Text(
                      '查看详情',
                      style: TextStyle(fontSize: 11, fontWeight: FontWeight.w700, color: Color(0xFF3D2F00)),
                    ),
                  ),
                ],
              ),
            ],
          ),
        ),
      ),
    );
  }
}
