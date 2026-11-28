// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/widgets/flash_market/market_nav.dart 自动生成
// 重新生成：dart run build_runner build

import { FlashStoreVm } from '../../viewmodels/flash_store_vm.js';
import { BorderRadius, BoxDecoration, Center, Color, Colors, Container, EdgeInsets, Expanded, FontWeight, GestureDetector, HitTestBehavior, ListView, Row, SizedBox, StatelessWidget, Text, TextAlign, TextOverflow, TextStyle } from '../../../flutter.js';

// 组件 MarketNav
export class MarketNav extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
  }
  _cells(vm) {
    const out = [];
    for (let i = 0; (i < vm.marketNav.length); (i++)) {
      const idx = i;
      const label = vm.marketNav[i];
      const on = (vm.marketNavIndex === idx);
      const hot = (label === "车厘子/草莓");
      out.add(new GestureDetector({
        "onTap": () => { return vm.pickMarketNav(idx); },
        "behavior": HitTestBehavior.opaque,
        "child": new Container({
          "height": 46,
          "padding": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
            "bottom": 0,
            "left": 8,
            "right": 2,
            "top": 0
          }))),
          "child": new Row({
            "children": [
              ...(on ? [new Container({
                  "width": 3,
                  "height": 14,
                  "decoration": new BoxDecoration({
                    "color": (this.__k1 || (this.__k1 = new Color({
                      "value": 0xFF2FA34A
                    }))),
                    "borderRadius": BorderRadius.circular({
                      "radius": 2
                    })
                  })
                })] : []),
              ...(on ? [(this.__k2 || (this.__k2 = new SizedBox({
                  "width": 5
                })))] : []),
              new Expanded({
                "child": new Center({
                  "child": new Text({
                    "maxLines": 1,
                    "textAlign": TextAlign.center,
                    "overflow": TextOverflow.ellipsis,
                    "style": new TextStyle({
                      "fontSize": 12,
                      "fontWeight": on ? FontWeight.w700 : FontWeight.w400,
                      "color": on ? (this.__k1 || (this.__k1 = new Color({
                        "value": 0xFF2FA34A
                      }))) : (this.__k3 || (this.__k3 = new Color({
                        "value": 0xFF555555
                      })))
                    }),
                    "data": label
                  })
                })
              }),
              ...(hot ? [new Container({
                  "margin": (this.__k4 || (this.__k4 = EdgeInsets.only({
                    "left": 2
                  }))),
                  "padding": (this.__k5 || (this.__k5 = EdgeInsets.symmetric({
                    "horizontal": 3,
                    "vertical": 1
                  }))),
                  "decoration": new BoxDecoration({
                    "color": (this.__k6 || (this.__k6 = new Color({
                      "value": 0xFFF04A4A
                    }))),
                    "borderRadius": BorderRadius.circular({
                      "radius": 4
                    })
                  }),
                  "child": (this.__k7 || (this.__k7 = new Text({
                    "data": "吃草莓",
                    "style": new TextStyle({
                      "fontSize": 7,
                      "color": Colors.white
                    })
                  })))
                })] : []),
              (this.__k8 || (this.__k8 = new SizedBox({
                "width": 2
              })))
            ]
          })
        })
      }));
    }
    return out;
  }
  build(context) {
    return new Container({
      "width": 86,
      "color": Colors.white,
      "child": new ListView({
        "padding": (this.__k9 || (this.__k9 = EdgeInsets.symmetric({
          "vertical": 6
        }))),
        "children": this._cells(this.vm)
      })
    });
  }
}

