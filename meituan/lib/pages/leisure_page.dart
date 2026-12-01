import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../base/app_navigator.dart';
import '../viewmodels/leisure_vm.dart';
import '../viewmodels/massage_vm.dart';
import '../widgets/mp_ui.dart';

/// 休闲玩乐场景页（同一份代码同时产出原生与 JS 版本）。
///
/// **MVVM**：页面数据由 [LeisureVm] 提供，页面只是 View。
@PatchEntry()
class LeisurePage extends StatelessWidget {
  const LeisurePage({super.key});

  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider<LeisureVm>(
      create: (_) => LeisureVm(),
      child: const _LeisureView(),
    );
  }
}

class _LeisureView extends StatelessWidget {
  const _LeisureView();

  @override
  Widget build(BuildContext context) {
    final vm = context.watch<LeisureVm>();
    return Scaffold(
      backgroundColor: MpColors.bg,
      body: Stack(
        children: [
          Column(
            children: [
              _LeisureHeader(data: vm.header),
              Expanded(
                child: ListView(
                  padding: EdgeInsets.zero,
                  children: [
                    _LeisureSheet(
                      cats: vm.cats,
                      filters: vm.filters,
                      sorts: vm.sorts,
                      stores: vm.stores,
                    ),
                    const SizedBox(height: 10),
                  ],
                ),
              ),
              MpSubNav(
                items: vm.navItems,
                active: vm.navActive,
                // 休闲玩乐 / 优惠 / 小团 / 附近活动 / 订单
                targets: const [
                  '/leisure',
                  '/coupon',
                  '/tuangou',
                  '/leisure/nearby?cat=nearby',
                  '/orders',
                ],
              ),
            ],
          ),
          const Positioned(right: 12, bottom: 96, child: _FloatRank()),
        ],
      ),
    );
  }
}

class _LeisureHeader extends StatelessWidget {
  const _LeisureHeader({required this.data});

  final Map<String, dynamic> data;

