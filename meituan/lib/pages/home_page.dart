import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../base/app_navigator.dart';
import '../viewmodels/goods_vm.dart';
import '../viewmodels/home_vm.dart';

/// 首页（主 Tab）：楼层式布局。
///
/// **MVVM**：页面只是 View，数据与交互都在 [HomeVm]（`ChangeNotifierProvider`
/// 注入），由 `context.watch` 订阅；这里不再持有任何业务状态。
///
/// - 整体滚动用 [CustomScrollView] + sliver 楼层；
/// - 每个楼层独立接口：地址 / 宫格 / 楼层 / 信息流分别来自 `assets/api/home/*.json`；
/// - 宫格支持左右翻页（[PageView]，2 页 × 15 项）；
/// - 收货地址弹层是独立的 JS 页面（路由打开），原生与 JS 版本共用。
@PatchEntry()
class HomePage extends StatelessWidget {
  const HomePage({super.key});

  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider<HomeVm>(
      create: (_) => HomeVm()..load(),
      child: const _HomeView(),
    );
  }
}

class _HomeView extends StatelessWidget {
  const _HomeView();

  /// 推荐流卡片：外层的点击统一进商品详情（`/goods`）。
  Widget _feedCard(dynamic item) {
    final type = item['type'];
    final String title = '${item['title']}';
    final String image = '${item['image']}';
    final dynamic tagRaw = item['tag'];
    final String tag = '${tagRaw ?? '团购'}';
    final dynamic descRaw = item['desc'];
    final dynamic subRaw = item['subtitle'];
    String desc = '';
    if (descRaw != null) {
      desc = '$descRaw';
    } else if (subRaw != null) {
      desc = '$subRaw';
    } else {
      desc = '${item['audience']}';
    }
    final dynamic priceRaw = item['price'];
    final num price = priceRaw ?? 0;
    Widget card;
    if (type == 'live') {
      card = _LiveCard(data: item);
    } else if (type == 'food') {
      card = _FoodCard(data: item);
    } else {
      card = _CutCard(data: item);
    }
    return InkWell(
      onTap: () => GoodsStore.vm.open(title, image, tag, desc, '', price),
      child: card,
    );
  }

  /// 楼层卡：有 `route` 就跳对应落地页（小象超市 / 宝记烧烤 / 神券节），
  /// 没有 route 的（纯商品活动），选中商品后进商品详情。
  Widget _floorCard(dynamic floor) {
    final String type = '${floor['type']}';
    final dynamic routeRaw = floor['route'];
    final String route = routeRaw == null ? '' : '$routeRaw';
    if (type == 'elephant' || route != '') {
      final String target = route == '' ? '/market' : route;
      return InkWell(
        onTap: () => AppNavigator.openPage(target),
        child: _Floor(data: floor),
      );
    }
    final String title = '${floor['title']}';
    final String image = '${floor['image']}';
    final dynamic tagRaw = floor['tag'];
    final String tag = '${tagRaw ?? '活动'}';
    final dynamic subRaw = floor['subtitle'];
    final String desc = subRaw == null ? '' : '$subRaw';
    return InkWell(
      onTap: () {
        GoodsStore.vm.select(title, image, tag, desc, '', 0);
        AppNavigator.openPage('/goods');
      },
      child: _Floor(data: floor),
    );
  }

