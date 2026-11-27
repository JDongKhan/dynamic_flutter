import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../base/app_navigator.dart';
import '../viewmodels/travel_vm.dart';
import '../widgets/mp_ui.dart';

/// 酒店民宿查询列表（`/travel/hotel/list`），按 `img/1.jpg` 还原：
/// 黄色头部（返回 + 城市/日期 + 搜索 + 攻略/地图）→ 排序行 → 筛选胶囊 → 酒店卡片。
///
/// 点酒店卡片 → [TravelVm.openHotel] → `/travel/hotel`（详情）。
@PatchEntry()
class TravelHotelListPage extends StatelessWidget {
  const TravelHotelListPage({super.key});

  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider<TravelVm>.value(
      value: TravelStore.vm,
      child: const _HotelListView(),
    );
  }
}

class _HotelListView extends StatelessWidget {
  const _HotelListView();

  @override
  Widget build(BuildContext context) {
    final vm = context.watch<TravelVm>();
    if (vm.hotels == null) {
      return Scaffold(
        backgroundColor: MpColors.bg,
        body: Center(
          child: InkWell(
            onTap: () => vm.load(),
            child: const Padding(
              padding: EdgeInsets.all(16),
              child: Text(
                '数据加载失败，点此重试',
                style: TextStyle(fontSize: 13, color: Color(0xFF888888)),
              ),
            ),
          ),
        ),
      );
    }
    final dynamic items = vm.hotels;
    final List<Widget> cards = [];
    if (items != null) {
      for (var i = 0; i < items.length; i++) {
        final int index = i;
        cards.add(_HotelCard(vm: vm, index: index));
      }
    }
    cards.add(
      const Padding(
        padding: EdgeInsets.fromLTRB(12, 12, 12, 0),
        child: Text(
          '筛完这波酒店，换个日期还能更便宜',
          style: TextStyle(fontSize: 11, color: Color(0xFF999999)),
          textAlign: TextAlign.center,
        ),
      ),
    );
    return Scaffold(
      backgroundColor: MpColors.bg,
      body: Column(
        children: [
          _HotelListHeader(vm: vm),
          _HotelSortBar(vm: vm),
          Expanded(
            child: ListView(
              padding: const EdgeInsets.only(bottom: 16),
              children: [
                _HotelChips(vm: vm),
                Column(children: cards),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

/// 浅黄头：返回 + 城市/日期 + 搜索框 + 攻略 / 地图。
class _HotelListHeader extends StatelessWidget {
  const _HotelListHeader({required this.vm});

  final TravelVm vm;

  Widget _iconEntry(IconData icon, String label) {
    return Padding(
      padding: const EdgeInsets.only(left: 10),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          Icon(icon, size: 18, color: const Color(0xFF222222)),
          const SizedBox(height: 2),
          Text(
            label,
            style: const TextStyle(fontSize: 9.5, color: Color(0xFF444444)),
          ),
        ],
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    return Container(
      color: const Color(0xFFFFF7DC),
      child: SafeArea(
        bottom: false,
        child: Padding(
          padding: const EdgeInsets.fromLTRB(2, 14, 8, 8),
          child: Row(
            crossAxisAlignment: CrossAxisAlignment.center,
            children: [
              IconButton(
                padding: EdgeInsets.zero,
                constraints: const BoxConstraints(minWidth: 30),
                onPressed: () => AppNavigator.back(),
                icon: const Icon(Icons.chevron_left_rounded, size: 26),
              ),
              Expanded(
                child: Container(
                  height: 44,
                  decoration: BoxDecoration(
                    color: const Color(0xFFFFFFFF),
                    borderRadius: BorderRadius.circular(22),
                  ),
                  child: Row(
                    children: [
                      const SizedBox(width: 12),
                      Row(
                        mainAxisSize: MainAxisSize.min,
                        children: [
                          Text(
                            vm.hotelCity,
                            style: const TextStyle(
                              fontSize: 15,
                              fontWeight: FontWeight.w700,
                              color: Color(0xFF111111),
                            ),
                          ),
                          const Icon(
                            Icons.keyboard_arrow_down_rounded,
                            size: 15,
                            color: Color(0xFF111111),
                          ),
                        ],
                      ),
                      const SizedBox(width: 7),
                      Column(
                        mainAxisAlignment: MainAxisAlignment.center,
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(
                            vm.checkInText,
                            style: const TextStyle(
                              fontSize: 9.5,
                              color: Color(0xFF555555),
                            ),
                          ),
                          Text(
                            vm.checkOutText,
                            style: const TextStyle(
                              fontSize: 9.5,
                              color: Color(0xFF555555),
                            ),
                          ),
                        ],
                      ),
                      Container(
                        width: 0.7,
                        height: 24,
                        margin: const EdgeInsets.fromLTRB(8, 0, 8, 0),
                        color: const Color(0xFFEDEDED),
                      ),
                      const Icon(
                        Icons.search_rounded,
                        size: 16,
                        color: Color(0xFF9A9A9A),
                      ),
                      const SizedBox(width: 4),
                      Expanded(
                        child: Text(
                          vm.hotelKeyword,
                          maxLines: 1,
                          overflow: TextOverflow.ellipsis,
                          style: const TextStyle(
                            fontSize: 13,
                            color: Color(0xFF333333),
                          ),
                        ),
                      ),
                      const SizedBox(width: 8),
                    ],
                  ),
                ),
              ),
              _iconEntry(Icons.menu_book_outlined, '攻略'),
              _iconEntry(Icons.map_outlined, '地图'),
            ],
          ),
        ),
      ),
    );
  }
}

class _HotelSortBar extends StatelessWidget {
  const _HotelSortBar({required this.vm});

  final TravelVm vm;

  @override
  Widget build(BuildContext context) {
    final dynamic sorts = vm.sortLabels;
    final List<Widget> rows = [];
    if (sorts != null) {
      for (var i = 0; i < sorts.length; i++) {
        final int index = i;
        final dynamic sortItem = sorts[i];
        final bool on = index == vm.sortIndex;
        rows.add(
          Expanded(
            child: InkWell(
              onTap: () => vm.pickSort(index),
              child: Row(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  Text(
                    '$sortItem',
                    style: TextStyle(
                      fontSize: 12.5,
                      color: on ? const Color(0xFF111111) : const Color(0xFF666666),
                      fontWeight: on ? FontWeight.w700 : FontWeight.w400,
                    ),
                  ),
                  const Icon(Icons.keyboard_arrow_down_rounded, size: 13),
                ],
              ),
            ),
          ),
        );
      }
    }
    return Container(
      color: const Color(0xFFFFFFFF),
      padding: const EdgeInsets.symmetric(vertical: 9),
      child: Row(children: rows),
    );
  }
}

class _HotelChips extends StatelessWidget {
  const _HotelChips({required this.vm});

  final TravelVm vm;

  @override
  Widget build(BuildContext context) {
    final dynamic chips = vm.hotelChips;
    final List<Widget> rows = [];
    if (chips != null) {
      for (var i = 0; i < chips.length; i++) {
        final int index = i;
        final dynamic chipItem = chips[i];
        final bool on = index == vm.chipIndex;
        final bool hot = index == 0;
        final Color bg = on
            ? const Color(0xFFFFE2D2)
            : const Color(0xFFFFFFFF);
        final Color fg = on || hot
            ? const Color(0xFFE23A1E)
            : const Color(0xFF444444);
        rows.add(
          InkWell(
            onTap: () => vm.pickChip(index),
            borderRadius: BorderRadius.circular(14),
            child: Container(
              margin: const EdgeInsets.only(right: 8),
              padding: const EdgeInsets.symmetric(horizontal: 11, vertical: 6),
              decoration: BoxDecoration(
                color: bg,
                borderRadius: BorderRadius.circular(14),
                border: Border.all(
                  color: on || hot
                      ? const Color(0xFFFFB79C)
                      : const Color(0xFFEAEAEA),
                  width: 0.6,
                ),
              ),
              child: Text(
                '$chipItem',
                style: TextStyle(
                  fontSize: 11.5,
                  color: fg,
                  fontWeight: (on || hot) ? FontWeight.w600 : FontWeight.w400,
                ),
              ),
            ),
          ),
        );
      }
    }
    return Container(
      color: MpColors.bg,
      child: SingleChildScrollView(
        scrollDirection: Axis.horizontal,
        padding: const EdgeInsets.fromLTRB(8, 8, 8, 4),
        child: Row(children: rows),
      ),
    );
  }
}

class _HotelCard extends StatelessWidget {
  const _HotelCard({required this.vm, required this.index});

  final TravelVm vm;
  final int index;

  Widget _badge(String text, String kind) {
    Color bg = const Color(0xFFFFF0B0);
    Color fg = const Color(0xFF7A5B00);
    if (kind == 'live') {
      bg = const Color(0xFFFF3B2F);
      fg = const Color(0xFFFFFFFF);
    } else if (kind == 'member') {
      bg = const Color(0xFFF0E4FF);
      fg = const Color(0xFF7A3DE2);
    }
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 4, vertical: 1),
      decoration: BoxDecoration(
        color: bg,
        borderRadius: BorderRadius.circular(3),
      ),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          Text(
            text,
            style: TextStyle(fontSize: 9, color: fg, fontWeight: FontWeight.w600),
          ),
        ],
      ),
    );
  }

  Widget _tag(String text) {
    return Padding(
      padding: const EdgeInsets.only(right: 4, bottom: 3),
      child: Container(
        padding: const EdgeInsets.symmetric(horizontal: 3, vertical: 1),
        decoration: BoxDecoration(
          color: const Color(0xFFF4F7FF),
          borderRadius: BorderRadius.circular(3),
        ),
        child: Text(
          text,
          style: const TextStyle(fontSize: 9, color: Color(0xFF5B7CB8)),
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final dynamic item = vm.hotels[index];
    final dynamic tags = item['tags'];
    final List<Widget> tagViews = [];
    if (tags != null) {
      for (var t = 0; t < tags.length; t++) {
        tagViews.add(_tag('${tags[t]}'));
      }
    }
    final String stat = '${item['stat']}';
    final bool good = '${item['statKind']}' == 'good';
    final String sales = '${item['sales']}';
    final String low = item['low'] == null ? '' : '${item['low']}';

    final bool hasCorner = '${item['badgeKind']}' != 'live';
    final List<Widget> thumbStack = [
      MpThumb(image: '${item['image']}', width: 98, height: 98, radius: 6),
    ];
    if (hasCorner) {
      thumbStack.add(
        Positioned(
          left: 3,
          top: 3,
          child: _badge('${item['badge']}', '${item['badgeKind']}'),
        ),
      );
    }
    final Widget thumb = Stack(children: thumbStack);

    final Widget info = Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Row(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            if ('${item['badgeKind']}' == 'live')
              Container(
                margin: const EdgeInsets.only(right: 4, top: 2),
                padding: const EdgeInsets.symmetric(horizontal: 3, vertical: 1),
                decoration: BoxDecoration(
                  color: const Color(0xFFFFF1F0),
                  border: Border.all(color: const Color(0xFFFF3B2F), width: 0.6),
                  borderRadius: BorderRadius.circular(3),
                ),
                child: const Row(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    Icon(Icons.circle, size: 5, color: Color(0xFFFF3B2F)),
                    SizedBox(width: 2),
                    Text(
                      '直播中',
                      style: TextStyle(fontSize: 9, color: Color(0xFFFF3B2F)),
                    ),
                  ],
                ),
              ),
            Expanded(
              child: Text(
                '${item['name']}',
                maxLines: 2,
                overflow: TextOverflow.ellipsis,
                style: const TextStyle(
                  fontSize: 13.5,
                  fontWeight: FontWeight.w700,
                  color: Color(0xFF111111),
                  height: 1.25,
                ),
              ),
            ),
            const SizedBox(width: 4),
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 3, vertical: 1),
              decoration: BoxDecoration(
                color: const Color(0xFFFFF6E0),
                borderRadius: BorderRadius.circular(3),
              ),
              child: Text(
                '${item['type']}',
                style: const TextStyle(fontSize: 9.5, color: Color(0xFF9C7B22)),
              ),
            ),
          ],
        ),
        const SizedBox(height: 3),
        Row(
          children: [
            Text(
              '${item['rating']}',
              style: const TextStyle(
                fontSize: 12.5,
                fontWeight: FontWeight.w700,
                color: Color(0xFFFF6B00),
              ),
            ),
            const SizedBox(width: 3),
            Text(
              '${item['ratingWord']}',
              style: const TextStyle(fontSize: 11, color: Color(0xFFFF6B00)),
            ),
            const SizedBox(width: 5),
            Expanded(
              child: Text(
                '${item['quote']}',
                maxLines: 1,
                overflow: TextOverflow.ellipsis,
                style: const TextStyle(fontSize: 10.5, color: Color(0xFF888888)),
              ),
            ),
          ],
        ),
        const SizedBox(height: 2),
        Text(
          '${item['where']}',
          maxLines: 1,
          overflow: TextOverflow.ellipsis,
          style: const TextStyle(fontSize: 10.5, color: Color(0xFF999999)),
        ),
        const SizedBox(height: 4),
        Wrap(children: tagViews),
        if (low != '')
          Padding(
            padding: const EdgeInsets.only(bottom: 2),
            child: Text(
              low,
              style: const TextStyle(fontSize: 10, color: Color(0xFFE23A1E)),
            ),
          ),
        Row(
          children: [
            Text(
              stat,
              style: TextStyle(
                fontSize: 10.5,
                color: good ? const Color(0xFFFF6B00) : const Color(0xFF888888),
              ),
            ),
            if (sales != '')
              Padding(
                padding: const EdgeInsets.only(left: 6),
                child: Text(
                  sales,
                  style: const TextStyle(fontSize: 10.5, color: Color(0xFF888888)),
                ),
              ),
          ],
        ),
      ],
    );

