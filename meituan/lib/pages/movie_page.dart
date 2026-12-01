import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../base/app_navigator.dart';
import '../viewmodels/movie_show_vm.dart';
import '../viewmodels/movie_vm.dart';
import '../widgets/mp_ui.dart';

/// 电影演出场景页（同一份代码同时产出原生与 JS 版本）。
///
/// **MVVM**：页面数据由 [MovieVm] 提供，页面只是 View。
@PatchEntry()
class MoviePage extends StatelessWidget {
  const MoviePage({super.key});

  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider<MovieVm>(
      create: (_) => MovieVm(),
      child: const _MovieView(),
    );
  }
}

class _MovieView extends StatelessWidget {
  const _MovieView();

  /// 页面滚动列表：分类 / 双卡 / 海报 / 待映海报。
  List<Widget> _children(MovieVm vm) {
    final List<Widget> out = [];
    out.add(_MovieCats(items: vm.cats));
    out.add(_MovieDuo(items: vm.duos));
    out.add(const _SectionTitle(title: '热门电影演出', more: '查看全部'));
    out.add(_PosterGrid(posters: vm.posters));
    out.add(const _SectionTitle(title: '待映电影', more: '即将上映 · 全部124部'));
    out.add(_WaitingRow(items: vm.waiting));
    out.add(const SizedBox(height: 8));
    return out;
  }

