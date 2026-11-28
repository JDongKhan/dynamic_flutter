import 'package:flutter/material.dart';

import '../../base/app_navigator.dart';
import '../../viewmodels/massage_vm.dart';

/// 店铺详情的团购区（img/4.jpg）：页签 + 筛选胶囊 + 团购卡 + 底部咨询条。
class StoreDeals extends StatelessWidget {
  const StoreDeals({super.key, required this.vm});

  final MassageVm vm;

  List<Widget> _tabs(MassageVm vm) {
    final List<Widget> out = [];
    final List<String> labels = const ['团购', '评价', '更多推荐'];
    for (var i = 0; i < labels.length; i++) {
      final int idx = i;
      final String label = labels[i];
      final bool on = vm.tab == idx;
      out.add(
        GestureDetector(
          onTap: () => vm.pickTab(idx),
          child: Container(
            margin: const EdgeInsets.only(right: 22),
            padding: const EdgeInsets.only(bottom: 8),
            decoration: on
                ? const BoxDecoration(border: Border(bottom: BorderSide(color: Color(0xFFE8542F), width: 2)))
                : null,
            child: Text(label, style: TextStyle(fontSize: 14.5, fontWeight: on ? FontWeight.w700 : FontWeight.w500, color: on ? const Color(0xFF222222) : const Color(0xFF666666))),
          ),
        ),
      );
    }
    return out;
  }

  List<Widget> _chips(MassageVm vm) {
    final List<Widget> out = [];
    for (var i = 0; i < vm.chips.length; i++) {
      final int idx = i;
      final String label = vm.chips[i];
      final bool on = vm.chip == idx;
      out.add(
        GestureDetector(
          onTap: () => vm.pickChip(idx),
          child: Container(
            margin: const EdgeInsets.only(right: 8),
            padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
            decoration: BoxDecoration(
              color: on ? const Color(0xFFFFF4EC) : const Color(0xFFF4F4F4),
              borderRadius: BorderRadius.circular(6),
              border: Border.all(color: on ? const Color(0xFFE8542F) : const Color(0x00000000)),
            ),
            child: Text(label, style: TextStyle(fontSize: 12, fontWeight: on ? FontWeight.w700 : FontWeight.w500, color: on ? const Color(0xFFE8542F) : const Color(0xFF555555))),
          ),
        ),
      );
    }
    return out;
  }

