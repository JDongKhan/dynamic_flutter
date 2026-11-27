import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../base/app_navigator.dart';
import '../viewmodels/travel_vm.dart';
import '../widgets/mp_ui.dart';

/// 酒店详情（`/travel/hotel`），按 `img/2.jpg` 还原：
/// 大图相册 + 店名 / 数据行 / 评分卡 / 红包券 / 预订 tab / 日期选择 / 房型卡。
///
/// 房型「抢」→ `TravelVm.bookRoom` → `/travel/hotel/order`。
@PatchEntry()
class TravelHotelPage extends StatelessWidget {
  const TravelHotelPage({super.key});

  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider<TravelVm>.value(
      value: TravelStore.vm,
      child: const _HotelView(),
    );
  }
}

class _HotelView extends StatelessWidget {
  const _HotelView();

  @override
  Widget build(BuildContext context) {
    final vm = context.watch<TravelVm>();
    final dynamic doc = vm.hotelDoc;
    if (doc == null) {
      return const Scaffold(
        backgroundColor: MpColors.bg,
        body: Center(
          child: Text(
            '加载中…',
            style: TextStyle(fontSize: 13, color: Color(0xFF888888)),
          ),
        ),
      );
    }
    final List<Widget> body = [
      _Gallery(vm: vm),
      _HotelInfo(vm: vm),
      _RatingCard(vm: vm),
      _CouponRow(vm: vm),
      _DetailTabs(vm: vm),
      _BookingCard(vm: vm),
      _QuickChips(vm: vm),
    ];
    final dynamic rooms = vm.roomList;
    if (rooms != null) {
      for (var i = 0; i < rooms.length; i++) {
        final int index = i;
        body.add(_RoomCard(vm: vm, index: index));
      }
    }
    body.add(const SizedBox(height: 70));
    return Scaffold(
      backgroundColor: MpColors.bg,
      body: Stack(
        children: [
          ListView(children: body),
          Positioned(left: 0, right: 0, bottom: 0, child: _AskBar(vm: vm)),
        ],
      ),
    );
  }
}

/// 顶部大图相册：浮层 tab + 返回 / 收藏 / 分享 / 更多 + 直播头像。
class _Gallery extends StatelessWidget {
  const _Gallery({required this.vm});

  final TravelVm vm;

