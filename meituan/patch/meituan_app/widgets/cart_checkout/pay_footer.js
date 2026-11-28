// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/widgets/cart_checkout/pay_footer.dart 自动生成
// 重新生成：dart run build_runner build

import { Border, BorderRadius, BorderSide, BoxDecoration, Center, Color, Container, EdgeInsets, FontWeight, InkWell, Padding, SafeArea, StatelessWidget, Text, TextStyle } from '../../../flutter.js';

// 组件 PayFooter
export class PayFooter extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.amount = (args && args.amount !== undefined) ? args.amount : '';
    this.onPay = (args && args.onPay !== undefined) ? args.onPay : null;
  }
  build(context) {
    return new Container({
      "decoration": (this.__k0 || (this.__k0 = new BoxDecoration({
        "border": new Border({
          "top": new BorderSide({
            "color": new Color({
              "value": 0xFFF0F0F0
            }),
            "width": 0.6
          })
        }),
        "color": new Color({
          "value": 0xFFFFFFFF
        })
      }))),
      "child": new SafeArea({
        "top": false,
        "child": new Padding({
          "padding": (this.__k1 || (this.__k1 = EdgeInsets.fromLTRB({
            "bottom": 9,
            "left": 14,
            "right": 14,
            "top": 9
          }))),
          "child": new InkWell({
            "onTap": this.onPay,
            "borderRadius": BorderRadius.circular({
              "radius": 23
            }),
            "child": new Container({
              "height": 46,
              "decoration": new BoxDecoration({
                "color": (this.__k2 || (this.__k2 = new Color({
                  "value": 0xFFFFD400
                }))),
                "borderRadius": BorderRadius.circular({
                  "radius": 23
                })
              }),
              "child": new Center({
                "child": new Text({
                  "style": (this.__k3 || (this.__k3 = new TextStyle({
                    "color": new Color({
                      "value": 0xFF201A00
                    }),
                    "fontSize": 15,
                    "fontWeight": FontWeight.w700
                  }))),
                  "data": "确认支付 " + this.amount
                })
              })
            })
          })
        })
      })
    });
  }
}

