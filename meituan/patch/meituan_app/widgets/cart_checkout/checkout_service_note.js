// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/widgets/cart_checkout/checkout_service_note.dart 自动生成
// 重新生成：dart run build_runner build

import { Color, EdgeInsets, Expanded, Icon, Icons, Padding, Row, SizedBox, StatelessWidget, Text, TextStyle } from '../../../flutter.js';

// 组件 CheckoutServiceNote
export class CheckoutServiceNote extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return (this.__k0 || (this.__k0 = new Padding({
      "child": new Row({
        "children": [
          new Icon({
            "size": 13,
            "color": new Color({
              "value": 0xFF999999
            }),
            "icon": Icons.verified_user_rounded
          }),
          new SizedBox({
            "width": 4
          }),
          new Expanded({
            "child": new Text({
              "style": new TextStyle({
                "fontSize": 10.5,
                "color": new Color({
                  "value": 0xFF999999
                })
              }),
              "data": "安心购 · 坏损包赔 · 极速退款 · 准时保 · 隐私保护"
            })
          })
        ]
      }),
      "padding": EdgeInsets.fromLTRB({
        "left": 4,
        "top": 2,
        "right": 4,
        "bottom": 0
      })
    })));
  }
}

