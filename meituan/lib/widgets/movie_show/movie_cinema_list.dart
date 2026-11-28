import 'package:flutter/material.dart';

import '../../base/app_navigator.dart';
import '../../viewmodels/movie_show_vm.dart';

/// 影片详情下半（img/5.jpg）：日期页签 + 筛选行 + 影院排期卡。
class MovieCinemaList extends StatelessWidget {
  const MovieCinemaList({super.key, required this.vm});

  final MovieShowVm vm;

  List<Widget> _dates(MovieShowVm vm) {
    final List<Widget> out = [];
    for (var i = 0; i < vm.dates.length; i++) {
      final int idx = i;
      final String label = vm.dates[i];
      final bool on = vm.dateIndex == idx;
      out.add(
        GestureDetector(
          onTap: () => vm.pickDate(idx),
          child: Container(
            margin: const EdgeInsets.only(right: 20),
            padding: const EdgeInsets.only(bottom: 6),
            decoration: on
                ? const BoxDecoration(border: Border(bottom: BorderSide(color: Color(0xFFE23A2E), width: 2)))
                : null,
            child: Text(label, style: TextStyle(fontSize: 14, fontWeight: on ? FontWeight.w700 : FontWeight.w500, color: on ? const Color(0xFF222222) : const Color(0xFF555555))),
          ),
        ),
      );
    }
    return out;
  }

  Widget _tagChip(String text) {
    bool warm = text == '小吃' || text == '可领2元券' || text == '券包2折起';
    return Container(
      margin: const EdgeInsets.only(right: 4, bottom: 2),
      padding: const EdgeInsets.symmetric(horizontal: 4, vertical: 1),
      decoration: BoxDecoration(
        border: Border.all(color: warm ? const Color(0xFFF2C79B) : const Color(0xFFBBD3F2)),
        borderRadius: BorderRadius.circular(3),
      ),
      child: Text(text, style: TextStyle(fontSize: 9, color: warm ? const Color(0xFFB57327) : const Color(0xFF4A7DBF))),
    );
  }

  List<Widget> _tags(MovieCinema cinema) {
    final List<Widget> out = [];
    for (var i = 0; i < cinema.tags.length; i++) {
      out.add(_tagChip(cinema.tags[i]));
    }
    return out;
  }

  String _showsText(MovieCinema cinema) {
    String text = '近期场次：';
    for (var i = 0; i < cinema.shows.length; i++) {
      if (i > 0) {
        text = '$text  |  ';
      }
      text = '$text${cinema.shows[i]}';
    }
    return text;
  }

  Widget _cinema(MovieShowVm vm, int index) {
    final MovieCinema cinema = vm.cinemas[index];
    final String priceText = '¥${cinema.price.toStringAsFixed(1)}起';
    final String showsText = _showsText(cinema);
    return GestureDetector(
      onTap: () => vm.openCinema(index),
      behavior: HitTestBehavior.opaque,
      child: Container(
        padding: const EdgeInsets.fromLTRB(12, 12, 12, 12),
        decoration: const BoxDecoration(color: Colors.white, border: Border(bottom: BorderSide(color: Color(0xFFF2F2F2)))),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              children: [
                Expanded(
                  child: Text(cinema.name, maxLines: 1, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 15, fontWeight: FontWeight.w700, color: Color(0xFF222222))),
                ),
                const SizedBox(width: 8),
                Text(priceText, style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w800, color: Color(0xFFE23A2E))),
              ],
            ),
            const SizedBox(height: 5),
            Row(
              children: [
                Expanded(
                  child: Text(cinema.address, maxLines: 1, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 11, color: Color(0xFF888888))),
                ),
                const SizedBox(width: 8),
                Text(cinema.distance, style: const TextStyle(fontSize: 11, color: Color(0xFF888888))),
              ],
            ),
            const SizedBox(height: 6),
            Wrap(children: _tags(cinema)),
            const SizedBox(height: 6),
            Text(showsText, style: const TextStyle(fontSize: 11, color: Color(0xFF666666))),
          ],
        ),
      ),
    );
  }

  List<Widget> _cinemas(MovieShowVm vm) {
    final List<Widget> out = [];
    for (var i = 0; i < vm.cinemas.length; i++) {
      final int idx = i;
      out.add(_cinema(vm, idx));
    }
    return out;
  }

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: const BoxDecoration(color: Colors.white, borderRadius: BorderRadius.vertical(top: Radius.circular(14))),
      child: Column(
        children: [
          SizedBox(
            height: 52,
            child: ListView(
              scrollDirection: Axis.horizontal,
              padding: const EdgeInsets.fromLTRB(12, 12, 12, 0),
              children: _dates(vm),
            ),
          ),
          Container(
            padding: const EdgeInsets.fromLTRB(12, 4, 12, 8),
            decoration: const BoxDecoration(border: Border(bottom: BorderSide(color: Color(0xFFEDEDED)), top: BorderSide(color: Color(0xFFF4F4F4))),
            ),
            child: Row(
              children: [
                const Text('南京全城', style: TextStyle(fontSize: 12, color: Color(0xFF333333))),
                const Icon(Icons.arrow_drop_down, size: 14, color: Color(0xFF333333)),
                const SizedBox(width: 16),
                const Text('推荐排序', style: TextStyle(fontSize: 12, color: Color(0xFF333333))),
                const Icon(Icons.arrow_drop_down, size: 14, color: Color(0xFF333333)),
                const SizedBox(width: 16),
                const Text('品牌', style: TextStyle(fontSize: 12, color: Color(0xFF333333))),
                const Icon(Icons.arrow_drop_down, size: 14, color: Color(0xFF333333)),
                const SizedBox(width: 16),
                const Text('筛选', style: TextStyle(fontSize: 12, color: Color(0xFF333333))),
                const Icon(Icons.arrow_drop_down, size: 14, color: Color(0xFF333333)),
                const Spacer(),
                GestureDetector(
                  onTap: () => AppNavigator.toast('搜索影院待接入'),
                  child: const Icon(Icons.search, size: 18, color: Color(0xFF333333)),
                ),
              ],
            ),
          ),
          Column(children: _cinemas(vm)),
          const SizedBox(height: 6),
        ],
      ),
    );
  }
}
