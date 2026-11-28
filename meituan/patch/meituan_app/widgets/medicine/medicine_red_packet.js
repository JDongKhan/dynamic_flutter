// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/widgets/medicine/medicine_red_packet.dart 自动生成
// 重新生成：dart run build_runner build

import { MedicineVm } from '../../viewmodels/medicine_vm.js';
import { AppNavigator } from '../../base/app_navigator.js';
import { Alignment, BorderRadius, BoxDecoration, Color, Colors, Container, EdgeInsets, Expanded, FontWeight, GestureDetector, Icon, Icons, Row, SizedBox, StatelessWidget, Text, TextStyle } from '../../../flutter.js';

// 组件 MedicineRedPacketBar
export class MedicineRedPacketBar extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
  }
  build(context) {
    return new Container({
      "color": (this.__k0 || (this.__k0 = new Color({
        "value": 0xFFFFF4F4
      }))),
      "padding": (this.__k1 || (this.__k1 = EdgeInsets.fromLTRB({
        "bottom": 8,
        "left": 10,
        "right": 10,
        "top": 8
      }))),
      "child": new Row({
        "children": [
          new Container({
            "width": 30,
            "height": 30,
            "decoration": new BoxDecoration({
              "color": (this.__k2 || (this.__k2 = new Color({
                "value": 0xFFF23C3C
              }))),
              "borderRadius": BorderRadius.circular({
                "radius": 8
              })
            }),
            "alignment": Alignment.center,
            "child": (this.__k3 || (this.__k3 = new Text({
              "data": "¥",
              "style": new TextStyle({
                "fontSize": 15,
                "fontWeight": FontWeight.w800,
                "color": Colors.white
              })
            })))
          }),
          (this.__k4 || (this.__k4 = new SizedBox({
            "width": 8
          }))),
          new Expanded({
            "child": new Text({
              "style": (this.__k5 || (this.__k5 = new TextStyle({
                "color": new Color({
                  "value": 0xFF333333
                }),
                "fontSize": 13
              }))),
              "data": this.vm.redPacketText
            })
          }),
          new GestureDetector({
            "onTap": () => { AppNavigator.toast("红包已放入卡包"); },
            "child": new Container({
              "padding": (this.__k6 || (this.__k6 = EdgeInsets.symmetric({
                "horizontal": 14,
                "vertical": 5
              }))),
              "decoration": new BoxDecoration({
                "color": (this.__k7 || (this.__k7 = new Color({
                  "value": 0xFFFF7A2F
                }))),
                "borderRadius": BorderRadius.circular({
                  "radius": 14
                })
              }),
              "child": (this.__k8 || (this.__k8 = new Text({
                "data": "查看",
                "style": new TextStyle({
                  "fontSize": 12.5,
                  "color": Colors.white
                })
              })))
            })
          }),
          (this.__k4 || (this.__k4 = new SizedBox({
            "width": 8
          }))),
          (this.__k9 || (this.__k9 = new Icon({
            "color": new Color({
              "value": 0xFFB0B0B0
            }),
            "icon": Icons.close,
            "size": 16
          })))
        ]
      })
    });
  }
}

