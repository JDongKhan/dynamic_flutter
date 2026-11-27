import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../base/app_navigator.dart';
import '../viewmodels/travel_vm.dart';
import '../widgets/mp_ui.dart';

/// 机票火车票查询列表（`/travel/train/list`），按 `img/21.jpg` 还原：
/// 返回头 + 南京 ⇄ 绍兴 + 日期条 + 「当日无直飞 推荐火车出行」+ 中转方案卡。
///
/// 点方案卡 → [TravelVm.openTrain] → `/travel/train`（车次预订）。
@PatchEntry()
class TravelTrainListPage extends StatelessWidget {
  const TravelTrainListPage({super.key});

  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider<TravelVm>.value(
      value: TravelStore.vm,
      child: const _TrainListView(),
    );
  }
}

class _TrainListView extends StatelessWidget {
  const _TrainListView();

  @override
  Widget build(BuildContext context) {
    final vm = context.watch<TravelVm>();
    if (vm.trainOptions == null) {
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
    final dynamic options = vm.trainOptions;
    final List<Widget> children = [
      Padding(
        padding: const EdgeInsets.fromLTRB(14, 10, 14, 0),
        child: Row(
          children: [
            const Expanded(
              child: SizedBox(
                height: 1,
                child: DecoratedBox(
                  decoration: BoxDecoration(color: Color(0xFFE6E6E6)),
                ),
              ),
            ),
            const SizedBox(width: 8),
            Text(
              vm.trainHeadline,
              style: const TextStyle(fontSize: 11.5, color: Color(0xFF888888)),
            ),
            const SizedBox(width: 8),
            const Expanded(
              child: SizedBox(
                height: 1,
                child: DecoratedBox(
                  decoration: BoxDecoration(color: Color(0xFFE6E6E6)),
                ),
              ),
            ),
          ],
        ),
      ),
      Padding(
        padding: const EdgeInsets.fromLTRB(14, 10, 14, 0),
        child: Row(
          children: [
            const Text('🔄', style: TextStyle(fontSize: 14)),
            const SizedBox(width: 4),
            Text(
              vm.trainSection,
              style: const TextStyle(
                fontSize: 15,
                fontWeight: FontWeight.w700,
                color: Color(0xFF111111),
              ),
            ),
          ],
        ),
      ),
    ];
    if (options != null) {
      for (var i = 0; i < options.length; i++) {
        final int index = i;
        if (index == 4) children.add(_AiTip(text: vm.trainAiTip));
        children.add(_TrainCard(vm: vm, index: index));
      }
    }
    return Scaffold(
      backgroundColor: MpColors.bg,
      body: Column(
        children: [
          _TrainListHeader(vm: vm),
          Expanded(
            child: ListView(
              padding: const EdgeInsets.only(bottom: 16),
              children: children,
            ),
          ),
        ],
      ),
    );
  }
}

/// 白色头：返回 + 城市 ⇄ + 日历，下面是日期条。
class _TrainListHeader extends StatelessWidget {
  const _TrainListHeader({required this.vm});

  final TravelVm vm;

  @override
  Widget build(BuildContext context) {
    return Container(
      color: const Color(0xFFFFFFFF),
      child: SafeArea(
        bottom: false,
        child: Padding(
          padding: const EdgeInsets.only(top: 12),
          child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              children: [
                IconButton(
                  onPressed: () => AppNavigator.back(),
                  icon: const Icon(Icons.chevron_left_rounded, size: 26),
                ),
                Expanded(
                  child: Center(
                    child: InkWell(
                      onTap: () => vm.toggleSwapTip(),
                      child: Row(
                        mainAxisSize: MainAxisSize.min,
                        children: [
                          Text(
                            vm.fromCity,
                            style: const TextStyle(
                              fontSize: 18,
                              fontWeight: FontWeight.w700,
                              color: Color(0xFF111111),
                            ),
                          ),
                          const Padding(
                            padding: EdgeInsets.symmetric(horizontal: 4),
                            child: Icon(Icons.arrow_right_alt_rounded, size: 18),
                          ),
                          Text(
                            vm.toCity,
                            style: const TextStyle(
                              fontSize: 18,
                              fontWeight: FontWeight.w700,
                              color: Color(0xFF111111),
                            ),
                          ),
                          const Icon(Icons.keyboard_arrow_down_rounded, size: 16),
                        ],
                      ),
                    ),
                  ),
                ),
                const Padding(
                  padding: EdgeInsets.fromLTRB(6, 0, 12, 0),
                  child: Column(
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      Icon(
                        Icons.calendar_month_outlined,
                        size: 19,
                        color: Color(0xFF333333),
                      ),
                      Icon(
                        Icons.keyboard_arrow_down_rounded,
                        size: 13,
                        color: Color(0xFF333333),
                      ),
                    ],
                  ),
                ),
              ],
            ),
            if (vm.swapTipOpen)
              Padding(
                padding: const EdgeInsets.fromLTRB(14, 0, 14, 6),
                child: Container(
                  padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
                  decoration: BoxDecoration(
                    color: const Color(0xFFFFF6CC),
                    borderRadius: BorderRadius.circular(6),
                  ),
                  child: Text(
                    '已支持点击 ⇄ 互换出发到达城市 · ${vm.swapTip}',
                    style: const TextStyle(fontSize: 10.5, color: Color(0xFF7A5B00)),
                  ),
                ),
              ),
            _TrainDates(vm: vm),
          ],
          ),
        ),
      ),
    );
  }
}

