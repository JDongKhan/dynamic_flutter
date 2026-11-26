import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../viewmodels/waimai_vm.dart';
import '../widgets/mp_ui.dart';

/// 外卖场景页（同一份代码同时产出原生与 JS 版本）。
///
/// **MVVM**：页面数据由 [WaimaiVm] 提供，页面只是 View。
@PatchEntry()
class WaimaiPage extends StatelessWidget {
  const WaimaiPage({super.key});

  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider<WaimaiVm>(
      create: (_) => WaimaiVm(),
      child: const _WaimaiView(),
    );
  }
}

class _WaimaiView extends StatelessWidget {
  const _WaimaiView();

  @override
  Widget build(BuildContext context) {
    final vm = context.watch<WaimaiVm>();
    return Scaffold(
      backgroundColor: MpColors.bg,
      body: Column(
        children: [
          const _WaimaiHeader(),
          Expanded(
            child: ListView(
              padding: const EdgeInsets.only(bottom: 10),
              children: [
                _CatRow(items: vm.cats),
                _DualCards(items: vm.cards),
                const _NearbyTitle(),
                const _MerchantCard(),
                const _CoffeeBanner(),
              ],
            ),
          ),
          MpSubNav(items: vm.subNav, active: 0),
        ],
      ),
    );
  }
}

class _WaimaiHeader extends StatelessWidget {
  const _WaimaiHeader();

