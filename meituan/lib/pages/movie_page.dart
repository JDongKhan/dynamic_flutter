import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';

import '../base/app_navigator.dart';
import '../widgets/mp_ui.dart';

/// 电影演出场景页（同一份代码同时产出原生与 JS 版本）。
@PatchEntry()
class MoviePage extends StatelessWidget {
  const MoviePage({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: MpColors.bg,
      body: Column(
        children: [
          const _MovieHeader(),
          Expanded(
            child: ListView(
              padding: const EdgeInsets.only(bottom: 10),
              children: const [
                _MovieCats(),
                _MovieDuo(),
                _SectionTitle(title: '热门电影演出', more: '查看全部'),
                _PosterGrid(
                  posters: [
                    _PosterData(image: 'assets/poster1.jpg', tag: 'IMAX 2D', title: '饥饿游戏: 鸣…', rating: '暂无评分'),
                    _PosterData(image: 'assets/poster2.jpg', tag: '中国巨幕', title: '神探之痕迹', rating: '猫眼评分 9.6'),
                    _PosterData(image: 'assets/poster3.jpg', tag: 'IMAX 2D', title: '生化危机：终…', rating: '暂无评分'),
                    _PosterData(image: 'assets/poster4.jpg', tag: 'CINITY', title: '什么夫妇', rating: '猫眼评分 9.1'),
                  ],
                ),
                _SectionTitle(title: '待映电影', more: '即将上映 · 全部124部'),
                _WaitingRow(),
                SizedBox(height: 8),
              ],
            ),
          ),
          const MpSubNav(items: ['🎬|首页', '📽️|电影/影院', '🎤|演出', '🙂|我的'], active: 0),
        ],
      ),
    );
  }
}

class _MovieHeader extends StatelessWidget {
  const _MovieHeader();

