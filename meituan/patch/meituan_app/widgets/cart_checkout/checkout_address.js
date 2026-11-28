// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/widgets/cart_checkout/checkout_address.dart 自动生成
// 重新生成：dart run build_runner build

import { BorderRadius, BoxDecoration, Color, Column, Container, CrossAxisAlignment, EdgeInsets, Expanded, FontWeight, Icon, Icons, Padding, Row, SizedBox, StatelessWidget, Text, TextStyle } from '../../../flutter.js';

// 组件 CheckoutAddress
export class CheckoutAddress extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.name = (args && args.name !== undefined) ? args.name : '';
    this.phone = (args && args.phone !== undefined) ? args.phone : '';
    this.label = (args && args.label !== undefined) ? args.label : '';
    this.detail = (args && args.detail !== undefined) ? args.detail : '';
  }
  build(context) {
    return new Container({
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
        "bottom": 14,
        "left": 12,
        "right": 12,
        "top": 14
      }))),
      "decoration": new BoxDecoration({
        "color": (this.__k1 || (this.__k1 = new Color({
          "value": 0xFFFFFFFF
        }))),
        "borderRadius": BorderRadius.circular({
          "radius": 14
        })
      }),
      "child": new Row({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          new Container({
            "width": 28,
            "height": 28,
            "decoration": new BoxDecoration({
              "color": (this.__k2 || (this.__k2 = new Color({
                "value": 0xFFFFF4C9
              }))),
              "borderRadius": BorderRadius.circular({
                "radius": 14
              })
            }),
            "child": (this.__k3 || (this.__k3 = new Icon({
              "color": new Color({
                "value": 0xFFB07800
              }),
              "icon": Icons.location_on_rounded,
              "size": 16
            })))
          }),
          (this.__k4 || (this.__k4 = new SizedBox({
            "width": 10
          }))),
          new Expanded({
            "child": new Column({
              "crossAxisAlignment": CrossAxisAlignment.start,
              "children": [
                new Row({
                  "children": [
                    new Text({
                      "style": (this.__k5 || (this.__k5 = new TextStyle({
                        "color": new Color({
                          "value": 0xFF111111
                        }),
                        "fontSize": 15,
                        "fontWeight": FontWeight.w700
                      }))),
                      "data": this.name
                    }),
                    (this.__k6 || (this.__k6 = new SizedBox({
                      "width": 6
                    }))),
                    new Container({
                      "padding": (this.__k7 || (this.__k7 = EdgeInsets.symmetric({
                        "horizontal": 5,
                        "vertical": 1
                      }))),
                      "decoration": new BoxDecoration({
                        "color": (this.__k8 || (this.__k8 = new Color({
                          "value": 0xFFEAF3FF
                        }))),
                        "borderRadius": BorderRadius.circular({
                          "radius": 4
                        })
                      }),
                      "child": new Text({
                        "style": (this.__k9 || (this.__k9 = new TextStyle({
                          "color": new Color({
                            "value": 0xFF2F7BFF
                          }),
                          "fontSize": 9
                        }))),
                        "data": this.label
                      })
                    }),
                    (this.__k6 || (this.__k6 = new SizedBox({
                      "width": 6
                    }))),
                    new Text({
                      "style": (this.__k10 || (this.__k10 = new TextStyle({
                        "color": new Color({
                          "value": 0xFF666666
                        }),
                        "fontSize": 12
                      }))),
                      "data": this.phone
                    })
                  ]
                }),
                (this.__k11 || (this.__k11 = new SizedBox({
                  "height": 5
                }))),
                new Text({
                  "style": (this.__k12 || (this.__k12 = new TextStyle({
                    "color": new Color({
                      "value": 0xFF333333
                    }),
                    "fontSize": 12.5,
                    "height": 1.35
                  }))),
                  "data": this.detail
                })
              ]
            })
          }),
          (this.__k13 || (this.__k13 = new Padding({
            "child": new Icon({
              "size": 20,
              "color": new Color({
                "value": 0xFFBBBBBB
              }),
              "icon": Icons.chevron_right
            }),
            "padding": EdgeInsets.only({
              "top": 6
            })
          })))
        ]
      })
    });
  }
}