  @override
  Widget build(BuildContext context) {
    final vm = context.watch<HomeVm>();
    if (!vm.ready) {
      return Scaffold(
        backgroundColor: const Color(0xFFF5F5F5),
        body: Center(
          child: vm.failed
              ? InkWell(
                  onTap: () => vm.load(),
                  child: const Padding(
                    padding: EdgeInsets.all(16),
                    child: Text(
                      '数据加载失败，点此重试',
                      style: TextStyle(fontSize: 13, color: Color(0xFF888888)),
                    ),
                  ),
                )
              : const Text(
                  '加载中…',
                  style: TextStyle(fontSize: 13, color: Color(0xFF888888)),
                ),
        ),
      );
    }
    final floors = vm.floorItems;
    final feed = vm.feedItems;
    final List<Widget> left = [];
    final List<Widget> right = [];
    for (var i = 0; i < feed.length; i++) {
      final card = _feedCard(feed[i]);
      if (i % 2 == 0) {
        left.add(card);
      } else {
        right.add(card);
      }
    }
    return Scaffold(
      backgroundColor: const Color(0xFFF5F5F5),
      body: CustomScrollView(
        slivers: [
          SliverToBoxAdapter(
            child: _HomeHeader(
              addressName: vm.addressName,
              onTapAddress: () => vm.openAddressSheet(),
              onTapScan: () => vm.scan(),
              cats: vm.catItems,
              pageSize: vm.catPageSize,
            ),
          ),
          SliverToBoxAdapter(
            child: _HomeFilters(
              labels: vm.filterLabels,
              active: vm.filter,
              onTap: (i) => vm.selectFilter(i),
            ),
          ),
          for (var i = 0; i < floors.length; i++)
            SliverToBoxAdapter(child: _floorCard(floors[i])),
          SliverToBoxAdapter(
            child: Padding(
              padding: const EdgeInsets.fromLTRB(8, 4, 8, 0),
              child: Row(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Expanded(child: Column(children: left)),
                  const SizedBox(width: 8),
                  Expanded(child: Column(children: right)),
                ],
              ),
            ),
          ),
          const SliverToBoxAdapter(child: SizedBox(height: 12)),
        ],
      ),
    );
  }
}

class _HomeHeader extends StatelessWidget {
  const _HomeHeader({
    required this.addressName,
    required this.onTapAddress,
    required this.onTapScan,
    required this.cats,
    required this.pageSize,
  });

  final String addressName;
  final VoidCallback onTapAddress;
  final VoidCallback onTapScan;
  final dynamic cats;
  final dynamic pageSize;

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: const BoxDecoration(
        gradient: LinearGradient(
          begin: Alignment.topCenter,
          end: Alignment.bottomCenter,
          colors: [
            Color(0xFFFFE45C),
            Color(0xFFFFDD45),
            Color(0xFFFFF7D9),
            Color(0xFFF5F5F5),
          ],
          stops: [0.0, 0.58, 0.88, 1.0],
        ),
      ),
      child: SafeArea(
        bottom: false,
        child: Column(
          children: [
            Padding(
              padding: const EdgeInsets.fromLTRB(16, 8, 12, 10),
              child: Row(
                children: [
                  InkWell(
                    onTap: onTapAddress,
                    borderRadius: BorderRadius.circular(8),
                    child: Padding(
                      padding: const EdgeInsets.symmetric(vertical: 2),
                      child: Row(
                        mainAxisSize: MainAxisSize.min,
                        children: [
                          const Icon(
                            Icons.location_on,
                            size: 16,
                            color: Color(0xFF333333),
                          ),
                          const SizedBox(width: 3),
                          Text(
                            addressName,
                            style: const TextStyle(
                              fontSize: 15,
                              fontWeight: FontWeight.w600,
                            ),
                          ),
                          const Icon(
                            Icons.chevron_right,
                            size: 18,
                            color: Color(0xFF333333),
                          ),
                        ],
                      ),
                    ),
                  ),
                ],
              ),
            ),
            Padding(
              padding: const EdgeInsets.fromLTRB(12, 0, 12, 12),
              child: Row(
                children: [
                  Expanded(
                    child: Container(
                      height: 40,
                      padding: const EdgeInsets.only(left: 14, right: 4),
                      decoration: BoxDecoration(
                        color: const Color(0xFFFFFFFF),
                        borderRadius: BorderRadius.circular(20),
                      ),
                      child: Row(
                        children: [
                          const Expanded(
                            child: Text(
                              '欢乐牧场自助餐厅',
                              style: TextStyle(
                                fontSize: 13.5,
                                color: Color(0xFF9A9A9A),
                              ),
                            ),
                          ),
                          Container(
                            height: 32,
                            padding: const EdgeInsets.symmetric(horizontal: 15),
                            decoration: BoxDecoration(
                              color: const Color(0xFFFFD400),
                              borderRadius: BorderRadius.circular(16),
                            ),
                            alignment: Alignment.center,
                            child: const Text(
                              '搜索',
                              style: TextStyle(
                                fontSize: 12.5,
                                fontWeight: FontWeight.w600,
                                color: Color(0xFF3D2F00),
                              ),
                            ),
                          ),
                        ],
                      ),
                    ),
                  ),
                  const SizedBox(width: 10),
                  InkWell(
                    onTap: onTapScan,
                    borderRadius: BorderRadius.circular(8),
                    child: const Padding(
                      padding: EdgeInsets.all(2),
                      child: Icon(
                        Icons.qr_code_scanner_rounded,
                        size: 24,
                        color: Color(0xFF222222),
                      ),
                    ),
                  ),
                ],
              ),
            ),
            _CatsPager(items: cats, pageSize: pageSize),
          ],
        ),
      ),
    );
  }
}

