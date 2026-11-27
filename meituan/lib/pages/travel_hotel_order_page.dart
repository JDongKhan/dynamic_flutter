import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../viewmodels/travel_vm.dart';
import '../widgets/mp_ui.dart';

/// 酒店确认订单（`/travel/hotel/order`），按 `img/3.jpg` 还原：
/// 客房紧张横幅 + 房型政策卡 + 入住信息卡 + 会员权益卡 + 月付 / 极速支付底栏。
///
/// 「极速支付」→ [TravelVm.payHotel] → `/travel/hotel/done`。
@PatchEntry()
class TravelHotelOrderPage extends StatelessWidget {
  const TravelHotelOrderPage({super.key});

  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider<TravelVm>.value(
      value: TravelStore.vm,
      child: const _HotelOrderView(),
    );
  }
}

class _HotelOrderView extends StatelessWidget {
  const _HotelOrderView();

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
    return Scaffold(
      backgroundColor: MpColors.bg,
      body: Column(
        children: [
          MpSubHeader(title: '确认订单', background: const Color(0xFFFFFFFF)),
          Expanded(
            child: ListView(
              padding: const EdgeInsets.only(bottom: 12),
              children: [
                _Warning(text: '${doc['roomTip']}'),
                _RoomCard(vm: vm),
                _GuestCard(vm: vm),
                _MemberCard(vm: vm),
                const Padding(
                  padding: EdgeInsets.fromLTRB(16, 10, 16, 0),
                  child: Text(
                    '下单即视为同意《美团酒店预订服务协议》，到店后凭身份证办理入住。',
                    style: TextStyle(fontSize: 10, color: Color(0xFFAAAAAA)),
                  ),
                ),
              ],
            ),
          ),
          _PayBar(vm: vm),
        ],
      ),
    );
  }
}

class _Warning extends StatelessWidget {
  const _Warning({required this.text});

  final String text;

  @override
  Widget build(BuildContext context) {
    return Container(
      margin: const EdgeInsets.fromLTRB(8, 8, 8, 0),
      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 8),
      decoration: BoxDecoration(
        color: const Color(0xFFFFF3E6),
        borderRadius: BorderRadius.circular(8),
      ),
      child: Row(
        children: [
          const Text('⏰', style: TextStyle(fontSize: 12)),
          const SizedBox(width: 5),
          Expanded(
            child: Text(
              text,
              style: const TextStyle(fontSize: 11.5, color: Color(0xFFD46B00)),
            ),
          ),
        ],
      ),
    );
  }
}

/// 房型 + 政策卡。
class _RoomCard extends StatelessWidget {
  const _RoomCard({required this.vm});

  final TravelVm vm;

  @override
  Widget build(BuildContext context) {
    final dynamic doc = vm.hotelDoc;
    final dynamic date = doc['date'];
    final dynamic room = vm.room;
    if (room == null) return const SizedBox(height: 0);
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
            crossAxisAlignment: CrossAxisAlignment.center,
            children: [
              Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    '${date['checkIn']}',
                    style: const TextStyle(
                      fontSize: 15,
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
              const Padding(
                padding: EdgeInsets.symmetric(horizontal: 8),
                child: Text('—', style: TextStyle(fontSize: 11, color: Color(0xFFAAAAAA))),
              ),
              Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    '${date['checkOut']}',
                    style: const TextStyle(
                      fontSize: 15,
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
              const SizedBox(width: 6),
              Text(
                '(${date['nights']})',
                style: const TextStyle(fontSize: 10.5, color: Color(0xFF888888)),
              ),
              const Spacer(),
              const Text(
                '房型详情 ›',
                style: TextStyle(fontSize: 11, color: Color(0xFF3355AA)),
              ),
            ],
          ),
          const SizedBox(height: 8),
          Row(
            children: [
              Text(
                '${room['name']}',
                style: const TextStyle(
                  fontSize: 15,
                  fontWeight: FontWeight.w700,
                  color: Color(0xFF111111),
                ),
              ),
              const SizedBox(width: 5),
              MpTag(text: '代理', bg: const Color(0xFFF0F0F0), fg: const Color(0xFF777777)),
            ],
          ),
          const SizedBox(height: 4),
          Text(
            '大床 | ${room['breakfast']} | ${room['window']} | ${room['smoke']}',
            style: const TextStyle(fontSize: 11, color: Color(0xFF666666)),
          ),
          const SizedBox(height: 3),
          Row(
            children: [
              Text(
                '${room['cancel']}',
                style: const TextStyle(fontSize: 11, color: Color(0xFF666666)),
              ),
              const Padding(
                padding: EdgeInsets.symmetric(horizontal: 6),
                child: Text('|', style: TextStyle(fontSize: 10, color: Color(0xFFDDDDDD))),
              ),
              Text(
                '${room['confirm']}',
                style: const TextStyle(fontSize: 11, color: Color(0xFF00A870)),
              ),
              const Icon(Icons.chevron_right_rounded, size: 13),
            ],
          ),
          const Divider(height: 16, color: Color(0xFFF3F3F3)),
          Row(
            children: [
              const Expanded(
                child: Text(
                  '接待来自任何国家/地区的客人',
                  style: TextStyle(fontSize: 10.5, color: Color(0xFF888888)),
                ),
              ),
              const Text(
                '订房必读 ›',
                style: TextStyle(fontSize: 10.5, color: Color(0xFF3355AA)),
              ),
            ],
          ),
        ],
      ),
    );
  }
}