  Widget _tab(int i, dynamic item) {
    final bool on = i == vm.galleryTab;
    return InkWell(
      onTap: () => vm.pickGallery(i),
      child: Padding(
        padding: const EdgeInsets.only(right: 14),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            Text(
              '${item['tab']}',
              style: TextStyle(
                fontSize: on ? 12.5 : 11.5,
                color: const Color(0xFFFFFFFF),
                fontWeight: on ? FontWeight.w700 : FontWeight.w400,
              ),
            ),
            const SizedBox(height: 2),
            Container(
              width: on ? 16 : 0,
              height: 2,
              color: const Color(0xFFFFFFFF),
            ),
          ],
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final dynamic gallery = vm.gallery;
    final dynamic current = gallery == null ? null : gallery[vm.galleryTab];
    final String image = current == null ? 'assets/cabin.jpg' : '${current['image']}';
    final List<Widget> tabs = [];
    if (gallery != null) {
      for (var i = 0; i < gallery.length; i++) {
        tabs.add(_tab(i, gallery[i]));
      }
    }
    return SizedBox(
      height: 250,
      child: Stack(
        children: [
          Positioned.fill(
            child: Image.asset(image, fit: BoxFit.cover),
          ),
          Positioned.fill(
            child: DecoratedBox(
              decoration: BoxDecoration(
                gradient: LinearGradient(
                  begin: Alignment.topCenter,
                  end: Alignment.bottomCenter,
                  colors: [
                    Color(0x66000000),
                    Color(0x00000000),
                    Color(0x88000000),
                  ],
                ),
              ),
            ),
          ),
          Positioned(
            left: 4,
            right: 8,
            top: 0,
            child: SafeArea(
              bottom: false,
              child: Row(
                children: [
                  IconButton(
                    onPressed: () => AppNavigator.back(),
                    icon: const Icon(
                      Icons.chevron_left_rounded,
                      size: 28,
                      color: Color(0xFFFFFFFF),
                    ),
                  ),
                  const Spacer(),
                  const Padding(
                    padding: EdgeInsets.only(right: 6),
                    child: Icon(
                      Icons.favorite_border_rounded,
                      size: 21,
                      color: Color(0xFFFFFFFF),
                    ),
                  ),
                  const Padding(
                    padding: EdgeInsets.only(right: 6),
                    child: Icon(
                      Icons.ios_share_rounded,
                      size: 20,
                      color: Color(0xFFFFFFFF),
                    ),
                  ),
                  const Icon(
                    Icons.more_horiz_rounded,
                    size: 22,
                    color: Color(0xFFFFFFFF),
                  ),
                ],
              ),
            ),
          ),
          Positioned(
            left: 8,
            top: 44,
            child: Container(
              padding: const EdgeInsets.fromLTRB(2, 2, 8, 2),
              decoration: BoxDecoration(
                color: const Color(0x99000000),
                borderRadius: BorderRadius.circular(14),
              ),
              child: Row(
                children: [
                  Container(
                    width: 22,
                    height: 22,
                    decoration: const BoxDecoration(
                      color: Color(0xFFFFD400),
                      shape: BoxShape.circle,
                    ),
                    alignment: Alignment.center,
                    child: const Text('🏨', style: TextStyle(fontSize: 11)),
                  ),
                  const SizedBox(width: 4),
                  const Text(
                    '直播中',
                    style: TextStyle(fontSize: 10, color: Color(0xFFFFFFFF)),
                  ),
                ],
              ),
            ),
          ),
          Positioned(
            left: 12,
            bottom: 10,
            child: Row(children: tabs),
          ),
        ],
      ),
    );
  }
}

/// 店名 / 类型 / 开业年 / 旗下 + 数据行。
class _HotelInfo extends StatelessWidget {
  const _HotelInfo({required this.vm});

  final TravelVm vm;

  Widget _stat(String value, String label) {
    return Row(
      crossAxisAlignment: CrossAxisAlignment.end,
      children: [
        Text(
          value,
          style: const TextStyle(
            fontSize: 12,
            fontWeight: FontWeight.w700,
            color: Color(0xFF111111),
          ),
        ),
        if (label != '')
          Padding(
            padding: const EdgeInsets.only(left: 2, bottom: 1),
            child: Text(
              label,
              style: const TextStyle(fontSize: 10, color: Color(0xFF888888)),
            ),
          ),
      ],
    );
  }

  @override
  Widget build(BuildContext context) {
    final dynamic doc = vm.hotelDoc;
    final dynamic amenities = doc['amenities'];
    final List<Widget> amenityChips = [];
    if (amenities != null) {
      for (var i = 0; i < amenities.length; i++) {
        final dynamic amenity = amenities[i];
        final String icon = '${amenity['icon']}';
        final String label = '${amenity['label']}';
        amenityChips.add(
          Padding(
            padding: const EdgeInsets.only(right: 6),
            child: Row(
              mainAxisSize: MainAxisSize.min,
              children: [
                Text(
                  icon,
                  style: const TextStyle(fontSize: 10),
                ),
                const SizedBox(width: 2),
                Text(
                  label,
                  style: const TextStyle(fontSize: 10.5, color: Color(0xFF666666)),
                ),
              ],
            ),
          ),
        );
      }
    }
    return Container(
      color: const Color(0xFFFFFFFF),
      padding: const EdgeInsets.fromLTRB(12, 12, 12, 10),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Expanded(
                child: Text(
                  '${doc['name']}',
                  style: const TextStyle(
                    fontSize: 17,
                    fontWeight: FontWeight.w700,
                    color: Color(0xFF111111),
                    height: 1.25,
                  ),
                ),
              ),
            ],
          ),
          const SizedBox(height: 5),
          Row(
            children: [
              Text(
                '${doc['type']}',
                style: const TextStyle(fontSize: 11, color: Color(0xFF888888)),
              ),
              const SizedBox(width: 6),
              Text(
                '${doc['opened']}',
                style: const TextStyle(fontSize: 11, color: Color(0xFF888888)),
              ),
              const SizedBox(width: 6),
              Text(
                '${doc['brand']} ›',
                style: const TextStyle(fontSize: 11, color: Color(0xFF3355AA)),
              ),
            ],
          ),
          const SizedBox(height: 8),
          Row(
            children: [
              _stat('${doc['sales']}', '${doc['salesLabel']}'),
              const Padding(
                padding: EdgeInsets.symmetric(horizontal: 6),
                child: Text('|', style: TextStyle(fontSize: 10, color: Color(0xFFDDDDDD))),
              ),
              _stat('${doc['latest']}', '${doc['latestLabel']}'),
              const Spacer(),
              const Text(
                '亮点设施 ›',
                style: TextStyle(fontSize: 11, color: Color(0xFF3355AA)),
              ),
            ],
          ),
          const SizedBox(height: 6),
          Wrap(children: amenityChips),
        ],
      ),
    );
  }
}

