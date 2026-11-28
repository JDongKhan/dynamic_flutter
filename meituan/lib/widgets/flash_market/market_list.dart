import 'package:flutter/material.dart';

import '../../viewmodels/flash_store_vm.dart';

/// 分类页右侧列表（img/2.jpg）：草莓 banner + 排序 + 筛选胶囊 + 商品卡。
class MarketList extends StatelessWidget {
  const MarketList({super.key, required this.vm});

  final FlashStoreVm vm;

  List<Widget> _sortRow(FlashStoreVm vm) {
    final List<Widget> out = [];
    final List<String> labels = const ['综合', '销量', '折扣', '价格'];
    for (var i = 0; i < labels.length; i++) {
      final int idx = i;
      final String label = labels[i];
      final bool on = vm.marketSort == idx;
      out.add(
        GestureDetector(
          onTap: () => vm.pickMarketSort(idx),
          behavior: HitTestBehavior.opaque,
          child: Container(
            padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 6),
            child: Row(
              children: [
                Text(label, style: TextStyle(fontSize: 12, fontWeight: on ? FontWeight.w700 : FontWeight.w500, color: on ? const Color(0xFF2FA34A) : const Color(0xFF666666))),
                if (idx == 3) const Icon(Icons.unfold_more, size: 12, color: Color(0xFFB0B0B0)),
              ],
            ),
          ),
        ),
      );
    }
    return out;
  }

  List<Widget> _chips(FlashStoreVm vm) {
    final List<Widget> out = [];
    for (var i = 0; i < vm.marketChips.length; i++) {
      final int idx = i;
      final String label = vm.marketChips[i];
      final bool on = vm.marketChip == idx;
      out.add(
        GestureDetector(
          onTap: () => vm.pickMarketChip(idx),
          child: Container(
            margin: const EdgeInsets.only(right: 8),
            padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 5),
            decoration: BoxDecoration(
              color: on ? const Color(0xFFE6F5E7) : const Color(0xFFF6F6F6),
              borderRadius: BorderRadius.circular(14),
              border: Border.all(color: on ? const Color(0xFF2FA34A) : const Color(0x00000000)),
            ),
            child: Text(label, style: TextStyle(fontSize: 12, fontWeight: on ? FontWeight.w700 : FontWeight.w500, color: on ? const Color(0xFF2FA34A) : const Color(0xFF555555))),
          ),
        ),
      );
    }
    return out;
  }

  Widget _good(FlashStoreVm vm, int index) {
    final MarketItem it = vm.marketItems[index];
    final String priceText = '¥${it.price.toStringAsFixed(2)}';
    final String oldText = '¥${it.old.toStringAsFixed(2)}';
    final String noteText = it.notes.length > 1 ? it.notes[1] : '';
    final String note0 = it.notes.isEmpty ? '' : it.notes[0];
    return Container(
      margin: const EdgeInsets.fromLTRB(0, 0, 8, 10),
      padding: const EdgeInsets.fromLTRB(8, 10, 8, 10),
      decoration: const BoxDecoration(color: Colors.white, border: Border(bottom: BorderSide(color: Color(0xFFF1F1F1)))),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          SizedBox(
            width: 88,
            height: 88,
            child: Stack(
              clipBehavior: Clip.none,
              children: [
                ClipRRect(
                  borderRadius: BorderRadius.circular(8),
                  child: Image.asset(it.image, width: 88, height: 88, fit: BoxFit.cover),
                ),
                Positioned(
                  left: 2,
                  top: 4,
                  child: Container(
                    padding: const EdgeInsets.symmetric(horizontal: 4, vertical: 1),
                    decoration: BoxDecoration(color: const Color(0xFFE23A2E), borderRadius: BorderRadius.circular(3)),
                    child: Text(it.badge, style: const TextStyle(fontSize: 8, fontWeight: FontWeight.w700, color: Colors.white)),
                  ),
                ),
              ],
            ),
          ),
          const SizedBox(width: 8),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    Container(
                      padding: const EdgeInsets.symmetric(horizontal: 4, vertical: 1),
                      decoration: BoxDecoration(color: const Color(0xFF2FA34A), borderRadius: BorderRadius.circular(3)),
                      child: Text(it.tag, style: const TextStyle(fontSize: 8.5, color: Colors.white)),
                    ),
                    const SizedBox(width: 4),
                    if (note0 == '秒杀价')
                      Container(
                        padding: const EdgeInsets.symmetric(horizontal: 4, vertical: 1),
                        decoration: BoxDecoration(color: const Color(0xFFE23A2E), borderRadius: BorderRadius.circular(3)),
                        child: const Text('秒杀价', style: TextStyle(fontSize: 8.5, color: Colors.white)),
                      ),
                    const SizedBox(width: 4),
                    Expanded(
                      child: Text(it.name, maxLines: 1, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w600, color: Color(0xFF222222))),
                    ),
                  ],
                ),
                const SizedBox(height: 3),
                Text(it.sub, maxLines: 1, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 10.5, color: Color(0xFF999999))),
                if (it.hot != '')
                  Padding(
                    padding: const EdgeInsets.only(top: 4),
                    child: Row(
                      children: [
                        Container(
                          padding: const EdgeInsets.symmetric(horizontal: 4, vertical: 1),
                          decoration: BoxDecoration(color: const Color(0xFFF6F0EC), borderRadius: BorderRadius.circular(3)),
                          child: Text('👍${it.hot}', style: const TextStyle(fontSize: 9, color: Color(0xFF9A6B4A))),
                        ),
                      ],
                    ),
                  ),
                const SizedBox(height: 6),
                Row(
                  crossAxisAlignment: CrossAxisAlignment.end,
                  children: [
                    Text(priceText, style: const TextStyle(fontSize: 18, fontWeight: FontWeight.w900, color: Color(0xFFE23A2E))),
                    const SizedBox(width: 4),
                    Padding(
                      padding: const EdgeInsets.only(bottom: 2),
                      child: Text(oldText, style: const TextStyle(fontSize: 9.5, color: Color(0xFFB0B0B0), decoration: TextDecoration.lineThrough)),
                    ),
                    const Spacer(),
                    GestureDetector(
                      onTap: () => vm.addMarketItem(index),
                      child: Container(
                        padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 5),
                        decoration: BoxDecoration(color: const Color(0xFFF5651E), borderRadius: BorderRadius.circular(14)),
                        child: const Text('抢', style: TextStyle(fontSize: 12, fontWeight: FontWeight.w700, color: Colors.white)),
                      ),
                    ),
                  ],
                ),
                if (noteText != '')
                  Padding(
                    padding: const EdgeInsets.only(top: 4),
                    child: Row(
                      children: [
                        Container(
                          padding: const EdgeInsets.symmetric(horizontal: 3, vertical: 1),
                          decoration: BoxDecoration(color: const Color(0xFFFFF3E0), borderRadius: BorderRadius.circular(3)),
                          child: const Text('榜单', style: TextStyle(fontSize: 8.5, color: Color(0xFFB26A00))),
                        ),
                        const SizedBox(width: 4),
                        Expanded(
                          child: Text(noteText, maxLines: 1, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 9.5, color: Color(0xFFB26A00))),
                        ),
                        const Icon(Icons.chevron_right, size: 11, color: Color(0xFFB26A00)),
                      ],
                    ),
                  ),
              ],
            ),
          ),
        ],
      ),
    );
  }

  List<Widget> _goods(FlashStoreVm vm) {
    final List<Widget> out = [];
    for (var i = 0; i < vm.marketItems.length; i++) {
      final int idx = i;
      out.add(_good(vm, idx));
    }
    return out;
  }

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        SizedBox(
          height: 92,
          child: Stack(
            children: [
              Positioned.fill(child: Image.asset(vm.marketBanner, fit: BoxFit.cover)),
              Positioned(
                left: 10,
                top: 10,
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    const Text('“莓”好上新 甜蜜开场', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w800, color: Color(0xFFE23A2E))),
                    const SizedBox(height: 2),
                    const Text('丹东红颜草莓29.9元秒杀', style: TextStyle(fontSize: 10, color: Color(0xFF8B3A12))),
                    const SizedBox(height: 6),
                    GestureDetector(
                      onTap: () => vm.pickMarketNav(3),
                      child: Container(
                        padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 3),
                        decoration: BoxDecoration(color: const Color(0xFF2FA34A), borderRadius: BorderRadius.circular(10)),
                        child: const Text('立即抢购', style: TextStyle(fontSize: 10, color: Colors.white)),
                      ),
                    ),
                  ],
                ),
              ),
            ],
          ),
        ),
        Container(
          color: Colors.white,
          padding: const EdgeInsets.symmetric(horizontal: 2),
          child: Row(children: _sortRow(vm)),
        ),
        Container(
          color: Colors.white,
          padding: const EdgeInsets.fromLTRB(8, 0, 8, 8),
          child: SizedBox(
            height: 32,
            child: ListView(scrollDirection: Axis.horizontal, children: _chips(vm)),
          ),
        ),
        Expanded(
          child: ListView(padding: EdgeInsets.zero, children: _goods(vm)),
        ),
      ],
    );
  }
}
