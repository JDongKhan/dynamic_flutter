// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/widgets/cart_checkout/checkout_delivery.dart 自动生成
// 重新生成：dart run build_runner build

import { Border, BorderRadius, BoxDecoration, Color, Column, Container, EdgeInsets, FontWeight, Icon, Icons, InkWell, Padding, Row, SizedBox, Spacer, StatelessWidget, Text, TextStyle } from '../../../flutter.js';

// 组件 CheckoutDelivery
export class CheckoutDelivery extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.mode = (args && args.mode !== undefined) ? args.mode : 0;
    this.eta = (args && args.eta !== undefined) ? args.eta : '';
    this.onPick = (args && args.onPick !== undefined) ? args.onPick : null;
  }
  build(context) {
    return new Container({
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
        "bottom": 2,
        "left": 12,
        "right": 12,
        "top": 2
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
          new _DeliveryRow({
            "title": "即时配送",
            "sub": this.eta,
            "active": (this.mode === 0),
            "onTap": () => this.onPick(0)
          }),
          new Container({
            "height": 0.6,
            "color": (this.__k2 || (this.__k2 = new Color({
              "value": 0xFFF1F1F1
            })))
          }),
          new _DeliveryRow({
            "title": "到店自取",
            "sub": "到店出示订单码自提",
            "active": (this.mode === 1),
            "onTap": () => this.onPick(1)
          })
        ]
      })
    });
  }
}

// 组件 _DeliveryRow
export class _DeliveryRow extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.title = (args && args.title !== undefined) ? args.title : '';
    this.sub = (args && args.sub !== undefined) ? args.sub : '';
    this.active = (args && args.active !== undefined) ? args.active : false;
    this.onTap = (args && args.onTap !== undefined) ? args.onTap : null;
  }
  build(context) {
    return new InkWell({
      "onTap": this.onTap,
      "child": new Padding({
        "padding": (this.__k0 || (this.__k0 = EdgeInsets.symmetric({
          "vertical": 11
        }))),
        "child": new Row({
          "children": [
            new Text({
              "style": (this.__k1 || (this.__k1 = new TextStyle({
                "color": new Color({
                  "value": 0xFF111111
                }),
                "fontSize": 13.5,
                "fontWeight": FontWeight.w600
              }))),
              "data": this.title
            }),
            (this.__k2 || (this.__k2 = new SizedBox({
              "width": 8
            }))),
            new Text({
              "style": (this.__k3 || (this.__k3 = new TextStyle({
                "color": new Color({
                  "value": 0xFF888888
                }),
                "fontSize": 11.5
              }))),
              "data": this.sub
            }),
            (this.__k4 || (this.__k4 = new Spacer({}))),
            new Container({
              "width": 18,
              "height": 18,
              "decoration": new BoxDecoration({
                "color": this.active ? (this.__k5 || (this.__k5 = new Color({
                  "value": 0xFFFFD400
                }))) : (this.__k6 || (this.__k6 = new Color({
                  "value": 0xFFFFFFFF
                }))),
                "borderRadius": BorderRadius.circular({
                  "radius": 9
                }),
                "border": Border.all({
                  "color": this.active ? (this.__k5 || (this.__k5 = new Color({
                    "value": 0xFFFFD400
                  }))) : (this.__k7 || (this.__k7 = new Color({
                    "value": 0xFFCCCCCC
                  }))),
                  "width": 0.8
                })
              }),
              "child": this.active ? (this.__k8 || (this.__k8 = new Icon({
                "color": new Color({
                  "value": 0xFF3A2C00
                }),
                "icon": Icons.check,
                "size": 12
              }))) : (this.__k9 || (this.__k9 = SizedBox.shrink({})))
            })
          ]
        })
      })
    });
  }
}