/// 评分卡：4.7 棒 + 点评摘录 + 距离 + 地图按钮。
class _RatingCard extends StatelessWidget {
  const _RatingCard({required this.vm});

  final TravelVm vm;

  @override
  Widget build(BuildContext context) {
    final dynamic doc = vm.hotelDoc;
    return Container(
      margin: const EdgeInsets.fromLTRB(8, 8, 8, 0),
      padding: const EdgeInsets.all(10),
      decoration: BoxDecoration(
        color: const Color(0xFFFFFFFF),
        borderRadius: BorderRadius.circular(10),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            crossAxisAlignment: CrossAxisAlignment.center,
            children: [
              Text(
                '${doc['rating']}',
                style: const TextStyle(
                  fontSize: 20,
                  fontWeight: FontWeight.w700,
                  color: Color(0xFFFF6B00),
                ),
              ),
              const SizedBox(width: 4),
              Text(
                '${doc['ratingWord']}',
                style: const TextStyle(
                  fontSize: 12,
                  fontWeight: FontWeight.w600,
                  color: Color(0xFFFF6B00),
                ),
              ),
              const SizedBox(width: 6),
              Text(
                '${doc['reviews']}',
                style: const TextStyle(fontSize: 11, color: Color(0xFF888888)),
              ),
              const Spacer(),
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
                decoration: BoxDecoration(
                  color: const Color(0xFFF3F6FF),
                  borderRadius: BorderRadius.circular(10),
                ),
                child: const Text(
                  '地图',
                  style: TextStyle(fontSize: 10.5, color: Color(0xFF3355AA)),
                ),
              ),
            ],
          ),
          const SizedBox(height: 6),
          Text(
            '${doc['quote']}',
            style: const TextStyle(fontSize: 11.5, color: Color(0xFF555555)),
          ),
          const SizedBox(height: 4),
          Row(
            children: [
              const Icon(Icons.place_outlined, size: 12, color: Color(0xFF888888)),
              const SizedBox(width: 2),
              Expanded(
                child: Text(
                  '${doc['distance']}',
                  style: const TextStyle(fontSize: 10.5, color: Color(0xFF888888)),
                ),
              ),
            ],
          ),
        ],
      ),
    );
  }
}

/// 支付红包横排。
class _CouponRow extends StatelessWidget {
  const _CouponRow({required this.vm});

  final TravelVm vm;

