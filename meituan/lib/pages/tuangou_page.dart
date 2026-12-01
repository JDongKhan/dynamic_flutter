import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../base/app_navigator.dart';
import '../viewmodels/tuangou_vm.dart';
import '../widgets/mp_ui.dart';

/// 团购首页（入口）：特价团 / 分类金刚区 / 筛选条 / 商品列表。
///
/// **页面拆分**：本页只负责列表与入口；点商品进入 `/tuangou/detail`，
/// 后续确认订单 / 收银台 / 成功页各自是独立页面（见 tuangou_*_page.dart），
/// 五屏共享 [TuangouStore.vm]。
@PatchEntry()
class TuangouPage extends StatelessWidget {
  const TuangouPage({super.key});

  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider<TuangouVm>.value(
      value: TuangouStore.vm,
      child: const _TuangouView(),
    );
  }
}

class _TuangouView extends StatelessWidget {
  const _TuangouView();

  @override
  Widget build(BuildContext context) {
    final vm = context.watch<TuangouVm>();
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
    final List<Widget> children = [];
    final dynamic specials = vm.specials;
    if (specials != null) {
      children.add(
        _SpecialSection(
          items: specials,
          onOpen: (id) => vm.openDeal(id),
          onMore: () => vm.tapMore(),
        ),
      );
    }
    final dynamic cats = vm.cats;
    if (cats != null) {
      children.add(
        _CatSection(
          items: cats,
          active: vm.catIndex,
          onSelect: (i) => vm.selectCat(i),
        ),
      );
    }
    children.add(
      MpChipRow(
        labels: vm.chips,
        active: vm.chipIndex,
        onTap: (i) => vm.selectChip(i),
      ),
    );
    final dynamic deals = vm.deals;
    if (deals != null) {
      for (var i = 0; i < deals.length; i++) {
        final dynamic deal = deals[i];
        final String id = '${deal['id']}';
        children.add(_DealCard(data: deal, onTap: () => vm.openDeal(id)));
      }
    }
    children.add(const SizedBox(height: 8));
    return Scaffold(
      backgroundColor: MpColors.bg,
      body: Column(
        children: [
          _TgHeader(
            onTapAddress: () => vm.tapAddress(),
            onTapSearch: () => vm.tapSearch(),
            onTapOrder: () => vm.tapOrder(),
          ),
          Expanded(
            child: ListView(
              padding: const EdgeInsets.only(bottom: 10),
              children: children,
            ),
          ),
        ],
      ),
    );
  }
}

class _TgHeader extends StatelessWidget {
  const _TgHeader({
    required this.onTapAddress,
    required this.onTapSearch,
    required this.onTapOrder,
  });

