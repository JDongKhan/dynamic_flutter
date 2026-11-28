// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/widgets/cart_checkout/checkout_store_block.dart 自动生成
// 重新生成：dart run build_runner build

import { CheckoutStore } from '../../viewmodels/cart_vm.js';
import { BorderRadius, BoxDecoration, BoxFit, ClipRRect, Color, Column, Container, CrossAxisAlignment, EdgeInsets, Expanded, FontWeight, Icon, Icons, Image, Padding, Row, SizedBox, Spacer, StatelessWidget, Text, TextOverflow, TextStyle } from '../../../flutter.js';

// 组件 CheckoutStoreBlock
export class CheckoutStoreBlock extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.store = (args && args.store !== undefined) ? args.store : null;
  }
  build(context) {
    const lines = this.store.lines;
    return new Container({
      "margin": (this.__k0 || (this.__k0 = EdgeInsets.only({
        "bottom": 10
      }))),
      "padding": (this.__k1 || (this.__k1 = EdgeInsets.fromLTRB({
        "bottom": 10,
        "left": 12,
        "right": 12,
        "top": 12
      }))),
      "decoration": new BoxDecoration({
        "color": (this.__k2 || (this.__k2 = new Color({
          "value": 0xFFFFFFFF
        }))),
        "borderRadius": BorderRadius.circular({
          "radius": 14
        })
      }),
      "child": new Column({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          new Row({
            "children": [
              (this.__k3 || (this.__k3 = new Icon({
                "color": new Color({
                  "value": 0xFF333333
                }),
                "icon": Icons.storefront_rounded,
                "size": 15
              }))),
              (this.__k4 || (this.__k4 = new SizedBox({
                "width": 6
              }))),
              new Text({
                "style": (this.__k5 || (this.__k5 = new TextStyle({
                  "color": new Color({
                    "value": 0xFF111111
                  }),
                  "fontSize": 14,
                  "fontWeight": FontWeight.w700
                }))),
                "data": this.store.name
              }),
              (this.__k4 || (this.__k4 = new SizedBox({
                "width": 6
              }))),
              new Container({
                "padding": (this.__k6 || (this.__k6 = EdgeInsets.symmetric({
                  "horizontal": 5,
                  "vertical": 1
                }))),
                "decoration": new BoxDecoration({
                  "color": (this.__k7 || (this.__k7 = new Color({
                    "value": 0xFFFFF4C9
                  }))),
                  "borderRadius": BorderRadius.circular({
                    "radius": 4
                  })
                }),
                "child": new Text({
                  "style": (this.__k8 || (this.__k8 = new TextStyle({
                    "color": new Color({
                      "value": 0xFF9A6B00
                    }),
                    "fontSize": 9
                  }))),
                  "data": this.store.tag
                })
              })
            ]
          }),
          ...(() => { var out = []; for (let j = 0; (j < this.store.lines.length); (j++)) { out.push.apply(out, [new _CheckoutLine({
                  "line": this.store.lines[j]
                })]); } return out; })()
        ]
      })
    });
  }
}

// 组件 _CheckoutLine
export class _CheckoutLine extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.line = (args && args.line !== undefined) ? args.line : null;
  }
  build(context) {
    return new Padding({
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.only({
        "top": 12
      }))),
      "child": new Row({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          new ClipRRect({
            "borderRadius": BorderRadius.circular({
              "radius": 8
            }),
            "child": Image.asset({
              "width": 56,
              "height": 56,
              "fit": BoxFit.cover,
              "name": this.line["image"]
            })
          }),
          (this.__k1 || (this.__k1 = new SizedBox({
            "width": 9
          }))),
          new Expanded({
            "child": new Column({
              "crossAxisAlignment": CrossAxisAlignment.start,
              "children": [
                new Text({
                  "maxLines": 2,
                  "overflow": TextOverflow.ellipsis,
                  "style": (this.__k2 || (this.__k2 = new TextStyle({
                    "color": new Color({
                      "value": 0xFF111111
                    }),
                    "fontSize": 13,
                    "fontWeight": FontWeight.w600,
                    "height": 1.35
                  }))),
                  "data": "" + this.line["name"]
                }),
                (this.__k3 || (this.__k3 = new SizedBox({
                  "height": 4
                }))),
                new Text({
                  "maxLines": 1,
                  "overflow": TextOverflow.ellipsis,
                  "style": (this.__k4 || (this.__k4 = new TextStyle({
                    "color": new Color({
                      "value": 0xFF999999
                    }),
                    "fontSize": 10.5
                  }))),
                  "data": "" + this.line["desc"]
                }),
                (this.__k5 || (this.__k5 = new SizedBox({
                  "height": 8
                }))),
                new Row({
                  "crossAxisAlignment": CrossAxisAlignment.end,
                  "children": [
                    (this.__k6 || (this.__k6 = new Text({
                      "data": "¥",
                      "style": new TextStyle({
                        "fontSize": 10,
                        "color": new Color({
                          "value": 0xFFFF3B2F
                        }),
                        "fontWeight": FontWeight.w700
                      })
                    }))),
                    new Text({
                      "style": (this.__k7 || (this.__k7 = new TextStyle({
                        "color": new Color({
                          "value": 0xFFFF3B2F
                        }),
                        "fontSize": 16,
                        "fontWeight": FontWeight.w700,
                        "height": 1.1
                      }))),
                      "data": "" + this.line["price"]
                    }),
                    (this.__k8 || (this.__k8 = new Spacer({}))),
                    new Text({
                      "style": (this.__k9 || (this.__k9 = new TextStyle({
                        "color": new Color({
                          "value": 0xFF666666
                        }),
                        "fontSize": 12
                      }))),
                      "data": "×" + this.line["count"]
                    })
                  ]
                })
              ]
            })
          })
        ]
      })
    });
  }
}

