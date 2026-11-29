import 'package:flutter/material.dart';

import '../../base/app_navigator.dart';
import '../../viewmodels/movie_show_vm.dart';

/// 影院详情头部（img/6.jpg）：白顶栏 + 店名/地址 + 观影套餐与领券两张卡
/// + 影片横滑条 + 选中影片信息。
class CinemaHeader extends StatelessWidget {
  const CinemaHeader({super.key, required this.vm});

  final MovieShowVm vm;

  List<Widget> _posters(MovieShowVm vm) {
    final List<Widget> out = [];
    for (var i = 0; i < vm.films.length; i++) {
      final int idx = i;
      final MovieFilm film = vm.films[i];
      final bool on = vm.filmIndex == idx;
      out.add(
        GestureDetector(
          onTap: () => vm.pickFilm(idx),
          child: Container(
            width: 104,
            margin: const EdgeInsets.only(right: 8),
            child: Column(
              children: [
                Container(
                  padding: const EdgeInsets.all(2),
                  decoration: BoxDecoration(
                    border: Border.all(color: on ? Colors.white : const Color(0x00000000), width: 2),
                    borderRadius: BorderRadius.circular(6),
                  ),
                  child: ClipRRect(
                    borderRadius: BorderRadius.circular(4),
                    child: Image.asset(film.poster, width: 96, height: 128, fit: BoxFit.cover),
                  ),
                ),
                if (on)
                  const Padding(
                    padding: EdgeInsets.only(top: 2),
                    child: Icon(Icons.arrow_drop_up, size: 14, color: Colors.white),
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
    final MovieFilm film = vm.films[vm.filmIndex];
    return Container(
      color: Colors.white,
      child: SafeArea(
        bottom: false,
        child: Column(
        children: [
          Padding(
            padding: const EdgeInsets.fromLTRB(10, 8, 10, 8),
            child: Row(
              children: [
                InkWell(
                  onTap: () => AppNavigator.back(),
                  child: const Padding(
                    padding: EdgeInsets.all(2),
                    child: Icon(Icons.arrow_back_ios_new_rounded, size: 20, color: Color(0xFFE23A2E)),
                  ),
                ),
                const SizedBox(width: 6),
                const Expanded(
                  child: Text('幸福蓝海国际影城（玄武花园…', maxLines: 1, overflow: TextOverflow.ellipsis, style: TextStyle(fontSize: 15, fontWeight: FontWeight.w700, color: Color(0xFF222222))),
                ),
                GestureDetector(
                  onTap: () => AppNavigator.toast('已收藏'),
                  child: const Icon(Icons.star_border_rounded, size: 22, color: Color(0xFFE23A2E)),
                ),
                const SizedBox(width: 10),
                GestureDetector(
                  onTap: () => AppNavigator.toast('已刷新排期'),
                  child: const Icon(Icons.refresh, size: 20, color: Color(0xFFE23A2E)),
                ),
              ],
            ),
          ),
          Padding(
            padding: const EdgeInsets.fromLTRB(14, 2, 14, 0),
            child: Row(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Row(
                        children: [
                          Expanded(
                            child: Text(vm.cinema.name, maxLines: 1, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: Color(0xFF222222))),
                          ),
                          const Icon(Icons.chevron_right, size: 16, color: Color(0xFF9A9A9A)),
                        ],
                      ),
                      const SizedBox(height: 4),
                      Text(vm.cinema.address, maxLines: 2, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 11.5, color: Color(0xFF999999), height: 1.4)),
                    ],
                  ),
                ),
                const SizedBox(width: 10),
                Container(
                  width: 44,
                  height: 44,
                  decoration: BoxDecoration(color: const Color(0xFFF2F5FB), borderRadius: BorderRadius.circular(22)),
                  alignment: Alignment.center,
                  child: const Icon(Icons.location_on, size: 22, color: Color(0xFF4A7DBF)),
                ),
              ],
            ),
          ),
          Padding(
            padding: const EdgeInsets.fromLTRB(14, 10, 14, 10),
            child: Row(
              children: [
                Expanded(
                  child: Stack(
                    clipBehavior: Clip.none,
                    children: [
                      Container(
                        margin: const EdgeInsets.only(top: 6),
                        padding: const EdgeInsets.fromLTRB(10, 10, 10, 10),
                        decoration: BoxDecoration(color: const Color(0xFFFFF4F1), borderRadius: BorderRadius.circular(8)),
                        child: Row(
                          children: [
                            Expanded(
                              child: Column(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  Text(vm.packageTitle, style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w700, color: Color(0xFFB4522B))),
                                  const SizedBox(height: 3),
                                  Text(vm.packageSub, style: const TextStyle(fontSize: 10.5, color: Color(0xFFB4522B))),
                                ],
                              ),
                            ),
                            const Icon(Icons.local_mall_outlined, size: 20, color: Color(0xFFE8A08A)),
                          ],
                        ),
                      ),
                      Positioned(
                        right: 6,
                        top: -6,
                        child: Container(
                          padding: const EdgeInsets.symmetric(horizontal: 5, vertical: 1),
                          decoration: BoxDecoration(color: const Color(0xFFE23A2E), borderRadius: BorderRadius.circular(4)),
                          child: const Text('2元券可领', style: TextStyle(fontSize: 8.5, color: Colors.white)),
                        ),
                      ),
                    ],
                  ),
                ),
                const SizedBox(width: 8),
                Expanded(
                  child: Container(
                    margin: const EdgeInsets.only(top: 6),
                    padding: const EdgeInsets.fromLTRB(10, 10, 10, 10),
                    decoration: BoxDecoration(color: const Color(0xFFF0F8F6), borderRadius: BorderRadius.circular(8)),
                    child: Row(
                      children: [
                        Expanded(
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text(vm.couponTitle, style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w700, color: Color(0xFF2E8B6E))),
                              const SizedBox(height: 3),
                              Text(vm.couponSub, style: const TextStyle(fontSize: 10.5, color: Color(0xFF2E8B6E))),
                            ],
                          ),
                        ),
                        const Icon(Icons.confirmation_number_outlined, size: 20, color: Color(0xFF8FC7B6)),
                      ],
                    ),
                  ),
                ),
              ],
            ),
          ),
          Container(
            color: const Color(0xFF1A1A1A),
            padding: const EdgeInsets.fromLTRB(10, 10, 10, 10),
            child: SizedBox(height: 138, child: ListView(scrollDirection: Axis.horizontal, children: _posters(vm))),
          ),
          Container(
            color: Colors.white,
            padding: const EdgeInsets.fromLTRB(12, 12, 12, 10),
            child: Column(
              children: [
                Row(
                  mainAxisAlignment: MainAxisAlignment.center,
                  crossAxisAlignment: CrossAxisAlignment.end,
                  children: [
                    Text(film.title, style: const TextStyle(fontSize: 17, fontWeight: FontWeight.w700, color: Color(0xFF222222))),
                    const SizedBox(width: 6),
                    Text(film.score, style: const TextStyle(fontSize: 15, fontWeight: FontWeight.w800, color: Color(0xFFF5A22B))),
                    const SizedBox(width: 2),
                    const Text('电影评分', style: TextStyle(fontSize: 10, color: Color(0xFFF5A22B))),
                  ],
                ),
                const SizedBox(height: 4),
                Text(
                  '140分钟 | ${film.tags[0]} | ${film.stars}',
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: const TextStyle(fontSize: 11, color: Color(0xFF999999)),
                ),
              ],
            ),
          ),
        ],
      ),
      ),
    );
  }
}
