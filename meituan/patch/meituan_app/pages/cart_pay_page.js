// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/pages/cart_pay_page.dart 自动生成
// 重新生成：dart run build_runner build

import { CartVm } from '../viewmodels/cart_vm.js';
import { CartStore } from '../viewmodels/cart_vm.js';
import { CheckoutTopBar } from '../widgets/cart_checkout/checkout_top_bar.js';
import { PayAmountCard } from '../widgets/cart_checkout/pay_amount_card.js';
import { PayMethods } from '../widgets/cart_checkout/pay_methods.js';
import { PayFooter } from '../widgets/cart_checkout/pay_footer.js';
import { Center, Color, Column, EdgeInsets, Expanded, ListView, Scaffold, SizedBox, StatelessWidget, Text, TextStyle } from '../../flutter.js';
import { ChangeNotifierProvider } from '../../packages/provider.js';

// 组件 CartPayPage
export class CartPayPage extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return new ChangeNotifierProvider({
      "create": (_) => { return CartStore.vm; },
      "child": (this.__k0 || (this.__k0 = new _PayView({}))),
      "typeArguments": {"T": "CartVm"}
    });
  }
}

// 组件 _PayView
export class _PayView extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    const vm = context.watch({ typeArguments: {"T": "CartVm"} });
    return new Scaffold({
      "backgroundColor": (this.__k0 || (this.__k0 = new Color({
        "value": 0xFFF5F5F5
      }))),
      "body": new Column({
        "children": [
          (this.__k1 || (this.__k1 = new CheckoutTopBar({
            "title": "收银台"
          }))),
          new Expanded({
            "child": new ListView({
              "padding": (this.__k2 || (this.__k2 = EdgeInsets.fromLTRB({
                "bottom": 14,
                "left": 10,
                "right": 10,
                "top": 10
              }))),
              "children": [
                new PayAmountCard({
                  "amount": vm.payText,
                  "orderNo": vm.orderNo,
                  "count": vm.checkedQty,
                  "method": vm.payMethodName
                }),
                (this.__k3 || (this.__k3 = new SizedBox({
                  "height": 10
                }))),
                new PayMethods({
                  "method": vm.payMethod,
                  "onPick": (m) => { return vm.pickPay(m); }
                }),
                (this.__k4 || (this.__k4 = new SizedBox({
                  "height": 12
                }))),
                (this.__k5 || (this.__k5 = new Center({
                  "child": new Text({
                    "style": new TextStyle({
                      "fontSize": 10.5,
                      "color": new Color({
                        "value": 0xFF999999
                      })
                    }),
                    "data": "收货后确认 · 不满意可申请极速退款"
                  })
                })))
              ]
            })
          }),
          new PayFooter({
            "amount": vm.payText,
            "onPay": () => { return vm.pay(); }
          })
        ]
      })
    });
  }
}