class _TrainDates extends StatelessWidget {
  const _TrainDates({required this.vm});

  final TravelVm vm;

  Widget _date(int i) {
    final dynamic item = vm.trainDates[i];
    final bool on = i == vm.dateIndex;
    return InkWell(
      onTap: () => vm.pickDate(i),
      child: Container(
        width: 62,
        margin: const EdgeInsets.only(right: 6),
        padding: const EdgeInsets.symmetric(vertical: 6),
        decoration: BoxDecoration(
          color: on ? MpColors.yellow : const Color(0xFFFFFFFF),
          borderRadius: BorderRadius.circular(8),
        ),
        child: Column(
          children: [
            Text(
              '${item['week']}',
              style: TextStyle(
                fontSize: 10.5,
                color: on ? const Color(0xFF5A4300) : const Color(0xFF888888),
              ),
            ),
            Text(
              '${item['day']}',
              style: TextStyle(
                fontSize: 12,
                fontWeight: FontWeight.w700,
                color: on ? const Color(0xFF111111) : const Color(0xFF555555),
              ),
            ),
            Text(
              '${item['price']}',
              style: TextStyle(
                fontSize: 9.5,
                color: on ? const Color(0xFF5A4300) : const Color(0xFFAAAAAA),
              ),
            ),
          ],
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final List<Widget> rows = [];
    final dynamic dates = vm.trainDates;
    if (dates != null) {
      for (var i = 0; i < dates.length; i++) {
        rows.add(_date(i));
      }
    }
    return Container(
      color: const Color(0xFFFFFFFF),
      child: SingleChildScrollView(
        scrollDirection: Axis.horizontal,
        padding: const EdgeInsets.fromLTRB(10, 2, 10, 10),
        child: Row(children: rows),
      ),
    );
  }
}

class _AiTip extends StatelessWidget {
  const _AiTip({required this.text});

  final String text;

  @override
  Widget build(BuildContext context) {
    return Container(
      margin: const EdgeInsets.fromLTRB(8, 8, 8, 0),
      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 7),
      decoration: BoxDecoration(
        color: const Color(0xFFF1F4FF),
        borderRadius: BorderRadius.circular(8),
      ),
      child: Row(
        children: [
          const Text('🤖', style: TextStyle(fontSize: 12)),
          const SizedBox(width: 5),
          Expanded(
            child: Text(
              text,
              style: const TextStyle(fontSize: 11, color: Color(0xFF4A5F8C)),
            ),
          ),
          const Text(
            '去选择',
            style: TextStyle(
              fontSize: 11,
              color: Color(0xFF2F5BD8),
              fontWeight: FontWeight.w600,
            ),
          ),
        ],
      ),
    );
  }
}

class _TrainCard extends StatelessWidget {
  const _TrainCard({required this.vm, required this.index});

  final TravelVm vm;
  final int index;

  Widget _leg(int i) {
    final dynamic option = vm.trainOptions[index];
    final dynamic legs = option['legs'];
    final dynamic leg = legs[i];
    final String stock = '${leg['stock']}';
    final bool scarce = stock == '1张';
    return Padding(
      padding: const EdgeInsets.only(right: 6, top: 4),
      child: Container(
        padding: const EdgeInsets.symmetric(horizontal: 5, vertical: 2),
        decoration: BoxDecoration(
          color: const Color(0xFFF7F7F7),
          borderRadius: BorderRadius.circular(4),
        ),
        child: Row(
          mainAxisSize: MainAxisSize.min,
          children: [
            Text(
              '${i + 1} ${leg['code']}',
              style: const TextStyle(fontSize: 10, color: Color(0xFF333333)),
            ),
            const SizedBox(width: 3),
            Text(
              '${leg['seat']}',
              style: const TextStyle(fontSize: 10, color: Color(0xFF777777)),
            ),
            const SizedBox(width: 3),
            Text(
              stock,
              style: TextStyle(
                fontSize: 10,
                color: scarce ? const Color(0xFFE23A1E) : const Color(0xFF00A870),
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _stationPill(String name) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 5, vertical: 1),
      decoration: BoxDecoration(
        border: Border.all(color: const Color(0xFFDEDEDE), width: 0.6),
        color: const Color(0xFFFFFFFF),
        borderRadius: BorderRadius.circular(3),
      ),
      child: Text(
        name,
        style: const TextStyle(fontSize: 9.5, color: Color(0xFF555555)),
      ),
    );
  }

  List<Widget> _transferStations(String text) {
    final List<Widget> row = [];
    final List<String> parts = text.split('|');
    for (var i = 0; i < parts.length; i++) {
      if (i > 0) {
        row.add(const SizedBox(width: 4));
      }
      row.add(_stationPill(parts[i]));
    }
    return row;
  }

  @override
  Widget build(BuildContext context) {
    final dynamic option = vm.trainOptions[index];
    final String tag = '${option['tag']}';
    final String next = '${option['arriveNext']}';
    final String kind = '${option['kind']}';
    final String transfer = '${option['transfer']}';
    final String duration = '${option['duration']}';
    final String transferTime = '${option['transferTime']}';
    final String depart = '${option['depart']}';
    final String arrive = '${option['arrive']}';
    final String fromStation = '${option['fromStation']}';
    final String toStation = '${option['toStation']}';
    final String price = '${option['price']}';
    final List<Widget> stations = _transferStations(transfer);
    final List<Widget> legs = [];
    final dynamic legData = option['legs'];
    if (legData != null) {
      for (var i = 0; i < legData.length; i++) {
        legs.add(_leg(i));
      }
    }
    return Container(
      margin: const EdgeInsets.fromLTRB(8, 8, 8, 0),
      decoration: BoxDecoration(
        color: const Color(0xFFFFFFFF),
        borderRadius: BorderRadius.circular(8),
      ),
      child: InkWell(
        onTap: () => vm.openTrain(index),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            if (tag != '')
              Padding(
                padding: const EdgeInsets.only(left: 10, top: 6),
                child: Container(
                  padding: const EdgeInsets.symmetric(horizontal: 5, vertical: 1),
                  decoration: BoxDecoration(
                    color: const Color(0xFFFFF1B8),
                    borderRadius: BorderRadius.circular(3),
                  ),
                  child: Text(
                    tag,
                    style: const TextStyle(
                      fontSize: 9.5,
                      color: Color(0xFF7A5B00),
                      fontWeight: FontWeight.w600,
                    ),
                  ),
                ),
              ),
            Padding(
              padding: const EdgeInsets.fromLTRB(10, 6, 10, 8),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    crossAxisAlignment: CrossAxisAlignment.center,
                    children: [
                      Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(
                            depart,
                            style: const TextStyle(
                              fontSize: 18,
                              fontWeight: FontWeight.w700,
                              color: Color(0xFF111111),
                              height: 1.1,
                            ),
                          ),
                          Text(
                            fromStation,
                            style: const TextStyle(
                              fontSize: 10,
                              color: Color(0xFF888888),
                            ),
                          ),
                        ],
                      ),
                      Expanded(
                        child: Column(
                          children: [
                            Text(
                              duration,
                              style: const TextStyle(
                                fontSize: 9.5,
                                color: Color(0xFF999999),
                              ),
                            ),
                            const SizedBox(height: 2),
                            Row(
                              mainAxisAlignment: MainAxisAlignment.center,
                              children: stations,
                            ),
                            const SizedBox(height: 2),
                            Text(
                              transferTime,
                              style: const TextStyle(
                                fontSize: 9.5,
                                color: Color(0xFF999999),
                              ),
                            ),
                          ],
                        ),
                      ),
                      Column(
                        crossAxisAlignment: CrossAxisAlignment.end,
                        children: [
                          Row(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text(
                                arrive,
                                style: const TextStyle(
                                  fontSize: 18,
                                  fontWeight: FontWeight.w700,
                                  color: Color(0xFF111111),
                                  height: 1.1,
                                ),
                              ),
                              if (next != '')
                                Text(
                                  next,
                                  style: const TextStyle(
                                    fontSize: 9,
                                    color: Color(0xFFE23A1E),
                                    fontWeight: FontWeight.w600,
                                  ),
                                ),
                            ],
                          ),
                          Text(
                            toStation,
                            style: const TextStyle(
                              fontSize: 10,
                              color: Color(0xFF888888),
                            ),
                          ),
                        ],
                      ),
                      const SizedBox(width: 8),
                      Row(
                        crossAxisAlignment: CrossAxisAlignment.end,
                        children: [
                          const Padding(
                            padding: EdgeInsets.only(bottom: 2),
                            child: Text(
                              '¥',
                              style: TextStyle(
                                fontSize: 10,
                                color: Color(0xFFE23A1E),
                                fontWeight: FontWeight.w600,
                              ),
                            ),
                          ),
                          Text(
                            price,
                            style: const TextStyle(
                              fontSize: 15,
                              color: Color(0xFFE23A1E),
                              fontWeight: FontWeight.w700,
                            ),
                          ),
                        ],
                      ),
                    ],
                  ),
                  const SizedBox(height: 5),
                  Row(
                    children: [
                      Text(
                        kind,
                        style: const TextStyle(
                          fontSize: 10,
                          color: Color(0xFF666666),
                        ),
                      ),
                      Container(
                        width: 1,
                        height: 10,
                        margin: const EdgeInsets.fromLTRB(6, 0, 6, 0),
                        color: const Color(0xFFE0E0E0),
                      ),
                      Expanded(
                        child: Wrap(children: legs),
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

// ===========================================================================
// 景点游玩 / 旅游度假（保留原有内容，仅跟随新版头部）
// ===========================================================================
