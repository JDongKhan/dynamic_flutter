import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../viewmodels/waimai_vm.dart';
import '../widgets/mp_ui.dart';

/// 支付成功页（`/waimai/done`）：实付 / 优惠 / 配送信息 / 订单号。
///
/// 「返回首页」由 [WaimaiVm.backHome] 清空购物车并 pop 回外卖首页 `/waimai`。
@PatchEntry()
class WaimaiDonePage extends StatelessWidget {
  const WaimaiDonePage({super.key});

  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider<WaimaiVm>.value(
      value: WaimaiStore.vm,
      child: const _DoneView(),
    );
  }
}

class _DoneView extends StatelessWidget {
  const _DoneView();

  @override
  Widget build(BuildContext context) {
    final vm = context.watch<WaimaiVm>();
    return _done(vm);
  }

  Widget _done(WaimaiVm vm) {
    return Scaffold(
      backgroundColor: const Color(0xFFFFFFFF),
      body: SafeArea(
        child: Column(
          children: [
            const SizedBox(height: 48),
            Container(
              width: 66,
              height: 66,
              decoration: const BoxDecoration(
                color: Color(0xFFFFD400),
                shape: BoxShape.circle,
              ),
              alignment: Alignment.center,
              child: const Icon(
                Icons.check_rounded,
                size: 38,
                color: Color(0xFF1A1A1A),
              ),
            ),
            const SizedBox(height: 16),
            const Text(
              '支付成功',
              style: TextStyle(fontSize: 22, fontWeight: FontWeight.w700),
            ),
            const SizedBox(height: 6),
            Text(
              '实付 ¥${vm.paidAmount}，已减 ¥${vm.paidSaved}',
              style: const TextStyle(fontSize: 13, color: Color(0xFF888888)),
            ),
            const SizedBox(height: 22),
            MpSection(
              padding: const EdgeInsets.fromLTRB(14, 12, 14, 12),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    children: [
                      const Text(
                        '配送信息',
                        style: TextStyle(
                          fontSize: 11.5,
                          color: Color(0xFF888888),
                        ),
                      ),
                      const Spacer(),
                      Text(
                        '预计 ${vm.eta} 送达',
                        style: const TextStyle(
                          fontSize: 11.5,
                          color: Color(0xFFFF6B00),
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 10),
                  Text(
                    vm.addressName,
                    style: const TextStyle(
                      fontSize: 15,
                      fontWeight: FontWeight.w600,
                    ),
                  ),
                  const SizedBox(height: 4),
                  Text(
                    '${vm.addressContact}  ${vm.addressPhone}',
                    style: const TextStyle(
                      fontSize: 11.5,
                      color: Color(0xFF888888),
                    ),
                  ),
                  const Divider(
                    height: 20,
                    thickness: 0.5,
                    color: Color(0xFFF0F0F0),
                  ),
                  _doneRow('商家', vm.storeName),
                  _doneRow('订单号', vm.orderNo),
                ],
              ),
            ),
            const Spacer(),
            Padding(
              padding: const EdgeInsets.fromLTRB(16, 0, 16, 16),
              child: Row(
                children: [
                  Expanded(
                    child: InkWell(
                      onTap: () => vm.viewOrder(),
                      borderRadius: BorderRadius.circular(22),
                      child: Container(
                        height: 44,
                        alignment: Alignment.center,
                        decoration: BoxDecoration(
                          borderRadius: BorderRadius.circular(22),
                          border: Border.all(
                            color: const Color(0xFFDDDDDD),
                            width: 0.8,
                          ),
                        ),
                        child: const Text(
                          '查看订单',
                          style: TextStyle(
                            fontSize: 14,
                            color: Color(0xFF333333),
                          ),
                        ),
                      ),
                    ),
                  ),
                  const SizedBox(width: 10),
                  Expanded(
                    child: InkWell(
                      onTap: () => vm.backHome(),
                      borderRadius: BorderRadius.circular(22),
                      child: Container(
                        height: 44,
                        alignment: Alignment.center,
                        decoration: BoxDecoration(
                          color: const Color(0xFFFFD400),
                          borderRadius: BorderRadius.circular(22),
                        ),
                        child: const Text(
                          '返回首页',
                          style: TextStyle(
                            fontSize: 14,
                            fontWeight: FontWeight.w700,
                            color: Color(0xFF3A2B00),
                          ),
                        ),
                      ),
                    ),
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _doneRow(String label, String value) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 6),
      child: Row(
        children: [
          Text(
            label,
            style: const TextStyle(fontSize: 11.5, color: Color(0xFF888888)),
          ),
          const Spacer(),
          Text(
            value,
            style: const TextStyle(fontSize: 11.5, color: Color(0xFF333333)),
          ),
        ],
      ),
    );
  }
}
