// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/widgets/cart_checkout/pay_methods.dart 自动生成
// 重新生成：dart run build_runner build

import { Border, BorderRadius, BoxDecoration, Center, Color, Column, Container, CrossAxisAlignment, EdgeInsets, FontWeight, Icon, Icons, InkWell, MainAxisSize, Padding, Row, SizedBox, Spacer, StatelessWidget, Text, TextStyle } from '../../../flutter.js';

// 组件 PayMethods
export class PayMethods extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.method = (args && args.method !== undefined) ? args.method : 0;
    this.onPick = (args && args.onPick !== undefined) ? args.onPick : null;
  }
  build(context) {
    return new Container({
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
        "bottom": 10,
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
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          (this.__k2 || (this.__k2 = new Text({
            "data": "支付方式",
            "style": new TextStyle({
              "fontSize": 14,
              "fontWeight": FontWeight.w700,
              "color": new Color({
                "value": 0xFF111111
              })
            })
          }))),
          (this.__k3 || (this.__k3 = new SizedBox({
            "height": 4
          }))),
          new _PayRow({
            "icon": "💚",
            "title": "微信支付",
            "sub": "推荐 · 亿万用户的选择",
            "active": (this.method === 0),
            "onTap": () => this.onPick(0)
          }),
          new _PayRow({
            "icon": "🔷",
            "title": "支付宝",
            "sub": "花呗可用",
            "active": (this.method === 1),
            "onTap": () => this.onPick(1)
          }),
          new _PayRow({
            "icon": "🏦",
            "title": "银行卡",
            "sub": "储蓄卡 / 信用卡",
            "active": (this.method === 2),
            "onTap": () => this.onPick(2)
          }),
          (this.__k3 || (this.__k3 = new SizedBox({
            "height": 4
          }))),
          (this.__k4 || (this.__k4 = new Row({
            "children": [
              new Icon({
                "size": 12,
                "color": new Color({
                  "value": 0xFFAAAAAA
                }),
                "icon": Icons.lock_outline_rounded
              }),
              new SizedBox({
                "width": 4
              }),
              new Text({
                "style": new TextStyle({
                  "fontSize": 10,
                  "color": new Color({
                    "value": 0xFFAAAAAA
                  })
                }),
                "data": "支付服务由美团支付提供，全程加密"
              })
            ]
          })))
        ]
      })
    });
  }
}

// 组件 _PayRow
export class _PayRow extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.icon = (args && args.icon !== undefined) ? args.icon : '';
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
            new SizedBox({
              "width": 26,
              "height": 26,
              "child": new Center({
                "child": new Text({
                  "style": (this.__k1 || (this.__k1 = new TextStyle({
                    "fontSize": 18
                  }))),
                  "data": this.icon
                })
              })
            }),
            (this.__k2 || (this.__k2 = new SizedBox({
              "width": 9
            }))),
            new Column({
              "crossAxisAlignment": CrossAxisAlignment.start,
              "mainAxisSize": MainAxisSize.min,
              "children": [
                new Text({
                  "style": (this.__k3 || (this.__k3 = new TextStyle({
                    "color": new Color({
                      "value": 0xFF111111
                    }),
                    "fontSize": 13.5,
                    "fontWeight": FontWeight.w600
                  }))),
                  "data": this.title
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
                  "data": this.sub
                })
              ]
            }),
            (this.__k6 || (this.__k6 = new Spacer({}))),
            new Container({
              "width": 18,
              "height": 18,
              "decoration": new BoxDecoration({
                "color": this.active ? (this.__k7 || (this.__k7 = new Color({
                  "value": 0xFFFFD400
                }))) : (this.__k8 || (this.__k8 = new Color({
                  "value": 0xFFFFFFFF
                }))),
                "borderRadius": BorderRadius.circular({
                  "radius": 9
                }),
                "border": Border.all({
                  "color": this.active ? (this.__k7 || (this.__k7 = new Color({
                    "value": 0xFFFFD400
                  }))) : (this.__k9 || (this.__k9 = new Color({
                    "value": 0xFFCCCCCC
                  }))),
                  "width": 0.8
                })
              }),
              "child": this.active ? (this.__k10 || (this.__k10 = new Icon({
                "color": new Color({
                  "value": 0xFF3A2C00
                }),
                "icon": Icons.check,
                "size": 12
              }))) : (this.__k11 || (this.__k11 = SizedBox.shrink({})))
            })
          ]
        })
      })
    });
  }
}

