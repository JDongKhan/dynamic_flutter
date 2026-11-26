import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../base/app_navigator.dart';
import '../viewmodels/waimai_vm.dart';
import '../widgets/mp_ui.dart';

/// 收银台页（`/waimai/pay`）：支付方式 / 发票 / 权益 / 支付立减。
///
/// 「立即支付」由 [WaimaiVm.pay] 快照金额、清空购物车并 push 到成功页
/// `/waimai/done`。
@PatchEntry()
class WaimaiPayPage extends StatelessWidget {
  const WaimaiPayPage({super.key});

  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider<WaimaiVm>.value(
      value: WaimaiStore.vm,
      child: const _PayView(),
    );
  }
}

class _PayView extends StatelessWidget {
  const _PayView();

  @override
  Widget build(BuildContext context) {
    final vm = context.watch<WaimaiVm>();
    return _pay(vm);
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
                  style: const TextStyle(
                    fontSize: 16.5,
                    fontWeight: FontWeight.w700,
                  ),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }

  Widget _modeTabs(WaimaiVm vm) {
    return Container(
      color: const Color(0xFFFFFFFF),
      padding: const EdgeInsets.only(top: 4),
      child: Row(
        children: [
          Expanded(child: _modeTab('外卖配送', vm.deliveryMode == 0, vm, 0)),
          Expanded(child: _modeTab('到店自取', vm.deliveryMode == 1, vm, 1)),
        ],
      ),
    );
  }

  Widget _modeTab(String text, bool active, WaimaiVm vm, int mode) {
    return InkWell(
      onTap: () => vm.setDeliveryMode(mode),
      child: Container(
        padding: const EdgeInsets.symmetric(vertical: 10),
        child: Column(
          children: [
            Text(
              text,
              style: TextStyle(
                fontSize: 14.5,
                fontWeight: active ? FontWeight.w700 : FontWeight.w400,
                color: active
                    ? const Color(0xFF111111)
                    : const Color(0xFF777777),
              ),
            ),
            const SizedBox(height: 5),
            Container(
              width: 24,
              height: 2.5,
              color: active ? const Color(0xFFFFC400) : const Color(0x00FFFFFF),
            ),
          ],
        ),
      ),
    );
  }

  Widget _pay(WaimaiVm vm) {
    return Scaffold(
      backgroundColor: MpColors.bg,
      body: Column(
        children: [
          _subHeader('收银台'),
          Expanded(
            child: ListView(
              padding: const EdgeInsets.only(bottom: 10),
              children: [
                _modeTabs(vm),
                _payGroups(vm),
                _invoiceCard(),
                _rightsCard(vm),
                _payHint(vm),
              ],
            ),
          ),
          _payBar(vm),
        ],
      ),
    );
  }

  Widget _payGroups(WaimaiVm vm) {
    final dynamic groups = vm.payGroups;
    final List<Widget> cards = [];
    if (groups != null) {
      for (var g = 0; g < groups.length; g++) {
        cards.add(_payGroupCard(vm, groups[g]));
      }
    }
    return Column(children: cards);
  }

  Widget _payGroupCard(WaimaiVm vm, dynamic group) {
    final dynamic rows = group['rows'];
    final String title = '${group['title']}';
    final dynamic more = group['more'];
    final List<Widget> out = [];
    if (title != '') {
      out.add(
        Padding(
          padding: const EdgeInsets.only(top: 2, bottom: 2),
          child: Row(
            children: [
              Text(
                title,
                style: const TextStyle(
                  fontSize: 13,
                  fontWeight: FontWeight.w600,
                  color: Color(0xFF333333),
                ),
              ),
            ],
          ),
        ),
      );
    }
    for (var r = 0; r < rows.length; r++) {
      out.add(_payRow(vm, rows[r], r > 0 || title != ''));
    }
    if (more != null) {
      out.add(
        InkWell(
          onTap: () {},
          child: Container(
            padding: const EdgeInsets.symmetric(vertical: 10),
            child: Center(
              child: Text(
                '$more  ›',
                style: const TextStyle(
                  fontSize: 11.5,
                  color: Color(0xFF999999),
                ),
              ),
            ),
          ),
        ),
      );
    }
    return MpSection(
      padding: const EdgeInsets.fromLTRB(12, 10, 12, 4),
      child: Column(children: out),
    );
  }

