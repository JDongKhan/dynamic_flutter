import 'package:flutter/material.dart';

import '../../viewmodels/flash_store_vm.dart';

class ShelfSection extends StatelessWidget {
  const ShelfSection({
    super.key,required this.vm, required this.shelf});

  final FlashStoreVm vm;
  final int shelf;

  List<Widget> _grid() {
    final Map<String, dynamic> data = vm.shelves[shelf];
    final List<Map<String, dynamic>> items = data['items'];
    final int rows = (items.length + 2) ~/ 3;
    final List<Widget> out = [];
    for (var r = 0; r < rows; r++) {
      final int start = r * 3;
      if (r > 0) out.add(const SizedBox(height: 12));
      out.add(Row(crossAxisAlignment: CrossAxisAlignment.start, children: _cells(start, items)));
    }
    return out;
  }

  List<Widget> _cells(int start, List<Map<String, dynamic>> items) {
    final List<Widget> out = [];
    for (var i = start; i < start + 3; i++) {
      if (i >= items.length) break;
      if (i > start) out.add(const SizedBox(width: 8));
      final Map<String, dynamic> cell = items[i];
      final int pos = i;
      out.add(Expanded(child: ProductCell(vm: vm, data: cell, shelf: shelf, pos: pos)));
    }
    return out;
  }

  @override
  Widget build(BuildContext context) {
    final Map<String, dynamic> data = vm.shelves[shelf];
    final String title = '${data['title']}';
    return Container(
      margin: const EdgeInsets.fromLTRB(8, 8, 8, 0),
      decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(12)),
      child: Column(
        children: [
          Container(
            padding: const EdgeInsets.fromLTRB(10, 8, 10, 8),
            decoration: const BoxDecoration(
              gradient: LinearGradient(colors: [Color(0xFFFFDCE2), Color(0xFFFFF7F8)]),
              borderRadius: BorderRadius.vertical(top: Radius.circular(12)),
            ),
            child: Row(
              children: [
                Text(title, style: const TextStyle(fontSize: 15, fontWeight: FontWeight.w800, color: Color(0xFFC0392B))),
                const Spacer(),
                const Text('全部', style: TextStyle(fontSize: 11, color: Color(0xFFB5807F))),
                const Icon(Icons.chevron_right, size: 13, color: Color(0xFFB5807F)),
              ],
            ),
          ),
          Padding(
            padding: const EdgeInsets.fromLTRB(8, 10, 8, 10),
            child: Column(children: _grid()),
          ),
        ],
      ),
    );
  }
}

class ProductCell extends StatelessWidget {
  const ProductCell({
    super.key,required this.vm, required this.data, required this.shelf, required this.pos});

  final FlashStoreVm vm;
  final Map<String, dynamic> data;
  final int shelf;
  final int pos;

  @override
  Widget build(BuildContext context) {
    final String image = '${data['image']}';
    final String name = '${data['name']}';
    final num price = data['price'];
    final num old = data['old'];
    final String priceText = price.toStringAsFixed(1);
    final String oldText = old.toStringAsFixed(1);
    final String tag = '${data['tag']}';
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        ClipRRect(
          borderRadius: BorderRadius.circular(8),
          child: AspectRatio(aspectRatio: 1, child: Image.asset(image, fit: BoxFit.cover)),
        ),
        const SizedBox(height: 5),
        Text(name, maxLines: 2, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 12, fontWeight: FontWeight.w700, height: 1.2)),
        const SizedBox(height: 3),
        Row(
          children: [
            const Text('✅', style: TextStyle(fontSize: 8)),
            const SizedBox(width: 2),
            const Text('坏必赔', style: TextStyle(fontSize: 9, color: Color(0xFF8C8C8C))),
          ],
        ),
        const SizedBox(height: 2),
        Row(
          crossAxisAlignment: CrossAxisAlignment.end,
          children: [
            Text('¥', style: const TextStyle(fontSize: 9, fontWeight: FontWeight.w700, color: Color(0xFFFF3B2F))),
            Text(
              priceText,
              style: const TextStyle(fontSize: 15, fontWeight: FontWeight.w800, color: Color(0xFFFF3B2F)),
            ),
            if (tag != '')
              Container(
                margin: const EdgeInsets.only(left: 3, bottom: 2),
                padding: const EdgeInsets.symmetric(horizontal: 3, vertical: 1),
                decoration: BoxDecoration(color: const Color(0xFFE8542F), borderRadius: BorderRadius.circular(2)),
                child: Text(tag, style: const TextStyle(fontSize: 7.5, color: Colors.white)),
              ),
            const Spacer(),
            InkWell(
              onTap: () => vm.addShelf(shelf, pos),
              child: Container(
                width: 22,
                height: 22,
                decoration: const BoxDecoration(color: Color(0xFFFFD400), shape: BoxShape.circle),
                alignment: Alignment.center,
                child: const Icon(Icons.add, size: 15, color: Color(0xFF3A2D00)),
              ),
            ),
          ],
        ),
        const SizedBox(height: 2),
        Text(
          '¥$oldText',
          style: const TextStyle(fontSize: 9.5, color: Color(0xFFA6A6A6), decoration: TextDecoration.lineThrough),
        ),
      ],
    );
  }
}
