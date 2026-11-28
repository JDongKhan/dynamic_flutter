// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/widgets/cart_checkout/checkout_amount.dart 自动生成
// 重新生成：dart run build_runner build

import { BorderRadius, BoxDecoration, Color, Column, Container, CrossAxisAlignment, Divider, EdgeInsets, Expanded, FontWeight, Padding, Row, SizedBox, Spacer, StatelessWidget, Text, TextOverflow, TextStyle } from '../../../flutter.js';

// 组件 CheckoutAmount
export class CheckoutAmount extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.goods = (args && args.goods !== undefined) ? args.goods : '';
    this.pack = (args && args.pack !== undefined) ? args.pack : '';
    this.coupon = (args && args.coupon !== undefined) ? args.coupon : '';
    this.couponName = (args && args.couponName !== undefined) ? args.couponName : '';
    this.pay = (args && args.pay !== undefined) ? args.pay : '';
    this.count = (args && args.count !== undefined) ? args.count : 0;
  }
  build(context) {
    return new Container({
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
        "bottom": 12,
        "left": 12,
        "right": 12,
        "top": 12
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
          new Row({
            "children": [
              (this.__k2 || (this.__k2 = new Text({
                "data": "商品金额",
                "style": new TextStyle({
                  "fontSize": 12.5,
                  "color": new Color({
                    "value": 0xFF333333
                  })
                })
              }))),
              (this.__k3 || (this.__k3 = new Spacer({}))),
              new Text({
                "style": (this.__k4 || (this.__k4 = new TextStyle({
                  "color": new Color({
                    "value": 0xFF333333
                  }),
                  "fontSize": 12.5
                }))),
                "data": this.goods
              })
            ]
          }),
          (this.__k5 || (this.__k5 = new SizedBox({
            "height": 9
          }))),
          new Row({
            "children": [
              (this.__k6 || (this.__k6 = new Text({
                "data": "包装费",
                "style": new TextStyle({
                  "fontSize": 12.5,
                  "color": new Color({
                    "value": 0xFF333333
                  })
                })
              }))),
              (this.__k3 || (this.__k3 = new Spacer({}))),
              new Text({
                "style": (this.__k4 || (this.__k4 = new TextStyle({
                  "color": new Color({
                    "value": 0xFF333333
                  }),
                  "fontSize": 12.5
                }))),
                "data": this.pack
              })
            ]
          }),
          (this.__k5 || (this.__k5 = new SizedBox({
            "height": 9
          }))),
          new Row({
            "children": [
              (this.__k7 || (this.__k7 = new Text({
                "data": "配送费",
                "style": new TextStyle({
                  "fontSize": 12.5,
                  "color": new Color({
                    "value": 0xFF333333
                  })
                })
              }))),
              (this.__k3 || (this.__k3 = new Spacer({}))),
              (this.__k8 || (this.__k8 = new Text({
                "data": "免配送费",
                "style": new TextStyle({
                  "fontSize": 12.5,
                  "color": new Color({
                    "value": 0xFF00B96B
                  })
                })
              })))
            ]
          }),
          (this.__k5 || (this.__k5 = new SizedBox({
            "height": 9
          }))),
          new Row({
            "children": [
              new Expanded({
                "child": new Text({
                  "maxLines": 1,
                  "overflow": TextOverflow.ellipsis,
                  "style": (this.__k4 || (this.__k4 = new TextStyle({
                    "color": new Color({
                      "value": 0xFF333333
                    }),
                    "fontSize": 12.5
                  }))),
                  "data": "优惠券 · " + this.couponName
                })
              }),
              (this.__k9 || (this.__k9 = new SizedBox({
                "width": 8
              }))),
              new Text({
                "style": (this.__k10 || (this.__k10 = new TextStyle({
                  "color": new Color({
                    "value": 0xFFFF3B2F
                  }),
                  "fontSize": 12.5
                }))),
                "data": this.coupon
              })
            ]
          }),
          (this.__k11 || (this.__k11 = new Padding({
            "child": new Divider({
              "height": 0.6,
              "color": new Color({
                "value": 0xFFF1F1F1
              })
            }),
            "padding": EdgeInsets.symmetric({
              "vertical": 11
            })
          }))),
          new Row({
            "crossAxisAlignment": CrossAxisAlignment.end,
            "children": [
              (this.__k12 || (this.__k12 = new Text({
                "data": "合计",
                "style": new TextStyle({
                  "fontSize": 13,
                  "fontWeight": FontWeight.w600,
                  "color": new Color({
                    "value": 0xFF111111
                  })
                })
              }))),
              (this.__k3 || (this.__k3 = new Spacer({}))),
              new Text({
                "style": (this.__k13 || (this.__k13 = new TextStyle({
                  "color": new Color({
                    "value": 0xFFFF3B2F
                  }),
                  "fontSize": 18,
                  "fontWeight": FontWeight.w700,
                  "height": 1.1
                }))),
                "data": this.pay
              })
            ]
          }),
          (this.__k14 || (this.__k14 = new SizedBox({
            "height": 6
          }))),
          new Row({
            "children": [
              (this.__k3 || (this.__k3 = new Spacer({}))),
              new Text({
                "style": (this.__k15 || (this.__k15 = new TextStyle({
                  "color": new Color({
                    "value": 0xFF999999
                  }),
                  "fontSize": 10.5
                }))),
                "data": "共 " + this.count + " 件，已优惠 ¥5.00"
              })
            ]
          })
        ]
      })
    });
  }
}

