import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../viewmodels/medicine_vm.dart';
import '../widgets/medicine/medicine_bottom_nav.dart';
import '../widgets/medicine/medicine_deal_row.dart';
import '../widgets/medicine/medicine_doctor_row.dart';
import '../widgets/medicine/medicine_red_packet.dart';
import '../widgets/medicine/medicine_service_card.dart';
import '../widgets/medicine/medicine_top_bar.dart';

/// 看病买药二级页（`/medicine`，原型 `img/1.jpg`）：顶栏搜索 + 页签 + 24h 服务
/// 品类 + 秒问医生 + 美团补贴与三精蓝瓶 banner + 红包条 + 底部三页签。
@PatchEntry()
class MedicinePage extends StatelessWidget {
  const MedicinePage({super.key});

  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider<MedicineVm>.value(
      value: MedicineStore.vm,
      child: const MedicineView(),
    );
  }
}

class MedicineView extends StatelessWidget {
  const MedicineView({super.key});

  List<Widget> sections(MedicineVm vm) {
    final List<Widget> out = [];
    out.add(MedicineServiceCard(vm: vm));
    out.add(MedicineDoctorRow(vm: vm));
    out.add(MedicineDealRow(vm: vm));
    out.add(const SizedBox(height: 8));
    return out;
  }

  @override
  Widget build(BuildContext context) {
    final vm = context.watch<MedicineVm>();
    return Scaffold(
      backgroundColor: const Color(0xFFF7F7F7),
      body: Column(
        children: [
          MedicineTopBar(vm: vm),
          Expanded(
            child: ListView(padding: EdgeInsets.zero, children: sections(vm)),
          ),
          MedicineRedPacketBar(vm: vm),
          MedicineBottomNav(vm: vm),
        ],
      ),
    );
  }
}