  final VoidCallback onTapAddress;
  final VoidCallback onTapSearch;
  final VoidCallback onTapOrder;

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: const BoxDecoration(
        gradient: LinearGradient(
          begin: Alignment.topCenter,
          end: Alignment.bottomCenter,
          colors: [Color(0xFFFFF0F4), Color(0xFFFFF7F9), Color(0xFFF5F5F5)],
          stops: [0.0, 0.65, 1.0],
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
                    icon: const Icon(
                      Icons.chevron_left_rounded,
                      size: 28,
                      color: Color(0xFF111111),
                    ),
                  ),
                  const Text(
                    '团购',
                    style: TextStyle(fontSize: 19, fontWeight: FontWeight.w700),
                  ),
                  const SizedBox(width: 6),
                  Container(
                    padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
                    decoration: BoxDecoration(
                      color: const Color(0xFFFFE3E9),
                      borderRadius: BorderRadius.circular(9),
                    ),
                    child: const Text(
                      '吃喝玩乐 全站低价',
                      style: TextStyle(fontSize: 9.5, color: Color(0xFFE23E5C)),
                    ),
                  ),
                  const Spacer(),
                  InkWell(
                    onTap: onTapAddress,
                    borderRadius: BorderRadius.circular(8),
                    child: const Padding(
                      padding: EdgeInsets.symmetric(vertical: 2, horizontal: 2),
                      child: Row(
                        mainAxisSize: MainAxisSize.min,
                        children: [
                          Text(
                            '跃新园小区',
                            style: TextStyle(fontSize: 11, color: Color(0xFF555555)),
                          ),
                          Icon(
                            Icons.chevron_right,
                            size: 14,
                            color: Color(0xFF777777),
                          ),
                        ],
                      ),
                    ),
                  ),
                ],
              ),
            ),
            Padding(
              padding: const EdgeInsets.fromLTRB(12, 4, 12, 12),
              child: Row(
                children: [
                  Expanded(
                    child: InkWell(
                      onTap: onTapSearch,
                      borderRadius: BorderRadius.circular(19),
                      child: Container(
                        height: 38,
                        padding: const EdgeInsets.symmetric(horizontal: 12),
                        decoration: BoxDecoration(
                          color: const Color(0xFFFFFFFF),
                          borderRadius: BorderRadius.circular(19),
                        ),
                        child: const Row(
                          children: [
                            Text('🔍', style: TextStyle(fontSize: 13)),
                            SizedBox(width: 6),
                            Text(
                              '自助餐',
                              style: TextStyle(fontSize: 13, color: Color(0xFF9A9A9A)),
                            ),
                          ],
                        ),
                      ),
                    ),
                  ),
                  const SizedBox(width: 8),
                  InkWell(
                    onTap: onTapSearch,
                    borderRadius: BorderRadius.circular(17),
                    child: Container(
                      height: 34,
                      padding: const EdgeInsets.symmetric(horizontal: 15),
                      decoration: BoxDecoration(
                        color: MpColors.yellow,
                        borderRadius: BorderRadius.circular(17),
                      ),
                      alignment: Alignment.center,
                      child: const Text(
                        '搜索',
                        style: TextStyle(
                          fontSize: 13,
                          fontWeight: FontWeight.w700,
                          color: Color(0xFF3D2F00),
                        ),
                      ),
                    ),
                  ),
                  const SizedBox(width: 10),
                  InkWell(
                    onTap: onTapOrder,
                    borderRadius: BorderRadius.circular(8),
                    child: const Padding(
                      padding: EdgeInsets.symmetric(horizontal: 2, vertical: 2),
                      child: Column(
                        mainAxisSize: MainAxisSize.min,
                        children: [
                          Text('📋', style: TextStyle(fontSize: 15)),
                          Text(
                            '订单',
                            style: TextStyle(fontSize: 9, color: Color(0xFF555555)),
                          ),
                        ],
                      ),
                    ),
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

class _SpecialSection extends StatelessWidget {
  const _SpecialSection({
    required this.items,
    required this.onOpen,
    required this.onMore,
  });

  final dynamic items;
  final void Function(String id) onOpen;
  final VoidCallback onMore;

  List<Widget> _cells() {
    final List<Widget> out = [];
    for (var i = 0; i < items.length; i++) {
      if (i > 0) out.add(const SizedBox(width: 8));
      final dynamic cell = items[i];
      final String id = '${cell['id']}';
      out.add(
        SizedBox(
          width: 78,
          child: InkWell(
            onTap: () => onOpen(id),
            child: _SpecialItem(data: cell),
          ),
        ),
      );
    }
    return out;
  }

  @override
  Widget build(BuildContext context) {
    return MpSection(
      margin: const EdgeInsets.fromLTRB(8, 8, 8, 0),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              const Text(
                '特价团',
                style: TextStyle(fontSize: 15, fontWeight: FontWeight.w700),
              ),
              const SizedBox(width: 5),
              const Text(
                '天天有低价',
                style: TextStyle(fontSize: 9.5, color: Color(0xFFFF6B00)),
              ),
              const Spacer(),
              InkWell(
                onTap: onMore,
                borderRadius: BorderRadius.circular(6),
                child: const Padding(
                  padding: EdgeInsets.symmetric(horizontal: 2, vertical: 2),
                  child: Row(
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      Text(
                        '查看更多',
                        style: TextStyle(fontSize: 9.5, color: Color(0xFF999999)),
                      ),
                      Icon(
                        Icons.chevron_right,
                        size: 13,
                        color: Color(0xFF999999),
                      ),
                    ],
                  ),
                ),
              ),
            ],
          ),
          const SizedBox(height: 10),
          SingleChildScrollView(
            scrollDirection: Axis.horizontal,
            child: Row(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: _cells(),
            ),
          ),
        ],
      ),
    );
  }
}

class _SpecialItem extends StatelessWidget {
  const _SpecialItem({required this.data});

