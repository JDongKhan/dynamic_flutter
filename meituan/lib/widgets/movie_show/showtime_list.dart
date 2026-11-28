import 'package:flutter/material.dart';

import '../../base/app_navigator.dart';
import '../../viewmodels/movie_show_vm.dart';

/// 影院详情下半（img/6.jpg）：日期页签 + 活动 / 领券行 + 场次列表（购票）。
class ShowtimeList extends StatelessWidget {
  const ShowtimeList({super.key, required this.vm});

  final MovieShowVm vm;

  List<Widget> _dates(MovieShowVm vm) {
    final List<Widget> out = [];
    final List<String> labels = const ['今天11月28日', '明天11月29日', '后天11月30日'];
    for (var i = 0; i < labels.length; i++) {
      final int idx = i;
      final String label = labels[i];
      final bool on = vm.dateIndex == idx;
      out.add(
        GestureDetector(
          onTap: () => vm.pickDate(idx),
          child: Container(
            margin: const EdgeInsets.only(right: 24),
            padding: const EdgeInsets.only(bottom: 6),
            decoration: on
                ? const BoxDecoration(border: Border(bottom: BorderSide(color: Color(0xFFE23A2E), width: 2)))
                : null,
            child: Text(label, style: TextStyle(fontSize: 14, fontWeight: on ? FontWeight.w700 : FontWeight.w500, color: on ? const Color(0xFFE23A2E) : const Color(0xFF555555))),
          ),
        ),
      );
    }
    return out;
  }

  List<Widget> _shows(MovieShowVm vm) {
    final List<Widget> out = [];
    for (var i = 0; i < vm.showTimes.length; i++) {
      final int idx = i;
      final ShowTime show = vm.showTimes[i];
      final String priceText = '¥${show.price.toStringAsFixed(1)}起';
      out.add(
        Container(
          padding: const EdgeInsets.fromLTRB(12, 14, 12, 14),
          decoration: const BoxDecoration(border: Border(bottom: BorderSide(color: Color(0xFFF4F4F4)))),
          child: Row(
            children: [
              SizedBox(
                width: 96,
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(show.time, style: const TextStyle(fontSize: 22, fontWeight: FontWeight.w600, color: Color(0xFF222222))),
                    const SizedBox(height: 2),
                    Text(show.end, style: const TextStyle(fontSize: 11, color: Color(0xFF999999))),
                  ],
                ),
              ),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(show.lang, style: const TextStyle(fontSize: 14, color: Color(0xFF222222))),
                    const SizedBox(height: 2),
                    Text(show.hall, style: const TextStyle(fontSize: 11, color: Color(0xFF999999))),
                  ],
                ),
              ),
              Column(
                crossAxisAlignment: CrossAxisAlignment.end,
                children: [
                  Text(priceText, style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w600, color: Color(0xFFE23A2E))),
                  const SizedBox(height: 6),
                  GestureDetector(
                    onTap: () => vm.buyShow(idx),
                    child: Container(
                      padding: const EdgeInsets.symmetric(horizontal: 18, vertical: 5),
                      decoration: BoxDecoration(border: Border.all(color: const Color(0xFFE23A2E)), borderRadius: BorderRadius.circular(14)),
                      child: const Text('购票', style: TextStyle(fontSize: 12.5, color: Color(0xFFE23A2E))),
                    ),
                  ),
                ],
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
      children: [
        Container(
          color: Colors.white,
          padding: const EdgeInsets.fromLTRB(12, 10, 12, 0),
          child: Row(children: _dates(vm)),
        ),
        Container(
          color: Colors.white,
          padding: const EdgeInsets.fromLTRB(12, 10, 12, 10),
          child: Column(
            children: [
              Row(
                children: [
                  Container(
                    padding: const EdgeInsets.symmetric(horizontal: 5, vertical: 2),
                    decoration: BoxDecoration(color: const Color(0xFFBBD3F2), borderRadius: BorderRadius.circular(3)),
                    child: const Text('活动', style: TextStyle(fontSize: 9.5, color: Color(0xFF2F5FA0))),
                  ),
                  const SizedBox(width: 8),
                  Expanded(child: Text(vm.activityText, maxLines: 1, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 11.5, color: Color(0xFF666666))),
                  ),
                  Text(vm.activityMore, style: const TextStyle(fontSize: 11, color: Color(0xFF999999))),
                  const Icon(Icons.chevron_right, size: 12, color: Color(0xFF999999)),
                ],
              ),
              const SizedBox(height: 10),
              Row(
                children: [
                  Container(
                    padding: const EdgeInsets.symmetric(horizontal: 5, vertical: 2),
                    decoration: BoxDecoration(color: const Color(0xFFF7D7CF), borderRadius: BorderRadius.circular(3)),
                    child: const Text('领券', style: TextStyle(fontSize: 9.5, color: Color(0xFFB4522B))),
                  ),
                  const SizedBox(width: 8),
                  const Expanded(child: Text('限时领券，即领即用，买票更优惠', maxLines: 1, overflow: TextOverflow.ellipsis, style: TextStyle(fontSize: 11.5, color: Color(0xFFE23A2E))),
                  ),
                  Text(vm.couponCount, style: const TextStyle(fontSize: 11, color: Color(0xFF999999))),
                  const Icon(Icons.chevron_right, size: 12, color: Color(0xFF999999)),
                ],
              ),
            ],
          ),
        ),
        Container(color: Colors.white, child: Column(children: _shows(vm))),
        const SizedBox(height: 6),
        Padding(
          padding: const EdgeInsets.only(bottom: 10),
          child: GestureDetector(
            onTap: () => AppNavigator.toast('已展开更多场次'),
            child: const Text('查看更多场次', style: TextStyle(fontSize: 11.5, color: Color(0xFF999999))),
          ),
        ),
      ],
    );
  }
}
