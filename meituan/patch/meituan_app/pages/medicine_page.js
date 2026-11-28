// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/pages/medicine_page.dart 自动生成
// 重新生成：dart run build_runner build

import { MedicineVm } from '../viewmodels/medicine_vm.js';
import { MedicineStore } from '../viewmodels/medicine_vm.js';
import { MedicineServiceCard } from '../widgets/medicine/medicine_service_card.js';
import { MedicineDoctorRow } from '../widgets/medicine/medicine_doctor_row.js';
import { MedicineDealRow } from '../widgets/medicine/medicine_deal_row.js';
import { MedicineTopBar } from '../widgets/medicine/medicine_top_bar.js';
import { MedicineRedPacketBar } from '../widgets/medicine/medicine_red_packet.js';
import { MedicineBottomNav } from '../widgets/medicine/medicine_bottom_nav.js';
import { ChangeNotifierProvider } from '../../packages/provider.js';
import { Color, Column, EdgeInsets, Expanded, ListView, Scaffold, SizedBox, StatelessWidget } from '../../flutter.js';

// 组件 MedicinePage
export class MedicinePage extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return ChangeNotifierProvider.value({
      "value": MedicineStore.vm,
      "child": (this.__k0 || (this.__k0 = new MedicineView({}))),
      "typeArguments": {"T": "MedicineVm"}
    });
  }
}

// 组件 MedicineView
export class MedicineView extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  sections(vm) {
    const out = [];
    out.add(new MedicineServiceCard({
      "vm": vm
    }));
    out.add(new MedicineDoctorRow({
      "vm": vm
    }));
    out.add(new MedicineDealRow({
      "vm": vm
    }));
    out.add((this.__k0 || (this.__k0 = new SizedBox({
      "height": 8
    }))));
    return out;
  }
  build(context) {
    const vm = context.watch({ typeArguments: {"T": "MedicineVm"} });
    return new Scaffold({
      "backgroundColor": (this.__k1 || (this.__k1 = new Color({
        "value": 0xFFF7F7F7
      }))),
      "body": new Column({
        "children": [
          new MedicineTopBar({
            "vm": vm
          }),
          new Expanded({
            "child": new ListView({
              "padding": EdgeInsets.zero,
              "children": this.sections(vm)
            })
          }),
          new MedicineRedPacketBar({
            "vm": vm
          }),
          new MedicineBottomNav({
            "vm": vm
          })
        ]
      })
    });
  }
}