/// 分类宫格：左右翻页，每页 [pageSize] 项（3 行 × 5 列）。
class _CatsPager extends StatefulWidget {
  const _CatsPager({required this.items, required this.pageSize});

  final dynamic items;
  final dynamic pageSize;

  @override
  State<_CatsPager> createState() => _CatsPagerState();
}

class _CatsPagerState extends State<_CatsPager> {
  int _page = 0;

  int _pageCount() {
    final int size = widget.pageSize;
    final total = widget.items.length;
    if (size <= 0) return 1;
    return (total + size - 1) ~/ size;
  }

  @override
  Widget build(BuildContext context) {
    final int size = widget.pageSize;
    final pages = _pageCount();
    return Container(
      padding: const EdgeInsets.only(bottom: 4),
      child: Column(
        children: [
          SizedBox(
            height: 276,
            child: PageView(
              onPageChanged: (i) => setState(() => _page = i),
              children: [
                for (var p = 0; p < pages; p++)
                  _CatPage(items: widget.items, start: p * size, count: size),
              ],
            ),
          ),
          Row(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              for (var p = 0; p < pages; p++)
                Container(
                  width: 12,
                  height: 3,
                  margin: const EdgeInsets.symmetric(horizontal: 2),
                  decoration: BoxDecoration(
                    color: _page == p
                        ? const Color(0xFF8A7A2E)
                        : const Color(0xFFE3D8A8),
                    borderRadius: BorderRadius.circular(2),
                  ),
                ),
            ],
          ),
        ],
      ),
    );
  }
}

class _CatPage extends StatelessWidget {
  const _CatPage({
    required this.items,
    required this.start,
    required this.count,
  });

  final dynamic items;
  final int start;
  final int count;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.fromLTRB(6, 6, 6, 0),
      child: Column(
        children: [
          for (var r = 0; r < 3; r++)
            Padding(
              padding: EdgeInsets.only(bottom: r == 2 ? 0 : 14),
              child: Row(
                children: [
                  for (var c = 0; c < 5; c++)
                    Expanded(child: _catCell(r * 5 + c)),
                ],
              ),
            ),
        ],
      ),
    );
  }

  Widget _catCell(int offset) {
    final index = start + offset;
    if (index >= items.length) {
      return const SizedBox();
    }
    return _HomeCat(data: items[index], index: offset % 15);
  }
}

class _HomeCats {
  const _HomeCats._();

  /// 宫格图标渐变（与原型 15 组 `linear-gradient(150deg, 浅, 深)` 一致）。
  static const List<List<int>> gradients = [
    [0xFFFFF3B0, 0xFFFFD84D],
    [0xFFFFF6CC, 0xFFFFE066],
    [0xFFE8F1FF, 0xFFBBD6FF],
    [0xFFFFF1D6, 0xFFFFD98A],
    [0xFFFFF0E6, 0xFFFFD2B3],
    [0xFFEAFBF1, 0xFFBDEBD1],
    [0xFFFFECEC, 0xFFFFC3B8],
    [0xFFF3E9FF, 0xFFD3BDFF],
    [0xFFE8F4FF, 0xFFAFD8FF],
    [0xFFFFEDF3, 0xFFFFC2D5],
    [0xFFFDE9F2, 0xFFF8BBD5],
    [0xFFE7F2FF, 0xFFB4D3FF],
    [0xFFFFF6DC, 0xFFFFE08A],
    [0xFFEAF8E7, 0xFFBCE7B0],
    [0xFFE6F7FA, 0xFFA9E2EA],
  ];
}

class _HomeCat extends StatelessWidget {
  const _HomeCat({required this.data, required this.index});

  final dynamic data;
  final int index;

  void _open() {
    final route = data['route'];
    if (route != '') {
      AppNavigator.openPage(route);
    }
  }