  Widget _coupon(dynamic text) {
    final String raw = '$text';
    return Container(
      width: 74,
      margin: const EdgeInsets.only(right: 6),
      padding: const EdgeInsets.symmetric(vertical: 6),
      decoration: BoxDecoration(
        color: const Color(0xFFFFF4EC),
        borderRadius: BorderRadius.circular(6),
        border: Border.all(color: const Color(0xFFFFD9C2), width: 0.6),
      ),
      child: Column(
        children: [
          Text(
            raw,
            maxLines: 1,
            overflow: TextOverflow.ellipsis,
            style: const TextStyle(fontSize: 9, color: Color(0xFFE23A1E)),
          ),
          const SizedBox(height: 3),
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 7, vertical: 1),
            decoration: BoxDecoration(
              color: const Color(0xFFE23A1E),
              borderRadius: BorderRadius.circular(6),
            ),
            child: const Text(
              '领取',
              style: TextStyle(
                fontSize: 9,
                color: Color(0xFFFFFFFF),
                fontWeight: FontWeight.w600,
              ),
            ),
          ),
        ],
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final dynamic coupons = vm.detailCoupons;
    final List<Widget> rows = [];
    if (coupons != null) {
      for (var i = 0; i < coupons.length; i++) {
        rows.add(_coupon(coupons[i]));
      }
    }
    return Container(
      margin: const EdgeInsets.fromLTRB(8, 8, 8, 0),
      padding: const EdgeInsets.fromLTRB(10, 8, 10, 8),
      decoration: BoxDecoration(
        color: const Color(0xFFFFFFFF),
        borderRadius: BorderRadius.circular(10),
      ),
      child: Row(
        children: [
          Expanded(
            child: SingleChildScrollView(
              scrollDirection: Axis.horizontal,
              child: Row(children: rows),
            ),
          ),
          const Padding(
            padding: EdgeInsets.only(left: 4),
            child: Text(
              '全部 ›',
              style: TextStyle(fontSize: 10.5, color: Color(0xFF888888)),
            ),
          ),
        ],
      ),
    );
  }
}

/// 详情信息 tab：预订 / 评价 / 设施 / 周边。
class _DetailTabs extends StatelessWidget {
  const _DetailTabs({required this.vm});

  final TravelVm vm;

  @override
  Widget build(BuildContext context) {
    final dynamic doc = vm.hotelDoc;
    final dynamic tabs = doc['tabs'];
    final List<Widget> rows = [];
    if (tabs != null) {
      for (var i = 0; i < tabs.length; i++) {
        final int index = i;
        final dynamic tabItem = tabs[i];
        final bool on = index == vm.detailTab;
        String label = '$tabItem';
        if (index == 1) label = '评价(${doc['reviews']})';
        rows.add(
          Expanded(
            child: InkWell(
              onTap: () => vm.pickDetailTab(index),
              child: Container(
                padding: const EdgeInsets.symmetric(vertical: 9),
                child: Column(
                  children: [
                    Text(
                      label,
                      style: TextStyle(
                        fontSize: on ? 13 : 12.5,
                        fontWeight: on ? FontWeight.w700 : FontWeight.w400,
                        color: on ? const Color(0xFF111111) : const Color(0xFF777777),
                      ),
                    ),
                    const SizedBox(height: 3),
                    Container(
                      width: on ? 18 : 0,
                      height: 3,
                      decoration: BoxDecoration(
                        color: MpColors.yellow,
                        borderRadius: BorderRadius.circular(2),
                      ),
                    ),
                  ],
                ),
              ),
            ),
          ),
        );
      }
    }
    return Container(
      margin: const EdgeInsets.fromLTRB(8, 8, 8, 0),
      decoration: BoxDecoration(
        color: const Color(0xFFFFFFFF),
        borderRadius: BorderRadius.circular(10),
      ),
      child: Column(
        children: [
          Row(children: rows),
          const Divider(height: 1, color: Color(0xFFF2F2F2)),
        ],
      ),
    );
  }
}

/// 预订卡：日期区间 + 1间·1人 + 切换日期提示。
class _BookingCard extends StatelessWidget {
  const _BookingCard({required this.vm});

  final TravelVm vm;

