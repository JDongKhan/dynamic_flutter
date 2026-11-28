// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/widgets/cart_checkout/done_order_info.dart 自动生成
// 重新生成：dart run build_runner build

import { BorderRadius, BoxDecoration, Color, Column, Container, CrossAxisAlignment, EdgeInsets, Expanded, FontWeight, Padding, Row, SizedBox, StatelessWidget, Text, TextStyle } from '../../../flutter.js';

// 组件 DoneOrderInfo
export class DoneOrderInfo extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.orderNo = (args && args.orderNo !== undefined) ? args.orderNo : '';
    this.delivery = (args && args.delivery !== undefined) ? args.delivery : '';
    this.address = (args && args.address !== undefined) ? args.address : '';
    this.count = (args && args.count !== undefined) ? args.count : 0;
  }
  build(context) {
    return new Container({
      "margin": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 12,
        "right": 12,
        "top": 12
      }))),
      "padding": (this.__k1 || (this.__k1 = EdgeInsets.fromLTRB({
        "bottom": 13,
        "left": 13,
        "right": 13,
        "top": 13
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
          (this.__k3 || (this.__k3 = new Text({
            "data": "订单信息",
            "style": new TextStyle({
              "fontSize": 14,
              "fontWeight": FontWeight.w700,
              "color": new Color({
                "value": 0xFF111111
              })
            })
          }))),
          (this.__k4 || (this.__k4 = new SizedBox({
            "height": 10
          }))),
          new _InfoRow({
            "label": "订单号",
            "value": this.orderNo
          }),
          new _InfoRow({
            "label": "配送方式",
            "value": this.delivery
          }),
          new _InfoRow({
            "label": "商品件数",
            "value": "共 " + this.count + " 件"
          }),
          new _InfoRow({
            "label": "收货地址",
            "value": this.address
          })
        ]
      })
    });
  }
}

// 组件 _InfoRow
export class _InfoRow extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.label = (args && args.label !== undefined) ? args.label : '';
    this.value = (args && args.value !== undefined) ? args.value : '';
  }
  build(context) {
    return new Padding({
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.only({
        "bottom": 8
      }))),
      "child": new Row({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          new SizedBox({
            "width": 68,
            "child": new Text({
              "style": (this.__k1 || (this.__k1 = new TextStyle({
                "color": new Color({
                  "value": 0xFF999999
                }),
                "fontSize": 11.5
              }))),
              "data": this.label
            })
          }),
          new Expanded({
            "child": new Text({
              "style": (this.__k2 || (this.__k2 = new TextStyle({
                "color": new Color({
                  "value": 0xFF333333
                }),
                "fontSize": 11.5,
                "height": 1.35
              }))),
              "data": this.value
            })
          })
        ]
      })
    });
  }
}

