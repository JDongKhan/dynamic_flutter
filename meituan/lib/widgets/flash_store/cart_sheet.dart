import 'package:flutter/material.dart';

import '../../viewmodels/flash_store_vm.dart';
import '../mp_ui.dart';

class CartSheet extends StatelessWidget {
  const CartSheet({
    super.key,required this.vm});

  final FlashStoreVm vm;

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        Expanded(
          flex: 20,
            child: InkWell(
              onTap: () => vm.closeCart(),
              child: Container(color: const Color(0x66000000)),
            ),
          ),
        Expanded(flex: 80, child: CartPanel(vm: vm)),
      ],
    );
  }
}

class CartPanel extends StatelessWidget {
  const CartPanel({
    super.key,required this.vm});

  final FlashStoreVm vm;

  List<Widget> _goods() {
    final List<Widget> out = [];
    for (var i = 0; i < vm.cart.length; i++) {
      final FlashCartLine line = vm.cart[i];
      if (i > 0) out.add(const SizedBox(height: 8));
      out.add(CartRow(line: line));
    }
    return out;
  }

  List<Widget> _swapItems() {
    final List<Widget> out = [];
    final List<String> images = const ['assets/watermelon.jpg', 'assets/pineapple.jpg', 'assets/eggs.jpg', 'assets/ribs.jpg'];
    for (var i = 0; i < images.length; i++) {
      if (i > 0) out.add(const SizedBox(width: 8));
      final String image = images[i];
      out.add(
        Expanded(
          child: ClipRRect(
            borderRadius: BorderRadius.circular(8),
            child: Image.asset(image, height: 64, fit: BoxFit.cover),
          ),
        ),
      );
    }
    return out;
  }

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: const BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.vertical(top: Radius.circular(16)),
      ),
      child: Column(
        children: [
          Padding(
            padding: const EdgeInsets.fromLTRB(14, 10, 10, 4),
            child: Row(
              children: [
                const SizedBox(width: 8),
                const Spacer(),
                InkWell(
                  onTap: () => vm.closeCart(),
                  child: const Padding(
                    padding: EdgeInsets.all(4),
                    child: Icon(Icons.close_rounded, size: 20, color: Color(0xFF9A9A9A)),
                  ),
                ),
              ],
            ),
          ),
          Expanded(
            child: ListView(
              padding: const EdgeInsets.fromLTRB(12, 0, 12, 10),
              children: [
                AddressBlock(vm: vm),
                const SizedBox(height: 8),
                GoodsBlock(vm: vm, rows: _goods()),
                const SizedBox(height: 8),
                PriceBlock(vm: vm),
                const SizedBox(height: 8),
                SwapBlock(rows: _swapItems()),
                const SizedBox(height: 8),
              ],
            ),
          ),
          PayBar(vm: vm),
        ],
      ),
    );
  }
}

class AddressBlock extends StatelessWidget {
  const AddressBlock({
    super.key,required this.vm});