  @override
  Widget build(BuildContext context) {
    return Container(
      color: const Color(0xFFFFFFFF),
      child: SafeArea(
        bottom: false,
        child: Column(
          children: [
            Padding(
              padding: const EdgeInsets.fromLTRB(4, 4, 12, 0),
              child: Row(
                children: [
                  IconButton(
                    onPressed: () => AppNavigator.back(),
                    icon: const Icon(Icons.chevron_left_rounded, size: 28, color: Color(0xFF111111)),
                  ),
                  Expanded(
                    child: Container(
                      height: 36,
                      padding: const EdgeInsets.symmetric(horizontal: 12),
                      decoration: BoxDecoration(color: const Color(0xFFF5F5F5), borderRadius: BorderRadius.circular(18)),
                      child: Row(
                        children: [
                          const Text('🔍', style: TextStyle(fontSize: 13)),
                          const SizedBox(width: 6),
                          const Text('跨年演唱会', style: TextStyle(fontSize: 13, color: Color(0xFF999999))),
                          const SizedBox(width: 6),
                          Container(
                            padding: const EdgeInsets.symmetric(horizontal: 4, vertical: 1),
                            decoration: BoxDecoration(color: const Color(0xFFFF3B2F), borderRadius: BorderRadius.circular(4)),
                            child: const Text('HOT', style: TextStyle(fontSize: 8, color: Colors.white)),
                          ),
                        ],
                      ),
                    ),
                  ),
                  const SizedBox(width: 10),
                  const Icon(Icons.location_on, size: 17, color: Color(0xFF444444)),
                ],
              ),
            ),
            Padding(
              padding: const EdgeInsets.fromLTRB(12, 8, 12, 10),
              child: ClipRRect(
                borderRadius: BorderRadius.circular(10),
                child: Image.asset('assets/movie_banner.jpg', width: double.infinity, height: 108, fit: BoxFit.cover),
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class _MovieCats extends StatelessWidget {
  const _MovieCats();

  @override
  Widget build(BuildContext context) {
    return MpSection(
      margin: const EdgeInsets.fromLTRB(8, 8, 8, 0),
      padding: const EdgeInsets.symmetric(horizontal: 4, vertical: 12),
      child: const Row(
        children: [
          Expanded(child: _MovieCat(emoji: '🎬', label: '电影/影院', c1: Color(0xFFFFD9A8), c2: Color(0xFFFFB560))),
          Expanded(child: _MovieCat(emoji: '🎤', label: '演唱会', c1: Color(0xFFFFC2D2), c2: Color(0xFFFF8FAE))),
          Expanded(child: _MovieCat(emoji: '🎭', label: '演出', c1: Color(0xFFD6C6FF), c2: Color(0xFFB096FF))),
          Expanded(child: _MovieCat(emoji: '🎙️', label: '喜剧脱口秀', c1: Color(0xFFFFB9C9), c2: Color(0xFFFF7C9C))),
          Expanded(child: _MovieCat(emoji: '🖼️', label: '休闲展览', c1: Color(0xFFC9C0FF), c2: Color(0xFF8E7DFF))),
          Expanded(child: _MovieCat(emoji: '🎪', label: '爆款', c1: Color(0xFFFFC8B0), c2: Color(0xFFFF8F66))),
        ],
      ),
    );
  }
}

class _MovieCat extends StatelessWidget {
  const _MovieCat({required this.emoji, required this.label, required this.c1, required this.c2});

  final String emoji;
  final String label;
  final Color c1;
  final Color c2;

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        Container(
          width: 40,
          height: 40,
          decoration: BoxDecoration(
            gradient: LinearGradient(begin: Alignment.topLeft, end: Alignment.bottomRight, colors: [c1, c2]),
            shape: BoxShape.circle,
          ),
          alignment: Alignment.center,
          child: Text(emoji, style: const TextStyle(fontSize: 19)),
        ),
        const SizedBox(height: 5),
        Text(label, maxLines: 1, style: const TextStyle(fontSize: 9, color: Color(0xFF444444))),
      ],
    );
  }
}

class _MovieDuo extends StatelessWidget {
  const _MovieDuo();

  @override
  Widget build(BuildContext context) {
    return const Padding(
      padding: EdgeInsets.fromLTRB(8, 8, 8, 0),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Expanded(
            child: _DuoCard(
              title: '🎫 抢票播报站',
              more: '薛之谦杭州',
              image: 'assets/poster3.jpg',
              name: '2026 欧阳娜娜「Playli…',
              tip: '正在热抢 ⚡',
            ),
          ),
          SizedBox(width: 8),
          Expanded(
            child: _DuoCard(
              title: '🛍️ 爆款周边',
              more: 'MmmGoods',
              image: 'assets/poster1.jpg',
              name: '复仇者联盟 5 新品热卖',
              tip: '官方正版 🎁',
            ),
          ),
        ],
      ),
    );
  }
}

class _DuoCard extends StatelessWidget {
  const _DuoCard({required this.title, required this.more, required this.image, required this.name, required this.tip});

  final String title;
  final String more;
  final String image;
  final String name;
  final String tip;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(10),
      decoration: BoxDecoration(color: const Color(0xFFFFFFFF), borderRadius: BorderRadius.circular(12)),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Text(title, style: const TextStyle(fontSize: 12, fontWeight: FontWeight.w700)),
              const Spacer(),
              Text(more, style: const TextStyle(fontSize: 9, color: Color(0xFF999999))),
            ],
          ),
          const SizedBox(height: 8),
          Row(
            children: [
              MpThumb(image: image, width: 34, height: 34, radius: 6),
              const SizedBox(width: 7),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(name, maxLines: 2, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 10.5, height: 1.25)),
                    const SizedBox(height: 3),
                    Text(tip, style: const TextStyle(fontSize: 9, color: Color(0xFFFF4B2B))),
                  ],
                ),
              ),
            ],
          ),
        ],
      ),
    );
  }
}

class _SectionTitle extends StatelessWidget {
  const _SectionTitle({required this.title, required this.more});

