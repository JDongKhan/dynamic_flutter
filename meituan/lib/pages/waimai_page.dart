import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../base/app_navigator.dart';
import '../viewmodels/waimai_vm.dart';
import '../widgets/mp_ui.dart';

/// 外卖首页（选店）：楼层化渲染（金刚区 / 双卡 / 活动横幅 / 商家列表）。
///
/// 点商家卡片 → [WaimaiVm.openStore] 加载该店菜单，然后 push 到「店铺点菜」页
/// `/waimai/shop`；购物车与选中店铺都在 [WaimaiStore] 的共享实例里。
@PatchEntry()
class WaimaiPage extends StatelessWidget {
  const WaimaiPage({super.key});

  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider<WaimaiVm>.value(
      value: WaimaiStore.vm,
      child: const _WaimaiView(),
    );
  }
}

class _WaimaiView extends StatelessWidget {
  const _WaimaiView();

  @override
  Widget build(BuildContext context) {
    final vm = context.watch<WaimaiVm>();

    if (!vm.ready) {
      return Scaffold(
        backgroundColor: MpColors.bg,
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
    return _home(vm);
  }

  Widget _home(WaimaiVm vm) {
    return Scaffold(
      backgroundColor: MpColors.bg,
      body: Column(
        children: [
          _WaimaiHeader(
            addressName: vm.addressName,
            onTapAddress: () => vm.openAddressSheet(),
          ),
          Expanded(
            child: ListView(
              padding: const EdgeInsets.only(bottom: 10),
              children: _floors(vm),
            ),
          ),
          MpSubNav(
            items: vm.subNav,
            active: 0,
            // 外卖 / 神券 / 订单 / 我的
            targets: const ['/waimai', '/coupon', '/orders', '/mine'],
          ),
        ],
      ),
    );
  }

  List<Widget> _floors(WaimaiVm vm) {
    final List<Widget> out = [];
    final floors = vm.floors;
    for (var i = 0; i < floors.length; i++) {
      final dynamic floor = floors[i];
      final String type = '${floor['type']}';
      // 楼层数据（floors.json 里 `file` 指向的文件）可能还没到 / 取失败：
      // 除纯标题楼层外，数据缺失就跳过这一层，不能拿 null 去下标。
      if (i >= vm.floorData.length) continue;
      final dynamic data = vm.floorData[i];
      if (type != 'sectionTitle' && data == null) continue;
      if (type == 'cats') {
        final dynamic catItems = data['items'];
        final dynamic pageSize = data['pageSize'];
        out.add(_CatPager(items: catItems, pageSize: pageSize));
      } else if (type == 'promos') {
        final dynamic cards = data['cards'];
        out.add(_DualCards(items: cards));
      } else if (type == 'banner') {
        out.add(_PromoBanner(data: data));
      } else if (type == 'sectionTitle') {
        out.add(
          _SectionTitle(
            title: '${floor['title']}',
            subtitle: '${floor['subtitle']}',
            badge: '${floor['badge']}',
          ),
        );
      } else if (type == 'merchants') {
        final items = data['items'];
        for (var j = 0; j < items.length; j++) {
          final dynamic merchant = items[j];
          out.add(
            _MerchantCard(data: merchant, onTap: () => vm.openStore(merchant)),
          );
        }
      }
    }
    return out;
  }
}

class _WaimaiHeader extends StatelessWidget {
  const _WaimaiHeader({required this.addressName, required this.onTapAddress});

  final String addressName;
  final VoidCallback onTapAddress;

  @override
  Widget build(BuildContext context) {
    return Container(
      color: const Color(0xFFFFD83A),
      child: SafeArea(
        bottom: false,
        child: Column(
          children: [
            SizedBox(
              width: double.infinity,
              height: 42,
              child: Stack(
                children: [
                  Align(
                    alignment: Alignment.centerLeft,
                    child: IconButton(
                      onPressed: () => AppNavigator.back(),
                      icon: const Icon(
                        Icons.chevron_left_rounded,
                        size: 28,
                        color: Color(0xFF1A1A1A),
                      ),
                    ),
                  ),
                  const Center(child: _HeadTabs()),
                  const Align(
                    alignment: Alignment.centerRight,
                    child: Padding(
                      padding: EdgeInsets.only(right: 12),
                      child: _ChatFab(),
                    ),
                  ),
                ],
              ),
            ),
            Padding(
              padding: const EdgeInsets.fromLTRB(14, 0, 14, 10),
              child: Column(
                children: [
                  Row(
                    children: [
                      InkWell(
                        onTap: onTapAddress,
                        borderRadius: BorderRadius.circular(6),
                        child: Padding(
                          padding: const EdgeInsets.symmetric(vertical: 2),
                          child: Row(
                            mainAxisSize: MainAxisSize.min,
                            children: [
                              const Icon(
                                Icons.location_on,
                                size: 14,
                                color: Color(0xFF4A3700),
                              ),
                              const SizedBox(width: 2),
                              Text(
                                addressName,
                                style: const TextStyle(
                                  fontSize: 12.5,
                                  color: Color(0xFF3A2D00),
                                ),
                              ),
                              const Icon(
                                Icons.chevron_right,
                                size: 15,
                                color: Color(0xFF3A2D00),
                              ),
                            ],
                          ),
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 8),
                  Row(
                    children: [
                      Expanded(
                        child: SizedBox(
                          height: 38,
                          child: DecoratedBox(
                            decoration: const BoxDecoration(
                              color: Color(0xFFFFFFFF),
                              borderRadius: BorderRadius.all(
                                Radius.circular(19),
                              ),
                            ),
                            child: const Padding(
                              padding: EdgeInsets.symmetric(horizontal: 12),
                              child: Row(
                                children: [
                                  Text('🔍', style: TextStyle(fontSize: 13)),
                                  SizedBox(width: 6),
                                  Text(
                                    '杨枝甘露',
                                    style: TextStyle(
                                      fontSize: 13,
                                      color: Color(0xFF9A9A9A),
                                    ),
                                  ),
                                ],
                              ),
                            ),
                          ),
                        ),
                      ),
                      const SizedBox(width: 8),
                      SizedBox(
                        height: 34,
                        child: DecoratedBox(
                          decoration: const BoxDecoration(
                            color: Color(0xFFFFF0A8),
                            borderRadius: BorderRadius.all(Radius.circular(17)),
                          ),
                          child: const Padding(
                            padding: EdgeInsets.symmetric(horizontal: 17),
                            child: Center(
                              child: Text(
                                '搜索',
                                style: TextStyle(
                                  fontSize: 13,
                                  fontWeight: FontWeight.w700,
                                  color: Color(0xFF3D2F00),
                                ),
                              ),
                            ),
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
      ),
    );
  }
}

class _HeadTabs extends StatelessWidget {
  const _HeadTabs();

  @override
  Widget build(BuildContext context) {
    return Row(
      mainAxisSize: MainAxisSize.min,
      crossAxisAlignment: CrossAxisAlignment.end,
      children: [
        Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            const Text(
              '首页',
              style: TextStyle(fontSize: 15, fontWeight: FontWeight.w700),
            ),
            Container(
              width: 18,
              height: 2.5,
              margin: const EdgeInsets.only(top: 3),
              color: const Color(0xFF111111),
            ),
          ],
        ),
        const SizedBox(width: 16),
        const Padding(
          padding: EdgeInsets.only(bottom: 6),
          child: Text(
            '自取',
            style: TextStyle(fontSize: 15, color: Color(0xFF6B5A00)),
          ),
        ),
      ],
    );
  }
}

class _ChatFab extends StatelessWidget {
  const _ChatFab();

  @override
  Widget build(BuildContext context) {
    return Stack(
      clipBehavior: Clip.none,
      children: [
        Container(
          width: 30,
          height: 30,
          decoration: const BoxDecoration(
            color: Color(0xFFFF5A7A),
            shape: BoxShape.circle,
          ),
          alignment: Alignment.center,
          child: const Text('💬', style: TextStyle(fontSize: 13)),
        ),
        Positioned(
          top: -5,
          right: -5,
          child: Container(
            padding: const EdgeInsets.symmetric(horizontal: 3, vertical: 1),
            decoration: BoxDecoration(
              color: const Color(0xFFFF3B30),
              borderRadius: BorderRadius.circular(7),
              border: Border.all(color: Colors.white, width: 0.8),
            ),
            child: const Text(
              '27',
              style: TextStyle(fontSize: 8, color: Colors.white),
            ),
          ),
        ),
      ],
    );
  }
}

class _CatPager extends StatefulWidget {
  const _CatPager({required this.items, required this.pageSize});

  final dynamic items;
  final dynamic pageSize;

  @override
  State<_CatPager> createState() => _CatPagerState();
}

class _CatPagerState extends State<_CatPager> {
  int _page = 0;

  int _pageCount() {
    final int size = widget.pageSize;
    if (size <= 0) return 1;
    return (widget.items.length + size - 1) ~/ size;
  }

  List<Widget> _dots(int pages) {
    final List<Widget> out = [];
    for (var p = 0; p < pages; p++) {
      final Color dot = _page == p
          ? const Color(0xFFFFC400)
          : const Color(0xFFEDEDED);
      out.add(
        Container(
          width: 12,
          height: 3,
          margin: const EdgeInsets.symmetric(horizontal: 2),
          decoration: BoxDecoration(
            color: dot,
            borderRadius: BorderRadius.circular(2),
          ),
        ),
      );
    }
    return out;
  }

  @override
  Widget build(BuildContext context) {
    final int size = widget.pageSize;
    final pages = _pageCount();
    return Container(
      color: const Color(0xFFFFFFFF),
      padding: const EdgeInsets.fromLTRB(4, 10, 4, 6),
      child: Column(
        children: [
          SizedBox(
            height: 168,
            child: PageView(
              onPageChanged: (i) => setState(() => _page = i),
              children: [
                for (var p = 0; p < pages; p++)
                  _CatPage(items: widget.items, start: p * size, count: size),
              ],
            ),
          ),
          const SizedBox(height: 6),
          Row(
            mainAxisAlignment: MainAxisAlignment.center,
            children: _dots(pages),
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

  List<Widget> _cells(int row) {
    final List<Widget> out = [];
    for (var c = 0; c < 5; c++) {
      final index = start + row * 5 + c;
      if (index < items.length) {
        final dynamic item = items[index];
        out.add(
          Expanded(
            child: _WaimaiCat(data: item, index: index % 20),
          ),
        );
      } else {
        out.add(const Expanded(child: SizedBox()));
      }
    }
    return out;
  }

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 6),
      child: Column(
        children: [
          Row(children: _cells(0)),
          const SizedBox(height: 8),
          Row(children: _cells(1)),
        ],
      ),
    );
  }
}

class _WaimaiCats {
  const _WaimaiCats._();

  /// 金刚区图标渐变（20 组 `linear-gradient(150deg, 浅, 深)`）。
  static const List<List<int>> gradients = [
    [0xFFFFE9C9, 0xFFFFD08A],
    [0xFFFFE4EF, 0xFFFFC0D8],
    [0xFFE6F2FF, 0xFFBBD8FF],
    [0xFFE6F8E7, 0xFFB7E8BA],
    [0xFFFFF4D6, 0xFFFFDD8A],
    [0xFFEEE7FF, 0xFFCFC3FF],
    [0xFFFFEFE3, 0xFFFFC9A8],
    [0xFFFFE7E5, 0xFFFFBDB8],
    [0xFFFFECF4, 0xFFFFC2DA],
    [0xFFFFE8F3, 0xFFFFC0DC],
    [0xFFFFF0DC, 0xFFFFD79A],
    [0xFFE9F6FF, 0xFFBEE0FF],
    [0xFFFFF2E0, 0xFFFFD3A6],
    [0xFFFFF6D9, 0xFFFFE08F],
    [0xFFEFF7E6, 0xFFC9E9AE],
    [0xFFF0ECFF, 0xFFD2C8FF],
    [0xFFFFF0EA, 0xFFFFCBBC],
    [0xFFE8F7F4, 0xFFB9E6DD],
    [0xFFF3F0FF, 0xFFD8D0FF],
    [0xFFFFF1F0, 0xFFFFC7C2],
  ];
}

class _WaimaiCat extends StatelessWidget {
  const _WaimaiCat({required this.data, required this.index});

  final Map<String, dynamic> data;
  final int index;

  void _open() {
    final String route = '${data['route'] ?? ''}';
    if (route != '') {
      AppNavigator.openPage(route);
    }
  }

  @override
  Widget build(BuildContext context) {
    final String emoji = '${data['emoji']}';
    final String label = '${data['label']}';
    final List<int> gradient = _WaimaiCats.gradients[index];
    final Color c1 = Color(gradient[0]);
    final Color c2 = Color(gradient[1]);
    return InkWell(
      onTap: _open,
      child: Padding(
        padding: const EdgeInsets.symmetric(vertical: 4),
        child: Column(
          children: [
            Container(
              width: 44,
              height: 44,
              decoration: BoxDecoration(
                gradient: LinearGradient(
                  begin: Alignment.topLeft,
                  end: Alignment.bottomRight,
                  colors: [c1, c2],
                ),
                borderRadius: BorderRadius.circular(14),
              ),
              alignment: Alignment.center,
              child: Text(emoji, style: const TextStyle(fontSize: 24)),
            ),
            const SizedBox(height: 5),
            Text(
              label,
              maxLines: 1,
              style: const TextStyle(fontSize: 10.5, color: Color(0xFF333333)),
            ),
          ],
        ),
      ),
    );
  }
}

class _DualCards extends StatelessWidget {
  const _DualCards({required this.items});

  final List<Map<String, dynamic>> items;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.fromLTRB(8, 8, 8, 0),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Expanded(child: _GCard(data: items[0])),
          const SizedBox(width: 8),
          Expanded(child: _GCard(data: items[1])),
        ],
      ),
    );
  }
}

class _GCard extends StatelessWidget {
  const _GCard({required this.data});

  final Map<String, dynamic> data;

  @override
  Widget build(BuildContext context) {
    final List<Map<String, dynamic>> rows = data['items'];
    final String title = '${data['title']}';
    final String sub = '${data['sub']}';
    return Container(
      padding: const EdgeInsets.all(10),
      decoration: BoxDecoration(
        color: const Color(0xFFFFFFFF),
        borderRadius: BorderRadius.circular(12),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            crossAxisAlignment: CrossAxisAlignment.end,
            children: [
              Text(
                title,
                style: const TextStyle(
                  fontSize: 14.5,
                  fontWeight: FontWeight.w700,
                ),
              ),
              const SizedBox(width: 4),
              Expanded(
                child: Text(
                  sub,
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: const TextStyle(fontSize: 9, color: Color(0xFFFF6B00)),
                ),
              ),
            ],
          ),
          for (var i = 0; i < rows.length; i++) _GItem(data: rows[i]),
        ],
      ),
    );
  }
}

class _GItem extends StatelessWidget {
  const _GItem({required this.data});

  final Map<String, dynamic> data;

  @override
  Widget build(BuildContext context) {
    final bool free = data['free'] == true;
    final String image = '${data['image']}';
    final String name = '${data['name']}';
    final String desc = '${data['desc']}';
    final String price = '${data['price']}';
    final String note = '${data['note']}';
    return Padding(
      padding: const EdgeInsets.only(top: 7),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          MpThumb(image: image, width: 52, height: 52, radius: 7),
          const SizedBox(width: 6),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    if (free)
                      Container(
                        margin: const EdgeInsets.only(right: 3),
                        padding: const EdgeInsets.symmetric(
                          horizontal: 3,
                          vertical: 1,
                        ),
                        decoration: BoxDecoration(
                          color: const Color(0xFFFF4B2B),
                          borderRadius: BorderRadius.circular(3),
                        ),
                        child: const Text(
                          '免配送费',
                          style: TextStyle(fontSize: 7.5, color: Colors.white),
                        ),
                      ),
                    Expanded(
                      child: Text(
                        name,
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                        style: const TextStyle(
                          fontSize: 11.5,
                          fontWeight: FontWeight.w500,
                        ),
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 2),
                Text(
                  desc,
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: const TextStyle(
                    fontSize: 10,
                    color: Color(0xFF888888),
                  ),
                ),
                const SizedBox(height: 2),
                Text.rich(
                  TextSpan(
                    children: [
                      const TextSpan(text: '¥', style: TextStyle(fontSize: 9)),
                      TextSpan(text: price),
                      TextSpan(
                        text: ' $note',
                        style: const TextStyle(
                          fontSize: 8,
                          fontWeight: FontWeight.w400,
                          color: Color(0xFF999999),
                        ),
                      ),
                    ],
                  ),
                  style: const TextStyle(
                    fontSize: 13,
                    color: Color(0xFFFF3B2F),
                    fontWeight: FontWeight.w700,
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

class _PromoBanner extends StatelessWidget {
  const _PromoBanner({required this.data});

  final Map<String, dynamic> data;

  @override
  Widget build(BuildContext context) {
    final String emoji = '${data['emoji']}';
    final String text1 = '${data['text1']}';
    final String highlight = '${data['highlight']}';
    final String text2 = '${data['text2']}';
    final String action = '${data['action']}';
    return Container(
      margin: const EdgeInsets.fromLTRB(8, 8, 8, 0),
      padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 9),
      decoration: BoxDecoration(
        gradient: const LinearGradient(
          colors: [Color(0xFFFFF0C2), Color(0xFFFFD84D)],
        ),
        borderRadius: BorderRadius.circular(12),
      ),
      child: Row(
        children: [
          Text(emoji, style: const TextStyle(fontSize: 26)),
          const SizedBox(width: 8),
          Expanded(
            child: Text.rich(
              TextSpan(
                children: [
                  TextSpan(text: text1),
                  TextSpan(
                    text: highlight,
                    style: const TextStyle(color: Color(0xFFE2371E)),
                  ),
                  TextSpan(text: text2),
                ],
              ),
              style: const TextStyle(
                fontSize: 15,
                fontWeight: FontWeight.w800,
                color: Color(0xFF5A3D00),
              ),
            ),
          ),
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 5),
            decoration: BoxDecoration(
              borderRadius: BorderRadius.circular(14),
              border: Border.all(color: const Color(0xFF7A5C00), width: 0.6),
            ),
            child: Text(
              action,
              style: const TextStyle(
                fontSize: 11.5,
                fontWeight: FontWeight.w600,
                color: Color(0xFF5A3D00),
              ),
            ),
          ),
        ],
      ),
    );
  }
}

class _SectionTitle extends StatelessWidget {
  const _SectionTitle({
    required this.title,
    required this.subtitle,
    required this.badge,
  });

  final String title;
  final String subtitle;
  final String badge;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.fromLTRB(12, 12, 12, 0),
      child: Row(
        children: [
          Text(
            title,
            style: const TextStyle(fontSize: 17, fontWeight: FontWeight.w700),
          ),
          const SizedBox(width: 6),
          Text(
            subtitle,
            style: const TextStyle(fontSize: 10.5, color: Color(0xFFFF6B00)),
          ),
          const SizedBox(width: 6),
          MpTag(text: badge),
          const Spacer(),
          const Icon(Icons.more_horiz, size: 18, color: Color(0xFF999999)),
        ],
      ),
    );
  }
}

class _MerchantCard extends StatelessWidget {
  const _MerchantCard({required this.data, required this.onTap});

  final Map<String, dynamic> data;
  final VoidCallback onTap;

  List<Widget> _tags(List<Map<String, dynamic>> tags) {
    final List<Widget> out = [];
    for (var i = 0; i < tags.length; i++) {
      final Map<String, dynamic> tag = tags[i];
      final String text = '${tag['text']}';
      final String kind = '${tag['kind'] ?? ''}';
      Color bg = const Color(0xFFFFF1E6);
      Color fg = const Color(0xFFFF6B00);
      if (kind == 'green') {
        bg = const Color(0xFFE8F8EF);
        fg = const Color(0xFF0B9A58);
      } else if (kind == 'red') {
        bg = const Color(0xFFFFF1F0);
        fg = const Color(0xFFFF3B2F);
      }
      out.add(MpTag(text: text, bg: bg, fg: fg));
    }
    return out;
  }

  @override
  Widget build(BuildContext context) {
    final String image = '${data['image']}';
    final String name = '${data['name']}';
    final String rating = '${data['rating']}';
    final String sales = '${data['sales']}';
    final String avg = '${data['avg']}';
    final String minOrder = '${data['minOrder']}';
    final bool free = data['free'] == true;
    final String distance = '${data['distance']}';
    final String time = '${data['time']}';
    final String delivery = '${data['delivery']}';
    final List<Map<String, dynamic>> tags = data['tags'];
    return Container(
      margin: const EdgeInsets.fromLTRB(8, 8, 8, 0),
      clipBehavior: Clip.antiAlias,
      decoration: BoxDecoration(
        color: const Color(0xFFFFFFFF),
        borderRadius: BorderRadius.circular(12),
      ),
      child: InkWell(
        onTap: onTap,
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Image.asset(
              image,
              width: double.infinity,
              height: 142,
              fit: BoxFit.cover,
            ),
            Padding(
              padding: const EdgeInsets.fromLTRB(10, 9, 10, 10),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    name,
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                    style: const TextStyle(
                      fontSize: 15.5,
                      fontWeight: FontWeight.w700,
                    ),
                  ),
                  const SizedBox(height: 5),
                  Row(
                    children: [
                      Text(
                        '$rating分',
                        style: const TextStyle(
                          fontSize: 10.5,
                          color: Color(0xFFFF6B00),
                          fontWeight: FontWeight.w700,
                        ),
                      ),
                      const SizedBox(width: 8),
                      Text(
                        sales,
                        style: const TextStyle(
                          fontSize: 10.5,
                          color: Color(0xFF777777),
                        ),
                      ),
                      const SizedBox(width: 8),
                      Text(
                        avg,
                        style: const TextStyle(
                          fontSize: 10.5,
                          color: Color(0xFF777777),
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 4),
                  Row(
                    children: [
                      Text(
                        minOrder,
                        style: const TextStyle(
                          fontSize: 10.5,
                          color: Color(0xFF777777),
                        ),
                      ),
                      const SizedBox(width: 8),
                      if (free)
                        const Padding(
                          padding: EdgeInsets.only(right: 8),
                          child: Text(
                            '免配送费',
                            style: TextStyle(
                              fontSize: 10.5,
                              color: Color(0xFF777777),
                            ),
                          ),
                        ),
                      const Spacer(),
                      Text(
                        distance,
                        style: const TextStyle(
                          fontSize: 10.5,
                          color: Color(0xFF777777),
                        ),
                      ),
                      const SizedBox(width: 6),
                      Text(
                        '⚡ $time',
                        style: const TextStyle(
                          fontSize: 10.5,
                          color: Color(0xFFFF6B00),
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 4),
                  Row(
                    children: [
                      Text(
                        delivery,
                        style: const TextStyle(
                          fontSize: 10.5,
                          color: Color(0xFF2F7BFF),
                        ),
                      ),
                      const Spacer(),
                      Text(
                        sales,
                        style: const TextStyle(
                          fontSize: 10.5,
                          color: Color(0xFF777777),
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 8),
                  Wrap(spacing: 4, runSpacing: 4, children: _tags(tags)),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}