/// 入住信息卡：1 间（−/+）+ 姓名 + 手机 + 预计到店。
class _GuestCard extends StatelessWidget {
  const _GuestCard({required this.vm});

  final TravelVm vm;

  Widget _row(String label, String value, {bool arrow = false}) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 5),
      child: Row(
        children: [
          SizedBox(
            width: 64,
            child: Text(
              label,
              style: const TextStyle(fontSize: 12, color: Color(0xFF888888)),
            ),
          ),
          Expanded(
            child: Text(
              value,
              style: const TextStyle(
                fontSize: 12.5,
                color: Color(0xFF111111),
                fontWeight: FontWeight.w500,
              ),
            ),
          ),
          if (arrow) const Icon(Icons.chevron_right_rounded, size: 15),
        ],
      ),
    );
  }

  Widget _counter() {
    return Row(
      children: [
        InkWell(
          onTap: () => vm.changeRooms(-1),
          child: Container(
            width: 22,
            height: 22,
            decoration: BoxDecoration(
              border: Border.all(color: const Color(0xFFDDDDDD), width: 0.8),
              borderRadius: BorderRadius.circular(11),
            ),
            alignment: Alignment.center,
            child: const Text('−', style: TextStyle(fontSize: 12)),
          ),
        ),
        Padding(
          padding: const EdgeInsets.symmetric(horizontal: 8),
          child: Text(
            '${vm.guestRooms}间',
            style: const TextStyle(fontSize: 12.5, fontWeight: FontWeight.w600),
          ),
        ),
        InkWell(
          onTap: () => vm.changeRooms(1),
          child: Container(
            width: 22,
            height: 22,
            decoration: BoxDecoration(
              border: Border.all(color: const Color(0xFFDDDDDD), width: 0.8),
              borderRadius: BorderRadius.circular(11),
            ),
            alignment: Alignment.center,
            child: const Text('+', style: TextStyle(fontSize: 12)),
          ),
        ),
      ],
    );
  }

  @override
  Widget build(BuildContext context) {
    final dynamic doc = vm.hotelDoc;
    final dynamic guest = doc['guest'];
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
              const Text(
                '入住信息',
                style: TextStyle(fontSize: 13.5, fontWeight: FontWeight.w700),
              ),
              const SizedBox(width: 3),
              const Text('?', style: TextStyle(fontSize: 11, color: Color(0xFFBBBBBB))),
              const Spacer(),
              _counter(),
            ],
          ),
          const Divider(height: 14, color: Color(0xFFF3F3F3)),
          _row('住客姓名', '${guest['name']}', arrow: true),
          _row('联系手机', '+86 | ${guest['phone']}', arrow: true),
          _row('预计到店', '${guest['arrive']}', arrow: true),
          const SizedBox(height: 2),
          const Text(
            '房间将整晚保留，如需晚到请提前联系酒店',
            style: TextStyle(fontSize: 10, color: Color(0xFFAAAAAA)),
          ),
        ],
      ),
    );
  }
}

/// 黄金会员权益卡。
class _MemberCard extends StatelessWidget {
  const _MemberCard({required this.vm});

  final TravelVm vm;