  final FlashStoreVm vm;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.fromLTRB(12, 10, 12, 8),
      decoration: BoxDecoration(color: const Color(0xFFFAFAFA), borderRadius: BorderRadius.circular(10)),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Expanded(
                child: Text(vm.address, maxLines: 1, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 17, fontWeight: FontWeight.w800)),
              ),
              const Icon(Icons.chevron_right, size: 16, color: Color(0xFFB5B5B5)),
            ],
          ),
          const SizedBox(height: 2),
          Text(vm.receiver, style: const TextStyle(fontSize: 12.5, color: Color(0xFF7A7A7A))),
          const SizedBox(height: 8),
          const Divider(height: 1, color: Color(0xFFEDEDED)),
          const SizedBox(height: 8),
          Row(
            children: [
              const Text('立即送出', style: TextStyle(fontSize: 13.5, fontWeight: FontWeight.w600)),
              const SizedBox(width: 5),
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 4, vertical: 1),
                decoration: BoxDecoration(color: const Color(0xFFF5F5F5), borderRadius: BorderRadius.circular(3)),
                child: Text(vm.deliveryMode, style: const TextStyle(fontSize: 8.5, color: Color(0xFF8C8C8C))),
              ),
              const Spacer(),
              Text(vm.deliveryTime, style: const TextStyle(fontSize: 11.5, color: Color(0xFFFF7A1A))),
              const Icon(Icons.chevron_right, size: 14, color: Color(0xFFFF7A1A)),
            ],
          ),
          const SizedBox(height: 8),
          Row(
            children: [
              const Text('收货设置', style: TextStyle(fontSize: 13.5)),
              const Spacer(),
              Text(vm.receiveSetting, style: const TextStyle(fontSize: 11.5, color: Color(0xFF8C8C8C))),
              const Icon(Icons.chevron_right, size: 14, color: Color(0xFFB5B5B5)),
            ],
          ),
          const SizedBox(height: 8),
          Container(
            padding: const EdgeInsets.fromLTRB(8, 6, 6, 6),
            decoration: BoxDecoration(color: const Color(0xFFFFF9E6), borderRadius: BorderRadius.circular(6)),
            child: Row(
              children: [
                Expanded(
                  child: Text(
                    vm.doorTip,
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                    style: const TextStyle(fontSize: 10.5, color: Color(0xFF8A6D00)),
                  ),
                ),
                InkWell(
                  onTap: () => vm.toggleDoor(),
                  child: Container(
                    padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 3),
                    decoration: BoxDecoration(
                      color: vm.allowDoor ? const Color(0xFFFFFFFF) : MpColors.yellow,
                      borderRadius: BorderRadius.circular(10),
                      border: Border.all(color: vm.allowDoor ? const Color(0xFFDCDCDC) : MpColors.yellow),
                    ),
                    child: Text(
                      '不允许',
                      style: TextStyle(fontSize: 10.5, color: vm.allowDoor ? const Color(0xFF8C8C8C) : const Color(0xFF3A2D00)),
                    ),
                  ),
                ),
                const SizedBox(width: 5),
                InkWell(
                  onTap: () => vm.toggleDoor(),
                  child: Container(
                    padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 3),
                    decoration: BoxDecoration(
                      color: vm.allowDoor ? MpColors.yellow : const Color(0xFFFFFFFF),
                      borderRadius: BorderRadius.circular(10),
                      border: Border.all(color: vm.allowDoor ? MpColors.yellow : const Color(0xFFDCDCDC)),
                    ),
                    child: Text(
                      '允许',
                      style: TextStyle(fontSize: 10.5, color: vm.allowDoor ? const Color(0xFF3A2D00) : const Color(0xFF8C8C8C)),
                    ),
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

class GoodsBlock extends StatelessWidget {
  const GoodsBlock({
    super.key,required this.vm, required this.rows});

  final FlashStoreVm vm;
  final List<Widget> rows;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.fromLTRB(12, 10, 12, 10),
      decoration: BoxDecoration(color: const Color(0xFFFAFAFA), borderRadius: BorderRadius.circular(10)),
      child: Column(
        children: [
          Row(
            children: [
              Expanded(
                child: Text(vm.shopName, maxLines: 1, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 12.5, color: Color(0xFF555555))),
              ),
              Text('共${vm.qtyCount}件', style: const TextStyle(fontSize: 11, color: Color(0xFF8C8C8C))),
            ],
          ),
          const SizedBox(height: 8),
          Column(children: rows),
        ],
      ),
    );
  }
}

class CartRow extends StatelessWidget {
  const CartRow({
    super.key,required this.line});

  final FlashCartLine line;

  @override
  Widget build(BuildContext context) {
    final String priceText = line.price.toStringAsFixed(1);
    final String diffText = (line.old - line.price).toStringAsFixed(1);
    return Row(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        MpThumb(image: line.image, width: 56, height: 56, radius: 6),
        const SizedBox(width: 8),
        Expanded(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(line.name, maxLines: 2, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w600)),
              const SizedBox(height: 2),
              Text('规格：${line.spec}', style: const TextStyle(fontSize: 10, color: Color(0xFF9A9A9A))),
              const SizedBox(height: 3),
              Row(
                children: [
                  const Text('✅', style: TextStyle(fontSize: 9)),
                  const SizedBox(width: 2),
                  const Text('坏必赔', style: TextStyle(fontSize: 9.5, color: Color(0xFF555555))),
                ],
              ),
              const SizedBox(height: 3),
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 3, vertical: 1),
                decoration: BoxDecoration(color: const Color(0xFFEFEFEF), borderRadius: BorderRadius.circular(2)),
                child: const Text('不支持7天无理由退货', style: TextStyle(fontSize: 8.5, color: Color(0xFF9A9A9A))),
              ),
            ],
          ),
        ),
        const SizedBox(width: 8),
        Column(
          crossAxisAlignment: CrossAxisAlignment.end,
          children: [
            Row(
              children: [
                const Text('优惠价', style: TextStyle(fontSize: 9, color: Color(0xFFFF7A1A))),
                const SizedBox(width: 2),
                Text('¥$priceText', style: TextStyle(fontSize: 13.5, fontWeight: FontWeight.w800, color: const Color(0xFFE8542F))),
                const Text('/件', style: TextStyle(fontSize: 9.5, color: Color(0xFF9A9A9A))),
              ],
            ),
            const SizedBox(height: 2),
            Row(
              children: [
                Container(
                  padding: const EdgeInsets.symmetric(horizontal: 3, vertical: 1),
                  decoration: BoxDecoration(color: const Color(0xFFE8542F), borderRadius: BorderRadius.circular(2)),
                  child: const Text('神券价', style: TextStyle(fontSize: 7.5, color: Colors.white)),
                ),
                const SizedBox(width: 3),
                Text('已补$diffText元', style: const TextStyle(fontSize: 9, color: Color(0xFF8C8C8C))),
              ],
            ),
            const SizedBox(height: 3),
            const Text('x1', style: TextStyle(fontSize: 9.5, color: Color(0xFF8C8C8C))),
          ],
        ),
      ],
    );
  }
}