  @override
  Widget build(BuildContext context) {
    final String badge = '${data['badge'] ?? ''}';
    return InkWell(
      onTap: _open,
      child: Padding(
        padding: const EdgeInsets.symmetric(vertical: 4),
        child: Column(
          children: [
            Stack(
              clipBehavior: Clip.none,
              children: [
                Container(
                  width: 48,
                  height: 48,
                  decoration: BoxDecoration(
                    gradient: LinearGradient(
                      begin: Alignment.topLeft,
                      end: Alignment.bottomRight,
                      colors: [
                        Color(_HomeCats.gradients[index][0]),
                        Color(_HomeCats.gradients[index][1]),
                      ],
                    ),
                    borderRadius: BorderRadius.circular(15),
                    boxShadow: const [
                      BoxShadow(
                        color: Color(0x1A966E00),
                        blurRadius: 9,
                        offset: Offset(0, 3),
                      ),
                    ],
                  ),
                  alignment: Alignment.center,
                  child: Text(
                    '${data['emoji']}',
                    style: const TextStyle(fontSize: 27),
                  ),
                ),
                if (badge != '')
                  Positioned(
                    top: -7,
                    right: 2,
                    child: Container(
                      padding: const EdgeInsets.symmetric(
                        horizontal: 4,
                        vertical: 1,
                      ),
                      decoration: const BoxDecoration(
                        color: Color(0xFFFF4B2B),
                        borderRadius: BorderRadius.only(
                          topLeft: Radius.circular(6),
                          topRight: Radius.circular(6),
                          bottomRight: Radius.circular(6),
                        ),
                      ),
                      child: Text(
                        badge,
                        style: const TextStyle(
                          fontSize: 8.5,
                          color: Color(0xFFFFFFFF),
                        ),
                      ),
                    ),
                  ),
              ],
            ),
            const SizedBox(height: 6),
            Text(
              '${data['label']}',
              maxLines: 1,
              overflow: TextOverflow.ellipsis,
              style: const TextStyle(fontSize: 11.5, color: Color(0xFF2A2A2A)),
            ),
          ],
        ),
      ),
    );
  }
}

/// 楼层渲染：type 决定形态，数据来自 floor.json。
class _Floor extends StatelessWidget {
  const _Floor({required this.data});

  final dynamic data;

  @override
  Widget build(BuildContext context) {
    final type = data['type'];
    if (type == 'elephant') {
      return const Padding(
        padding: EdgeInsets.fromLTRB(8, 8, 8, 0),
        child: _ElephantCard(),
      );
    }
    if (type == 'live') {
      return Padding(
        padding: const EdgeInsets.fromLTRB(8, 8, 8, 0),
        child: _WideFloor(
          title: '${data['title']}',
          subtitle: '${data['audience']}',
          tag: '${data['tag']}',
          image: data['image'],
        ),
      );
    }
    return Padding(
      padding: const EdgeInsets.fromLTRB(8, 8, 8, 0),
      child: _WideFloor(
        title: '${data['title']}',
        subtitle: '${data['subtitle']}',
        tag: '活动',
        image: data['image'],
      ),
    );
  }
}

class _WideFloor extends StatelessWidget {
  const _WideFloor({
    required this.title,
    required this.subtitle,
    required this.tag,
    required this.image,
  });

