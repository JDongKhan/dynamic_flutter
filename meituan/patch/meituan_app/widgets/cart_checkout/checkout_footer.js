// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/widgets/cart_checkout/checkout_footer.dart 自动生成
// 重新生成：dart run build_runner build

import { Border, BorderRadius, BorderSide, BoxDecoration, Center, Color, Column, Container, CrossAxisAlignment, EdgeInsets, FontWeight, InkWell, MainAxisSize, Padding, Row, SafeArea, SizedBox, Spacer, StatelessWidget, Text, TextStyle } from '../../../flutter.js';

// 组件 CheckoutFooter
export class CheckoutFooter extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.pay = (args && args.pay !== undefined) ? args.pay : '';
    this.count = (args && args.count !== undefined) ? args.count : 0;
    this.onSubmit = (args && args.onSubmit !== undefined) ? args.onSubmit : null;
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
            "bottom": 8,
            "left": 14,
            "right": 12,
            "top": 8
          }))),
          "child": new Row({
            "children": [
              new Column({
                "crossAxisAlignment": CrossAxisAlignment.start,
                "mainAxisSize": MainAxisSize.min,
                "children": [
                  new Row({
                    "crossAxisAlignment": CrossAxisAlignment.end,
                    "children": [
                      (this.__k2 || (this.__k2 = new Text({
                        "data": "合计 ",
                        "style": new TextStyle({
                          "fontSize": 11,
                          "color": new Color({
                            "value": 0xFF666666
                          })
                        })
                      }))),
                      new Text({
                        "style": (this.__k3 || (this.__k3 = new TextStyle({
                          "color": new Color({
                            "value": 0xFFFF3B2F
                          }),
                          "fontSize": 19,
                          "fontWeight": FontWeight.w700,
                          "height": 1.1
                        }))),
                        "data": this.pay
                      })
                    ]
                  }),
                  (this.__k4 || (this.__k4 = new SizedBox({
                    "height": 2
                  }))),
                  new Text({
                    "style": (this.__k5 || (this.__k5 = new TextStyle({
                      "color": new Color({
                        "value": 0xFF999999
                      }),
                      "fontSize": 10.5
                    }))),
                    "data": "共 " + this.count + " 件"
                  })
                ]
              }),
              (this.__k6 || (this.__k6 = new Spacer({}))),
              new InkWell({
                "onTap": this.onSubmit,
                "borderRadius": BorderRadius.circular({
                  "radius": 21
                }),
                "child": new Container({
                  "height": 42,
                  "padding": (this.__k7 || (this.__k7 = EdgeInsets.symmetric({
                    "horizontal": 30
                  }))),
                  "decoration": new BoxDecoration({
                    "color": (this.__k8 || (this.__k8 = new Color({
                      "value": 0xFFFFD400
                    }))),
                    "borderRadius": BorderRadius.circular({
                      "radius": 21
                    })
                  }),
                  "child": (this.__k9 || (this.__k9 = new Center({
                    "child": new Text({
                      "style": new TextStyle({
                        "fontSize": 15,
                        "fontWeight": FontWeight.w700,
                        "color": new Color({
                          "value": 0xFF201A00
                        })
                      }),
                      "data": "提交订单"
                    })
                  })))
                })
              })
            ]
          })
        })
      })
    });
  }
}