class PriceBlock extends StatelessWidget {
  const PriceBlock({
    super.key,required this.vm});

  final FlashStoreVm vm;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.fromLTRB(12, 8, 12, 8),
      decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(10)),
      child: Column(
        children: [
          FeeRow(label: '商品总价', value: vm.goodsTotalText),
          FeeRow(label: '打包费', value: vm.packFeeText, caret: true),
          FeeRow(label: '配送费', value: vm.deliveryFeeText, caret: true),
          FeeRow(label: '商家活动', value: vm.promoText, accent: true, badge: '减', caret: true),
          FeeRow(label: '店铺券/商品券', value: '暂无可用', muted: true, caret: true),
          FeeRow(label: '美团红包', value: vm.redPacketText, accent: true, badge: '神券包', caret: true),
        ],
      ),
    );
  }
}

class FeeRow extends StatelessWidget {
  const FeeRow({
    super.key,required this.label, required this.value, this.accent = false, this.muted = false, this.caret = false, this.badge = ''});

  final String label;
  final String value;
  final bool accent;
  final bool muted;
  final bool caret;
  final String badge;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 6),
      child: Row(
        children: [
          if (badge != '')
            Container(
              margin: const EdgeInsets.only(right: 5),
              padding: const EdgeInsets.symmetric(horizontal: 4, vertical: 1),
              decoration: BoxDecoration(
                color: badge == '减' ? const Color(0xFFE8542F) : const Color(0xFFFF5B6E),
                borderRadius: BorderRadius.circular(3),
              ),
              child: Text(badge, style: const TextStyle(fontSize: 8, color: Colors.white)),
            ),
          Text(label, style: const TextStyle(fontSize: 13, color: Color(0xFF333333))),
          const Spacer(),
          Text(
            value,
            style: TextStyle(
              fontSize: 13,
              fontWeight: FontWeight.w600,
              color: accent ? const Color(0xFFFF3B2F) : (muted ? const Color(0xFFAAAAAA) : const Color(0xFF333333)),
            ),
          ),
          if (caret) const Icon(Icons.chevron_right, size: 14, color: Color(0xFFB5B5B5)),
        ],
      ),
    );
  }
}

class SwapBlock extends StatelessWidget {
  const SwapBlock({
    super.key,required this.rows});

  final List<Widget> rows;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.fromLTRB(12, 10, 12, 10),
      decoration: BoxDecoration(color: const Color(0xFFFFF6F7), borderRadius: BorderRadius.circular(10)),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              const Text('超值换购', style: TextStyle(fontSize: 14, fontWeight: FontWeight.w800, color: Color(0xFFC0392B))),
              const SizedBox(width: 6),
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 5, vertical: 1),
                decoration: BoxDecoration(color: const Color(0xFFE8542F), borderRadius: BorderRadius.circular(8)),
                child: const Text('本单专享低价', style: TextStyle(fontSize: 8, color: Colors.white)),
              ),
              const Spacer(),
              const Text('更多', style: TextStyle(fontSize: 10.5, color: Color(0xFF9A9A9A))),
              const Icon(Icons.chevron_right, size: 13, color: Color(0xFF9A9A9A)),
            ],
          ),
          const SizedBox(height: 8),
          Row(children: rows),
        ],
      ),
    );
  }
}

class PayBar extends StatelessWidget {
  const PayBar({
    super.key,required this.vm});

  final FlashStoreVm vm;

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: const BoxDecoration(
        color: Colors.white,
        border: Border(top: BorderSide(color: Color(0xFFEDEDED))),
      ),
      padding: const EdgeInsets.fromLTRB(12, 8, 10, 8),
      child: SafeArea(
        top: false,
        child: Row(
          children: [
            Text(vm.payAmountText, style: const TextStyle(fontSize: 19, fontWeight: FontWeight.w800, color: Color(0xFFFF3B2F))),
            const SizedBox(width: 6),
            Text('已优惠 ${vm.savedText}', style: const TextStyle(fontSize: 9.5, color: Color(0xFF9A9A9A))),
            const Icon(Icons.keyboard_arrow_up, size: 14, color: Color(0xFF9A9A9A)),
            const Spacer(),
            Container(
              height: 38,
              padding: const EdgeInsets.symmetric(horizontal: 16),
              alignment: Alignment.center,
              decoration: const BoxDecoration(color: Color(0xFF3D3D3D), borderRadius: BorderRadius.horizontal(left: Radius.circular(19))),
              child: const Text('找人付', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w600, color: Colors.white)),
            ),
            InkWell(
              onTap: () => vm.payFlash(),
              child: Container(
                height: 38,
                padding: const EdgeInsets.symmetric(horizontal: 18),
                alignment: Alignment.center,
                decoration: const BoxDecoration(color: MpColors.yellow, borderRadius: BorderRadius.horizontal(right: Radius.circular(19))),
                child: const Text('极速支付', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w800, color: Color(0xFF3A2D00))),
              ),
            ),
          ],
        ),
      ),
    );
  }
}
