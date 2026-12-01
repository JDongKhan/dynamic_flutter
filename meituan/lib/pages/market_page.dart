import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../base/app_navigator.dart';
import '../viewmodels/flash_store_vm.dart';
import '../viewmodels/market_vm.dart';
import '../widgets/mp_ui.dart';

/// 小象超市场景页（同一份代码同时产出原生与 JS 版本）。
///
/// **MVVM**：页面数据由 [MarketVm] 提供，页面只是 View。
@PatchEntry()
class MarketPage extends StatelessWidget {
  const MarketPage({super.key});

  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider<MarketVm>(
      create: (_) => MarketVm(),
      child: const _MarketView(),
    );
  }
}

class _MarketView extends StatelessWidget {
  const _MarketView();

  @override
  Widget build(BuildContext context) {
    final vm = context.watch<MarketVm>();
    return Scaffold(
      backgroundColor: MpColors.bg,
      body: Column(
        children: [
          _MarketHeader(data: vm.header),
          Expanded(
            child: ListView(
              padding: const EdgeInsets.only(bottom: 10),
              children: [
                _MemberCard(data: vm.member, tiles: vm.memberTiles),
                _MarketCats(items: vm.cats),
                _CherryBanner(data: vm.banner),
                _MarketCols(columns: vm.columns, coupon: vm.coupon),
                const SizedBox(height: 8),
              ],
            ),
          ),
          MpSubNav(
            items: vm.navItems,
            active: vm.navActive,
            // 推荐 / 分类 / 不回本包退 / 购物车 / 我的
            targets: const [
              '/market',
              '/market/category?cat=category',
              '/market/guarantee?cat=guarantee',
              '/cart',
              '/mine',
            ],
          ),
        ],
      ),
    );
  }
}

class _MarketHeader extends StatelessWidget {
  const _MarketHeader({required this.data});

  final Map<String, dynamic> data;

