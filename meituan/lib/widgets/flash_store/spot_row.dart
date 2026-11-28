import 'package:flutter/material.dart';

import '../../viewmodels/flash_store_vm.dart';

class SpotRow extends StatelessWidget {
  const SpotRow({
    super.key,required this.vm});

  final FlashStoreVm vm;

  List<Widget> _deals() {
    final List<Widget> out = [];
    for (var i = 0; i < vm.deals.length; i++) {
      if (i > 0) out.add(const SizedBox(width: 6));
      final Map<String, dynamic> cell = vm.deals[i];
      out.add(Expanded(child: DealCell(data: cell)));
    }
    return out;
  }

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.fromLTRB(8, 8, 8, 0),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Expanded(
            flex: 5,
            child: Container(
              padding: const EdgeInsets.fromLTRB(10, 8, 10, 8),
              decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(12)),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  const Text('天天低价', style: TextStyle(fontSize: 15, fontWeight: FontWeight.w800)),
                  const SizedBox(height: 6),
                  Row(crossAxisAlignment: CrossAxisAlignment.end, children: _deals()),
                ],
              ),
            ),
          ),
          const SizedBox(width: 8),
          Expanded(flex: 4, child: SeasonCard(vm: vm)),
        ],
      ),
    );
  }
}

class DealCell extends StatelessWidget {
  const DealCell({
    super.key,required this.data});

  final Map<String, dynamic> data;

  @override
  Widget build(BuildContext context) {
    final String image = '${data['image']}';
    final String price = '${data['price']}';
    final String old = '${data['old']}';
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        ClipRRect(
          borderRadius: BorderRadius.circular(8),
          child: Image.asset(image, width: 58, height: 58, fit: BoxFit.cover),
        ),
        const SizedBox(height: 4),
        Text.rich(
          TextSpan(children: [
            TextSpan(text: price, style: const TextStyle(fontSize: 12.5, fontWeight: FontWeight.w800, color: Color(0xFFFF3B2F))),
            TextSpan(
              text: ' $old',
              style: const TextStyle(fontSize: 9, fontWeight: FontWeight.w400, color: Color(0xFFA6A6A6), decoration: TextDecoration.lineThrough),
            ),
          ]),
        ),
      ],
    );
  }
}

class SeasonCard extends StatelessWidget {
  const SeasonCard({
    super.key,required this.vm});

  final FlashStoreVm vm;

  @override
  Widget build(BuildContext context) {
    return ClipRRect(
      borderRadius: BorderRadius.circular(12),
      child: Stack(
        children: [
          Image.asset(vm.seasonImage, width: double.infinity, height: 112, fit: BoxFit.cover),
          Positioned.fill(
            child: Container(
              padding: const EdgeInsets.fromLTRB(10, 10, 10, 8),
              decoration: const BoxDecoration(
                gradient: LinearGradient(
                  begin: Alignment.centerLeft,
                  end: Alignment.centerRight,
                  colors: [Color(0xCC8B1220), Color(0x228B1220)],
                ),
              ),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(vm.seasonTitle, style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w800, color: Colors.white)),
                  const SizedBox(height: 2),
                  Text(vm.seasonSub, style: const TextStyle(fontSize: 10, color: Color(0xFFFFE0C7))),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }
}