  final String title;
  final String subtitle;
  final String tag;
  final dynamic image;

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: BoxDecoration(
        color: const Color(0xFFFFFFFF),
        borderRadius: BorderRadius.circular(12),
      ),
      clipBehavior: Clip.antiAlias,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          ClipRRect(
            borderRadius: BorderRadius.circular(10),
            child: Image.asset(
              image,
              width: double.infinity,
              height: 118,
              fit: BoxFit.cover,
            ),
          ),
          Padding(
            padding: const EdgeInsets.fromLTRB(9, 7, 9, 10),
            child: Row(
              children: [
                _HomeTag(text: tag),
                const SizedBox(width: 6),
                Expanded(
                  child: Text(
                    title,
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                    style: const TextStyle(
                      fontSize: 13,
                      fontWeight: FontWeight.w600,
                    ),
                  ),
                ),
                Text(
                  subtitle,
                  style: const TextStyle(
                    fontSize: 9.5,
                    color: Color(0xFF999999),
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

class _HomeFilters extends StatelessWidget {
  const _HomeFilters({
    required this.labels,
    required this.active,
    required this.onTap,
  });

  final dynamic labels;
  final int active;
  final ValueChanged<int> onTap;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.fromLTRB(8, 8, 8, 2),
      child: Row(
        children: [
          for (var i = 0; i < labels.length; i++)
            Padding(
              padding: const EdgeInsets.only(right: 8),
              child: InkWell(
                onTap: () => onTap(i),
                borderRadius: BorderRadius.circular(14),
                child: Container(
                  padding: const EdgeInsets.symmetric(
                    horizontal: 12,
                    vertical: 6,
                  ),
                  decoration: BoxDecoration(
                    color: i == active
                        ? const Color(0xFFFFD400)
                        : const Color(0xFFFFFFFF),
                    borderRadius: BorderRadius.circular(14),
                  ),
                  child: Text(
                    '${labels[i]}',
                    style: TextStyle(
                      fontSize: 12,
                      fontWeight: i == active
                          ? FontWeight.w700
                          : FontWeight.w400,
                      color: i == active
                          ? const Color(0xFF3D2F00)
                          : const Color(0xFF666666),
                    ),
                  ),
                ),
              ),
            ),
          const Spacer(),
          InkWell(
            onTap: () => AppNavigator.openRouteModePanel(),
            borderRadius: BorderRadius.circular(12),
            child: Container(
              padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 5),
              decoration: BoxDecoration(
                color: const Color(0xFFFFFFFF),
                borderRadius: BorderRadius.circular(12),
                border: Border.all(color: const Color(0xFFE9E9E9), width: 0.6),
              ),
              child: const Row(
                children: [
                  Icon(Icons.tune_rounded, size: 12, color: Color(0xFF666666)),
                  SizedBox(width: 3),
                  Text(
                    '路由模式',
                    style: TextStyle(fontSize: 10, color: Color(0xFF666666)),
                  ),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }
}

class _ElephantCard extends StatelessWidget {
  const _ElephantCard();

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.fromLTRB(12, 16, 12, 0),
      decoration: BoxDecoration(
        gradient: const LinearGradient(
          begin: Alignment.topCenter,
          end: Alignment.bottomCenter,
          colors: [Color(0xFF12C074), Color(0xFF0EA65F), Color(0xFF0A8E51)],
        ),
        borderRadius: BorderRadius.circular(12),
      ),
      child: Row(
        children: [
          const Text('🐘', style: TextStyle(fontSize: 54)),
          const SizedBox(width: 14),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Text(
                  '小象超市',
                  style: TextStyle(
                    fontSize: 21,
                    letterSpacing: 2,
                    fontWeight: FontWeight.w800,
                    color: Color(0xFFFFFFFF),
                  ),
                ),
                const SizedBox(height: 3),
                const Text(
                  '美 团 自 营 · 最快30分钟达',
                  style: TextStyle(
                    fontSize: 10,
                    letterSpacing: 1,
                    color: Color(0xE6FFFFFF),
                  ),
                ),
                const SizedBox(height: 10),
                Container(
                  padding: const EdgeInsets.symmetric(
                    horizontal: 10,
                    vertical: 6,
                  ),
                  decoration: BoxDecoration(
                    color: const Color(0xFFFFFFFF),
                    borderRadius: BorderRadius.circular(8),
                  ),
                  child: const Text(
                    '生鲜零食百货一站购 ›',
                    style: TextStyle(
                      fontSize: 11,
                      fontWeight: FontWeight.w700,
                      color: Color(0xFF0B9A58),
                    ),
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

class _HomeTag extends StatelessWidget {
  const _HomeTag({required this.text});

  final String text;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 5, vertical: 1),
      decoration: BoxDecoration(
        color: const Color(0xFFFFF1E6),
        borderRadius: BorderRadius.circular(4),
      ),
      child: Text(
        text,
        style: const TextStyle(fontSize: 10, color: Color(0xFFFF6B00)),
      ),
    );
  }
}

class _LiveCard extends StatelessWidget {
  const _LiveCard({required this.data});

  final dynamic data;

  @override
  Widget build(BuildContext context) {
    return Container(
      margin: const EdgeInsets.only(bottom: 8),
      decoration: BoxDecoration(
        color: const Color(0xFFFFFFFF),
        borderRadius: BorderRadius.circular(12),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Padding(
            padding: const EdgeInsets.fromLTRB(9, 9, 9, 4),
            child: Row(
              children: [
                const Text(
                  '美团直播',
                  style: TextStyle(fontSize: 13, fontWeight: FontWeight.w700),
                ),
                const SizedBox(width: 4),
                Container(
                  padding: const EdgeInsets.symmetric(
                    horizontal: 4,
                    vertical: 1,
                  ),
                  decoration: BoxDecoration(
                    color: const Color(0xFFFF2D55),
                    borderRadius: BorderRadius.circular(4),
                  ),
                  child: const Text(
                    'LIVE',
                    style: TextStyle(fontSize: 8, color: Color(0xFFFFFFFF)),
                  ),
                ),
                const Spacer(),
                Text(
                  '${data['audience']}',
                  style: const TextStyle(
                    fontSize: 9.5,
                    color: Color(0xFF999999),
                  ),
                ),
              ],
            ),
          ),
          ClipRRect(
            borderRadius: BorderRadius.circular(8),
            child: Image.asset(
              data['image'],
              width: double.infinity,
              height: 128,
              fit: BoxFit.cover,
            ),
          ),
          Padding(
            padding: const EdgeInsets.fromLTRB(9, 6, 9, 10),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                _HomeTag(text: '${data['tag']}'),
                const SizedBox(height: 4),
                Text(
                  '${data['title']}',
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: const TextStyle(
                    fontSize: 13,
                    fontWeight: FontWeight.w600,
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

class _FoodCard extends StatelessWidget {
  const _FoodCard({required this.data});

  final dynamic data;

  @override
  Widget build(BuildContext context) {
    return Container(
      margin: const EdgeInsets.only(bottom: 8),
      decoration: BoxDecoration(
        color: const Color(0xFFFFFFFF),
        borderRadius: BorderRadius.circular(12),
      ),
      clipBehavior: Clip.antiAlias,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Image.asset(
            data['image'],
            width: double.infinity,
            height: 128,
            fit: BoxFit.cover,
          ),
          Padding(
            padding: const EdgeInsets.fromLTRB(9, 8, 9, 10),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    _HomeTag(text: '${data['tag']}'),
                    const SizedBox(width: 4),
                    Text(
                      '${data['distance']}',
                      style: const TextStyle(
                        fontSize: 10,
                        color: Color(0xFF888888),
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 4),
                Text(
                  '${data['title']}',
                  maxLines: 2,
                  overflow: TextOverflow.ellipsis,
                  style: const TextStyle(
                    fontSize: 13.5,
                    fontWeight: FontWeight.w600,
                    height: 1.3,
                  ),
                ),
                const SizedBox(height: 3),
                Text(
                  '${data['desc']}',
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: const TextStyle(
                    fontSize: 10,
                    color: Color(0xFF999999),
                  ),
                ),
                const SizedBox(height: 5),
                Row(
                  crossAxisAlignment: CrossAxisAlignment.end,
                  children: [
                    const Text(
                      '¥',
                      style: TextStyle(
                        fontSize: 11,
                        color: Color(0xFFFF3B2F),
                        fontWeight: FontWeight.w700,
                      ),
                    ),
                    Text(
                      '${data['price']}',
                      style: const TextStyle(
                        fontSize: 18,
                        color: Color(0xFFFF3B2F),
                        fontWeight: FontWeight.w700,
                      ),
                    ),
                    const SizedBox(width: 4),
                    Flexible(
                      child: Text(
                        '${data['cut']}',
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                        style: const TextStyle(
                          fontSize: 10,
                          color: Color(0xFFFF8A00),
                        ),
                      ),
                    ),
                  ],
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

class _CutCard extends StatelessWidget {
  const _CutCard({required this.data});

  final dynamic data;

  @override
  Widget build(BuildContext context) {
    return Container(
      margin: const EdgeInsets.only(bottom: 8),
      decoration: BoxDecoration(
        color: const Color(0xFFFFFFFF),
        borderRadius: BorderRadius.circular(12),
      ),
      clipBehavior: Clip.antiAlias,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Image.asset(
            data['image'],
            width: double.infinity,
            height: 120,
            fit: BoxFit.cover,
          ),
          Padding(
            padding: const EdgeInsets.fromLTRB(9, 8, 9, 10),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  '${data['title']}',
                  style: const TextStyle(
                    fontSize: 13.5,
                    fontWeight: FontWeight.w600,
                    color: Color(0xFF0B9A58),
                    height: 1.35,
                  ),
                ),
                const SizedBox(height: 5),
                Text(
                  '${data['subtitle']}',
                  style: const TextStyle(
                    fontSize: 10,
                    color: Color(0xFFFF8A00),
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}
