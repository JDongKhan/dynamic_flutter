// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/widgets/flash_store/store_bottom_bar.dart 自动生成
// 重新生成：dart run build_runner build

import { FlashStoreVm } from '../../viewmodels/flash_store_vm.js';
import { MpColors } from '../mp_ui.js';
import { Alignment, Border, BorderRadius, BorderSide, BoxDecoration, Color, Colors, Container, EdgeInsets, Expanded, FontWeight, GestureDetector, InkWell, Row, SafeArea, SizedBox, StatelessWidget, Text, TextOverflow, TextStyle } from '../../../flutter.js';

// 组件 BottomBar
export class BottomBar extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
  }
  build(context) {
    const count = this.vm.qtyCount;
    return new Container({
      "decoration": (this.__k0 || (this.__k0 = new BoxDecoration({
        "border": new Border({
          "top": new BorderSide({
            "color": new Color({
              "value": 0xFFEDEDED
            })
          })
        }),
        "color": Colors.white
      }))),
      "padding": (this.__k1 || (this.__k1 = EdgeInsets.fromLTRB({
        "bottom": 8,
        "left": 12,
        "right": 10,
        "top": 8
      }))),
      "child": new SafeArea({
        "top": false,
        "child": new Row({
          "children": [
            new GestureDetector({
              "onTap": () => { return this.vm.openCartPage(); },
              "child": (this.__k2 || (this.__k2 = new Row({
                "children": [
                  new Text({
                    "style": new TextStyle({
                      "fontSize": 20
                    }),
                    "data": "🛍️"
                  }),
                  new SizedBox({
                    "width": 8
                  })
                ]
              })))
            }),
            (this.__k3 || (this.__k3 = new Expanded({
              "child": new Text({
                "maxLines": 1,
                "overflow": TextOverflow.ellipsis,
                "style": new TextStyle({
                  "fontSize": 9.5,
                  "color": new Color({
                    "value": 0xFF7A7A7A
                  })
                }),
                "data": "配送¥3(满35免配送费)|打包费¥0起"
              })
            }))),
            (this.__k4 || (this.__k4 = new SizedBox({
              "width": 8
            }))),
            ...((this.vm.qtyCount === 0) ? [new Container({
                "height": 34,
                "padding": (this.__k5 || (this.__k5 = EdgeInsets.symmetric({
                  "horizontal": 16
                }))),
                "alignment": Alignment.center,
                "decoration": new BoxDecoration({
                  "color": (this.__k6 || (this.__k6 = new Color({
                    "value": 0xFFF2F2F2
                  }))),
                  "borderRadius": BorderRadius.circular({
                    "radius": 17
                  })
                }),
                "child": new Text({
                  "style": (this.__k7 || (this.__k7 = new TextStyle({
                    "color": new Color({
                      "value": 0xFF9A9A9A
                    }),
                    "fontSize": 12.5
                  }))),
                  "data": this.vm.startPrice
                })
              })] : []),
            ...((this.vm.qtyCount > 0) ? [new InkWell({
                "onTap": () => { return this.vm.openCart(); },
                "child": new Container({
                  "height": 34,
                  "padding": (this.__k8 || (this.__k8 = EdgeInsets.symmetric({
                    "horizontal": 14
                  }))),
                  "alignment": Alignment.center,
                  "decoration": new BoxDecoration({
                    "color": MpColors.yellow,
                    "borderRadius": BorderRadius.circular({
                      "radius": 17
                    })
                  }),
                  "child": new Row({
                    "children": [
                      new Text({
                        "style": (this.__k9 || (this.__k9 = new TextStyle({
                          "color": new Color({
                            "value": 0xFF3A2D00
                          }),
                          "fontSize": 12.5,
                          "fontWeight": FontWeight.w700
                        }))),
                        "data": "购物车 " + this.vm.qtyCount
                      }),
                      (this.__k10 || (this.__k10 = new SizedBox({
                        "width": 4
                      }))),
                      new Text({
                        "style": (this.__k11 || (this.__k11 = new TextStyle({
                          "color": new Color({
                            "value": 0xFF3A2D00
                          }),
                          "fontSize": 12.5,
                          "fontWeight": FontWeight.w800
                        }))),
                        "data": this.vm.payAmountText
                      })
                    ]
                  })
                })
              })] : [])
          ]
        })
      })
    });
  }
}

