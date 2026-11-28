// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/widgets/cart_checkout/checkout_top_bar.dart 自动生成
// 重新生成：dart run build_runner build

import { AppNavigator } from '../../base/app_navigator.js';
import { Color, Container, EdgeInsets, Expanded, FontWeight, Icon, Icons, InkWell, Padding, Row, SafeArea, SizedBox, StatelessWidget, Text, TextAlign, TextStyle } from '../../../flutter.js';

// 组件 CheckoutTopBar
export class CheckoutTopBar extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.title = (args && args.title !== undefined) ? args.title : '';
    this.action = (args && args.action !== undefined) ? args.action : "";
  }
  build(context) {
    return new Container({
      "color": (this.__k0 || (this.__k0 = new Color({
        "value": 0xFFFFFFFF
      }))),
      "child": new SafeArea({
        "bottom": false,
        "child": new SizedBox({
          "height": 46,
          "child": new Row({
            "children": [
              new InkWell({
                "onTap": () => AppNavigator.back(),
                "child": (this.__k1 || (this.__k1 = new Padding({
                  "child": new Icon({
                    "size": 26,
                    "color": new Color({
                      "value": 0xFF222222
                    }),
                    "icon": Icons.chevron_left_rounded
                  }),
                  "padding": EdgeInsets.fromLTRB({
                    "left": 8,
                    "top": 8,
                    "right": 4,
                    "bottom": 8
                  })
                })))
              }),
              new Expanded({
                "child": new Text({
                  "textAlign": TextAlign.center,
                  "style": (this.__k2 || (this.__k2 = new TextStyle({
                    "color": new Color({
                      "value": 0xFF111111
                    }),
                    "fontSize": 17,
                    "fontWeight": FontWeight.w600
                  }))),
                  "data": this.title
                })
              }),
              new SizedBox({
                "width": 52,
                "child": new Padding({
                  "padding": (this.__k3 || (this.__k3 = EdgeInsets.only({
                    "right": 8
                  }))),
                  "child": new Text({
                    "textAlign": TextAlign.right,
                    "style": (this.__k4 || (this.__k4 = new TextStyle({
                      "color": new Color({
                        "value": 0xFF888888
                      }),
                      "fontSize": 12
                    }))),
                    "data": this.action
                  })
                })
              })
            ]
          })
        })
      })
    });
  }
}