  @override
  Widget build(BuildContext context) {
    return const MpSubHeader(
      title: '外卖',
      background: Color(0xFFFFD83A),
      trailing: _HeadTabs(),
      bottom: Padding(
        padding: EdgeInsets.fromLTRB(14, 0, 14, 10),
        child: Column(
          children: [
            Row(
              children: [
                Icon(Icons.location_on, size: 14, color: Color(0xFF4A3700)),
                SizedBox(width: 2),
                Text('跃新园小区', style: TextStyle(fontSize: 12.5, color: Color(0xFF3A2D00))),
                Icon(Icons.chevron_right, size: 15, color: Color(0xFF3A2D00)),
                Spacer(),
                _ChatFab(),
              ],
            ),
            SizedBox(height: 8),
            Row(
              children: [
                Expanded(
                  child: SizedBox(
                    height: 38,
                    child: DecoratedBox(
                      decoration: BoxDecoration(
                        color: Color(0xFFFFFFFF),
                        borderRadius: BorderRadius.all(Radius.circular(19)),
                      ),
                      child: Padding(
                        padding: EdgeInsets.symmetric(horizontal: 12),
                        child: Row(
                          children: [
                            Text('🔍', style: TextStyle(fontSize: 13)),
                            SizedBox(width: 6),
                            Text('杨枝甘露', style: TextStyle(fontSize: 13, color: Color(0xFF9A9A9A))),
                          ],
                        ),
                      ),
                    ),
                  ),
                ),
                SizedBox(width: 8),
                SizedBox(
                  height: 34,
                  child: DecoratedBox(
                    decoration: BoxDecoration(
                      color: Color(0xFFFFF0A8),
                      borderRadius: BorderRadius.all(Radius.circular(17)),
                    ),
                    child: Padding(
                      padding: EdgeInsets.symmetric(horizontal: 17),
                      child: Center(
                        child: Text(
                          '搜索',
                          style: TextStyle(fontSize: 13, fontWeight: FontWeight.w700, color: Color(0xFF3D2F00)),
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
    );
  }
}

class _HeadTabs extends StatelessWidget {
  const _HeadTabs();

  @override
  Widget build(BuildContext context) {
    return Row(
      crossAxisAlignment: CrossAxisAlignment.end,
      children: [
        Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            const Text('首页', style: TextStyle(fontSize: 15, fontWeight: FontWeight.w700)),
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
          child: Text('自取', style: TextStyle(fontSize: 15, color: Color(0xFF6B5A00))),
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
          decoration: const BoxDecoration(color: Color(0xFFFF5A7A), shape: BoxShape.circle),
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
            child: const Text('27', style: TextStyle(fontSize: 8, color: Colors.white)),
          ),
        ),
      ],
    );
  }
}

class _CatRow extends StatelessWidget {
  const _CatRow({required this.items});

  final List<Map<String, dynamic>> items;

  /// 十项分两排，每排 5 个等宽排列。
  Row _row(int start, int end) {
    final List<Widget> out = [];
    for (var i = start; i < end; i++) {
      final Map<String, dynamic> cell201 = items[i];
      out.add(Expanded(child: _CatCell(data: cell201)));
    }
    return Row(children: out);
  }

  @override
  Widget build(BuildContext context) {
    return Container(
      color: const Color(0xFFFFFFFF),
      padding: const EdgeInsets.fromLTRB(4, 10, 4, 6),
      child: Column(
        children: [
          _row(0, 5),
          const SizedBox(height: 10),
          _row(5, 10),
          const SizedBox(height: 6),
          Row(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              Container(width: 12, height: 3, decoration: BoxDecoration(color: const Color(0xFFFFC400), borderRadius: BorderRadius.circular(2))),
              const SizedBox(width: 4),
              Container(width: 12, height: 3, decoration: BoxDecoration(color: const Color(0xFFEDEDED), borderRadius: BorderRadius.circular(2))),
            ],
          ),
        ],
      ),
    );
  }
}

class _CatCell extends StatelessWidget {
  const _CatCell({required this.data});

  final Map<String, dynamic> data;

  @override
  Widget build(BuildContext context) {
    final Color c1 = Color(data['c1']);
    final Color c2 = Color(data['c2']);
    final String emoji = '${data['emoji']}';
    final String label = '${data['label']}';
    return Column(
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
        Text(label, maxLines: 1, style: const TextStyle(fontSize: 10.5, color: Color(0xFF333333))),
      ],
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
      decoration: BoxDecoration(color: const Color(0xFFFFFFFF), borderRadius: BorderRadius.circular(12)),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            crossAxisAlignment: CrossAxisAlignment.end,
            children: [
              Text(title, style: const TextStyle(fontSize: 14.5, fontWeight: FontWeight.w700)),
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
                        padding: const EdgeInsets.symmetric(horizontal: 3, vertical: 1),
                        decoration: BoxDecoration(color: const Color(0xFFFF4B2B), borderRadius: BorderRadius.circular(3)),
                        child: const Text('免配送费', style: TextStyle(fontSize: 7.5, color: Colors.white)),
                      ),
                    Expanded(
                      child: Text(
                        name,
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                        style: const TextStyle(fontSize: 11.5, fontWeight: FontWeight.w500),
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 2),
                Text(desc, maxLines: 1, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 10, color: Color(0xFF888888))),
                const SizedBox(height: 2),
                Text.rich(
                  TextSpan(
                    children: [
                      TextSpan(text: '¥', style: const TextStyle(fontSize: 9)),
                      TextSpan(text: price),
                      TextSpan(text: ' $note', style: const TextStyle(fontSize: 8, fontWeight: FontWeight.w400, color: Color(0xFF999999))),
                    ],
                  ),
                  style: const TextStyle(fontSize: 13, color: Color(0xFFFF3B2F), fontWeight: FontWeight.w700),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

class _NearbyTitle extends StatelessWidget {
  const _NearbyTitle();

  @override
  Widget build(BuildContext context) {
    return const Padding(
      padding: EdgeInsets.fromLTRB(12, 12, 12, 0),
      child: Row(
        children: [
          Text('附近商家', style: TextStyle(fontSize: 17, fontWeight: FontWeight.w700)),
          SizedBox(width: 6),
          Text('特价外卖', style: TextStyle(fontSize: 10.5, color: Color(0xFFFF6B00))),
          SizedBox(width: 6),
          MpTag(text: '一键下单'),
          Spacer(),
          Icon(Icons.more_horiz, size: 18, color: Color(0xFF999999)),
        ],
      ),
    );
  }
}

class _MerchantCard extends StatelessWidget {
  const _MerchantCard();

  @override
  Widget build(BuildContext context) {
    return Container(
      margin: const EdgeInsets.fromLTRB(8, 8, 8, 0),
      clipBehavior: Clip.antiAlias,
      decoration: BoxDecoration(color: const Color(0xFFFFFFFF), borderRadius: BorderRadius.circular(12)),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Image.asset('assets/skewers.jpg', width: double.infinity, height: 142, fit: BoxFit.cover),
          Padding(
            padding: const EdgeInsets.fromLTRB(10, 9, 10, 10),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Text('新疆和田热合曼烧烤(墨香山)', style: TextStyle(fontSize: 15.5, fontWeight: FontWeight.w700)),
                const SizedBox(height: 5),
                Text.rich(
                  const TextSpan(
                    children: [
                      TextSpan(text: '4.4分', style: TextStyle(color: Color(0xFFFF6B00), fontWeight: FontWeight.w700)),
                      TextSpan(text: '  月售100+  人均￥32'),
                    ],
                  ),
                  style: const TextStyle(fontSize: 10.5, color: Color(0xFF777777)),
                ),
                const SizedBox(height: 4),
                const Row(
                  children: [
                    Text('起送￥35', style: TextStyle(fontSize: 10.5, color: Color(0xFF777777))),
                    SizedBox(width: 8),
                    Text('免配送费', style: TextStyle(fontSize: 10.5, color: Color(0xFF777777))),
                    Spacer(),
                    Text('2.6km', style: TextStyle(fontSize: 10.5, color: Color(0xFF777777))),
                    SizedBox(width: 6),
                    Text('⚡ 20分钟', style: TextStyle(fontSize: 10.5, color: Color(0xFFFF6B00))),
                  ],
                ),
                const SizedBox(height: 4),
                const Row(
                  children: [
                    Text('美团快送', style: TextStyle(fontSize: 10.5, color: Color(0xFF2F7BFF))),
                    Spacer(),
                    Text('月售2000+', style: TextStyle(fontSize: 10.5, color: Color(0xFF777777))),
                  ],
                ),
                const SizedBox(height: 8),
                Wrap(
                  spacing: 4,
                  runSpacing: 4,
                  children: const [
                    MpTag(text: '大众点评高分店铺'),
                    MpTag(text: '点评收录3年'),
                    MpTag(text: '堂食店', bg: Color(0xFFE8F8EF), fg: Color(0xFF0B9A58)),
                    MpTag(text: '神券 满33减12', bg: Color(0xFFFFF1F0), fg: Color(0xFFFF3B2F)),
                    MpTag(text: '新客减2'),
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

class _CoffeeBanner extends StatelessWidget {
  const _CoffeeBanner();

  @override
  Widget build(BuildContext context) {
    return Container(
      margin: const EdgeInsets.fromLTRB(8, 8, 8, 0),
      padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 9),
      decoration: BoxDecoration(
        gradient: const LinearGradient(colors: [Color(0xFFFFF0C2), Color(0xFFFFD84D)]),
        borderRadius: BorderRadius.circular(12),
      ),
      child: Row(
        children: [
          const Text('☕', style: TextStyle(fontSize: 26)),
          const SizedBox(width: 8),
          Expanded(
            child: Text.rich(
              const TextSpan(
                children: [
                  TextSpan(text: '大牌咖啡 每日'),
                  TextSpan(text: '五折', style: TextStyle(color: Color(0xFFE2371E))),
                  TextSpan(text: '起'),
                ],
              ),
              style: const TextStyle(fontSize: 15, fontWeight: FontWeight.w800, color: Color(0xFF5A3D00)),
            ),
          ),
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 5),
            decoration: BoxDecoration(
              borderRadius: BorderRadius.circular(14),
              border: Border.all(color: const Color(0xFF7A5C00), width: 0.6),
            ),
            child: const Text('立即抢', style: TextStyle(fontSize: 11.5, fontWeight: FontWeight.w600, color: Color(0xFF5A3D00))),
          ),
        ],
      ),
    );
  }
}
