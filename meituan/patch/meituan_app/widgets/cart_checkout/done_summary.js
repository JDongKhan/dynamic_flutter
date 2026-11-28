// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/widgets/cart_checkout/done_summary.dart 自动生成
// 重新生成：dart run build_runner build

import { Alignment, BorderRadius, BoxDecoration, BoxShape, Color, Column, Container, EdgeInsets, FontWeight, Icon, Icons, LinearGradient, Radius, SizedBox, StatelessWidget, Text, TextStyle } from '../../../flutter.js';

// 组件 DoneSummary
export class DoneSummary extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.amount = (args && args.amount !== undefined) ? args.amount : '';
    this.eta = (args && args.eta !== undefined) ? args.eta : '';
    this.method = (args && args.method !== undefined) ? args.method : '';
  }
  build(context) {
    return new Container({
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
        "bottom": 22,
        "left": 16,
        "right": 16,
        "top": 22
      }))),
      "decoration": (this.__k1 || (this.__k1 = new BoxDecoration({
        "borderRadius": BorderRadius.vertical({
          "bottom": Radius.circular({
            "radius": 18
          })
        }),
        "gradient": new LinearGradient({
          "begin": Alignment.topLeft,
          "end": Alignment.bottomRight,
          "colors": [
            new Color({
              "value": 0xFFFFE86B
            }),
            new Color({
              "value": 0xFFFFD400
            })
          ]
        })
      }))),
      "child": new Column({
        "children": [
          new Container({
            "width": 46,
            "height": 46,
            "decoration": (this.__k2 || (this.__k2 = new BoxDecoration({
              "color": new Color({
                "value": 0xFFFFFFFF
              }),
              "shape": BoxShape.circle
            }))),
            "child": (this.__k3 || (this.__k3 = new Icon({
              "color": new Color({
                "value": 0xFF00B96B
              }),
              "icon": Icons.check_rounded,
              "size": 28
            })))
          }),
          (this.__k4 || (this.__k4 = new SizedBox({
            "height": 10
          }))),
          (this.__k5 || (this.__k5 = new Text({
            "data": "支付成功",
            "style": new TextStyle({
              "fontSize": 18,
              "fontWeight": FontWeight.w700,
              "color": new Color({
                "value": 0xFF201A00
              })
            })
          }))),
          (this.__k6 || (this.__k6 = new SizedBox({
            "height": 6
          }))),
          new Text({
            "style": (this.__k7 || (this.__k7 = new TextStyle({
              "color": new Color({
                "value": 0xFF201A00
              }),
              "fontSize": 26,
              "fontWeight": FontWeight.w700,
              "height": 1.1
            }))),
            "data": this.amount
          }),
          (this.__k8 || (this.__k8 = new SizedBox({
            "height": 8
          }))),
          new Text({
            "style": (this.__k9 || (this.__k9 = new TextStyle({
              "color": new Color({
                "value": 0xFF6B5A00
              }),
              "fontSize": 11.5
            }))),
            "data": this.method + " 已支付 · " + this.eta
          })
        ]
      })
    });
  }
}

