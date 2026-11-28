// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/widgets/medicine/medicine_bottom_nav.dart 自动生成
// 重新生成：dart run build_runner build

import { MedicineVm } from '../../viewmodels/medicine_vm.js';
import { AppNavigator } from '../../base/app_navigator.js';
import { Alignment, Border, BorderSide, BoxDecoration, BoxShape, Color, Colors, Column, Container, Expanded, FontWeight, GestureDetector, HitTestBehavior, MainAxisAlignment, Row, SafeArea, SizedBox, StatelessWidget, Text, TextStyle } from '../../../flutter.js';

// 组件 MedicineBottomNav
export class MedicineBottomNav extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
  }
  _tab(label, emoji, on, tip) {
    return new Expanded({
      "child": new GestureDetector({
        "onTap": () => AppNavigator.toast(tip),
        "behavior": HitTestBehavior.opaque,
        "child": new Column({
          "mainAxisAlignment": MainAxisAlignment.center,
          "children": [
            new Container({
              "width": 34,
              "height": 34,
              "decoration": on ? (this.__k0 || (this.__k0 = new BoxDecoration({
                "color": new Color({
                  "value": 0xFFFFD400
                }),
                "shape": BoxShape.circle
              }))) : null,
              "alignment": Alignment.center,
              "child": new Text({
                "style": (this.__k1 || (this.__k1 = new TextStyle({
                  "fontSize": 16
                }))),
                "data": emoji
              })
            }),
            (this.__k2 || (this.__k2 = new SizedBox({
              "height": 2
            }))),
            new Text({
              "style": new TextStyle({
                "fontSize": 11.5,
                "fontWeight": on ? FontWeight.w700 : FontWeight.w500,
                "color": on ? (this.__k3 || (this.__k3 = new Color({
                  "value": 0xFF222222
                }))) : (this.__k4 || (this.__k4 = new Color({
                  "value": 0xFF555555
                })))
              }),
              "data": label
            })
          ]
        })
      })
    });
  }
  build(context) {
    return new Container({
      "decoration": (this.__k5 || (this.__k5 = new BoxDecoration({
        "border": new Border({
          "top": new BorderSide({
            "color": new Color({
              "value": 0xFFEFEFEF
            })
          })
        }),
        "color": Colors.white
      }))),
      "child": new SafeArea({
        "top": false,
        "child": new SizedBox({
          "height": 56,
          "child": new Row({
            "children": [
              this._tab("买药", "💊", true, "当前已在买药频道"),
              this._tab("对症找药", "💬", false, "按症状描述为你匹配药品"),
              this._tab("我的", "🙂", false, "查看我的问诊与订单")
            ]
          })
        })
      })
    });
  }
}