  @override
  Widget build(BuildContext context) {
    final dynamic doc = vm.hotelDoc;
    final dynamic date = doc['date'];
    return Container(
      margin: const EdgeInsets.fromLTRB(8, 8, 8, 0),
      padding: const EdgeInsets.fromLTRB(12, 10, 12, 12),
      decoration: BoxDecoration(
        color: const Color(0xFFFFFFFF),
        borderRadius: BorderRadius.circular(10),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              const Text(
                '看低价? 切换日期试试',
                style: TextStyle(fontSize: 10.5, color: Color(0xFFFF6B00)),
              ),
              const Spacer(),
              Text(
                '${date['rooms']}',
                style: const TextStyle(fontSize: 11, color: Color(0xFF666666)),
              ),
            ],
          ),
          const SizedBox(height: 8),
          Row(
            crossAxisAlignment: CrossAxisAlignment.center,
            children: [
              Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    '${date['checkIn']}',
                    style: const TextStyle(
                      fontSize: 17,
                      fontWeight: FontWeight.w700,
                      color: Color(0xFF111111),
                    ),
                  ),
                  Text(
                    '${date['inLabel']}',
                    style: const TextStyle(fontSize: 10, color: Color(0xFF888888)),
                  ),
                ],
              ),
              const SizedBox(width: 12),
              Expanded(
                child: Column(
                  children: [
                    Text(
                      '${date['nights']}',
                      style: const TextStyle(fontSize: 10, color: Color(0xFF999999)),
                    ),
                    const SizedBox(height: 2),
                    Container(
                      height: 1,
                      color: const Color(0xFFEEEEEE),
                    ),
                  ],
                ),
              ),
              const SizedBox(width: 12),
              Column(
                crossAxisAlignment: CrossAxisAlignment.end,
                children: [
                  Text(
                    '${date['checkOut']}',
                    style: const TextStyle(
                      fontSize: 17,
                      fontWeight: FontWeight.w700,
                      color: Color(0xFF111111),
                    ),
                  ),
                  Text(
                    '${date['outLabel']}',
                    style: const TextStyle(fontSize: 10, color: Color(0xFF888888)),
                  ),
                ],
              ),
            ],
          ),
        ],
      ),
    );
  }
}

/// 快捷筛选：黄金会员 / 今夜特价 / 大床房 / 双床房 / 筛选。
class _QuickChips extends StatelessWidget {
  const _QuickChips({required this.vm});

  final TravelVm vm;

  Widget _chip(String label, bool hot) {
    return Container(
      margin: const EdgeInsets.only(right: 8),
      padding: const EdgeInsets.symmetric(horizontal: 11, vertical: 6),
      decoration: BoxDecoration(
        color: const Color(0xFFFFFFFF),
        borderRadius: BorderRadius.circular(14),
        border: Border.all(color: const Color(0xFFEAEAEA), width: 0.6),
      ),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          if (hot)
            const Padding(
              padding: EdgeInsets.only(right: 2),
              child: Text('⭐', style: TextStyle(fontSize: 9)),
            ),
          Text(
            label,
            style: const TextStyle(fontSize: 11.5, color: Color(0xFF444444)),
          ),
        ],
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final dynamic doc = vm.hotelDoc;
    final dynamic chips = doc['quickChips'];
    final List<Widget> rows = [];
    if (chips != null) {
      for (var i = 0; i < chips.length; i++) {
        rows.add(_chip('${chips[i]}', i == 1));
      }
    }
    rows.add(_chip('筛选', false));
    return SingleChildScrollView(
      scrollDirection: Axis.horizontal,
      padding: const EdgeInsets.fromLTRB(8, 8, 8, 0),
      child: Row(children: rows),
    );
  }
}

/// 房型卡：图 + 名字 + 规格 + 政策 + 标签 + 仅剩 + 价格 + 「抢」。
class _RoomCard extends StatelessWidget {
  const _RoomCard({required this.vm, required this.index});

  final TravelVm vm;
  final int index;

