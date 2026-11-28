import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../viewmodels/medicine_vm.dart';
import '../widgets/medicine/medicine_drug_card.dart';
import '../widgets/mp_ui.dart';

/// 药品列表页（`/medicine/list`）：顶栏 + 品类标题 + 药品卡列表。
@PatchEntry()
class MedicineListPage extends StatelessWidget {
  const MedicineListPage({super.key});

  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider<MedicineVm>.value(
      value: MedicineStore.vm,
      child: const MedicineListView(),
    );
  }
}

class MedicineListView extends StatelessWidget {
  const MedicineListView({super.key});

  List<Widget> cards(MedicineVm vm) {
    final List<Widget> out = [];
    for (var i = 0; i < vm.drugs.length; i++) {
      final int idx = i;
      out.add(MedicineDrugCard(vm: vm, index: idx));
    }
    return out;
  }

  @override
  Widget build(BuildContext context) {
    final vm = context.watch<MedicineVm>();
    final String countText = '共${vm.drugs.length}件';
    return Scaffold(
      backgroundColor: const Color(0xFFF5F5F5),
      body: Column(
        children: [
          MpSubHeader(title: vm.catName, background: const Color(0xFFFFFFFF)),
          Container(
            color: Colors.white,
            padding: const EdgeInsets.fromLTRB(12, 0, 12, 10),
            child: Row(
              children: [
                Text('综合排序', style: const TextStyle(fontSize: 12, color: Color(0xFF333333))),
                const SizedBox(width: 14),
                const Text('销量', style: TextStyle(fontSize: 12, color: Color(0xFF999999))),
                const SizedBox(width: 14),
                const Text('价格', style: TextStyle(fontSize: 12, color: Color(0xFF999999))),
                const Spacer(),
                Text(countText, style: const TextStyle(fontSize: 11, color: Color(0xFF999999))),
              ],
            ),
          ),
          Expanded(
            child: ListView(padding: const EdgeInsets.only(top: 10), children: cards(vm)),
          ),
        ],
      ),
    );
  }
}
