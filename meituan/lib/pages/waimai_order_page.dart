import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../base/app_navigator.dart';
import '../viewmodels/waimai_vm.dart';
import '../widgets/mp_ui.dart';

/// 确认订单页（`/waimai/order`）：地址 / 送达方式 / 餐具 / 准时宝 / 费用明细。
///
/// 底栏「立即支付」push 到收银台 `/waimai/pay`；左上角返回上一页（店铺点菜）。
@PatchEntry()
class WaimaiOrderPage extends StatelessWidget {
  const WaimaiOrderPage({super.key});

  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider<WaimaiVm>.value(
      value: WaimaiStore.vm,
      child: const _OrderView(),
    );
  }
}

class _OrderView extends StatelessWidget {
  const _OrderView();

  @override
  Widget build(BuildContext context) {
    final vm = context.watch<WaimaiVm>();
    return _order(vm);
  }

  Widget _order(WaimaiVm vm) {
    return Scaffold(
      backgroundColor: MpColors.bg,
      body: Column(
        children: [
          _subHeader('确认订单'),
          Expanded(
            child: ListView(
              padding: const EdgeInsets.only(bottom: 10),
              children: [
                _modeTabs(vm),
                if (vm.deliveryMode == 0)
                  _orderInfoCard(vm)
                else
                  _pickupCard(vm),
                if (vm.deliveryMode == 0) _deliveryCard(vm),
                if (vm.deliveryMode == 0) _onTimeCard(vm),
                _envHint(),
                _itemsCard(vm),
                _feeCard(vm),
              ],
            ),
          ),
          _orderBar(vm),
        ],
      ),
    );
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

  Widget _pickupCard(WaimaiVm vm) {
    return MpSection(
      padding: const EdgeInsets.fromLTRB(12, 12, 12, 12),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              const Icon(Icons.storefront, size: 17, color: Color(0xFFFF6B00)),
              const SizedBox(width: 6),
              Expanded(
                child: Text(
                  vm.storeName,
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: const TextStyle(
                    fontSize: 15,
                    fontWeight: FontWeight.w700,
                  ),
                ),
              ),
              Text(
                '距您 ${vm.storeDistance}',
                style: const TextStyle(fontSize: 11, color: Color(0xFF888888)),
              ),
            ],
          ),
          const SizedBox(height: 6),
          const Text(
            '到店自取 · 免打包费 · 免配送费',
            style: TextStyle(fontSize: 11.5, color: Color(0xFF888888)),
          ),
        ],
      ),
    );
  }

  Widget _orderInfoCard(WaimaiVm vm) {
    final List<Widget> placeChips = [];
    for (var i = 0; i < vm.placeOptions.length; i++) {
      final int index = i;
      final bool on = vm.placeChoice == index;
      placeChips.add(
        InkWell(
          onTap: () => vm.selectPlace(index),
          borderRadius: BorderRadius.circular(12),
          child: Container(
            margin: const EdgeInsets.only(right: 6),
            padding: const EdgeInsets.symmetric(horizontal: 9, vertical: 4),
            decoration: BoxDecoration(
              color: on ? const Color(0xFFF6F6F6) : const Color(0x00FFFFFF),
              borderRadius: BorderRadius.circular(12),
              border: Border.all(color: const Color(0xFFEDEDED), width: 0.8),
            ),
            child: Text(
              vm.placeOptions[index],
              style: TextStyle(
                fontSize: 11,
                fontWeight: on ? FontWeight.w600 : FontWeight.w400,
                color: const Color(0xFF555555),
              ),
            ),
          ),
        ),
      );
    }
    return MpSection(
      padding: const EdgeInsets.fromLTRB(12, 12, 12, 8),
      child: Column(
        children: [
          InkWell(
            onTap: () => vm.openAddressSheet(),
            child: Row(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Padding(
                  padding: EdgeInsets.only(top: 2),
                  child: Icon(
                    Icons.location_on,
                    size: 15,
                    color: Color(0xFF333333),
                  ),
                ),
                const SizedBox(width: 4),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        vm.addressName,
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                        style: const TextStyle(
                          fontSize: 16,
                          fontWeight: FontWeight.w700,
                        ),
                      ),
                      const SizedBox(height: 3),
                      Text(
                        '${vm.addressContact}  ${vm.addressPhone}',
                        style: const TextStyle(
                          fontSize: 11.5,
                          color: Color(0xFF888888),
                        ),
                      ),
                    ],
                  ),
                ),
                const Padding(
                  padding: EdgeInsets.only(top: 8),
                  child: Icon(
                    Icons.chevron_right,
                    size: 18,
                    color: Color(0xFFBBBBBB),
                  ),
                ),
              ],
            ),
          ),
          const SizedBox(height: 12),
          Row(
            children: [
              const Text(
                '联系不上放指定地点',
                style: TextStyle(fontSize: 11.5, color: Color(0xFF666666)),
              ),
              const SizedBox(width: 8),
              Expanded(
                child: SingleChildScrollView(
                  scrollDirection: Axis.horizontal,
                  child: Row(children: placeChips),
                ),
              ),
            ],
          ),
          const SizedBox(height: 6),
          InkWell(
            onTap: () => vm.chooseCondiment(),
            child: Container(
              padding: const EdgeInsets.symmetric(vertical: 8),
              decoration: const BoxDecoration(
                border: Border(
                  top: BorderSide(color: Color(0xFFF4F4F4), width: 0.5),
                ),
              ),
              child: Row(
                children: [
                  const Text(
                    '餐具',
                    style: TextStyle(fontSize: 12, color: Color(0xFF333333)),
                  ),
                  const Spacer(),
                  Text(
                    vm.condiment,
                    style: const TextStyle(
                      fontSize: 11.5,
                      color: Color(0xFFFF6B00),
                    ),
                  ),
                  const Icon(
                    Icons.chevron_right,
                    size: 16,
                    color: Color(0xFFBBBBBB),
                  ),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }

  Widget _deliveryCard(WaimaiVm vm) {
    return MpSection(
      padding: const EdgeInsets.fromLTRB(12, 4, 12, 4),
      child: Column(
        children: [
          _deliveryRow(vm, 0, '立即配送', '预计 ${vm.eta} 送达', '⚡ ${vm.avgEta}'),
          _deliveryRow(vm, 1, '1对1急送 ⚡', '预计 20:10-20:20 送达', '¥2 用券后免费'),
          _deliveryRow(vm, 2, '预约配送', '选择时间', ''),
        ],
      ),
    );
  }

  Widget _deliveryRow(
    WaimaiVm vm,
    int index,
    String title,
    String sub,
    String note,
  ) {
    final bool on = vm.deliveryOption == index;
    return InkWell(
      onTap: () => vm.selectDeliveryOption(index),
      child: Container(
        margin: const EdgeInsets.symmetric(vertical: 6),
        padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 9),
        decoration: BoxDecoration(
          color: on ? const Color(0xFFFFFDF2) : const Color(0xFFF7F7F7),
          borderRadius: BorderRadius.circular(9),
          border: Border.all(
            color: on ? const Color(0xFFFFD66B) : const Color(0x00FFFFFF),
            width: 1,
          ),
        ),
        child: Row(
          children: [
            Text(
              title,
              style: TextStyle(
                fontSize: 13,
                fontWeight: FontWeight.w700,
                color: on ? const Color(0xFFFF6B00) : const Color(0xFF333333),
              ),
            ),
            const SizedBox(width: 10),
            Expanded(
              child: Text(
                sub,
                style: TextStyle(
                  fontSize: 11.5,
                  color: on ? const Color(0xFFFF6B00) : const Color(0xFF666666),
                ),
              ),
            ),
            if (note != '')
              Container(
                margin: const EdgeInsets.only(left: 4),
                padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
                decoration: BoxDecoration(
                  color: on ? const Color(0xFFFF7A1A) : const Color(0x00FFFFFF),
                  borderRadius: BorderRadius.circular(4),
                ),
                child: Text(
                  note,
                  style: TextStyle(
                    fontSize: 9.5,
                    color: on
                        ? const Color(0xFFFFFFFF)
                        : const Color(0xFFFF6B00),
                  ),
                ),
              ),
          ],
        ),
      ),
    );
  }

  Widget _onTimeCard(WaimaiVm vm) {
    return MpSection(
      padding: const EdgeInsets.fromLTRB(12, 10, 12, 10),
      child: Row(
        children: [
          const Text(
            '准时宝',
            style: TextStyle(fontSize: 12.5, fontWeight: FontWeight.w500),
          ),
          const SizedBox(width: 6),
          const Expanded(
            child: Text(
              '超过 20:21 起赔，最高赔 25.76 元',
              style: TextStyle(fontSize: 10.5, color: Color(0xFF888888)),
            ),
          ),
          const Text(
            '¥0.73',
            style: TextStyle(fontSize: 12.5, color: Color(0xFF333333)),
          ),
          const SizedBox(width: 8),
          _RadioDot(checked: vm.onTime, onTap: () => vm.toggleOnTime()),
        ],
      ),
    );
  }

  Widget _envHint() {
    return const Padding(
      padding: EdgeInsets.fromLTRB(14, 10, 14, 0),
      child: Row(
        children: [
          Text('🔊', style: TextStyle(fontSize: 13)),
          SizedBox(width: 6),
          Text(
            '点餐请适量，环保又健康',
            style: TextStyle(fontSize: 11, color: Color(0xFF999999)),
          ),
        ],
      ),
    );
  }

  Widget _itemsCard(WaimaiVm vm) {
    final List<Widget> rows = [];
    for (var i = 0; i < vm.lines.length; i++) {
      final dynamic line = vm.lines[i];
      rows.add(
        Padding(
          padding: const EdgeInsets.only(top: 10),
          child: Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              MpThumb(image: '${line.image}', width: 52, height: 52, radius: 8),
              const SizedBox(width: 9),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      '${line.name}',
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                      style: const TextStyle(
                        fontSize: 13.5,
                        fontWeight: FontWeight.w500,
                      ),
                    ),
                    if ('${line.spec}' != '')
                      Padding(
                        padding: const EdgeInsets.only(top: 2),
                        child: Text(
                          '${line.spec}',
                          style: const TextStyle(
                            fontSize: 10.5,
                            color: Color(0xFF999999),
                          ),
                        ),
                      ),
                  ],
                ),
              ),
              const SizedBox(width: 8),
              Column(
                crossAxisAlignment: CrossAxisAlignment.end,
                children: [
                  Text(
                    '¥${line.price}',
                    style: const TextStyle(
                      fontSize: 12.5,
                      fontWeight: FontWeight.w700,
                    ),
                  ),
                  const SizedBox(height: 2),
                  Text(
                    'x${line.count}',
                    style: const TextStyle(
                      fontSize: 10.5,
                      color: Color(0xFF999999),
                    ),
                  ),
                ],
              ),
            ],
          ),
        ),
      );
    }
    return MpSection(
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Expanded(
                child: Text(
                  vm.storeName,
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: const TextStyle(
                    fontSize: 13.5,
                    fontWeight: FontWeight.w700,
                  ),
                ),
              ),
              const MpTag(
                text: '美团快送',
                bg: Color(0xFFFFF6E5),
                fg: Color(0xFFFF8A00),
              ),
            ],
          ),
          if (rows.isEmpty)
            const Padding(
              padding: EdgeInsets.only(top: 10),
              child: Text(
                '购物车是空的',
                style: TextStyle(fontSize: 12, color: Color(0xFF999999)),
              ),
            )
          else
            Column(children: rows),
        ],
      ),
    );
  }

  Widget _feeCard(WaimaiVm vm) {
    return MpSection(
      padding: const EdgeInsets.fromLTRB(12, 10, 12, 12),
      child: Column(
        children: [
          _feeRow(
            '商品原价',
            '¥${vm.goodsOriginText}',
            const Color(0xFF333333),
            false,
          ),
          if (vm.deliveryMode == 0)
            _feeRow(
              '打包费',
              '¥${vm.packFeeText}',
              const Color(0xFF333333),
              false,
            ),
          if (vm.deliveryMode == 0) _deliveryFeeRow(vm),
          _feeRow('美团红包', '-¥${vm.redCutText}', const Color(0xFFFF3B2F), false),
          if (vm.onTime)
            _feeRow(
              '准时宝',
              '¥${vm.onTimeFeeText}',
              const Color(0xFF333333),
              false,
            ),
          const Divider(height: 18, thickness: 0.5, color: Color(0xFFF0F0F0)),
          _feeRow('实付', '¥${vm.payableText}', const Color(0xFFFF3B2F), true),
        ],
      ),
    );
  }

  Widget _feeRow(String label, String value, Color color, bool bold) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 5),
      child: Row(
        children: [
          Text(
            label,
            style: const TextStyle(fontSize: 12.5, color: Color(0xFF333333)),
          ),
          const Spacer(),
          Text(
            value,
            style: TextStyle(
              fontSize: bold ? 14.5 : 12.5,
              fontWeight: bold ? FontWeight.w700 : FontWeight.w400,
              color: color,
            ),
          ),
        ],
      ),
    );
  }

  Widget _deliveryFeeRow(WaimaiVm vm) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 5),
      child: Row(
        children: [
          const Text(
            '用户配送费',
            style: TextStyle(fontSize: 12.5, color: Color(0xFF333333)),
          ),
          const Spacer(),
          if (vm.freeDelivery)
            Padding(
              padding: const EdgeInsets.only(right: 6),
              child: Text(
                '¥${vm.deliveryFeeText}',
                style: const TextStyle(
                  fontSize: 11,
                  color: Color(0xFF999999),
                  decoration: TextDecoration.lineThrough,
                ),
              ),
            ),
          Text(
            vm.freeDelivery ? '免配送费' : '¥${vm.deliveryFeeText}',
            style: TextStyle(
              fontSize: 12.5,
              color: vm.freeDelivery
                  ? const Color(0xFFFF3B2F)
                  : const Color(0xFF333333),
            ),
          ),
        ],
      ),
    );
  }

  Widget _orderBar(WaimaiVm vm) {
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
                        text: '券后 ',
                        style: TextStyle(fontSize: 12),
                      ),
                      TextSpan(text: '¥${vm.payableText}'),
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
              onTap: () => vm.goPay(),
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
