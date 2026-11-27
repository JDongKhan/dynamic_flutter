import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../viewmodels/travel_vm.dart';
import '../widgets/mp_ui.dart';

/// 车次预订（`/travel/train`），按 `img/22.jpg` 还原：
/// 两程时刻表 + 异站换乘提示 + 每程座位选择 + 12306 登录 + 乘车人 + 提交订单。
@PatchEntry()
class TravelTrainPage extends StatelessWidget {
  const TravelTrainPage({super.key});

  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider<TravelVm>.value(
      value: TravelStore.vm,
      child: const _TrainView(),
    );
  }
}

class _TrainView extends StatelessWidget {
  const _TrainView();

  @override
  Widget build(BuildContext context) {
    final vm = context.watch<TravelVm>();
    final dynamic doc = vm.trainDoc;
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
      _RouteBlock(vm: vm),
      _LegCard(vm: vm, legIndex: 0),
      _TransferBar(vm: vm),
      _LegCard(vm: vm, legIndex: 1),
      _SeatSection(vm: vm, legIndex: 0),
      _SeatSection(vm: vm, legIndex: 1),
      _LoginCard(vm: vm),
      _PassengerSection(vm: vm),
      _PhoneRow(vm: vm),
      Padding(
        padding: const EdgeInsets.fromLTRB(12, 10, 12, 0),
        child: Text(
          '${doc['agreement']}',
          style: const TextStyle(fontSize: 10, color: Color(0xFFAAAAAA), height: 1.4),
        ),
      ),
      const SizedBox(height: 12),
    ];
    return Scaffold(
      backgroundColor: MpColors.bg,
      body: Stack(
        children: [
          Column(
            children: [
              MpSubHeader(
                title: '${doc['dateHead']}',
                background: const Color(0xFFFFFFFF),
                trailing: Text(
                  '${doc['notice']}',
                  style: const TextStyle(fontSize: 11, color: Color(0xFF666666)),
                ),
              ),
              Expanded(child: ListView(children: body)),
              _SubmitBar(vm: vm),
            ],
          ),
          if (vm.passengerSheet) _PassengerSheet(vm: vm),
        ],
      ),
    );
  }
}

/// 顶部：出发到达大时刻 + 全程信息 + 余票警告。
class _RouteBlock extends StatelessWidget {
  const _RouteBlock({required this.vm});

  final TravelVm vm;

  @override
  Widget build(BuildContext context) {
    final dynamic doc = vm.trainDoc;
    final String next = '${doc['arriveNext']}';
    return Container(
      color: const Color(0xFFFFFFFF),
      padding: const EdgeInsets.fromLTRB(14, 12, 14, 12),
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
                    '${doc['depart']}',
                    style: const TextStyle(
                      fontSize: 24,
                      fontWeight: FontWeight.w700,
                      color: Color(0xFF111111),
                      height: 1.1,
                    ),
                  ),
                  Text(
                    '${doc['fromStation']}',
                    style: const TextStyle(fontSize: 11, color: Color(0xFF666666)),
                  ),
                ],
              ),
              const Spacer(),
              const Column(
                children: [
                  Text('🚄', style: TextStyle(fontSize: 16)),
                  Icon(Icons.chevron_right_rounded, size: 14, color: Color(0xFFAAAAAA)),
                ],
              ),
              const Spacer(),
              Column(
                crossAxisAlignment: CrossAxisAlignment.end,
                children: [
                  Row(
                    crossAxisAlignment: CrossAxisAlignment.end,
                    children: [
                      Text(
                        '${doc['arrive']}',
                        style: const TextStyle(
                          fontSize: 24,
                          fontWeight: FontWeight.w700,
                          color: Color(0xFF111111),
                          height: 1.1,
                        ),
                      ),
                      if (next != '')
                        Text(
                          next,
                          style: const TextStyle(
                            fontSize: 11,
                            color: Color(0xFFE23A1E),
                            fontWeight: FontWeight.w700,
                          ),
                        ),
                    ],
                  ),
                  Text(
                    '${doc['toStation']}',
                    style: const TextStyle(fontSize: 11, color: Color(0xFF666666)),
                  ),
                ],
              ),
            ],
          ),
          const SizedBox(height: 8),
          Row(
            children: [
              Text(
                '${doc['duration']}',
                style: const TextStyle(fontSize: 11, color: Color(0xFF888888)),
              ),
              const Padding(
                padding: EdgeInsets.symmetric(horizontal: 6),
                child: Text('|', style: TextStyle(fontSize: 10, color: Color(0xFFDDDDDD))),
              ),
              Text(
                '${doc['transfer']}',
                style: const TextStyle(fontSize: 11, color: Color(0xFF888888)),
              ),
              const SizedBox(width: 6),
              Text(
                '${doc['transferTime']}',
                style: const TextStyle(fontSize: 11, color: Color(0xFF888888)),
              ),
            ],
          ),
          const SizedBox(height: 8),
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
            decoration: BoxDecoration(
              color: const Color(0xFFFDECEC),
              borderRadius: BorderRadius.circular(5),
            ),
            child: Text(
              '${doc['warning']}',
              style: const TextStyle(fontSize: 10.5, color: Color(0xFFD8342A)),
            ),
          ),
        ],
      ),
    );
  }
}