  @override
  Widget build(BuildContext context) {
    final String title = '${data['title']}';
    final String location = '${data['location']}';
    final String hintIcon = '${data['hintIcon']}';
    final String hint = '${data['hint']}';
    final String search = '${data['search']}';
    final String image = '${data['image']}';
    return Container(
      decoration: const BoxDecoration(
        gradient: LinearGradient(
          begin: Alignment.topLeft,
          end: Alignment.bottomRight,
          colors: [Color(0xFF132A52), Color(0xFF1B3F73), Color(0xFF2C5E9E)],
        ),
      ),
      child: SafeArea(
        bottom: false,
        child: Column(
          children: [
            Padding(
              padding: const EdgeInsets.fromLTRB(8, 4, 14, 0),
              child: Row(
                children: [
                  IconButton(
                    onPressed: () => AppNavigator.back(),
                    icon: const Icon(Icons.chevron_left_rounded, size: 28, color: Colors.white),
                  ),
                  Text(title, style: const TextStyle(fontSize: 18, fontWeight: FontWeight.w700, color: Colors.white)),
                  const SizedBox(width: 6),
                  Text(location, style: const TextStyle(fontSize: 10, color: Color(0xBFFFFFFF))),
                  const Spacer(),
                  const Icon(Icons.more_horiz, size: 20, color: Color(0xBFFFFFFF)),
                ],
              ),
            ),
            Padding(
              padding: const EdgeInsets.fromLTRB(12, 4, 12, 0),
              child: Row(
                children: [
                  Expanded(
                    child: Container(
                      height: 38,
                      padding: const EdgeInsets.symmetric(horizontal: 12),
                      decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(19)),
                      child: Row(
                        children: [
                          Text(hintIcon, style: const TextStyle(fontSize: 13)),
                          const SizedBox(width: 6),
                          Text(hint, style: const TextStyle(fontSize: 12.5, color: Color(0xFF666666))),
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
            Padding(
              padding: const EdgeInsets.fromLTRB(12, 10, 12, 0),
              child: ClipRRect(
                borderRadius: const BorderRadius.vertical(top: Radius.circular(12)),
                child: Image.asset(image, width: double.infinity, height: 94, fit: BoxFit.cover),
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class _LeisureSheet extends StatelessWidget {
  const _LeisureSheet({required this.cats, required this.filters, required this.sorts, required this.stores});

  final List<Map<String, dynamic>> cats;
  final List<Map<String, dynamic>> filters;
  final List<Map<String, dynamic>> sorts;
  final List<Map<String, dynamic>> stores;

  List<Widget> _chips() {
    final List<Widget> out = [];
    for (var i = 0; i < filters.length; i++) {
      final Map<String, dynamic> cell157 = filters[i];
      out.add(_FilterChip(data: cell157));
    }
    return out;
  }

  List<Widget> _sortItems() {
    final List<Widget> out = [];
    for (var i = 0; i < sorts.length; i++) {
      if (i > 0) out.add(const SizedBox(width: 14));
      final Map<String, dynamic> cell166 = sorts[i];
      out.add(_SortText(data: cell166));
    }
    return out;
  }

  /// 白色面板内的全部纵向内容：分类宫格 / 指示点 / 筛选条 / 排序行 / 商家卡片。
  List<Widget> _sections() {
    final List<Widget> out = [];
    out.add(_CatGrid(items: cats));
    out.add(
      Row(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          Container(width: 14, height: 3, decoration: BoxDecoration(color: const Color(0xFFFF6B2C), borderRadius: BorderRadius.circular(2))),
          const SizedBox(width: 4),
          Container(width: 14, height: 3, decoration: BoxDecoration(color: const Color(0xFFEDEDED), borderRadius: BorderRadius.circular(2))),
        ],
      ),
    );
    out.add(const SizedBox(height: 8));
    out.add(
      SingleChildScrollView(
        scrollDirection: Axis.horizontal,
        padding: const EdgeInsets.symmetric(horizontal: 12),
        child: Row(children: _chips()),
      ),
    );
    out.add(const SizedBox(height: 8));
    out.add(
      SingleChildScrollView(
        scrollDirection: Axis.horizontal,
        padding: const EdgeInsets.symmetric(horizontal: 12),
        child: Row(children: _sortItems()),
      ),
    );
    out.add(const SizedBox(height: 6));
    for (var i = 0; i < stores.length; i++) {
      final Map<String, dynamic> cell203 = stores[i];
      out.add(_StoreCard(data: cell203));
    }
    return out;
  }

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: const BoxDecoration(
        color: Color(0xFFFFFFFF),
        borderRadius: BorderRadius.vertical(top: Radius.circular(14)),
      ),
      padding: const EdgeInsets.only(top: 8),
      child: Column(children: _sections()),
    );
  }
}

class _CatGrid extends StatelessWidget {
  const _CatGrid({required this.items});

  final List<Map<String, dynamic>> items;

  List<Widget> _rowCells(int start) {
    final List<Widget> out = [];
    for (var i = start; i < start + 5; i++) {
      final Map<String, dynamic> cell229 = items[i];
      out.add(Expanded(child: _LCat(data: cell229)));
    }
    return out;
  }

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.fromLTRB(4, 8, 4, 4),
      child: Column(
        children: [
          Row(children: _rowCells(0)),
          const SizedBox(height: 12),
          Row(children: _rowCells(5)),
        ],
      ),
    );
  }
}

class _LCat extends StatelessWidget {
  const _LCat({required this.data});

  final Map<String, dynamic> data;

  @override
  Widget build(BuildContext context) {
    final String emoji = '${data['emoji']}';
    final String label = '${data['label']}';
    return GestureDetector(
      onTap: () => _onCatTap(label),
      behavior: HitTestBehavior.opaque,
      child: Column(
        children: [
          Text(emoji, style: const TextStyle(fontSize: 24)),
          const SizedBox(height: 3),
          Text(label, maxLines: 1, style: const TextStyle(fontSize: 9.5, color: Color(0xFF333333))),
        ],
      ),
    );
  }

  /// 分类格只在「按摩足疗」下有三级页面（img/4.jpg 店铺详情），其余仅提示。
  void _onCatTap(String label) {
    if (label == '按摩足疗') {
      MassageStore.vm.openShop(0);
      return;
    }
    AppNavigator.toast('该分类暂未接入，先看按摩足疗');
  }
}

class _FilterChip extends StatelessWidget {
  const _FilterChip({required this.data});

  final Map<String, dynamic> data;

  @override
  Widget build(BuildContext context) {
    final bool active = data['active'] == true;
    final String text = '${data['text']}';
    return Container(
      margin: const EdgeInsets.only(right: 8),
      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
      decoration: BoxDecoration(
        color: active ? const Color(0xFFFFF0EC) : const Color(0xFFF7F7F7),
        borderRadius: BorderRadius.circular(12),
      ),
      child: Text(
        text,
        style: TextStyle(fontSize: 11.5, color: active ? const Color(0xFFFF6B2C) : const Color(0xFF555555), fontWeight: active ? FontWeight.w600 : FontWeight.w400),
      ),
    );
  }
}

class _SortText extends StatelessWidget {
  const _SortText({required this.data});

  final Map<String, dynamic> data;

  @override
  Widget build(BuildContext context) {
    final String text = '${data['text']}';
    final dynamic colorRaw = data['color'];
    final Color color = Color(colorRaw);
    return Text(
      text,
      style: TextStyle(fontSize: 11.5, color: color),
    );
  }
}

class _StoreCard extends StatelessWidget {
  const _StoreCard({required this.data});

  final Map<String, dynamic> data;

  List<Widget> _tags() {
    final List<Widget> out = [];
    final List<String> tags = data['tags'];
    for (var i = 0; i < tags.length; i++) {
      final String tag = tags[i];
      out.add(
        Container(
          margin: const EdgeInsets.only(right: 4),
          padding: const EdgeInsets.symmetric(horizontal: 4, vertical: 1),
          decoration: BoxDecoration(color: const Color(0xFFF5F5F5), borderRadius: BorderRadius.circular(3)),
          child: Text(tag, style: const TextStyle(fontSize: 8.5, color: Color(0xFF777777))),
        ),
      );
    }
    return out;
  }

  List<Widget> _deals() {
    final List<Widget> out = [];
    final List<Map<String, dynamic>> deals = data['deals'];
    for (var i = 0; i < deals.length; i++) {
      final Map<String, dynamic> cell334 = deals[i];
      out.add(_DealLine(data: cell334));
    }
    return out;
  }

  /// 右侧文案区：店名 / 评分 / 标签 / 团购套餐。
  List<Widget> _info() {
    final List<Widget> out = [];
    final String name = '${data['name']}';
    final String distance = '${data['distance']}';
    final String rating = '${data['rating']}';
    final String sold = '${data['sold']}';
    out.add(
      Row(
        children: [
          Expanded(
            child: Text(name, maxLines: 1, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 14.5, fontWeight: FontWeight.w700)),
          ),
          Text(distance, style: const TextStyle(fontSize: 9, color: Color(0xFF999999))),
        ],
      ),
    );
    out.add(const SizedBox(height: 3));
    out.add(
      Text.rich(
        TextSpan(
          children: [
            TextSpan(text: rating, style: const TextStyle(color: Color(0xFFFF7A00), fontWeight: FontWeight.w600)),
            TextSpan(text: '  $sold', style: const TextStyle(color: Color(0xFF999999))),
          ],
        ),
        style: const TextStyle(fontSize: 9.5),
      ),
    );
    out.add(const SizedBox(height: 5));
    out.add(Row(children: _tags()));
    final List<Widget> deals = _deals();
    for (var i = 0; i < deals.length; i++) {
      out.add(deals[i]);
    }
    return out;
  }

  @override
  Widget build(BuildContext context) {
    final String image = '${data['image']}';
    return GestureDetector(
      onTap: () => MassageStore.vm.openShop(0),
      behavior: HitTestBehavior.opaque,
      child: Container(
      margin: const EdgeInsets.fromLTRB(12, 5, 12, 6),
      padding: const EdgeInsets.all(10),
      decoration: BoxDecoration(
        color: const Color(0xFFFFFFFF),
        borderRadius: BorderRadius.circular(12),
        border: Border.all(color: const Color(0xFFF0F0F0), width: 0.6),
      ),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          MpThumb(image: image, width: 86, height: 86, radius: 9),
          const SizedBox(width: 10),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: _info(),
            ),
          ),
        ],
      ),
      ),
    );
  }
}

class _DealLine extends StatelessWidget {
  const _DealLine({required this.data});

  final Map<String, dynamic> data;

  @override
  Widget build(BuildContext context) {
    final String price = '${data['price']}';
    final String discount = '${data['discount']}';
    final String old = '${data['old']}';
    final String desc = '${data['desc']}';
    return Padding(
      padding: const EdgeInsets.only(top: 6),
      child: Row(
        children: [
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 3, vertical: 1),
            decoration: BoxDecoration(color: const Color(0xFFFF3B30), borderRadius: BorderRadius.circular(3)),
            child: const Text('神券+', style: TextStyle(fontSize: 7.5, color: Colors.white)),
          ),
          const SizedBox(width: 4),
          Text.rich(
            TextSpan(children: [const TextSpan(text: '¥', style: TextStyle(fontSize: 9)), TextSpan(text: price)]),
            style: const TextStyle(fontSize: 14, color: Color(0xFFFF3B2F), fontWeight: FontWeight.w700),
          ),
          const SizedBox(width: 4),
          Text(discount, style: const TextStyle(fontSize: 9, color: Color(0xFFA6A6A6), decoration: TextDecoration.lineThrough)),
          const SizedBox(width: 3),
          Text(old, style: const TextStyle(fontSize: 9, color: Color(0xFFA6A6A6), decoration: TextDecoration.lineThrough)),
          const SizedBox(width: 4),
          Flexible(
            child: Container(
              padding: const EdgeInsets.symmetric(horizontal: 4, vertical: 1),
              decoration: BoxDecoration(color: const Color(0xFFFFF3E6), borderRadius: BorderRadius.circular(3)),
              child: Text(desc, maxLines: 1, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 8.5, color: Color(0xFFFF6B00))),
            ),
          ),
        ],
      ),
    );
  }
}

class _FloatRank extends StatelessWidget {
  const _FloatRank();

  @override
  Widget build(BuildContext context) {
    return Container(
      width: 58,
      height: 58,
      decoration: BoxDecoration(
        gradient: const LinearGradient(begin: Alignment.topLeft, end: Alignment.bottomRight, colors: [Color(0xFF213B63), Color(0xFF101E36)]),
        shape: BoxShape.circle,
        border: Border.all(color: const Color(0x40FFFFFF), width: 1.5),
      ),
      child: const Column(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          Text('🏆', style: TextStyle(fontSize: 16)),
          Text('密室主题榜', style: TextStyle(fontSize: 8, color: Colors.white)),
        ],
      ),
    );
  }
}
