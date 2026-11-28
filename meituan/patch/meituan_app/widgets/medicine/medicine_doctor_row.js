// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/widgets/medicine/medicine_doctor_row.dart 自动生成
// 重新生成：dart run build_runner build

import { MedicineVm } from '../../viewmodels/medicine_vm.js';
import { AppNavigator } from '../../base/app_navigator.js';
import { BorderRadius, BoxDecoration, BoxFit, Clip, ClipRRect, Color, Colors, Container, EdgeInsets, FontWeight, GestureDetector, Image, Positioned, Row, SizedBox, Spacer, Stack, StatelessWidget, Text, TextStyle } from '../../../flutter.js';

// 组件 MedicineDoctorRow
export class MedicineDoctorRow extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
  }
  build(context) {
    return new Container({
      "margin": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 10,
        "right": 10,
        "top": 10
      }))),
      "padding": (this.__k1 || (this.__k1 = EdgeInsets.fromLTRB({
        "bottom": 10,
        "left": 10,
        "right": 10,
        "top": 10
      }))),
      "decoration": new BoxDecoration({
        "color": Colors.white,
        "borderRadius": BorderRadius.circular({
          "radius": 14
        })
      }),
      "child": new Row({
        "children": [
          new Stack({
            "clipBehavior": Clip.none,
            "children": [
              new ClipRRect({
                "borderRadius": BorderRadius.circular({
                  "radius": 22
                }),
                "child": Image.asset({
                  "width": 44,
                  "height": 44,
                  "fit": BoxFit.cover,
                  "name": this.vm.doctorAvatar
                })
              }),
              new Positioned({
                "left": 0,
                "bottom": (-3),
                "child": new Container({
                  "padding": (this.__k2 || (this.__k2 = EdgeInsets.symmetric({
                    "horizontal": 4,
                    "vertical": 1
                  }))),
                  "decoration": new BoxDecoration({
                    "color": (this.__k3 || (this.__k3 = new Color({
                      "value": 0xFF19C37D
                    }))),
                    "borderRadius": BorderRadius.circular({
                      "radius": 6
                    })
                  }),
                  "child": (this.__k4 || (this.__k4 = new Text({
                    "data": "三甲",
                    "style": new TextStyle({
                      "fontSize": 8,
                      "color": Colors.white
                    })
                  })))
                })
              })
            ]
          }),
          (this.__k5 || (this.__k5 = new SizedBox({
            "width": 10
          }))),
          (this.__k6 || (this.__k6 = new Text({
            "data": "秒问医生",
            "style": new TextStyle({
              "fontSize": 15,
              "fontWeight": FontWeight.w700,
              "color": new Color({
                "value": 0xFF222222
              })
            })
          }))),
          (this.__k7 || (this.__k7 = new SizedBox({
            "width": 6
          }))),
          (this.__k8 || (this.__k8 = new Text({
            "data": "⚡9秒接诊",
            "style": new TextStyle({
              "fontSize": 12.5,
              "fontWeight": FontWeight.w600,
              "color": new Color({
                "value": 0xFFFF6A00
              })
            })
          }))),
          (this.__k9 || (this.__k9 = new Spacer({}))),
          new GestureDetector({
            "onTap": () => { AppNavigator.toast("正在为你匹配三甲医生…"); },
            "child": new Container({
              "padding": (this.__k10 || (this.__k10 = EdgeInsets.symmetric({
                "horizontal": 16,
                "vertical": 7
              }))),
              "decoration": new BoxDecoration({
                "color": (this.__k3 || (this.__k3 = new Color({
                  "value": 0xFF19C37D
                }))),
                "borderRadius": BorderRadius.circular({
                  "radius": 16
                })
              }),
              "child": (this.__k11 || (this.__k11 = new Text({
                "data": "去问诊",
                "style": new TextStyle({
                  "fontSize": 13,
                  "fontWeight": FontWeight.w600,
                  "color": Colors.white
                })
              })))
            })
          })
        ]
      })
    });
  }
}

