import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../base/app_navigator.dart';
import '../viewmodels/tuangou_vm.dart';
import '../widgets/mp_ui.dart';

/// 团购收银台（`/tuangou/pay`）：支付方式 + 待支付金额。
///
/// 「立即支付」push 到支付成功页 `/tuangou/done`；数据来自 [TuangouStore.vm]。
@PatchEntry()
class TuangouPayPage extends StatelessWidget {
  const TuangouPayPage({super.key});

  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider<TuangouVm>.value(
      value: TuangouStore.vm,
      child: const _PayView(),
    );
  }
}

class _PayView extends StatelessWidget {
  const _PayView();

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
    if (vm.detail == null) {
      return Scaffold(
        backgroundColor: MpColors.bg,
        body: Column(
          children: [
            _subHeader('收银台'),
            const Expanded(
              child: Center(
                child: Text(
                  '订单信息已失效，请返回团购重新选择',
                  style: TextStyle(fontSize: 13, color: Color(0xFF888888)),
                ),
              ),
            ),
          ],
        ),
      );
    }
    final List<Widget> children = [];
    children.add(_amount(vm));
    children.add(_methods(vm));
    children.add(_hint());
    return Scaffold(
      backgroundColor: MpColors.bg,
      body: Column(
        children: [
          _subHeader('收银台'),
          Expanded(
            child: ListView(
              padding: const EdgeInsets.only(bottom: 10),
              children: children,
            ),
          ),
          _payBar(vm),
        ],
      ),
    );
  }

  Widget _amount(TuangouVm vm) {
    final String payable = vm.payableText;
    final String saved = vm.savedText;
    return MpSection(
      margin: const EdgeInsets.fromLTRB(8, 8, 8, 0),
      padding: const EdgeInsets.fromLTRB(12, 14, 12, 14),
      child: Column(
        children: [
          const Text(
            '待支付',
            style: TextStyle(fontSize: 11.5, color: Color(0xFF999999)),
          ),
          const SizedBox(height: 4),
          Text(
            '¥$payable',
            style: const TextStyle(fontSize: 28, fontWeight: FontWeight.w800),
          ),
          const SizedBox(height: 4),
          Text(
            '已优惠 ¥$saved · ${vm.payTitle}',
            style: const TextStyle(fontSize: 10.5, color: Color(0xFFE23E5C)),
          ),
        ],
      ),
    );
  }

  Widget _methods(TuangouVm vm) {
    final List<Widget> rows = [];
    rows.add(_payRow(vm, 'wechat', '💚', '微信支付', '推荐使用'));
    rows.add(_payRow(vm, 'alipay', '🅰️', '支付宝', ''));
    rows.add(_payRow(vm, 'balance', '💰', '美团余额', '余额不足时可充值'));
    return MpSection(
      margin: const EdgeInsets.fromLTRB(8, 8, 8, 0),
      padding: const EdgeInsets.fromLTRB(12, 4, 12, 4),
      child: Column(children: rows),
    );
  }

  Widget _payRow(
    TuangouVm vm,
    String id,
    String emoji,
    String title,
    String desc,
  ) {
    final bool on = vm.payId == id;
    final IconData mark = on ? Icons.check_circle : Icons.radio_button_unchecked;
    final Color markColor = on ? const Color(0xFFE23E5C) : const Color(0xFFCCCCCC);
    return InkWell(
      onTap: () => vm.selectPay(id),
      child: Container(
        padding: const EdgeInsets.symmetric(vertical: 11),
        decoration: const BoxDecoration(
          border: Border(top: BorderSide(color: Color(0xFFF4F4F4), width: 0.5)),
        ),
        child: Row(
          children: [
            Container(
              width: 26,
              height: 26,
              decoration: BoxDecoration(
                color: const Color(0xFFF7F7F7),
                borderRadius: BorderRadius.circular(7),
              ),
              alignment: Alignment.center,
              child: Text(emoji, style: const TextStyle(fontSize: 14)),
            ),
            const SizedBox(width: 9),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(title, style: const TextStyle(fontSize: 14)),
                  if (desc != '')
                    Text(
                      desc,
                      style: const TextStyle(
                        fontSize: 10,
                        color: Color(0xFF999999),
                      ),
                    ),
                ],
              ),
            ),
            Icon(mark, size: 19, color: markColor),
          ],
        ),
      ),
    );
  }

  Widget _hint() {
    return const Padding(
      padding: EdgeInsets.fromLTRB(14, 10, 14, 0),
      child: Text(
        '支付即视为同意《美团特价团购买须知》：券码有效期 30 天，未核销可随时退。',
        style: TextStyle(fontSize: 10, color: Color(0xFF999999), height: 1.5),
      ),
    );
  }

  Widget _payBar(TuangouVm vm) {
    final String payable = vm.payableText;
    return Container(
      color: const Color(0xFFFFFFFF),
      padding: const EdgeInsets.fromLTRB(14, 8, 12, 8),
      child: SafeArea(
        top: false,
        child: Row(
          children: [
            Text(
              '¥$payable',
              style: const TextStyle(fontSize: 20, fontWeight: FontWeight.w800),
            ),
            const Spacer(),
            InkWell(
              onTap: () => vm.pay(),
              borderRadius: BorderRadius.circular(22),
              child: Container(
                padding: const EdgeInsets.symmetric(horizontal: 40, vertical: 12),
                decoration: BoxDecoration(
                  color: const Color(0xFFE23E5C),
                  borderRadius: BorderRadius.circular(22),
                ),
                child: const Text(
                  '立即支付',
                  style: TextStyle(
                    fontSize: 15,
                    fontWeight: FontWeight.w700,
                    color: Colors.white,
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

Widget _subHeader(String title) {
  return Container(
    color: const Color(0xFFFFFFFF),
    child: SafeArea(
      bottom: false,
      child: SizedBox(
        height: 48,
        child: Stack(
          children: [
            Align(
              alignment: Alignment.centerLeft,
              child: IconButton(
                onPressed: () => AppNavigator.back(),
                icon: const Icon(
                  Icons.chevron_left_rounded,
                  size: 28,
                  color: Color(0xFF1A1A1A),
                ),
              ),
            ),
            Align(
              alignment: Alignment.center,
              child: Text(
                title,
                style: const TextStyle(fontSize: 16.5, fontWeight: FontWeight.w700),
              ),
            ),
          ],
        ),
      ),
    ),
  );
}