/// 单程卡：车次 + 时刻表 + 首末站时刻。
class _LegCard extends StatelessWidget {
  const _LegCard({required this.vm, required this.legIndex});

  final TravelVm vm;

  /// 0 第一程 / 1 第二程。
  final int legIndex;

  @override
  Widget build(BuildContext context) {
    final dynamic doc = vm.trainDoc;
    final dynamic legs = doc['legs'];
    final dynamic leg = legs[legIndex];
    final String badge = '${leg['badge']}';
    return Container(
      margin: const EdgeInsets.fromLTRB(8, 8, 8, 0),
      padding: const EdgeInsets.fromLTRB(10, 8, 10, 10),
      decoration: BoxDecoration(
        color: const Color(0xFFFFFFFF),
        borderRadius: BorderRadius.circular(10),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Text(
                '第${legIndex + 1}程',
                style: const TextStyle(
                  fontSize: 10,
                  color: Color(0xFF999999),
                ),
              ),
              const SizedBox(width: 5),
              Text(
                '${leg['dateText']}',
                style: const TextStyle(fontSize: 11, color: Color(0xFF555555)),
              ),
              const SizedBox(width: 6),
              Text(
                '${leg['code']}',
                style: const TextStyle(
                  fontSize: 13,
                  fontWeight: FontWeight.w700,
                  color: Color(0xFF111111),
                ),
              ),
              if (badge != '')
                Padding(
                  padding: const EdgeInsets.only(left: 4),
                  child: Container(
                    width: 13,
                    height: 13,
                    decoration: BoxDecoration(
                      color: const Color(0xFFEEEEEE),
                      borderRadius: BorderRadius.circular(2),
                    ),
                    alignment: Alignment.center,
                    child: Text(
                      badge,
                      style: const TextStyle(fontSize: 8, color: Color(0xFF666666)),
                    ),
                  ),
                ),
              const Spacer(),
              const Text(
                '时刻表 ›',
                style: TextStyle(fontSize: 10.5, color: Color(0xFF3355AA)),
              ),
            ],
          ),
          const SizedBox(height: 8),
          Row(
            children: [
              Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    '${leg['departTime']}',
                    style: const TextStyle(
                      fontSize: 18,
                      fontWeight: FontWeight.w700,
                      color: Color(0xFF111111),
                      height: 1.1,
                    ),
                  ),
                  Text(
                    '${leg['from']}',
                    style: const TextStyle(fontSize: 10.5, color: Color(0xFF666666)),
                  ),
                ],
              ),
              const Expanded(
                child: Padding(
                  padding: EdgeInsets.symmetric(horizontal: 8),
                  child: SizedBox(
                    height: 1,
                    child: DecoratedBox(
                      decoration: BoxDecoration(color: Color(0xFFE6E6E6)),
                    ),
                  ),
                ),
              ),
              Column(
                crossAxisAlignment: CrossAxisAlignment.end,
                children: [
                  Text(
                    '${leg['arriveTime']}',
                    style: const TextStyle(
                      fontSize: 18,
                      fontWeight: FontWeight.w700,
                      color: Color(0xFF111111),
                      height: 1.1,
                    ),
                  ),
                  Text(
                    '${leg['to']}',
                    style: const TextStyle(fontSize: 10.5, color: Color(0xFF666666)),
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

/// 两程之间的换乘提示。
class _TransferBar extends StatelessWidget {
  const _TransferBar({required this.vm});

  final TravelVm vm;

  @override
  Widget build(BuildContext context) {
    final dynamic doc = vm.trainDoc;
    return Container(
      margin: const EdgeInsets.fromLTRB(8, 8, 8, 0),
      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 7),
      decoration: BoxDecoration(
        color: const Color(0xFFF6F6F6),
        borderRadius: BorderRadius.circular(8),
      ),
      child: Row(
        children: [
          const Icon(Icons.directions_transit_rounded, size: 13, color: Color(0xFF888888)),
          const SizedBox(width: 5),
          Expanded(
            child: Text(
              '${doc['transferNote']}',
              style: const TextStyle(fontSize: 10.5, color: Color(0xFF666666)),
            ),
          ),
          Text(
            '${doc['transferHelp']}',
            style: const TextStyle(fontSize: 10.5, color: Color(0xFF3355AA)),
          ),
        ],
      ),
    );
  }
}

/// 每程座位选择。
class _SeatSection extends StatelessWidget {
  const _SeatSection({required this.vm, required this.legIndex});

  final TravelVm vm;
  final int legIndex;

  Widget _chip(dynamic seat, bool on, int index) {
    final String stock = '${seat['stock']}';
    final bool scarce = stock == '1张';
    return InkWell(
      onTap: () => vm.pickSeat(legIndex, index),
      child: Container(
        width: 78,
        margin: const EdgeInsets.only(right: 6),
        padding: const EdgeInsets.symmetric(vertical: 6),
        decoration: BoxDecoration(
          color: on ? MpColors.yellow : const Color(0xFFFFFFFF),
          borderRadius: BorderRadius.circular(6),
          border: Border.all(
            color: on ? const Color(0xFFFFC400) : const Color(0xFFE6E6E6),
            width: 0.8,
          ),
        ),
        child: Column(
          children: [
            Text(
              '${seat['name']}',
              style: const TextStyle(
                fontSize: 11,
                fontWeight: FontWeight.w600,
                color: Color(0xFF111111),
              ),
            ),
            Text(
              '¥${seat['price']}',
              style: const TextStyle(
                fontSize: 11.5,
                fontWeight: FontWeight.w700,
                color: Color(0xFFE23A1E),
              ),
            ),
            Text(
              stock,
              style: TextStyle(
                fontSize: 9.5,
                color: scarce ? const Color(0xFFE23A1E) : const Color(0xFF999999),
              ),
            ),
          ],
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final dynamic doc = vm.trainDoc;
    final dynamic legs = doc['legs'];
    final dynamic seats = legs[legIndex]['seats'];
    final int picked = legIndex == 0 ? vm.leg1Seat : vm.leg2Seat;
    final List<Widget> chips = [];
    if (seats != null) {
      for (var i = 0; i < seats.length; i++) {
        chips.add(_chip(seats[i], i == picked, i));
      }
    }
    return Container(
      margin: const EdgeInsets.fromLTRB(8, 8, 8, 0),
      padding: const EdgeInsets.fromLTRB(10, 8, 10, 10),
      decoration: BoxDecoration(
        color: const Color(0xFFFFFFFF),
        borderRadius: BorderRadius.circular(10),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 5, vertical: 1),
                decoration: BoxDecoration(
                  color: const Color(0xFFFFF3D6),
                  borderRadius: BorderRadius.circular(3),
                ),
                child: Text(
                  legIndex == 0 ? '第一程' : '第二程',
                  style: const TextStyle(fontSize: 9.5, color: Color(0xFF8A6A00)),
                ),
              ),
              const SizedBox(width: 5),
              const Text(
                '选择座位',
                style: TextStyle(fontSize: 11, color: Color(0xFF888888)),
              ),
            ],
          ),
          const SizedBox(height: 7),
          SingleChildScrollView(
            scrollDirection: Axis.horizontal,
            child: Row(children: chips),
          ),
        ],
      ),
    );
  }
}

/// 12306 登录提示条。
class _LoginCard extends StatelessWidget {
  const _LoginCard({required this.vm});