  @override
  Widget build(BuildContext context) {
    final String title = '${data['title']}';
    final String location = '${data['location']}';
    final String hint = '${data['hint']}';
    final String search = '${data['search']}';
    return Container(
      decoration: const BoxDecoration(
        gradient: LinearGradient(
          begin: Alignment.topCenter,
          end: Alignment.bottomCenter,
          colors: [Color(0xFFFFF6E3), Color(0xFFFFFDF7), Color(0xFFF5F5F5)],
          stops: [0.0, 0.65, 1.0],
        ),
      ),
      child: SafeArea(
        bottom: false,
        child: Column(
          children: [
            Padding(
              padding: const EdgeInsets.fromLTRB(8, 4, 12, 0),
              child: Row(
                children: [
                  IconButton(
                    onPressed: () => AppNavigator.back(),
                    icon: const Icon(Icons.chevron_left_rounded, size: 28, color: Color(0xFF222222)),
                  ),
                  Text(title, style: const TextStyle(fontSize: 19, fontWeight: FontWeight.w700)),
                  const SizedBox(width: 4),
                  Text(location, style: const TextStyle(fontSize: 11, color: Color(0xFF555555))),
                  const Icon(Icons.chevron_right, size: 14, color: Color(0xFF666666)),
                  const Spacer(),
                  const Icon(Icons.more_horiz, size: 18, color: Color(0xFF555555)),
                ],
              ),
            ),
            Padding(
              padding: const EdgeInsets.fromLTRB(12, 4, 12, 12),
              child: Row(
                children: [
                  Expanded(
                    child: Container(
                      height: 38,
                      padding: const EdgeInsets.symmetric(horizontal: 12),
                      decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(19)),
                      child: Row(
                        children: [
                          const Icon(Icons.qr_code_scanner_rounded, size: 16, color: Color(0xFF555555)),
                          const SizedBox(width: 6),
                          Expanded(
                            child: Text(
                              hint,
                              maxLines: 1,
                              overflow: TextOverflow.ellipsis,
                              style: const TextStyle(fontSize: 12.5, color: Color(0xFFB0B0B0)),
                            ),
                          ),
                        ],
                      ),
                    ),
                  ),
                  const SizedBox(width: 8),
                  Container(
                    height: 34,
                    padding: const EdgeInsets.symmetric(horizontal: 16),
                    alignment: Alignment.center,
                    decoration: BoxDecoration(color: MpColors.yellow, borderRadius: BorderRadius.circular(17)),
                    child: Text(search, style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w700, color: Color(0xFF3A2D00))),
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

class _MemberCard extends StatelessWidget {
  const _MemberCard({required this.data, required this.tiles});

  final Map<String, dynamic> data;
  final List<Map<String, dynamic>> tiles;

  List<Widget> _cells() {
    final List<Widget> out = [];
    for (var i = 0; i < tiles.length; i++) {
      if (i > 0) out.add(const SizedBox(width: 6));
      final Map<String, dynamic> cell149 = tiles[i];
      out.add(Expanded(child: _MemberTile(data: cell149)));
    }
    return out;
  }

  @override
  Widget build(BuildContext context) {
    final String title = '${data['title']}';
    final String cta = '${data['cta']}';
    final String sub = '${data['sub']}';
    return Container(
      margin: const EdgeInsets.fromLTRB(8, 8, 8, 0),
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(
        gradient: const LinearGradient(begin: Alignment.topLeft, end: Alignment.bottomRight, colors: [Color(0xFFFFF1D6), Color(0xFFFFE6BC)]),
        borderRadius: BorderRadius.circular(12),
        border: Border.all(color: const Color(0xFFFFE0AC), width: 0.6),
      ),
      child: Column(
        children: [
          Row(
            children: [
              Container(
                width: 17,
                height: 17,
                alignment: Alignment.center,
                decoration: const BoxDecoration(color: Color(0xFF7A5B12), shape: BoxShape.circle),
                child: const Text('V', style: TextStyle(fontSize: 9, fontWeight: FontWeight.w700, color: Color(0xFFFFE6A8))),
              ),
              const SizedBox(width: 6),
              Text(title, style: const TextStyle(fontSize: 15, fontWeight: FontWeight.w800, color: Color(0xFF6B4A00))),
              const Spacer(),
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 5),
                decoration: BoxDecoration(color: const Color(0xFF6B4A00), borderRadius: BorderRadius.circular(14)),
                child: Text(cta, style: const TextStyle(fontSize: 10.5, fontWeight: FontWeight.w600, color: Color(0xFFFFE6A8))),
              ),
            ],
          ),
          Align(
            alignment: Alignment.centerLeft,
            child: Padding(
              padding: const EdgeInsets.only(top: 4),
              child: Text(sub, style: const TextStyle(fontSize: 10, color: Color(0xFFA07C2E))),
            ),
          ),
          const SizedBox(height: 10),
          Row(children: _cells()),
        ],
      ),
    );
  }
}

class _MemberTile extends StatelessWidget {
  const _MemberTile({required this.data});

  final Map<String, dynamic> data;

  @override
  Widget build(BuildContext context) {
    final String emoji = '${data['emoji']}';
    final String label = '${data['label']}';
    return Container(
      padding: const EdgeInsets.symmetric(vertical: 8),
      decoration: BoxDecoration(color: const Color(0xFFFFFFFF), borderRadius: BorderRadius.circular(9)),
      child: Column(
        children: [
          Text(emoji, style: const TextStyle(fontSize: 19)),
          const SizedBox(height: 3),
          Text(label, maxLines: 1, style: const TextStyle(fontSize: 8.5, color: Color(0xFF6B5A3A))),
        ],
      ),
    );
  }
}

class _MarketCats extends StatelessWidget {
  const _MarketCats({required this.items});

  final List<Map<String, dynamic>> items;

  /// 每行 5 个分类。
  List<Widget> _rowCells(int row) {
    final List<Widget> out = [];
    for (var i = 0; i < 5; i++) {
      final Map<String, dynamic> cell235 = items[row * 5 + i];
      out.add(Expanded(child: _MCat(data: cell235)));
    }
    return out;
  }

  /// 3 行分类，行间留 12 的间距。
  List<Widget> _rows() {
    final List<Widget> out = [];
    for (var row = 0; row < 3; row++) {
      if (row > 0) out.add(const SizedBox(height: 12));
      final List<Widget> cells = _rowCells(row);
      out.add(Row(children: cells));
    }
    return out;
  }

  @override
  Widget build(BuildContext context) {
    return MpSection(
      margin: const EdgeInsets.fromLTRB(8, 8, 8, 0),
      padding: const EdgeInsets.symmetric(horizontal: 4, vertical: 10),
      child: Column(children: _rows()),
    );
  }
}

class _MCat extends StatelessWidget {
  const _MCat({required this.data});

  final Map<String, dynamic> data;

  @override
  Widget build(BuildContext context) {
    final dynamic colorRaw = data['color'];
    final Color color = Color(colorRaw);
    final String emoji = '${data['emoji']}';
    final String label = '${data['label']}';
    return GestureDetector(
      onTap: () => FlashStore.vm.openCategory(),
      behavior: HitTestBehavior.opaque,
      child: Column(
        children: [
          Container(
            width: 50,
            height: 50,
            decoration: BoxDecoration(color: color, shape: BoxShape.circle),
            alignment: Alignment.center,
            child: Text(emoji, style: const TextStyle(fontSize: 25)),
          ),
          const SizedBox(height: 4),
          Text(label, maxLines: 1, style: const TextStyle(fontSize: 9, color: Color(0xFF333333))),
        ],
      ),
    );
  }
}

class _CherryBanner extends StatelessWidget {
  const _CherryBanner({required this.data});

  final Map<String, dynamic> data;

  @override
  Widget build(BuildContext context) {
    final String image = '${data['image']}';
    final String label = '${data['label']}';
    return Padding(
      padding: const EdgeInsets.fromLTRB(8, 8, 8, 0),
      child: ClipRRect(
        borderRadius: BorderRadius.circular(12),
        child: Stack(
          children: [
            Image.asset(image, width: double.infinity, height: 116, fit: BoxFit.cover),
            Positioned(
              right: 8,
              bottom: 8,
              child: Container(
                padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
                decoration: BoxDecoration(color: const Color(0xE6FFFFFF), borderRadius: BorderRadius.circular(10)),
                child: Text(label, style: const TextStyle(fontSize: 10, fontWeight: FontWeight.w700, color: Color(0xFFC0392B))),
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class _MarketCols extends StatelessWidget {
  const _MarketCols({required this.columns, required this.coupon});

  final List<Map<String, dynamic>> columns;
  final Map<String, dynamic> coupon;

  List<Widget> _cells() {
    final List<Widget> out = [];
    for (var i = 0; i < columns.length; i++) {
      if (i > 0) out.add(const SizedBox(width: 8));
      final Map<String, dynamic> cell329 = columns[i];
      out.add(Expanded(child: _MarketCol(data: cell329)));
    }
    out.add(const SizedBox(width: 8));
    out.add(Expanded(child: _CouponCol(data: coupon)));
    return out;
  }

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.fromLTRB(8, 8, 8, 0),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: _cells(),
      ),
    );
  }
}

class _MarketCol extends StatelessWidget {
  const _MarketCol({required this.data});

  final Map<String, dynamic> data;

  @override
  Widget build(BuildContext context) {
    final List<String> images = data['images'];
    final String title = '${data['title']}';
    final String sub = '${data['sub']}';
    return Container(
      padding: const EdgeInsets.all(9),
      decoration: BoxDecoration(color: const Color(0xFFFFFFFF), borderRadius: BorderRadius.circular(12)),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(title, style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w700)),
          const SizedBox(height: 4),
          Text(sub, maxLines: 1, style: const TextStyle(fontSize: 9, color: Color(0xFF999999))),
          const SizedBox(height: 8),
          Row(
            children: [
              _MarketThumb(image: images[0]),
              const SizedBox(width: 5),
              _MarketThumb(image: images[images.length - 1]),
            ],
          ),
        ],
      ),
    );
  }
}

class _CouponCol extends StatelessWidget {
  const _CouponCol({required this.data});

  final Map<String, dynamic> data;

  @override
  Widget build(BuildContext context) {
    final String title = '${data['title']}';
    final String sub = '${data['sub']}';
    final String emoji = '${data['emoji']}';
    return DecoratedBox(
      decoration: BoxDecoration(
        gradient: const LinearGradient(begin: Alignment.topLeft, end: Alignment.bottomRight, colors: [Color(0xFFFFF5D6), Color(0xFFFFE9A8)]),
        borderRadius: BorderRadius.all(Radius.circular(12)),
      ),
      child: Padding(
        padding: const EdgeInsets.all(9),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(title, style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w700)),
            const SizedBox(height: 4),
            Text(sub, style: const TextStyle(fontSize: 9, color: Color(0xFF999999))),
            const SizedBox(height: 6),
            Text(emoji, style: const TextStyle(fontSize: 26)),
          ],
        ),
      ),
    );
  }
}

class _MarketThumb extends StatelessWidget {
  const _MarketThumb({required this.image});

  final String image;

  @override
  Widget build(BuildContext context) {
    return MpThumb(image: image, width: 34, height: 34, radius: 6);
  }
}
