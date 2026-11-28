import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../base/app_navigator.dart';
import '../viewmodels/movie_show_vm.dart';
import '../widgets/mp_ui.dart';

/// 购票成功页（`/movie/done`）：取票码 + 场次信息。
@PatchEntry()
class MovieDonePage extends StatelessWidget {
  const MovieDonePage({super.key});

  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider<MovieShowVm>.value(
      value: MovieShowStore.vm,
      child: const MovieDoneView(),
    );
  }
}

class MovieDoneView extends StatelessWidget {
  const MovieDoneView({super.key});

  Widget _line(String label, String value) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 5),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          SizedBox(width: 62, child: Text(label, style: const TextStyle(fontSize: 11.5, color: Color(0xFF888888)))),
          Expanded(child: Text(value, style: const TextStyle(fontSize: 12, color: Color(0xFF333333)))),
        ],
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final vm = context.watch<MovieShowVm>();
    final String priceText = vm.showPriceText;
    final String timeText = '${vm.currentShow.time} · ${vm.currentShow.hall}';
    return Scaffold(
      backgroundColor: MpColors.bg,
      body: Column(
        children: [
          const MpSubHeader(title: '购票结果', background: Color(0xFFFFFFFF)),
          Expanded(
            child: ListView(
              padding: const EdgeInsets.only(bottom: 16),
              children: [
                Container(
                  color: Colors.white,
                  padding: const EdgeInsets.fromLTRB(16, 24, 16, 18),
                  child: Column(
                    children: [
                      Container(
                        width: 46,
                        height: 46,
                        decoration: const BoxDecoration(color: Color(0xFF00B96B), shape: BoxShape.circle),
                        alignment: Alignment.center,
                        child: const Icon(Icons.check_rounded, size: 28, color: Colors.white),
                      ),
                      const SizedBox(height: 10),
                      const Text('出票成功', style: TextStyle(fontSize: 18, fontWeight: FontWeight.w700)),
                      const SizedBox(height: 6),
                      Text(priceText, style: const TextStyle(fontSize: 22, fontWeight: FontWeight.w800, color: Color(0xFFE23A2E))),
                      const SizedBox(height: 12),
                      Container(
                        padding: const EdgeInsets.symmetric(horizontal: 18, vertical: 12),
                        decoration: BoxDecoration(color: const Color(0xFFF7F7F7), borderRadius: BorderRadius.circular(10)),
                        child: Column(
                          children: [
                            const Text('取票码', style: TextStyle(fontSize: 10, color: Color(0xFF9A9A9A))),
                            const SizedBox(height: 4),
                            Text(vm.ticketNo, style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w800, letterSpacing: 2, color: Color(0xFF222222))),
                            const SizedBox(height: 4),
                            const Text('凭取票码到影院自助机取票', style: TextStyle(fontSize: 10, color: Color(0xFF9A9A9A))),
                          ],
                        ),
                      ),
                    ],
                  ),
                ),
                const SizedBox(height: 8),
                Container(
                  margin: const EdgeInsets.symmetric(horizontal: 10),
                  padding: const EdgeInsets.fromLTRB(14, 12, 14, 12),
                  decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(12)),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      const Text('订单信息', style: TextStyle(fontSize: 14, fontWeight: FontWeight.w700)),
                      const SizedBox(height: 8),
                      _line('订单号', vm.orderNo),
                      _line('影片', vm.films[vm.filmIndex].title),
                      _line('影院', vm.cinema.name),
                      _line('场次', timeText),
                      _line('座位', vm.hallSeat),
                      _line('地址', vm.cinema.address),
                    ],
                  ),
                ),
                const SizedBox(height: 12),
                Padding(
                  padding: const EdgeInsets.symmetric(horizontal: 10),
                  child: Row(
                    children: [
                      Expanded(
                        child: GestureDetector(
                          onTap: () => AppNavigator.toast('订单详情待接入'),
                          child: Container(
                            height: 42,
                            alignment: Alignment.center,
                            decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(21), border: Border.all(color: const Color(0xFFE3E3E3))),
                            child: const Text('查看订单', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w600)),
                          ),
                        ),
                      ),
                      const SizedBox(width: 10),
                      Expanded(
                        child: GestureDetector(
                          onTap: () => AppNavigator.backTo(MpRoutes.movie),
                          child: Container(
                            height: 42,
                            alignment: Alignment.center,
                            decoration: BoxDecoration(color: const Color(0xFFE23A2E), borderRadius: BorderRadius.circular(21)),
                            child: const Text('再逛逛', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w700, color: Colors.white)),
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
