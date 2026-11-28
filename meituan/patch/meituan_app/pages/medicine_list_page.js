// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/pages/medicine_list_page.dart 自动生成
// 重新生成：dart run build_runner build

import { MedicineVm } from '../viewmodels/medicine_vm.js';
import { MedicineStore } from '../viewmodels/medicine_vm.js';
import { MedicineDrugCard } from '../widgets/medicine/medicine_drug_card.js';
import { MpSubHeader } from '../widgets/mp_ui.js';
import { ChangeNotifierProvider } from '../../packages/provider.js';
import { Color, Colors, Column, Container, EdgeInsets, Expanded, ListView, Row, Scaffold, SizedBox, Spacer, StatelessWidget, Text, TextStyle } from '../../flutter.js';

// 组件 MedicineListPage
export class MedicineListPage extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return ChangeNotifierProvider.value({
      "value": MedicineStore.vm,
      "child": (this.__k0 || (this.__k0 = new MedicineListView({}))),
      "typeArguments": {"T": "MedicineVm"}
    });
  }
}

// 组件 MedicineListView
export class MedicineListView extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  cards(vm) {
    const out = [];
    for (let i = 0; (i < vm.drugs.length); (i++)) {
      const idx = i;
      out.add(new MedicineDrugCard({
        "vm": vm,
        "index": idx
      }));
    }
    return out;
  }
  build(context) {
    const vm = context.watch({ typeArguments: {"T": "MedicineVm"} });
    const countText = "共" + vm.drugs.length + "件";
    return new Scaffold({
      "backgroundColor": (this.__k0 || (this.__k0 = new Color({
        "value": 0xFFF5F5F5
      }))),
      "body": new Column({
        "children": [
          new MpSubHeader({
            "title": vm.catName,
            "background": (this.__k1 || (this.__k1 = new Color({
              "value": 0xFFFFFFFF
            })))
          }),
          new Container({
            "color": Colors.white,
            "padding": (this.__k2 || (this.__k2 = EdgeInsets.fromLTRB({
              "bottom": 10,
              "left": 12,
              "right": 12,
              "top": 0
            }))),
            "child": new Row({
              "children": [
                new Text({
                  "style": (this.__k3 || (this.__k3 = new TextStyle({
                    "color": new Color({
                      "value": 0xFF333333
                    }),
                    "fontSize": 12
                  }))),
                  "data": "综合排序"
                }),
                (this.__k4 || (this.__k4 = new SizedBox({
                  "width": 14
                }))),
                (this.__k5 || (this.__k5 = new Text({
                  "data": "销量",
                  "style": new TextStyle({
                    "fontSize": 12,
                    "color": new Color({
                      "value": 0xFF999999
                    })
                  })
                }))),
                (this.__k4 || (this.__k4 = new SizedBox({
                  "width": 14
                }))),
                (this.__k6 || (this.__k6 = new Text({
                  "data": "价格",
                  "style": new TextStyle({
                    "fontSize": 12,
                    "color": new Color({
                      "value": 0xFF999999
                    })
                  })
                }))),
                (this.__k7 || (this.__k7 = new Spacer({}))),
                new Text({
                  "style": (this.__k8 || (this.__k8 = new TextStyle({
                    "color": new Color({
                      "value": 0xFF999999
                    }),
                    "fontSize": 11
                  }))),
                  "data": countText
                })
              ]
            })
          }),
          new Expanded({
            "child": new ListView({
              "padding": (this.__k9 || (this.__k9 = EdgeInsets.only({
                "top": 10
              }))),
              "children": this.cards(vm)
            })
          })
        ]
      })
    });
  }
}