  List<Widget> _deals(MassageVm vm) {
    final List<Widget> out = [];
    for (var i = 0; i < vm.deals.length; i++) {
      final int idx = i;
      final MassageDeal deal = vm.deals[i];
      final String priceText = '¥${deal.price.toStringAsFixed(1)}';
      final String oldText = '¥${deal.old.toStringAsFixed(0)}';
      out.add(
        Container(
          padding: const EdgeInsets.only(bottom: 12),
          margin: const EdgeInsets.only(bottom: 12),
          decoration: const BoxDecoration(border: Border(bottom: BorderSide(color: Color(0xFFF1F1F1)))),
          child: Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              ClipRRect(
                borderRadius: BorderRadius.circular(8),
                child: Image.asset('assets/spa_group.jpg', width: 74, height: 74, fit: BoxFit.cover),
              ),
              const SizedBox(width: 10),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(deal.title, maxLines: 2, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 13.5, fontWeight: FontWeight.w600, color: Color(0xFF222222))),
                    const SizedBox(height: 5),
                    Row(
                      children: [
                        Container(
                          padding: const EdgeInsets.symmetric(horizontal: 4, vertical: 1),
                          decoration: BoxDecoration(color: const Color(0xFFF0F0F0), borderRadius: BorderRadius.circular(3)),
                          child: Text(deal.duration, style: const TextStyle(fontSize: 9, color: Color(0xFF666666))),
                        ),
                        const SizedBox(width: 4),
                        Container(
                          padding: const EdgeInsets.symmetric(horizontal: 4, vertical: 1),
                          decoration: BoxDecoration(color: const Color(0xFFF0F0F0), borderRadius: BorderRadius.circular(3)),
                          child: Text(deal.part, style: const TextStyle(fontSize: 9, color: Color(0xFF666666))),
                        ),
                        const Spacer(),
                        Text(deal.sold, style: const TextStyle(fontSize: 9.5, color: Color(0xFFAAAAAA))),
                      ],
                    ),
                    const SizedBox(height: 6),
                    Row(
                      crossAxisAlignment: CrossAxisAlignment.end,
                      children: [
                        const Text('神券价 ', style: TextStyle(fontSize: 9.5, color: Color(0xFFE8542F))),
                        Text(priceText, style: const TextStyle(fontSize: 17, fontWeight: FontWeight.w900, color: Color(0xFFE8542F))),
                        const SizedBox(width: 4),
                        Container(
                          padding: const EdgeInsets.symmetric(horizontal: 3, vertical: 1),
                          decoration: BoxDecoration(color: const Color(0xFFFFF0E8), borderRadius: BorderRadius.circular(3)),
                          child: Text(deal.discount, style: const TextStyle(fontSize: 8.5, color: Color(0xFFE8542F))),
                        ),
                        const SizedBox(width: 4),
                        Padding(
                          padding: const EdgeInsets.only(bottom: 3),
                          child: Text(oldText, style: const TextStyle(fontSize: 9.5, color: Color(0xFFB0B0B0), decoration: TextDecoration.lineThrough)),
                        ),
                        const Spacer(),
                        GestureDetector(
                          onTap: () => vm.buy(idx),
                          child: Container(
                            padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 6),
                            decoration: BoxDecoration(color: const Color(0xFFE8542F), borderRadius: BorderRadius.circular(14)),
                            child: const Text('抢购', style: TextStyle(fontSize: 12.5, fontWeight: FontWeight.w700, color: Colors.white)),
                          ),
                        ),
                      ],
                    ),
                  ],
                ),
              ),
            ],
          ),
        ),
      );
    }
    return out;
  }

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Container(
          color: Colors.white,
          padding: const EdgeInsets.fromLTRB(12, 12, 12, 0),
          child: Row(children: _tabs(vm)),
        ),
        Container(
          color: Colors.white,
          padding: const EdgeInsets.fromLTRB(12, 10, 12, 10),
          child: SizedBox(height: 30, child: ListView(scrollDirection: Axis.horizontal, children: _chips(vm))),
        ),
        Container(
          color: Colors.white,
          padding: const EdgeInsets.fromLTRB(12, 10, 12, 0),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                children: [
                  Expanded(
                    child: Text(vm.groupTitle, style: const TextStyle(fontSize: 15, fontWeight: FontWeight.w700, color: Color(0xFF222222))),
                  ),
                  const Icon(Icons.keyboard_arrow_up, size: 18, color: Color(0xFFE8542F)),
                ],
              ),
              const SizedBox(height: 4),
              Row(
                children: [
                  Container(
                    padding: const EdgeInsets.symmetric(horizontal: 4, vertical: 1),
                    decoration: BoxDecoration(color: const Color(0xFFF4F4F4), borderRadius: BorderRadius.circular(3)),
                    child: Text(vm.groupCount, style: const TextStyle(fontSize: 9, color: Color(0xFF666666))),
                  ),
                  const SizedBox(width: 8),
                  Expanded(child: Text(vm.groupQuote, maxLines: 1, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 10.5, color: Color(0xFF9A9A9A)))),
                ],
              ),
              const SizedBox(height: 6),
              Row(
                crossAxisAlignment: CrossAxisAlignment.end,
                children: [
                  Text(vm.groupPriceText, style: const TextStyle(fontSize: 17, fontWeight: FontWeight.w900, color: Color(0xFFE8542F))),
                  const Spacer(),
                  Text(vm.groupSold, style: const TextStyle(fontSize: 9.5, color: Color(0xFFAAAAAA))),
                ],
              ),
              const SizedBox(height: 12),
              Column(children: _deals(vm)),
            ],
          ),
        ),
      ],
    );
  }
}

/// 店铺详情底部：问小团 / 打电话 / 在线咨询。
class StoreBottomBar extends StatelessWidget {
  const StoreBottomBar({super.key, required this.vm});

  final MassageVm vm;

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: const BoxDecoration(color: Colors.white, border: Border(top: BorderSide(color: Color(0xFFEDEDED)))),
      padding: const EdgeInsets.fromLTRB(10, 8, 10, 8),
      child: SafeArea(
        top: false,
        child: Row(
          children: [
            GestureDetector(
              onTap: () => AppNavigator.toast('问小团待接入'),
              child: SizedBox(
                width: 52,
                child: Column(
                  children: [
                    Container(
                      width: 26,
                      height: 26,
                      decoration: const BoxDecoration(
                        gradient: LinearGradient(colors: [Color(0xFFFFB74D), Color(0xFF7E57C2), Color(0xFF29B6F6)]),
                        shape: BoxShape.circle,
                      ),
                      alignment: Alignment.center,
                      child: const Text('AI', style: TextStyle(fontSize: 9, fontWeight: FontWeight.w800, color: Colors.white)),
                    ),
                    const SizedBox(height: 2),
                    const Text('问小团', style: TextStyle(fontSize: 9.5, color: Color(0xFF666666))),
                  ],
                ),
              ),
            ),
            GestureDetector(
              onTap: () => AppNavigator.toast('拨打电话中…'),
              child: SizedBox(
                width: 52,
                child: Column(
                  children: [
                    const Icon(Icons.call, size: 22, color: Color(0xFF222222)),
                    const SizedBox(height: 2),
                    const Text('打电话', style: TextStyle(fontSize: 9.5, color: Color(0xFF666666))),
                  ],
                ),
              ),
            ),
            const SizedBox(width: 6),
            Expanded(
              child: GestureDetector(
                onTap: () => AppNavigator.toast('在线咨询已发起'),
                child: Container(
                  height: 42,
                  alignment: Alignment.center,
                  decoration: BoxDecoration(color: const Color(0xFF3A2318), borderRadius: BorderRadius.circular(21)),
                  child: const Text('在线咨询', style: TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: Colors.white)),
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }
}