  Widget _tag(String text) {
    return Padding(
      padding: const EdgeInsets.only(right: 4, top: 4),
      child: Container(
        padding: const EdgeInsets.symmetric(horizontal: 4, vertical: 1),
        decoration: BoxDecoration(
          color: const Color(0xFFF4F7FF),
          borderRadius: BorderRadius.circular(3),
        ),
        child: Text(
          text,
          style: const TextStyle(fontSize: 9.5, color: Color(0xFF5B7CB8)),
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final dynamic item = vm.roomList[index];
    final dynamic tags = item['tags'];
    final List<Widget> tagViews = [];
    if (tags != null) {
      for (var t = 0; t < tags.length; t++) {
        tagViews.add(_tag('${tags[t]}'));
      }
    }
    return Container(
      margin: const EdgeInsets.fromLTRB(8, 8, 8, 0),
      padding: const EdgeInsets.all(10),
      decoration: BoxDecoration(
        color: const Color(0xFFFFFFFF),
        borderRadius: BorderRadius.circular(10),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          if (index == 0)
            Padding(
              padding: const EdgeInsets.only(bottom: 8),
              child: Text(
                '猜你喜欢 · ${item['hint']}',
                style: const TextStyle(fontSize: 11, color: Color(0xFF9A7A2A)),
              ),
            ),
          Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              MpThumb(image: '${item['image']}', width: 92, height: 92, radius: 6),
              const SizedBox(width: 9),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Row(
                      children: [
                        Text(
                          '${item['name']}',
                          style: const TextStyle(
                            fontSize: 14,
                            fontWeight: FontWeight.w700,
                            color: Color(0xFF111111),
                          ),
                        ),
                        const Padding(
                          padding: EdgeInsets.only(left: 2),
                          child: Icon(Icons.chevron_right_rounded, size: 15),
                        ),
                        const Spacer(),
                        if (item['left'] != null)
                          Text(
                            '仅${item['left']}间',
                            style: const TextStyle(
                              fontSize: 10,
                              color: Color(0xFFE23A1E),
                            ),
                          ),
                      ],
                    ),
                    const SizedBox(height: 3),
                    Text(
                      '${item['desc']}',
                      style: const TextStyle(fontSize: 10.5, color: Color(0xFF666666)),
                    ),
                    const SizedBox(height: 3),
                    Text(
                      '${item['policy']}',
                      style: const TextStyle(fontSize: 10.5, color: Color(0xFF999999)),
                    ),
                    Wrap(children: tagViews),
                    const SizedBox(height: 6),
                    Row(
                      crossAxisAlignment: CrossAxisAlignment.end,
                      children: [
                        const Spacer(),
                        const Text(
                          '¥',
                          style: TextStyle(
                            fontSize: 11,
                            color: Color(0xFFE23A1E),
                            fontWeight: FontWeight.w600,
                          ),
                        ),
                        Text(
                          '${item['price']}',
                          style: const TextStyle(
                            fontSize: 18,
                            color: Color(0xFFE23A1E),
                            fontWeight: FontWeight.w700,
                            height: 1.1,
                          ),
                        ),
                        const SizedBox(width: 6),
                        InkWell(
                          onTap: () => vm.bookRoom(index),
                          child: Container(
                            width: 54,
                            padding: const EdgeInsets.symmetric(vertical: 6),
                            decoration: BoxDecoration(
                              color: MpColors.yellow,
                              borderRadius: BorderRadius.circular(15),
                            ),
                            alignment: Alignment.center,
                            child: const Text(
                              '抢',
                              style: TextStyle(
                                fontSize: 13,
                                fontWeight: FontWeight.w700,
                                color: Color(0xFF111111),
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
        ],
      ),
    );
  }
}

/// 底部「问一问」气泡。
class _AskBar extends StatelessWidget {
  const _AskBar({required this.vm});

  final TravelVm vm;

  @override
  Widget build(BuildContext context) {
    return Container(
      color: const Color(0x00FFFFFF),
      padding: const EdgeInsets.fromLTRB(10, 0, 10, 12),
      child: Row(
        children: [
          InkWell(
            onTap: () => AppNavigator.toast('酒店小助手：可以先看看「住就送·20元券包」'),
            child: Container(
              padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
              decoration: BoxDecoration(
                color: const Color(0xFF2B2B2B),
                borderRadius: BorderRadius.circular(18),
              ),
              child: const Row(
                children: [
                  Text('💬', style: TextStyle(fontSize: 12)),
                  SizedBox(width: 4),
                  Text(
                    '问一问',
                    style: TextStyle(fontSize: 12, color: Color(0xFFFFFFFF)),
                  ),
                ],
              ),
            ),
          ),
          const Spacer(),
        ],
      ),
    );
  }
}