  @override
  Widget build(BuildContext context) {
    final vm = context.watch<MovieVm>();
    return Scaffold(
      backgroundColor: MpColors.bg,
      body: Column(
        children: [
          const _MovieHeader(),
          Expanded(
            child: ListView(
              padding: const EdgeInsets.only(bottom: 10),
              children: _children(vm),
            ),
          ),
          const MpSubNav(
            items: ['🎬|首页', '📽️|电影/影院', '🎤|演出', '🙂|我的'],
            active: 0,
            // 演出共用分类页（`/movie/shows?cat=shows`）
            targets: ['/movie', '/movie', '/movie/shows?cat=shows', '/mine'],
          ),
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
  const _MovieCats({required this.items});

  final List<Map<String, dynamic>> items;

  /// 六个分类入口等宽排列。
  List<Widget> _cells() {
    final List<Widget> out = [];
    for (var i = 0; i < items.length; i++) {
      final Map<String, dynamic> cell129 = items[i];
      out.add(Expanded(child: _MovieCat(data: cell129)));
    }
    return out;
  }

  @override
  Widget build(BuildContext context) {
    return MpSection(
      margin: const EdgeInsets.fromLTRB(8, 8, 8, 0),
      padding: const EdgeInsets.symmetric(horizontal: 4, vertical: 12),
      child: Row(children: _cells()),
    );
  }
}

class _MovieCat extends StatelessWidget {
  const _MovieCat({required this.data});

  final Map<String, dynamic> data;

  @override
  Widget build(BuildContext context) {
    final dynamic c1Value = data['c1'];
    final dynamic c2Value = data['c2'];
    final Color c1 = Color(c1Value);
    final Color c2 = Color(c2Value);
    final String emoji = '${data['emoji']}';
    final String label = '${data['label']}';
    return Column(
      children: [
        Container(
          width: 40,
          height: 40,
          decoration: BoxDecoration(
            gradient: LinearGradient(
              begin: Alignment.topLeft,
              end: Alignment.bottomRight,
              colors: [c1, c2],
            ),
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
  const _MovieDuo({required this.items});

  final List<Map<String, dynamic>> items;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.fromLTRB(8, 8, 8, 0),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Expanded(child: _DuoCard(data: items[0])),
          const SizedBox(width: 8),
          Expanded(child: _DuoCard(data: items[1])),
        ],
      ),
    );
  }
}

class _DuoCard extends StatelessWidget {
  const _DuoCard({required this.data});

  final Map<String, dynamic> data;

  @override
  Widget build(BuildContext context) {
    final String title = '${data['title']}';
    final String more = '${data['more']}';
    final String image = '${data['image']}';
    final String name = '${data['name']}';
    final String tip = '${data['tip']}';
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

class _PosterGrid extends StatelessWidget {
  const _PosterGrid({required this.posters});

  final List<Map<String, dynamic>> posters;

  /// 海报等宽排列，海报之间留 8 的间距（数量由数据决定，横向滚动）。
  List<Widget> _cells() {
    final List<Widget> out = [];
    for (var i = 0; i < posters.length; i++) {
      if (i > 0) out.add(const SizedBox(width: 8));
      final Map<String, dynamic> cell281 = posters[i];
      final int idx = i;
      out.add(SizedBox(
        width: 92,
        child: _PosterItem(data: cell281, index: idx),
      ));
    }
    return out;
  }

  @override
  Widget build(BuildContext context) {
    return SingleChildScrollView(
      scrollDirection: Axis.horizontal,
      padding: const EdgeInsets.symmetric(horizontal: 10),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: _cells(),
      ),
    );
  }
}

class _PosterItem extends StatelessWidget {
  const _PosterItem({required this.data, required this.index});

  final Map<String, dynamic> data;
  final int index;

  @override
  Widget build(BuildContext context) {
    final String image = '${data['image']}';
    final String tag = '${data['tag']}';
    final String title = '${data['title']}';
    final String rating = '${data['rating']}';
    return GestureDetector(
      onTap: () => MovieShowStore.vm.openDetail(index),
      child: Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        ClipRRect(
          borderRadius: BorderRadius.circular(8),
          child: Stack(
            children: [
              AspectRatio(aspectRatio: 0.72, child: Image.asset(image, fit: BoxFit.cover)),
              Positioned(
                left: 4,
                top: 4,
                child: Container(
                  padding: const EdgeInsets.symmetric(horizontal: 3, vertical: 1),
                  decoration: BoxDecoration(color: const Color(0xAA000000), borderRadius: BorderRadius.circular(3)),
                  child: Text(tag, style: const TextStyle(fontSize: 7, color: Colors.white)),
                ),
              ),
            ],
          ),
        ),
        const SizedBox(height: 5),
        Text(title, maxLines: 1, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 10, fontWeight: FontWeight.w600)),
        const SizedBox(height: 2),
        Text(rating, maxLines: 1, style: const TextStyle(fontSize: 8.5, color: Color(0xFF999999))),
        const SizedBox(height: 4),
        Container(
          padding: const EdgeInsets.symmetric(vertical: 3),
          alignment: Alignment.center,
          decoration: BoxDecoration(color: MpColors.yellow, borderRadius: BorderRadius.circular(9)),
          child: const Text('购票', style: TextStyle(fontSize: 9, fontWeight: FontWeight.w600, color: Color(0xFF3A2D00))),
        ),
      ],
      ),
    );
  }
}

class _WaitingRow extends StatelessWidget {
  const _WaitingRow({required this.items});

  final List<Map<String, dynamic>> items;

  /// 待映海报等宽排列，海报之间留 8 的间距（数量由数据决定，横向滚动）。
  List<Widget> _cells() {
    final List<Widget> out = [];
    for (var i = 0; i < items.length; i++) {
      if (i > 0) out.add(const SizedBox(width: 8));
      final Map<String, dynamic> cell355 = items[i];
      out.add(SizedBox(
        width: 92,
        child: _WaitingPoster(data: cell355),
      ));
    }
    return out;
  }

  @override
  Widget build(BuildContext context) {
    return SingleChildScrollView(
      scrollDirection: Axis.horizontal,
      padding: const EdgeInsets.symmetric(horizontal: 10),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: _cells(),
      ),
    );
  }
}

class _WaitingPoster extends StatelessWidget {
  const _WaitingPoster({required this.data});

  final Map<String, dynamic> data;

  @override
  Widget build(BuildContext context) {
    final String image = '${data['image']}';
    final String count = '${data['count']}';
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
