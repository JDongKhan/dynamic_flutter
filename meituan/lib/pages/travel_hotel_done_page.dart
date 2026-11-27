import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../base/app_navigator.dart';
import '../viewmodels/travel_vm.dart';
import '../widgets/mp_ui.dart';

/// 酒店支付成功（`/travel/hotel/done`）。
@PatchEntry()
class TravelHotelDonePage extends StatelessWidget {
  const TravelHotelDonePage({super.key});

  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider<TravelVm>.value(
      value: TravelStore.vm,
      child: const _DoneView(),
    );
  }
}

class _DoneView extends StatelessWidget {
  const _DoneView();

  Widget _line(String label, String value) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 4),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          SizedBox(
            width: 62,
            child: Text(
              label,
              style: const TextStyle(fontSize: 11.5, color: Color(0xFF888888)),
            ),
          ),
          Expanded(
            child: Text(
              value,
              style: const TextStyle(fontSize: 12, color: Color(0xFF333333)),
            ),
          ),
        ],
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final vm = context.watch<TravelVm>();
    final dynamic doc = vm.hotelDoc;
    final dynamic room = vm.room;
    final String hotelName = vm.detailName;
    final String roomName = room == null ? '' : '${room['name']}';
    final String guestName = doc == null ? '' : '${doc['guest']['name']}';
    return Scaffold(
      backgroundColor: MpColors.bg,
      body: Column(
        children: [
          MpSubHeader(title: '支付结果', background: const Color(0xFFFFFFFF)),
          Expanded(
            child: ListView(
              padding: const EdgeInsets.only(bottom: 16),
              children: [
                Container(
                  color: const Color(0xFFFFFFFF),
                  padding: const EdgeInsets.fromLTRB(16, 26, 16, 18),
                  child: Column(
                    children: [
                      Container(
                        width: 46,
                        height: 46,
                        decoration: const BoxDecoration(
                          color: Color(0xFF00B96B),
                          shape: BoxShape.circle,
                        ),
                        alignment: Alignment.center,
                        child: const Icon(
                          Icons.check_rounded,
                          size: 28,
                          color: Color(0xFFFFFFFF),
                        ),
                      ),
                      const SizedBox(height: 10),
                      const Text(
                        '支付成功',
                        style: TextStyle(fontSize: 18, fontWeight: FontWeight.w700),
                      ),
                      const SizedBox(height: 4),
                      Row(
                        mainAxisAlignment: MainAxisAlignment.center,
                        crossAxisAlignment: CrossAxisAlignment.end,
                        children: [
                          const Text(
                            '￥',
                            style: TextStyle(
                              fontSize: 11,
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
                            ),
                          ),
                        ],
                      ),
                      const SizedBox(height: 4),
                      const Text(
                        '酒店已确认，请凭身份证办理入住',
                        style: TextStyle(fontSize: 10.5, color: Color(0xFF999999)),
                      ),
                    ],
                  ),
                ),
                MpSection(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      const Text(
                        '订单信息',
                        style: TextStyle(fontSize: 13, fontWeight: FontWeight.w700),
                      ),
                      const SizedBox(height: 6),
                      _line('订单号', vm.orderNo),
                      _line('酒店', hotelName),
                      _line('房型', roomName),
                      _line('入住人', guestName),
                      _line('入住', '11月27日 至 11月28日（1晚）'),
                    ],
                  ),
                ),
                Padding(
                  padding: const EdgeInsets.fromLTRB(8, 14, 8, 0),
                  child: Row(
                    children: [
                      Expanded(
                        child: InkWell(
                          onTap: () => AppNavigator.toast('订单详情页尚未实现，订单号：${vm.orderNo}'),
                          child: Container(
                            padding: const EdgeInsets.symmetric(vertical: 11),
                            decoration: BoxDecoration(
                              color: const Color(0xFFFFFFFF),
                              borderRadius: BorderRadius.circular(20),
                              border: Border.all(color: const Color(0xFFDDDDDD), width: 0.8),
                            ),
                            alignment: Alignment.center,
                            child: const Text(
                              '查看订单',
                              style: TextStyle(fontSize: 13, color: Color(0xFF444444)),
                            ),
                          ),
                        ),
                      ),
                      const SizedBox(width: 10),
                      Expanded(
                        child: InkWell(
                          onTap: () => AppNavigator.backTo(MpRoutes.travel),
                          child: Container(
                            padding: const EdgeInsets.symmetric(vertical: 11),
                            decoration: BoxDecoration(
                              color: MpColors.yellow,
                              borderRadius: BorderRadius.circular(20),
                            ),
                            alignment: Alignment.center,
                            child: const Text(
                              '继续订酒店',
                              style: TextStyle(
                                fontSize: 13,
                                color: Color(0xFF111111),
                                fontWeight: FontWeight.w600,
                              ),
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
        ],
      ),
    );
  }
}