  final dynamic data;

  @override
  Widget build(BuildContext context) {
    final dynamic corner = data['corner'];
    final String? cornerText = corner == null ? null : '$corner';
    final String image = '${data['image']}';
    final String shop = '${data['shop']}';
    final String desc = '${data['desc']}';
    final String price = '${data['price']}';
    final String tag = '${data['tag']}';
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Stack(
          children: [
            ClipRRect(
              borderRadius: BorderRadius.circular(8),
              child: Image.asset(
                image,
                width: double.infinity,
                height: 64,
                fit: BoxFit.cover,
              ),
            ),
            if (cornerText != null)
              Positioned(
                left: 0,
                right: 0,
                bottom: 0,
                child: Container(
                  color: const Color(0xCCFF6B00),
                  alignment: Alignment.center,
                  padding: const EdgeInsets.symmetric(vertical: 1),
                  child: Text(
                    cornerText,
                    style: const TextStyle(fontSize: 7.5, color: Colors.white),
                  ),
                ),
              ),
          ],
        ),
        const SizedBox(height: 4),
        Text(
          shop,
          maxLines: 1,
          overflow: TextOverflow.ellipsis,
          style: const TextStyle(fontSize: 11, fontWeight: FontWeight.w600),
        ),
        Text(
          desc,
          maxLines: 1,
          overflow: TextOverflow.ellipsis,
          style: const TextStyle(fontSize: 9.5, color: Color(0xFF777777)),
        ),
        const SizedBox(height: 2),
        Text.rich(
          TextSpan(
            children: [
              const TextSpan(text: '¥', style: TextStyle(fontSize: 8.5)),
              TextSpan(text: price),
            ],
          ),
          style: const TextStyle(
            fontSize: 14,
            color: Color(0xFFFF3B2F),
            fontWeight: FontWeight.w700,
          ),
        ),
        const SizedBox(height: 2),
        Container(
          padding: const EdgeInsets.symmetric(horizontal: 4, vertical: 1),
          decoration: BoxDecoration(
            color: const Color(0xFFFFF6D9),
            borderRadius: BorderRadius.circular(3),
          ),
          child: Text(
            tag,
            style: const TextStyle(fontSize: 8.5, color: Color(0xFFB08200)),
          ),
        ),
      ],
    );
  }
}

class _CatSection extends StatelessWidget {
  const _CatSection({
    required this.items,
    required this.active,
    required this.onSelect,
  });

  final dynamic items;
  final int active;
  final void Function(int index) onSelect;

  List<Widget> _cells() {
    final List<Widget> out = [];
    for (var i = 0; i < items.length; i++) {
      final dynamic item = items[i];
      final int index = i;
      out.add(
        Expanded(
          child: InkWell(
            onTap: () => onSelect(index),
            child: _TgCat(data: item, active: index == active),
          ),
        ),
      );
    }
    return out;
  }

  @override
  Widget build(BuildContext context) {
    return MpSection(
      margin: const EdgeInsets.fromLTRB(8, 8, 8, 0),
      padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 12),
      child: Row(children: _cells()),
    );
  }
}

class _TgCat extends StatelessWidget {
  const _TgCat({required this.data, required this.active});

  final dynamic data;
  final bool active;

  @override
  Widget build(BuildContext context) {
    final Color c1 = Color(data['c1']);
    final Color c2 = Color(data['c2']);
    final String emoji = '${data['emoji']}';
    final String label = '${data['label']}';
    final Border? border = active
        ? Border.all(color: const Color(0xFFE23E5C), width: 1.2)
        : null;
    final FontWeight weight = active ? FontWeight.w700 : FontWeight.w400;
    final Color labelColor = active
        ? const Color(0xFFE23E5C)
        : const Color(0xFF444444);
    return Column(
      children: [
        Container(
          width: 38,
          height: 38,
          decoration: BoxDecoration(
            gradient: LinearGradient(
              begin: Alignment.topLeft,
              end: Alignment.bottomRight,
              colors: [c1, c2],
            ),
            borderRadius: BorderRadius.circular(12),
            border: border,
          ),
          alignment: Alignment.center,
          child: Text(emoji, style: const TextStyle(fontSize: 20)),
        ),
        const SizedBox(height: 4),
        Text(
          label,
          maxLines: 1,
          style: TextStyle(fontSize: 9, color: labelColor, fontWeight: weight),
        ),
      ],
    );
  }
}

