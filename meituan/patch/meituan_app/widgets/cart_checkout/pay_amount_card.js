// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/widgets/cart_checkout/pay_amount_card.dart 自动生成
// 重新生成：dart run build_runner build

import { BorderRadius, BoxDecoration, Color, Column, Container, Divider, EdgeInsets, Expanded, FontWeight, Padding, Row, SizedBox, StatelessWidget, Text, TextStyle } from '../../../flutter.js';

// 组件 PayAmountCard
export class PayAmountCard extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.amount = (args && args.amount !== undefined) ? args.amount : '';
    this.orderNo = (args && args.orderNo !== undefined) ? args.orderNo : '';
    this.count = (args && args.count !== undefined) ? args.count : 0;
    this.method = (args && args.method !== undefined) ? args.method : '';
  }
  build(context) {
    return new Container({
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
        "bottom": 16,
        "left": 16,
        "right": 16,
        "top": 18
      }))),
      "decoration": new BoxDecoration({
        "color": (this.__k1 || (this.__k1 = new Color({
          "value": 0xFFFFFFFF
        }))),
        "borderRadius": BorderRadius.circular({
          "radius": 14
        })
      }),
      "child": new Column({
        "children": [
          (this.__k2 || (this.__k2 = new Text({
            "data": "需支付",
            "style": new TextStyle({
              "fontSize": 12,
              "color": new Color({
                "value": 0xFF888888
              })
            })
          }))),
          (this.__k3 || (this.__k3 = new SizedBox({
            "height": 6
          }))),
          new Text({
            "style": (this.__k4 || (this.__k4 = new TextStyle({
              "color": new Color({
                "value": 0xFF111111
              }),
              "fontSize": 34,
              "fontWeight": FontWeight.w700,
              "height": 1.1
            }))),
            "data": this.amount
          }),
          (this.__k5 || (this.__k5 = new SizedBox({
            "height": 8
          }))),
          new Container({
            "padding": (this.__k6 || (this.__k6 = EdgeInsets.symmetric({
              "horizontal": 10,
              "vertical": 4
            }))),
            "decoration": new BoxDecoration({
              "color": (this.__k7 || (this.__k7 = new Color({
                "value": 0xFFFFF4E8
              }))),
              "borderRadius": BorderRadius.circular({
                "radius": 10
              })
            }),
            "child": (this.__k8 || (this.__k8 = new Text({
              "data": "支付剩余 14:52",
              "style": new TextStyle({
                "fontSize": 11,
                "color": new Color({
                  "value": 0xFFE8641E
                })
              })
            })))
          }),
          (this.__k9 || (this.__k9 = new Padding({
            "child": new Divider({
              "height": 0.6,
              "color": new Color({
                "value": 0xFFF1F1F1
              })
            }),
            "padding": EdgeInsets.symmetric({
              "vertical": 13
            })
          }))),
          new Row({
            "children": [
              (this.__k10 || (this.__k10 = new Text({
                "data": "订单号",
                "style": new TextStyle({
                  "fontSize": 12,
                  "color": new Color({
                    "value": 0xFF888888
                  })
                })
              }))),
              (this.__k11 || (this.__k11 = new SizedBox({
                "width": 8
              }))),
              new Expanded({
                "child": new Text({
                  "style": (this.__k12 || (this.__k12 = new TextStyle({
                    "color": new Color({
                      "value": 0xFF333333
                    }),
                    "fontSize": 12
                  }))),
                  "data": this.orderNo
                })
              }),
              new Text({
                "style": (this.__k13 || (this.__k13 = new TextStyle({
                  "color": new Color({
                    "value": 0xFF999999
                  }),
                  "fontSize": 11
                }))),
                "data": "共 " + this.count + " 件 · " + this.method
              })
            ]
          })
        ]
      })
    });
  }
}