  @override
  Widget build(BuildContext context) {
    final dynamic doc = vm.hotelDoc;
    final dynamic member = doc['member'];
    final dynamic benefits = member['benefits'];
    final List<Widget> rows = [];
    if (benefits != null) {
      for (var i = 0; i < benefits.length; i++) {
        final dynamic benefit = benefits[i];
        final String title = '${benefit['title']}';
        final String sub = '${benefit['sub']}';
        rows.add(
          Padding(
            padding: const EdgeInsets.only(top: 7),
            child: Row(
              children: [
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        title,
                        style: const TextStyle(
                          fontSize: 12,
                          fontWeight: FontWeight.w600,
                          color: Color(0xFF111111),
                        ),
                      ),
                      Text(
                        sub,
                        style: const TextStyle(fontSize: 10, color: Color(0xFF999999)),
                      ),
                    ],
                  ),
                ),
                const Text(
                  '免费兑1份',
                  style: TextStyle(fontSize: 10, color: Color(0xFF888888)),
                ),
                const SizedBox(width: 4),
                const Icon(Icons.check_circle, size: 14, color: Color(0xFF00A870)),
              ],
            ),
          ),
        );
      }
    }
    return Container(
      margin: const EdgeInsets.fromLTRB(8, 8, 8, 0),
      padding: const EdgeInsets.fromLTRB(10, 10, 10, 10),
      decoration: BoxDecoration(
        color: const Color(0xFFFFFBEE),
        borderRadius: BorderRadius.circular(10),
        border: Border.all(color: const Color(0xFFFFE9A8), width: 0.6),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Text(
                '${member['level']}',
                style: const TextStyle(
                  fontSize: 13,
                  fontWeight: FontWeight.w700,
                  color: Color(0xFF7A5B00),
                ),
              ),
              const SizedBox(width: 5),
              const Text('★★★★☆', style: TextStyle(fontSize: 11, color: Color(0xFFD99B00))),
            ],
          ),
          const SizedBox(height: 6),
          Row(
            children: [
              const SizedBox(
                width: 64,
                child: Text(
                  '可享优惠',
                  style: TextStyle(fontSize: 11.5, color: Color(0xFF888888)),
                ),
              ),
              Text(
                '${member['noDiscount']}',
                style: const TextStyle(fontSize: 11.5, color: Color(0xFF666666)),
              ),
            ],
          ),
          const SizedBox(height: 8),
          const Text(
            '可享权益',
            style: TextStyle(fontSize: 11.5, color: Color(0xFF888888)),
          ),
          Column(children: rows),
        ],
      ),
    );
  }
}

/// 底部：月付提示 + 价格 + 极速支付。
class _PayBar extends StatelessWidget {
  const _PayBar({required this.vm});

  final TravelVm vm;

  @override
  Widget build(BuildContext context) {
    return Container(
      color: const Color(0xFFFFFFFF),
      padding: const EdgeInsets.fromLTRB(12, 8, 12, 10),
      child: SafeArea(
        top: false,
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            Row(
              children: [
                Container(
                  width: 14,
                  height: 14,
                  decoration: BoxDecoration(
                    border: Border.all(color: const Color(0xFFE23A1E), width: 1),
                    shape: BoxShape.circle,
                  ),
                  alignment: Alignment.center,
                  child: Container(
                    width: 6,
                    height: 6,
                    decoration: const BoxDecoration(
                      color: Color(0xFFE23A1E),
                      shape: BoxShape.circle,
                    ),
                  ),
                ),
                const SizedBox(width: 6),
                const Text(
                  '月付',
                  style: TextStyle(
                    fontSize: 12,
                    fontWeight: FontWeight.w600,
                    color: Color(0xFFE23A1E),
                  ),
                ),
                const SizedBox(width: 6),
                const Expanded(
                  child: Text(
                    '用美团月付·住完再付 享3期免息',
                    style: TextStyle(fontSize: 10.5, color: Color(0xFF666666)),
                  ),
                ),
              ],
            ),
            const SizedBox(height: 8),
            Row(
              children: [
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Row(
                        crossAxisAlignment: CrossAxisAlignment.end,
                        children: [
                          const Text(
                            '￥',
                            style: TextStyle(
                              fontSize: 12,
                              color: Color(0xFFE23A1E),
                              fontWeight: FontWeight.w600,
                            ),
                          ),
                          Text(
                            vm.orderTotalText,
                            style: const TextStyle(
                              fontSize: 22,
                              color: Color(0xFFE23A1E),
                              fontWeight: FontWeight.w700,
                              height: 1.1,
                            ),
                          ),
                          const Padding(
                            padding: EdgeInsets.only(left: 4, bottom: 2),
                            child: Text(
                              '本单可再减¥0.02',
                              style: TextStyle(fontSize: 9.5, color: Color(0xFF999999)),
                            ),
                          ),
                        ],
                      ),
                    ],
                  ),
                ),
                InkWell(
                  onTap: () => vm.payHotel(),
                  child: Container(
                    padding: const EdgeInsets.symmetric(horizontal: 26, vertical: 10),
                    decoration: BoxDecoration(
                      color: const Color(0xFF16335E),
                      borderRadius: BorderRadius.circular(22),
                    ),
                    child: const Text(
                      '极速支付',
                      style: TextStyle(
                        fontSize: 14,
                        color: Color(0xFFFFFFFF),
                        fontWeight: FontWeight.w700,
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
