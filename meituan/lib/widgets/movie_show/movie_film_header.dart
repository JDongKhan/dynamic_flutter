import 'package:flutter/material.dart';

import '../../base/app_navigator.dart';
import '../../viewmodels/movie_show_vm.dart';

/// 影片详情头部（img/5.jpg）：返回/刷新 + 限时红包占位卡 + 海报 + 影片信息 + 想看。
class MovieFilmHeader extends StatelessWidget {
  const MovieFilmHeader({super.key, required this.vm});

  final MovieShowVm vm;

  Widget _tag(String text) {
    return Container(
      margin: const EdgeInsets.only(right: 6),
      padding: const EdgeInsets.symmetric(horizontal: 5, vertical: 1),
      decoration: BoxDecoration(color: const Color(0x33FFFFFF), borderRadius: BorderRadius.circular(3)),
      child: Text(text, style: const TextStyle(fontSize: 10, color: Color(0xFFB9C8BF))),
    );
  }

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.fromLTRB(10, 6, 10, 12),
      child: SafeArea(
        bottom: false,
        child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              InkWell(
                onTap: () => AppNavigator.back(),
                child: const Padding(
                  padding: EdgeInsets.all(2),
                  child: Icon(Icons.arrow_back_ios_new_rounded, size: 20, color: Colors.white),
                ),
              ),
              const Spacer(),
              GestureDetector(
                onTap: () => AppNavigator.toast('已刷新排期'),
                child: const Icon(Icons.refresh, size: 20, color: Colors.white),
              ),
            ],
          ),
          const SizedBox(height: 6),
          Container(
            margin: const EdgeInsets.fromLTRB(2, 0, 2, 0),
            padding: const EdgeInsets.fromLTRB(4, 10, 10, 10),
            decoration: BoxDecoration(
              color: Colors.white,
              borderRadius: BorderRadius.circular(10),
              border: Border.all(color: const Color(0xFFF06A8A), width: 3),
            ),
            child: Row(
              children: [
                Container(
                  margin: const EdgeInsets.only(right: 6),
                  padding: const EdgeInsets.symmetric(horizontal: 5, vertical: 2),
                  decoration: BoxDecoration(color: const Color(0xFFE23A5A), borderRadius: BorderRadius.circular(4)),
                  child: const Text('限时红包', style: TextStyle(fontSize: 9, color: Colors.white)),
                ),
                Container(
                  width: 34,
                  height: 34,
                  decoration: BoxDecoration(color: const Color(0xFFF0554A), borderRadius: BorderRadius.circular(8)),
                  alignment: Alignment.center,
                  child: const Text('¥', style: TextStyle(fontSize: 16, fontWeight: FontWeight.w800, color: Colors.white)),
                ),
                const SizedBox(width: 8),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(vm.redPacketTitle, style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: Color(0xFF333333))),
                      const SizedBox(height: 2),
                      Text(vm.redPacketSub, style: const TextStyle(fontSize: 10.5, color: Color(0xFF999999))),
                    ],
                  ),
                ),
              ],
            ),
          ),
          const SizedBox(height: 12),
          Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              SizedBox(
                width: 132,
                height: 196,
                child: Stack(
                  children: [
                    Positioned.fill(
                      child: ClipRRect(
                        borderRadius: BorderRadius.circular(8),
                        child: Image.asset(vm.film.poster, fit: BoxFit.cover),
                      ),
                    ),
                    Positioned.fill(
                      child: Center(
                        child: Container(
                          width: 34,
                          height: 34,
                          decoration: const BoxDecoration(color: Color(0x66000000), shape: BoxShape.circle),
                          alignment: Alignment.center,
                          child: const Icon(Icons.play_arrow_rounded, size: 20, color: Colors.white),
                        ),
                      ),
                    ),
                  ],
                ),
              ),
              const SizedBox(width: 12),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(vm.film.title, style: const TextStyle(fontSize: 21, fontWeight: FontWeight.w800, color: Colors.white)),
                    const SizedBox(height: 2),
                    Text(vm.film.en, style: const TextStyle(fontSize: 10.5, color: Color(0xFF9FB3A6), letterSpacing: 0.5)),
                    const SizedBox(height: 8),
                    Row(
                      children: [
                        _tag(vm.film.tags[0]),
                        _tag(vm.film.tags[1]),
                        _tag(vm.film.tags[2]),
                      ],
                    ),
                    const SizedBox(height: 8),
                    Text(vm.film.release, maxLines: 2, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 11, color: Color(0xFF9FB3A6), height: 1.4)),
                    const SizedBox(height: 6),
                    Row(
                      children: [
                        Text(vm.film.score, style: const TextStyle(fontSize: 17, fontWeight: FontWeight.w800, color: Color(0xFFF5B33C))),
                        const SizedBox(width: 3),
                        const Text('分', style: TextStyle(fontSize: 10, color: Color(0xFFF5B33C))),
                        const SizedBox(width: 6),
                        const Text('猫眼购票评分', style: TextStyle(fontSize: 10, color: Color(0xFF9FB3A6))),
                      ],
                    ),
                    const SizedBox(height: 10),
                    GestureDetector(
                      onTap: () => vm.wantSee(),
                      child: Container(
                        height: 32,
                        padding: const EdgeInsets.symmetric(horizontal: 4),
                        decoration: BoxDecoration(color: const Color(0x33FFFFFF), borderRadius: BorderRadius.circular(6)),
                        child: const Row(
                          mainAxisAlignment: MainAxisAlignment.center,
                          children: [
                            Icon(Icons.favorite_border, size: 14, color: Color(0xFFE8EFEA)),
                            SizedBox(width: 4),
                            Text('想看', style: TextStyle(fontSize: 12.5, color: Color(0xFFE8EFEA))),
                          ],
                        ),
                      ),
                    ),
                  ],
                ),
              ),
            ],
          ),
        ],
      ),
      ),
    );
  }
}