    return Container(
      margin: const EdgeInsets.fromLTRB(8, 8, 8, 0),
      padding: const EdgeInsets.all(9),
      decoration: BoxDecoration(
        color: const Color(0xFFFFFFFF),
        borderRadius: BorderRadius.circular(8),
      ),
      child: InkWell(
        onTap: () => vm.openHotel(index),
        child: Row(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            thumb,
            const SizedBox(width: 9),
            Expanded(child: info),
            const SizedBox(width: 6),
            Column(
              crossAxisAlignment: CrossAxisAlignment.end,
              children: [
                Row(
                  mainAxisSize: MainAxisSize.min,
                  crossAxisAlignment: CrossAxisAlignment.end,
                  children: [
                    if ('${item['origin']}' != '0')
                      Padding(
                        padding: const EdgeInsets.only(right: 3, bottom: 2),
                        child: Text(
                          '¥${item['origin']}',
                          style: const TextStyle(
                            fontSize: 10,
                            color: Color(0xFFAAAAAA),
                            decoration: TextDecoration.lineThrough,
                          ),
                        ),
                      ),
                    Text(
                      '¥${item['price']}',
                      style: const TextStyle(
                        fontSize: 16,
                        fontWeight: FontWeight.w700,
                        color: Color(0xFFE23A1E),
                      ),
                    ),
                    const Padding(
                      padding: EdgeInsets.only(left: 1, bottom: 2),
                      child: Text(
                        '起',
                        style: TextStyle(fontSize: 9.5, color: Color(0xFF555555)),
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 4),
                Container(
                  padding: const EdgeInsets.symmetric(horizontal: 3, vertical: 1),
                  decoration: BoxDecoration(
                    border: Border.all(color: const Color(0xFFFFC4B0), width: 0.6),
                    borderRadius: BorderRadius.circular(3),
                  ),
                  child: Text(
                    '${item['coupon']}|${item['cut']}',
                    style: const TextStyle(fontSize: 9, color: Color(0xFFE23A1E)),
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

// ===========================================================================
// 机票火车票（img/21.jpg）
// ===========================================================================
