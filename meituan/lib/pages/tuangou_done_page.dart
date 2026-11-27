import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../viewmodels/tuangou_vm.dart';
import '../widgets/mp_ui.dart';

/// 团购支付成功页（`/tuangou/done`）：实付 / 券码 / 门店 / 套餐。
///
/// 「查看订单」给提示，「返回团购」pop 回列表 `/tuangou`；数据来自 [TuangouStore.vm]。
@PatchEntry()
class TuangouDonePage extends StatelessWidget {
  const TuangouDonePage({super.key});

  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider<TuangouVm>.value(
      value: TuangouStore.vm,
      child: const _DoneView(),
    );
  }
}

class _DoneView extends StatelessWidget {
  const _DoneView();

  @override
  Widget build(BuildContext context) {
    final vm = context.watch<TuangouVm>();
    if (!vm.ready) {
      return Scaffold(
        backgroundColor: MpColors.bg,
        body: Center(
          child: vm.failed
              ? InkWell(
                  onTap: () => vm.load(),
                  child: const Padding(
                    padding: EdgeInsets.all(16),
                    child: Text(
                      '数据加载失败，点此重试',
                      style: TextStyle(fontSize: 13, color: Color(0xFF888888)),
                    ),
                  ),
                )
              : const Text(
                  '加载中…',
                  style: TextStyle(fontSize: 13, color: Color(0xFF888888)),
                ),
        ),
      );
    }
    final String code = vm.voucherCode;
    final String payable = vm.payableText;
    final String saved = vm.savedText;
    final dynamic store = vm.store;
    final String storeName = store == null ? '' : '${store['name']}';
    final String title = vm.title;
    return Scaffold(
      backgroundColor: const Color(0xFFFFFFFF),
      body: SafeArea(
        child: Column(
          children: [
            const SizedBox(height: 40),
            Container(
              width: 64,
              height: 64,
              decoration: const BoxDecoration(
                color: Color(0xFFE23E5C),
                shape: BoxShape.circle,
              ),
              alignment: Alignment.center,
              child: const Icon(
                Icons.check_rounded,
                size: 36,
                color: Colors.white,
              ),
            ),
            const SizedBox(height: 14),
            const Text(
              '支付成功',
              style: TextStyle(fontSize: 21, fontWeight: FontWeight.w700),
            ),
            const SizedBox(height: 6),
            Text(
              '实付 ¥$payable，已优惠 ¥$saved',
              style: const TextStyle(fontSize: 12.5, color: Color(0xFF888888)),
            ),
            const SizedBox(height: 18),
            InkWell(
              onTap: () => vm.copyVoucher(),
              borderRadius: BorderRadius.circular(12),
              child: MpSection(
                margin: const EdgeInsets.symmetric(horizontal: 14),
                padding: const EdgeInsets.fromLTRB(14, 14, 14, 14),
                child: Column(
                  children: [
                    const Text(
                      '券码',
                      style: TextStyle(fontSize: 11, color: Color(0xFF999999)),
                    ),
                    const SizedBox(height: 6),
                    Text(
                      code,
                      style: const TextStyle(
                        fontSize: 24,
                        fontWeight: FontWeight.w800,
                        letterSpacing: 2,
                      ),
                    ),
                    const SizedBox(height: 6),
                    const Text(
                      '有效期 30 天 · 到店出示券码核销',
                      style: TextStyle(fontSize: 10.5, color: Color(0xFF999999)),
                    ),
                    const Divider(
                      height: 24,
                      thickness: 0.5,
                      color: Color(0xFFF0F0F0),
                    ),
                    _doneRow('门店', storeName),
                    _doneRow('套餐', title),
                  ],
                ),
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
                          style: TextStyle(fontSize: 14, color: Color(0xFF333333)),
                        ),
                      ),
                    ),
                  ),
                  const SizedBox(width: 10),
                  Expanded(
                    child: InkWell(
                      onTap: () => vm.backToList(),
                      borderRadius: BorderRadius.circular(22),
                      child: Container(
                        height: 44,
                        alignment: Alignment.center,
                        decoration: BoxDecoration(
                          color: const Color(0xFFE23E5C),
                          borderRadius: BorderRadius.circular(22),
                        ),
                        child: const Text(
                          '返回团购',
                          style: TextStyle(
                            fontSize: 14,
                            fontWeight: FontWeight.w700,
                            color: Colors.white,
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
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          SizedBox(
            width: 36,
            child: Text(
              label,
              style: const TextStyle(fontSize: 11, color: Color(0xFF888888)),
            ),
          ),
          Expanded(
            child: Text(
              value,
              maxLines: 2,
              overflow: TextOverflow.ellipsis,
              style: const TextStyle(fontSize: 11, color: Color(0xFF333333)),
            ),
          ),
        ],
      ),
    );
  }
}