class _DealCard extends StatelessWidget {
  const _DealCard({required this.data, required this.onTap});

  final dynamic data;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    final String image = '${data['image']}';
    final String title = '${data['title']}';
    final String sub = '${data['sub']}';
    final String rating = '${data['rating']}';
    final String shop = '${data['shop']}';
    final String distance = '${data['distance']}';
    final String price = '${data['price']}';
    final String discount = '${data['discount']}';
    final String oldPrice = '${data['oldPrice']}';
    return InkWell(
      onTap: onTap,
      borderRadius: BorderRadius.circular(12),
      child: Container(
        margin: const EdgeInsets.fromLTRB(8, 8, 8, 0),
        padding: const EdgeInsets.all(10),
        decoration: BoxDecoration(
          color: const Color(0xFFFFFFFF),
          borderRadius: BorderRadius.circular(12),
        ),
        child: Row(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Stack(
              children: [
                MpThumb(image: image, width: 100, height: 100, radius: 9),
                Positioned(
                  left: 0,
                  bottom: 0,
                  child: Container(
                    padding: const EdgeInsets.symmetric(horizontal: 4, vertical: 1),
                    decoration: const BoxDecoration(
                      color: Color(0xCCFF6B00),
                      borderRadius: BorderRadius.only(topRight: Radius.circular(5)),
                    ),
                    child: const Text(
                      '特价团',
                      style: TextStyle(fontSize: 8, color: Colors.white),
                    ),
                  ),
                ),
              ],
            ),
            const SizedBox(width: 10),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    title,
                    maxLines: 2,
                    overflow: TextOverflow.ellipsis,
                    style: const TextStyle(
                      fontSize: 13.5,
                      fontWeight: FontWeight.w600,
                      height: 1.3,
                    ),
                  ),
                  const SizedBox(height: 4),
                  Text(
                    sub,
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                    style: const TextStyle(fontSize: 10, color: Color(0xFF777777)),
                  ),
                  const SizedBox(height: 5),
                  Row(
                    children: [
                      Text(
                        rating,
                        style: const TextStyle(
                          fontSize: 9.5,
                          fontWeight: FontWeight.w600,
                          color: Color(0xFFFF6B00),
                        ),
                      ),
                      const SizedBox(width: 6),
                      Expanded(
                        child: Text(
                          shop,
                          maxLines: 1,
                          overflow: TextOverflow.ellipsis,
                          style: const TextStyle(
                            fontSize: 9.5,
                            color: Color(0xFF999999),
                          ),
                        ),
                      ),
                      Text(
                        distance,
                        style: const TextStyle(
                          fontSize: 9.5,
                          color: Color(0xFF999999),
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 5),
                  Row(
                    crossAxisAlignment: CrossAxisAlignment.end,
                    children: [
                      Text.rich(
                        TextSpan(
                          children: [
                            const TextSpan(text: '¥', style: TextStyle(fontSize: 10)),
                            TextSpan(text: price),
                          ],
                        ),
                        style: const TextStyle(
                          fontSize: 18,
                          color: Color(0xFFFF3B2F),
                          fontWeight: FontWeight.w700,
                        ),
                      ),
                      const SizedBox(width: 6),
                      Text(
                        discount,
                        style: const TextStyle(fontSize: 9, color: Color(0xFFB08200)),
                      ),
                      const SizedBox(width: 5),
                      Text(
                        oldPrice,
                        style: const TextStyle(
                          fontSize: 9.5,
                          color: Color(0xFFA6A6A6),
                          decoration: TextDecoration.lineThrough,
                        ),
                      ),
                      const Spacer(),
                      Container(
                        padding: const EdgeInsets.symmetric(
                          horizontal: 12,
                          vertical: 5,
                        ),
                        decoration: BoxDecoration(
                          gradient: const LinearGradient(
                            colors: [Color(0xFFFF8A00), Color(0xFFFF6B00)],
                          ),
                          borderRadius: BorderRadius.circular(14),
                        ),
                        child: const Text(
                          '抢',
                          style: TextStyle(
                            fontSize: 12,
                            fontWeight: FontWeight.w700,
                            color: Colors.white,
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