  final String title;
  final String more;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.fromLTRB(12, 14, 12, 8),
      child: Row(
        children: [
          Text(title, style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700)),
          const Spacer(),
          Text(more, style: const TextStyle(fontSize: 9.5, color: Color(0xFF999999))),
          const Icon(Icons.chevron_right, size: 13, color: Color(0xFF999999)),
        ],
      ),
    );
  }
}

class _PosterData {
  const _PosterData({required this.image, required this.tag, required this.title, required this.rating});

  final String image;
  final String tag;
  final String title;
  final String rating;
}

class _PosterGrid extends StatelessWidget {
  const _PosterGrid({required this.posters});

  final List<_PosterData> posters;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 10),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          for (var i = 0; i < posters.length; i++) ...[
            if (i > 0) const SizedBox(width: 8),
            Expanded(child: _PosterItem(data: posters[i])),
          ],
        ],
      ),
    );
  }
}

class _PosterItem extends StatelessWidget {
  const _PosterItem({required this.data});

  final _PosterData data;

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        ClipRRect(
          borderRadius: BorderRadius.circular(8),
          child: Stack(
            children: [
              AspectRatio(aspectRatio: 0.72, child: Image.asset(data.image, fit: BoxFit.cover)),
              Positioned(
                left: 4,
                top: 4,
                child: Container(
                  padding: const EdgeInsets.symmetric(horizontal: 3, vertical: 1),
                  decoration: BoxDecoration(color: const Color(0xAA000000), borderRadius: BorderRadius.circular(3)),
                  child: Text(data.tag, style: const TextStyle(fontSize: 7, color: Colors.white)),
                ),
              ),
            ],
          ),
        ),
        const SizedBox(height: 5),
        Text(data.title, maxLines: 1, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 10, fontWeight: FontWeight.w600)),
        const SizedBox(height: 2),
        Text(data.rating, maxLines: 1, style: const TextStyle(fontSize: 8.5, color: Color(0xFF999999))),
        const SizedBox(height: 4),
        Container(
          padding: const EdgeInsets.symmetric(vertical: 3),
          alignment: Alignment.center,
          decoration: BoxDecoration(color: MpColors.yellow, borderRadius: BorderRadius.circular(9)),
          child: const Text('购票', style: TextStyle(fontSize: 9, fontWeight: FontWeight.w600, color: Color(0xFF3A2D00))),
        ),
      ],
    );
  }
}

class _WaitingRow extends StatelessWidget {
  const _WaitingRow();

  @override
  Widget build(BuildContext context) {
    return const Padding(
      padding: EdgeInsets.symmetric(horizontal: 10),
      child: Row(
        children: [
          Expanded(child: _WaitingPoster(image: 'assets/poster3.jpg', count: '86.1万想看')),
          SizedBox(width: 8),
          Expanded(child: _WaitingPoster(image: 'assets/poster1.jpg', count: '1.2万想看')),
          SizedBox(width: 8),
          Expanded(child: _WaitingPoster(image: 'assets/poster4.jpg', count: '3.5万想看')),
          SizedBox(width: 8),
          Expanded(child: _WaitingPoster(image: 'assets/poster2.jpg', count: '613想看')),
        ],
      ),
    );
  }
}

class _WaitingPoster extends StatelessWidget {
  const _WaitingPoster({required this.image, required this.count});

  final String image;
  final String count;

  @override
  Widget build(BuildContext context) {
    return ClipRRect(
      borderRadius: BorderRadius.circular(8),
      child: Stack(
        children: [
          AspectRatio(aspectRatio: 0.72, child: Image.asset(image, fit: BoxFit.cover)),
          Positioned(
            left: 4,
            right: 4,
            bottom: 4,
            child: Container(
              padding: const EdgeInsets.symmetric(vertical: 2),
              alignment: Alignment.center,
              decoration: BoxDecoration(color: const Color(0xAA000000), borderRadius: BorderRadius.circular(4)),
              child: Text(count, style: const TextStyle(fontSize: 7.5, color: Colors.white)),
            ),
          ),
        ],
      ),
    );
  }
}