  final TravelVm vm;

  @override
  Widget build(BuildContext context) {
    final dynamic doc = vm.trainDoc;
    final bool logged = vm.login;
    return Container(
      margin: const EdgeInsets.fromLTRB(8, 8, 8, 0),
      padding: const EdgeInsets.fromLTRB(10, 8, 10, 8),
      decoration: BoxDecoration(
        color: const Color(0xFFF3F7FF),
        borderRadius: BorderRadius.circular(8),
      ),
      child: Row(
        children: [
          const Text('🚆', style: TextStyle(fontSize: 13)),
          const SizedBox(width: 5),
          Expanded(
            child: Text(
              '${doc['loginTip']}',
              style: const TextStyle(fontSize: 10.5, color: Color(0xFF556688)),
            ),
          ),
          InkWell(
            onTap: () => vm.toggleLogin(),
            child: Container(
              padding: const EdgeInsets.symmetric(horizontal: 9, vertical: 3),
              decoration: BoxDecoration(
                color: logged ? const Color(0xFFE5E9F0) : const Color(0xFF2F5BD8),
                borderRadius: BorderRadius.circular(10),
              ),
              child: Text(
                logged ? '已登录' : '${doc['loginBtn']}',
                style: TextStyle(
                  fontSize: 10.5,
                  color: logged ? const Color(0xFF666666) : const Color(0xFFFFFFFF),
                  fontWeight: FontWeight.w600,
                ),
              ),
            ),
          ),
        ],
      ),
    );
  }
}

/// 乘车人选择。
class _PassengerSection extends StatelessWidget {
  const _PassengerSection({required this.vm});