  Widget _payRow(WaimaiVm vm, dynamic row, bool divider) {
    final String id = '${row['id']}';
    final bool on = vm.payId == id;
    final String tag = '${row['tag']}';
    final String desc = '${row['desc']}';
    final num cut = row['cut'];
    return InkWell(
      onTap: () => vm.selectPay(id),
      child: Container(
        padding: const EdgeInsets.symmetric(vertical: 11),
        decoration: BoxDecoration(
          border: divider
              ? const Border(
                  top: BorderSide(color: Color(0xFFF4F4F4), width: 0.5),
                )
              : null,
        ),
        child: Row(
          children: [
            Container(
              width: 22,
              height: 22,
              decoration: BoxDecoration(
                color: const Color(0xFFFFF6D2),
                borderRadius: BorderRadius.circular(5),
              ),
              alignment: Alignment.center,
              child: Text(tag, style: const TextStyle(fontSize: 10)),
            ),
            const SizedBox(width: 9),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    '${row['title']}',
                    style: const TextStyle(
                      fontSize: 14,
                      color: Color(0xFF222222),
                    ),
                  ),
                  if (desc != '')
                    Padding(
                      padding: const EdgeInsets.only(top: 2),
                      child: Text(
                        desc,
                        style: const TextStyle(
                          fontSize: 10.5,
                          color: Color(0xFF999999),
                        ),
                      ),
                    ),
                ],
              ),
            ),
            if (cut > 0)
              Text(
                '-¥${cut.toStringAsFixed(2)}',
                style: const TextStyle(fontSize: 12, color: Color(0xFFFF3B2F)),
              ),
            const SizedBox(width: 10),
            _RadioDot(checked: on, onTap: () => vm.selectPay(id)),
          ],
        ),
      ),
    );
  }

  Widget _invoiceCard() {
    return const MpSection(
      padding: EdgeInsets.fromLTRB(12, 12, 12, 12),
      child: Row(
        children: [
          Text('开发票', style: TextStyle(fontSize: 13)),
          Spacer(),
          Text(
            '未选择',
            style: TextStyle(fontSize: 11.5, color: Color(0xFF999999)),
          ),
          Icon(Icons.chevron_right, size: 16, color: Color(0xFFBBBBBB)),
        ],
      ),
    );
  }

  Widget _rightsCard(WaimaiVm vm) {
    final dynamic rights = vm.payRights;
    final List<Widget> chips = [];
    if (rights != null) {
      for (var i = 0; i < rights.length; i++) {
        final dynamic right = rights[i];
        chips.add(
          Container(
            margin: const EdgeInsets.only(left: 10),
            child: Text(
              '✓ $right',
              style: const TextStyle(fontSize: 10.5, color: Color(0xFF666666)),
            ),
          ),
        );
      }
    }
    return MpSection(
      padding: const EdgeInsets.fromLTRB(12, 10, 12, 10),
      child: Row(
        children: [
          const Text(
            '可享权益',
            style: TextStyle(fontSize: 11.5, color: Color(0xFF666666)),
          ),
          const Spacer(),
          Row(children: chips),
        ],
      ),
    );
  }

  Widget _payHint(WaimaiVm vm) {
    final bool quick = vm.payId == 'quick';
    return Padding(
      padding: const EdgeInsets.fromLTRB(8, 10, 8, 0),
      child: InkWell(
        onTap: () => vm.selectPay('quick'),
        child: Container(
          padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 9),
          decoration: BoxDecoration(
            color: const Color(0xFFFFF7D6),
            borderRadius: BorderRadius.circular(8),
          ),
          child: Row(
            children: [
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 3, vertical: 1),
                decoration: BoxDecoration(
                  color: const Color(0xFFFF7A1A),
                  borderRadius: BorderRadius.circular(3),
                ),
                child: const Text(
                  '省',
                  style: TextStyle(fontSize: 9, color: Colors.white),
                ),
              ),
              const SizedBox(width: 6),
              const Expanded(
                child: Text(
                  '使用极速支付支付再减¥0.02',
                  style: TextStyle(fontSize: 11.5, color: Color(0xFF7A5B00)),
                ),
              ),
              _RadioDot(checked: quick, onTap: () => vm.selectPay('quick')),
            ],
          ),
        ),
      ),
    );
  }

  Widget _payBar(WaimaiVm vm) {
    return Container(
      color: const Color(0xFFFFFFFF),
      padding: const EdgeInsets.fromLTRB(14, 8, 12, 8),
      child: SafeArea(
        top: false,
        child: Row(
          children: [
            Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text.rich(
                  TextSpan(
                    children: [
                      const TextSpan(
                        text: '券前 ',
                        style: TextStyle(fontSize: 12),
                      ),
                      TextSpan(text: '¥${vm.payBeforeText}'),
                    ],
                  ),
                  style: const TextStyle(
                    fontSize: 20,
                    fontWeight: FontWeight.w800,
                    color: Color(0xFFFF3B2F),
                  ),
                ),
                Text(
                  '共减 ¥${vm.savedText}',
                  style: const TextStyle(
                    fontSize: 10.5,
                    color: Color(0xFF888888),
                  ),
                ),
              ],
            ),
            const Spacer(),
            InkWell(
              onTap: () => vm.pay(),
              borderRadius: BorderRadius.circular(24),
              child: Container(
                padding: const EdgeInsets.symmetric(
                  horizontal: 36,
                  vertical: 12,
                ),
                decoration: BoxDecoration(
                  color: const Color(0xFFFFD400),
                  borderRadius: BorderRadius.circular(24),
                ),
                child: const Text(
                  '立即支付',
                  style: TextStyle(
                    fontSize: 15,
                    fontWeight: FontWeight.w700,
                    color: Color(0xFF3A2B00),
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

class _RadioDot extends StatelessWidget {
  const _RadioDot({required this.checked, required this.onTap});

  final bool checked;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    return InkWell(
      onTap: onTap,
      borderRadius: BorderRadius.circular(11),
      child: Container(
        width: 21,
        height: 21,
        decoration: BoxDecoration(
          color: checked ? const Color(0xFFFFD400) : const Color(0x00FFFFFF),
          shape: BoxShape.circle,
          border: Border.all(
            color: checked ? const Color(0xFFFFD400) : const Color(0xFFDDDDDD),
            width: 1,
          ),
        ),
        alignment: Alignment.center,
        child: checked
            ? const Icon(
                Icons.check_rounded,
                size: 14,
                color: Color(0xFF1A1A1A),
              )
            : const SizedBox(width: 0, height: 0),
      ),
    );
  }
}
