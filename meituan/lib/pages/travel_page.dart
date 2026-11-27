import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../base/app_navigator.dart';
import '../viewmodels/travel_vm.dart';
import '../widgets/mp_ui.dart';

/// 酒店旅行首页（`/travel`）：四个业务入口 + 酒店 / 车票推荐。
///
/// 这一屏只做「入口 + 推荐」，不放查询条件与列表：
/// - 酒店民宿 → `/travel/hotel/list`（查询列表，img/1）→ 详情 → 确认订单 → 支付成功；
/// - 机票火车票 → `/travel/train/list`（火车方案，img/21）→ 车次预订（img/22）。
@PatchEntry()
class TravelPage extends StatelessWidget {
  const TravelPage({super.key});

  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider<TravelVm>.value(
      value: TravelStore.vm,
      child: const _TravelView(),
    );
  }
}

class _TravelView extends StatelessWidget {
  const _TravelView();

  @override
  Widget build(BuildContext context) {
    final vm = context.watch<TravelVm>();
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
    return Scaffold(
      backgroundColor: MpColors.bg,
      body: Column(
        children: [
          _HomeHeader(vm: vm),
          Expanded(
            child: ListView(
              padding: const EdgeInsets.only(bottom: 16),
              children: [
                _EntryGrid(vm: vm),
                _HotelStrip(vm: vm),
                _TrainStrip(vm: vm),
                const Padding(
                  padding: EdgeInsets.fromLTRB(14, 14, 14, 0),
                  child: Text(
                    '酒店民宿、机票火车票按原型查价下单；景点与度假后续接入',
                    style: TextStyle(fontSize: 10.5, color: Color(0xFFAAAAAA)),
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

/// 黄色头部：返回 + 标题 + 城市 / 搜索框。
class _HomeHeader extends StatelessWidget {
  const _HomeHeader({required this.vm});

  final TravelVm vm;

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: const BoxDecoration(
        gradient: LinearGradient(
          begin: Alignment.topCenter,
          end: Alignment.bottomCenter,
          colors: [Color(0xFFFFE08A), Color(0xFFFFF6CC)],
        ),
      ),
      child: SafeArea(
        bottom: false,
        child: Padding(
          padding: const EdgeInsets.fromLTRB(4, 2, 12, 12),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                children: [
                  IconButton(
                    onPressed: () => AppNavigator.back(),
                    icon: const Icon(Icons.chevron_left_rounded, size: 26),
                  ),
                  const Text(
                    '酒店旅行',
                    style: TextStyle(fontSize: 18, fontWeight: FontWeight.w700),
                  ),
                  const Spacer(),
                ],
              ),
              const SizedBox(height: 4),
              Padding(
                padding: const EdgeInsets.only(left: 10, right: 2),
                child: Row(
                  children: [
                    Text(
                      vm.hotelCity,
                      style: const TextStyle(
                        fontSize: 16,
                        fontWeight: FontWeight.w700,
                      ),
                    ),
                    const Icon(Icons.keyboard_arrow_down_rounded, size: 16),
                    const SizedBox(width: 8),
                    Expanded(
                      child: InkWell(
                        onTap: () => vm.openHotelList(),
                        child: Container(
                          height: 36,
                          padding: const EdgeInsets.symmetric(horizontal: 10),
                          decoration: BoxDecoration(
                            color: const Color(0xFFFFFFFF),
                            borderRadius: BorderRadius.circular(18),
                          ),
                          child: Row(
                            children: [
                              const Icon(
                                Icons.search_rounded,
                                size: 16,
                                color: Color(0xFF999999),
                              ),
                              const SizedBox(width: 5),
                              Expanded(
                                child: Text(
                                  '搜索酒店 / 民宿 / 车次',
                                  maxLines: 1,
                                  overflow: TextOverflow.ellipsis,
                                  style: const TextStyle(
                                    fontSize: 12,
                                    color: Color(0xFF666666),
                                  ),
                                ),
                              ),
                              Container(
                                padding: const EdgeInsets.symmetric(
                                  horizontal: 10,
                                  vertical: 3,
                                ),
                                decoration: BoxDecoration(
                                  color: MpColors.yellow,
                                  borderRadius: BorderRadius.circular(12),
                                ),
                                child: const Text(
                                  '搜索',
                                  style: TextStyle(
                                    fontSize: 11,
                                    fontWeight: FontWeight.w600,
                                  ),
                                ),
                              ),
                            ],
                          ),
                        ),
                      ),
                    ),
                  ],
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

/// 四个业务入口（2×2）。生成器不支持把「带闭包的 widget 工厂方法」放在 children 里，
/// 所以四张卡直接内联展开。
class _EntryGrid extends StatelessWidget {
  const _EntryGrid({required this.vm});

  final TravelVm vm;

  Widget _iconCell(String emoji, Color tint) {
    return Container(
      width: 38,
      height: 38,
      decoration: BoxDecoration(
        color: tint,
        borderRadius: BorderRadius.circular(10),
      ),
      alignment: Alignment.center,
      child: Text(emoji, style: const TextStyle(fontSize: 19)),
    );
  }

  @override
  Widget build(BuildContext context) {
    final String checkIn = vm.checkInText;
    final String tourTitle = vm.tourSub;
    final String scenicSub = vm.scenicSub;
    final String hotelSub = '${vm.hotelCity} · $checkIn入住';
    final String trainSub = '${vm.fromCity} → ${vm.toCity}';
    return Padding(
      padding: const EdgeInsets.fromLTRB(8, 10, 4, 2),
      child: Column(
        children: [
          Row(
            children: [
              Expanded(
                child: InkWell(
                  onTap: () => vm.openHotelList(),
                  borderRadius: BorderRadius.circular(10),
                  child: Container(
                    margin: const EdgeInsets.only(right: 8, bottom: 8),
                    padding: const EdgeInsets.all(12),
                    decoration: BoxDecoration(
                      color: const Color(0xFFFFFFFF),
                      borderRadius: BorderRadius.circular(10),
                    ),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        _iconCell('🏨', const Color(0xFFFFF1D6)),
                        const SizedBox(height: 8),
                        const Text(
                          '酒店民宿',
                          style: TextStyle(
                            fontSize: 14,
                            fontWeight: FontWeight.w700,
                            color: Color(0xFF111111),
                          ),
                        ),
                        const SizedBox(height: 2),
                        Text(
                          hotelSub,
                          maxLines: 1,
                          overflow: TextOverflow.ellipsis,
                          style: const TextStyle(
                            fontSize: 10.5,
                            color: Color(0xFF888888),
                          ),
                        ),
                      ],
                    ),
                  ),
                ),
              ),
              Expanded(
                child: InkWell(
                  onTap: () => vm.openTrainList(),
                  borderRadius: BorderRadius.circular(10),
                  child: Container(
                    margin: const EdgeInsets.only(right: 8, bottom: 8),
                    padding: const EdgeInsets.all(12),
                    decoration: BoxDecoration(
                      color: const Color(0xFFFFFFFF),
                      borderRadius: BorderRadius.circular(10),
                    ),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        _iconCell('🚄', const Color(0xFFE8F0FF)),
                        const SizedBox(height: 8),
                        const Text(
                          '机票火车票',
                          style: TextStyle(
                            fontSize: 14,
                            fontWeight: FontWeight.w700,
                            color: Color(0xFF111111),
                          ),
                        ),
                        const SizedBox(height: 2),
                        Text(
                          trainSub,
                          maxLines: 1,
                          overflow: TextOverflow.ellipsis,
                          style: const TextStyle(
                            fontSize: 10.5,
                            color: Color(0xFF888888),
                          ),
                        ),
                      ],
                    ),
                  ),
                ),
              ),
            ],
          ),
          Row(
            children: [
              Expanded(
                child: InkWell(
                  onTap: () => AppNavigator.toast('景点游玩按原型后续接入'),
                  borderRadius: BorderRadius.circular(10),
                  child: Container(
                    margin: const EdgeInsets.only(right: 8, bottom: 8),
                    padding: const EdgeInsets.all(12),
                    decoration: BoxDecoration(
                      color: const Color(0xFFFFFFFF),
                      borderRadius: BorderRadius.circular(10),
                    ),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        _iconCell('🎡', const Color(0xFFE9F7EF)),
                        const SizedBox(height: 8),
                        const Text(
                          '景点游玩',
                          style: TextStyle(
                            fontSize: 14,
                            fontWeight: FontWeight.w700,
                            color: Color(0xFF111111),
                          ),
                        ),
                        const SizedBox(height: 2),
                        Text(
                          scenicSub,
                          maxLines: 1,
                          overflow: TextOverflow.ellipsis,
                          style: const TextStyle(
                            fontSize: 10.5,
                            color: Color(0xFF888888),
                          ),
                        ),
                      ],
                    ),
                  ),
                ),
              ),
              Expanded(
                child: InkWell(
                  onTap: () => AppNavigator.toast('旅游度假按原型后续接入'),
                  borderRadius: BorderRadius.circular(10),
                  child: Container(
                    margin: const EdgeInsets.only(right: 8, bottom: 8),
                    padding: const EdgeInsets.all(12),
                    decoration: BoxDecoration(
                      color: const Color(0xFFFFFFFF),
                      borderRadius: BorderRadius.circular(10),
                    ),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        _iconCell('🏖', const Color(0xFFFFEDEE)),
                        const SizedBox(height: 8),
                        const Text(
                          '旅游度假',
                          style: TextStyle(
                            fontSize: 14,
                            fontWeight: FontWeight.w700,
                            color: Color(0xFF111111),
                          ),
                        ),
                        const SizedBox(height: 2),
                        Text(
                          tourTitle,
                          maxLines: 1,
                          overflow: TextOverflow.ellipsis,
                          style: const TextStyle(
                            fontSize: 10.5,
                            color: Color(0xFF888888),
                          ),
                        ),
                      ],
                    ),
                  ),
                ),
              ),
            ],
          ),
        ],
      ),
    );
  }
}

/// 酒店推荐横滑 + 查看全部。
class _HotelStrip extends StatelessWidget {
  const _HotelStrip({required this.vm});

  final TravelVm vm;

  Widget _item(int index) {
    final dynamic item = vm.hotels[index];
    final Object? imageRaw = item == null ? null : item['image'];
    final String image = imageRaw == null ? '' : '$imageRaw';
    final Object? nameRaw = item == null ? null : item['name'];
    final String name = nameRaw == null ? '' : '$nameRaw';
    final Object? ratingRaw = item == null ? null : item['rating'];
    final String rating = ratingRaw == null ? '' : '$ratingRaw';
    final Object? wordRaw = item == null ? null : item['ratingWord'];
    final String ratingWord = wordRaw == null ? '' : '$wordRaw';
    final Object? priceRaw = item == null ? null : item['price'];
    final String price = priceRaw == null ? '' : '$priceRaw';
    return InkWell(
      onTap: () => vm.openHotel(index),
      child: Container(
        width: 148,
        margin: const EdgeInsets.only(right: 8),
        decoration: BoxDecoration(
          color: const Color(0xFFFFFFFF),
          borderRadius: BorderRadius.circular(8),
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            MpThumb(image: image, width: 148, height: 92, radius: 8),
            Padding(
              padding: const EdgeInsets.fromLTRB(8, 6, 8, 8),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    name,
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                    style: const TextStyle(
                      fontSize: 12,
                      fontWeight: FontWeight.w600,
                      color: Color(0xFF111111),
                    ),
                  ),
                  const SizedBox(height: 3),
                  Row(
                    children: [
                      Text(
                        rating,
                        style: const TextStyle(
                          fontSize: 11.5,
                          fontWeight: FontWeight.w700,
                          color: Color(0xFFFF6B00),
                        ),
                      ),
                      const SizedBox(width: 3),
                      Text(
                        ratingWord,
                        style: const TextStyle(fontSize: 10, color: Color(0xFFFF6B00)),
                      ),
                      const Spacer(),
                      Text(
                        '¥$price起',
                        style: const TextStyle(
                          fontSize: 12,
                          fontWeight: FontWeight.w700,
                          color: Color(0xFFE23A1E),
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

  @override
  Widget build(BuildContext context) {
    final dynamic items = vm.hotels;
    final List<Widget> cards = [];
    if (items != null) {
      final int total = items.length < 3 ? items.length : 3;
      for (var i = 0; i < total; i++) {
        final int index = i;
        cards.add(_item(index));
      }
    }
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Padding(
          padding: const EdgeInsets.fromLTRB(14, 12, 14, 8),
          child: Row(
            children: [
              Text(
                '${vm.hotelCity}·为你推荐',
                style: const TextStyle(
                  fontSize: 15,
                  fontWeight: FontWeight.w700,
                  color: Color(0xFF111111),
                ),
              ),
              const Spacer(),
              InkWell(
                onTap: () => vm.openHotelList(),
                child: const Text(
                  '查看全部 ›',
                  style: TextStyle(fontSize: 11.5, color: Color(0xFF888888)),
                ),
              ),
            ],
          ),
        ),
        SingleChildScrollView(
          scrollDirection: Axis.horizontal,
          padding: const EdgeInsets.only(left: 8, right: 8),
          child: Row(children: cards),
        ),
      ],
    );
  }
}

/// 车票推荐卡：最低价方案摘要，点开进火车查询列表。
class _TrainStrip extends StatelessWidget {
  const _TrainStrip({required this.vm});

  final TravelVm vm;

  @override
  Widget build(BuildContext context) {
    final dynamic options = vm.trainOptions;
    final dynamic last = options == null || options.isEmpty ? null : options[0];
    final Object? departRaw = last == null ? null : last['depart'];
    final String depart = departRaw == null ? '' : '$departRaw';
    final Object? arriveRaw = last == null ? null : last['arrive'];
    final String arrive = arriveRaw == null ? '' : '$arriveRaw';
    final Object? priceRaw = last == null ? null : last['price'];
    final String price = priceRaw == null ? '' : '$priceRaw';
    return Container(
      margin: const EdgeInsets.fromLTRB(8, 12, 8, 0),
      padding: const EdgeInsets.all(12),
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
                '🚄 火车特价',
                style: TextStyle(
                  fontSize: 15,
                  fontWeight: FontWeight.w700,
                  color: Color(0xFF111111),
                ),
              ),
              const Spacer(),
              InkWell(
                onTap: () => vm.openTrainList(),
                child: const Text(
                  '查全部车次 ›',
                  style: TextStyle(fontSize: 11.5, color: Color(0xFF888888)),
                ),
              ),
            ],
          ),
          const SizedBox(height: 8),
          InkWell(
            onTap: () => vm.openTrainList(),
            child: Row(
              children: [
                Text(
                  '${vm.fromCity} → ${vm.toCity}',
                  style: const TextStyle(
                    fontSize: 13,
                    fontWeight: FontWeight.w600,
                    color: Color(0xFF111111),
                  ),
                ),
                const SizedBox(width: 8),
                Text(
                  '$depart—$arrive',
                  style: const TextStyle(fontSize: 11.5, color: Color(0xFF666666)),
                ),
                const Spacer(),
                Text(
                  '¥$price起',
                  style: const TextStyle(
                    fontSize: 14,
                    fontWeight: FontWeight.w700,
                    color: Color(0xFFE23A1E),
                  ),
                ),
              ],
            ),
          ),
          const SizedBox(height: 4),
          const Text(
            '当日无直飞，推荐火车中转出行',
            style: TextStyle(fontSize: 10.5, color: Color(0xFF999999)),
          ),
        ],
      ),
    );
  }
}