  final TravelVm vm;

  @override
  Widget build(BuildContext context) {
    final dynamic doc = vm.trainDoc;
    final String current = vm.passengerText;
    return Container(
      margin: const EdgeInsets.fromLTRB(8, 8, 8, 0),
      padding: const EdgeInsets.fromLTRB(10, 10, 10, 10),
      decoration: BoxDecoration(
        color: const Color(0xFFFFFFFF),
        borderRadius: BorderRadius.circular(10),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Text(
                '${doc['passengerTitle']}',
                style: const TextStyle(
                  fontSize: 13.5,
                  fontWeight: FontWeight.w700,
                  color: Color(0xFF111111),
                ),
              ),
              const Spacer(),
              Text(
                '${doc['passengerTip']}',
                style: const TextStyle(fontSize: 10, color: Color(0xFFAAAAAA)),
              ),
            ],
          ),
          const SizedBox(height: 8),
          if (current != '')
            Container(
              margin: const EdgeInsets.only(bottom: 8),
              padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 5),
              decoration: BoxDecoration(
                color: const Color(0xFFFFF9E4),
                borderRadius: BorderRadius.circular(6),
                border: Border.all(color: const Color(0xFFFFE08A), width: 0.6),
              ),
              child: Row(
                children: [
                  const Text('👤', style: TextStyle(fontSize: 11)),
                  const SizedBox(width: 4),
                  Text(
                    current,
                    style: const TextStyle(
                      fontSize: 11.5,
                      color: Color(0xFF111111),
                      fontWeight: FontWeight.w600,
                    ),
                  ),
                ],
              ),
            ),
          InkWell(
            onTap: () => vm.openPassengerSheet(),
            child: Container(
              padding: const EdgeInsets.symmetric(vertical: 9),
              decoration: BoxDecoration(
                border: Border.all(color: const Color(0xFFE2E2E2), width: 0.8),
                borderRadius: BorderRadius.circular(8),
              ),
              child: Row(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  const Icon(Icons.add_circle_outline, size: 14, color: Color(0xFF666666)),
                  const SizedBox(width: 4),
                  Text(
                    '${doc['addPassenger']}',
                    style: const TextStyle(fontSize: 11.5, color: Color(0xFF444444)),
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

class _PhoneRow extends StatelessWidget {
  const _PhoneRow({required this.vm});

  final TravelVm vm;

  @override
  Widget build(BuildContext context) {
    final dynamic doc = vm.trainDoc;
    return Container(
      margin: const EdgeInsets.fromLTRB(8, 8, 8, 0),
      padding: const EdgeInsets.fromLTRB(10, 10, 10, 10),
      decoration: BoxDecoration(
        color: const Color(0xFFFFFFFF),
        borderRadius: BorderRadius.circular(10),
      ),
      child: Row(
        children: [
          const SizedBox(
            width: 64,
            child: Text(
              '联系手机',
              style: TextStyle(fontSize: 12, color: Color(0xFF888888)),
            ),
          ),
          Text(
            '${doc['phone']}',
            style: const TextStyle(
              fontSize: 12.5,
              color: Color(0xFF111111),
              fontWeight: FontWeight.w600,
            ),
          ),
          const SizedBox(width: 6),
          const Icon(Icons.contacts_outlined, size: 14, color: Color(0xFF888888)),
        ],
      ),
    );
  }
}

/// 底栏：未添加乘客时灰按钮，添加后亮起并可提交。
class _SubmitBar extends StatelessWidget {
  const _SubmitBar({required this.vm});

  final TravelVm vm;

  @override
  Widget build(BuildContext context) {
    final bool ok = vm.canSubmit;
    return Container(
      color: const Color(0xFFFFFFFF),
      padding: const EdgeInsets.fromLTRB(12, 8, 12, 10),
      child: SafeArea(
        top: false,
        child: Row(
          children: [
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    crossAxisAlignment: CrossAxisAlignment.end,
                    children: [
                      const Text(
                        '合计 ',
                        style: TextStyle(fontSize: 11, color: Color(0xFF888888)),
                      ),
                      const Text(
                        '¥',
                        style: TextStyle(
                          fontSize: 11,
                          color: Color(0xFFE23A1E),
                          fontWeight: FontWeight.w600,
                        ),
                      ),
                      Text(
                        '${vm.trainPrice}',
                        style: const TextStyle(
                          fontSize: 20,
                          color: Color(0xFFE23A1E),
                          fontWeight: FontWeight.w700,
                          height: 1.1,
                        ),
                      ),
                    ],
                  ),
                  Text(
                    ok ? '含两程车票，出票后不可拆分退改' : '请先添加乘客',
                    style: const TextStyle(fontSize: 10, color: Color(0xFF999999)),
                  ),
                ],
              ),
            ),
            InkWell(
              onTap: () => vm.submitTrain(),
              child: Container(
                padding: const EdgeInsets.symmetric(horizontal: 26, vertical: 10),
                decoration: BoxDecoration(
                  color: ok ? MpColors.yellow : const Color(0xFFE4E4E4),
                  borderRadius: BorderRadius.circular(22),
                ),
                child: Text(
                  '提交订单',
                  style: TextStyle(
                    fontSize: 14,
                    fontWeight: FontWeight.w700,
                    color: ok ? const Color(0xFF111111) : const Color(0xFF999999),
                  ),
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }
}

/// 乘车人选择弹层。
class _PassengerSheet extends StatelessWidget {
  const _PassengerSheet({required this.vm});

  final TravelVm vm;

  Widget _row(int i, dynamic item) {
    final int picked = vm.passengerIndex;
    final bool on = i == picked;
    return InkWell(
      onTap: () => vm.pickPassenger(i),
      child: Container(
        margin: const EdgeInsets.only(bottom: 8),
        padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 11),
        decoration: BoxDecoration(
          color: on ? const Color(0xFFFFF9E4) : const Color(0xFFF7F7F7),
          borderRadius: BorderRadius.circular(8),
          border: Border.all(
            color: on ? const Color(0xFFFFD057) : const Color(0xFFEEEEEE),
            width: 0.8,
          ),
        ),
        child: Row(
          children: [
            const Text('👤', style: TextStyle(fontSize: 13)),
            const SizedBox(width: 6),
            Expanded(
              child: Text(
                '$item',
                style: const TextStyle(fontSize: 13, color: Color(0xFF111111)),
              ),
            ),
            if (on)
              const Icon(Icons.check_circle, size: 15, color: Color(0xFF00A870)),
          ],
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final dynamic choices = vm.passengerChoices;
    final List<Widget> rows = [];
    if (choices != null) {
      for (var i = 0; i < choices.length; i++) {
        rows.add(_row(i, choices[i]));
      }
    }
    return Positioned.fill(
      child: Column(
        children: [
          Expanded(
            child: InkWell(
              onTap: () => vm.closePassengerSheet(),
              child: Container(color: const Color(0x66000000)),
            ),
          ),
          Container(
            decoration: const BoxDecoration(
              color: Color(0xFFFFFFFF),
              borderRadius: BorderRadius.vertical(top: Radius.circular(14)),
            ),
            padding: const EdgeInsets.fromLTRB(14, 14, 14, 16),
            child: SafeArea(
              top: false,
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                mainAxisSize: MainAxisSize.min,
                children: [
                  const Text(
                    '选择乘车人',
                    style: TextStyle(fontSize: 15, fontWeight: FontWeight.w700),
                  ),
                  const SizedBox(height: 10),
                  Column(children: rows),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }
}
