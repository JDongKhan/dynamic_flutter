import 'package:flutter/material.dart';

import '../../viewmodels/flash_store_vm.dart';

class ShopTabs extends StatelessWidget {
  const ShopTabs({
    super.key,required this.vm});

  final FlashStoreVm vm;

  List<Widget> _cells() {
    final List<Widget> out = [];
    for (var i = 0; i < vm.tabs.length; i++) {
      final int pos = i;
      final bool active = pos == vm.tabIndex;
      final String label = vm.tabs[pos];
      out.add(
        Padding(
          padding: const EdgeInsets.only(right: 18),
          child: InkWell(
            onTap: () => vm.pickTab(pos),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  label,
                  style: TextStyle(
                    fontSize: 16,
                    fontWeight: active ? FontWeight.w800 : FontWeight.w400,
                    color: active ? const Color(0xFF111111) : const Color(0xFF7A7A7A),
                  ),
                ),
                const SizedBox(height: 3),
                Container(
                  width: 16,
                  height: 3,
                  decoration: BoxDecoration(
                    color: active ? const Color(0xFFFFD400) : const Color(0x00000000),
                    borderRadius: BorderRadius.circular(2),
                  ),
                ),
              ],
            ),
          ),
        ),
      );
    }
    return out;
  }

  @override
  Widget build(BuildContext context) {
    return Container(
      color: Colors.white,
      padding: const EdgeInsets.fromLTRB(12, 10, 12, 2),
      child: Row(children: _cells()),
    );
  }
}

class CatGrid extends StatelessWidget {
  const CatGrid({
    super.key,required this.items});

  final List<Map<String, dynamic>> items;

  List<Widget> _row(int start) {
    final List<Widget> out = [];
    for (var i = start; i < start + 5; i++) {
      if (i >= items.length) break;
      final Map<String, dynamic> cell = items[i];
      out.add(Expanded(child: CatCell(data: cell)));
    }
    return out;
  }

  @override
  Widget build(BuildContext context) {
    return Container(
      color: Colors.white,
      padding: const EdgeInsets.fromLTRB(6, 10, 6, 8),
      child: Column(
        children: [
          Row(crossAxisAlignment: CrossAxisAlignment.start, children: _row(0)),
          const SizedBox(height: 10),
          Row(crossAxisAlignment: CrossAxisAlignment.start, children: _row(5)),
          const SizedBox(height: 6),
          Row(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              Container(
                width: 14,
                height: 3,
                decoration: BoxDecoration(color: const Color(0xFFFFD400), borderRadius: BorderRadius.circular(2)),
              ),
              const SizedBox(width: 4),
              Container(
                width: 8,
                height: 3,
                decoration: BoxDecoration(color: const Color(0xFFE3E3E3), borderRadius: BorderRadius.circular(2)),
              ),
            ],
          ),
        ],
      ),
    );
  }
}

class CatCell extends StatelessWidget {
  const CatCell({
    super.key,required this.data});

  final Map<String, dynamic> data;

  @override
  Widget build(BuildContext context) {
    final String emoji = '${data['emoji']}';
    final String label = '${data['label']}';
    final dynamic color = data['color'];
    final Color bg = Color(color);
    return Column(
      children: [
        Container(
          width: 54,
          height: 54,
          decoration: BoxDecoration(color: bg, shape: BoxShape.circle),
          alignment: Alignment.center,
          child: Text(emoji, style: const TextStyle(fontSize: 26)),
        ),
        const SizedBox(height: 5),
        Text(
          label,
          maxLines: 1,
          overflow: TextOverflow.ellipsis,
          style: const TextStyle(fontSize: 10.5, color: Color(0xFF333333)),
        ),
      ],
    );
  }
}

class ShopBanner extends StatelessWidget {
  const ShopBanner({
    super.key,required this.vm});

  final FlashStoreVm vm;

  @override
  Widget build(BuildContext context) {
    return Container(
      height: 108,
      margin: const EdgeInsets.fromLTRB(8, 8, 8, 0),
      decoration: BoxDecoration(borderRadius: BorderRadius.circular(12), color: Colors.white),
      child: ClipRRect(
        borderRadius: BorderRadius.circular(12),
        child: Row(
          children: [
            Expanded(
              child: Container(
                padding: const EdgeInsets.fromLTRB(12, 10, 6, 10),
                decoration: const BoxDecoration(
                  gradient: LinearGradient(colors: [Color(0xFFE8F2FF), Color(0xFFF7FBFF)], begin: Alignment.topLeft, end: Alignment.bottomRight),
                ),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: [
                    Row(
                      children: [
                        Container(
                          padding: const EdgeInsets.symmetric(horizontal: 4, vertical: 1),
                          decoration: BoxDecoration(color: const Color(0xFFFFD400), borderRadius: BorderRadius.circular(3)),
                          child: const Text('美团', style: TextStyle(fontSize: 8, fontWeight: FontWeight.w700, color: Color(0xFF4A3700))),
                        ),
                        const SizedBox(width: 4),
                        Container(
                          padding: const EdgeInsets.symmetric(horizontal: 4, vertical: 1),
                          decoration: BoxDecoration(color: const Color(0xFF2FB344), borderRadius: BorderRadius.circular(3)),
                          child: const Text('小象超市', style: TextStyle(fontSize: 8, fontWeight: FontWeight.w700, color: Colors.white)),
                        ),
                      ],
                    ),
                    const SizedBox(height: 5),
                    Text(vm.bannerTitle, style: const TextStyle(fontSize: 17, fontWeight: FontWeight.w800, color: Color(0xFF1B4E8C))),
                    const SizedBox(height: 2),
                    Text(vm.bannerSub, style: const TextStyle(fontSize: 10, color: Color(0xFF5A7FA8))),
                    const SizedBox(height: 6),
                    Container(
                      padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
                      decoration: BoxDecoration(color: const Color(0xFF2FB344), borderRadius: BorderRadius.circular(10)),
                      child: const Text('立即抢购 ›', style: TextStyle(fontSize: 9.5, fontWeight: FontWeight.w600, color: Colors.white)),
                    ),
                  ],
                ),
              ),
            ),
            SizedBox(
              width: 150,
              child: Image.asset(vm.bannerImage, height: 108, fit: BoxFit.cover),
            ),
          ],
        ),
      ),
    );
  }
}
