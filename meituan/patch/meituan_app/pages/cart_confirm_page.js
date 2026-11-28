// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/pages/cart_confirm_page.dart 自动生成
// 重新生成：dart run build_runner build

import { CartVm } from '../viewmodels/cart_vm.js';
import { CartStore } from '../viewmodels/cart_vm.js';
import { CheckoutTopBar } from '../widgets/cart_checkout/checkout_top_bar.js';
import { CheckoutAddress } from '../widgets/cart_checkout/checkout_address.js';
import { CheckoutDelivery } from '../widgets/cart_checkout/checkout_delivery.js';
import { CheckoutStoreBlock } from '../widgets/cart_checkout/checkout_store_block.js';
import { CheckoutAmount } from '../widgets/cart_checkout/checkout_amount.js';
import { CheckoutServiceNote } from '../widgets/cart_checkout/checkout_service_note.js';
import { CheckoutFooter } from '../widgets/cart_checkout/checkout_footer.js';
import { ChangeNotifierProvider } from '../../packages/provider.js';
import { Color, Column, EdgeInsets, Expanded, ListView, Scaffold, SizedBox, StatelessWidget } from '../../flutter.js';

// 组件 CartConfirmPage
export class CartConfirmPage extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return new ChangeNotifierProvider({
      "create": (_) => { return CartStore.vm; },
      "child": (this.__k0 || (this.__k0 = new _ConfirmView({}))),
      "typeArguments": {"T": "CartVm"}
    });
  }
}

// 组件 _ConfirmView
export class _ConfirmView extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    const vm = context.watch({ typeArguments: {"T": "CartVm"} });
    const stores = vm.checkedStores;
    return new Scaffold({
      "backgroundColor": (this.__k0 || (this.__k0 = new Color({
        "value": 0xFFF5F5F5
      }))),
      "body": new Column({
        "children": [
          (this.__k1 || (this.__k1 = new CheckoutTopBar({
            "title": "确认订单"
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
                new CheckoutAddress({
                  "name": vm.addressName,
                  "phone": vm.addressPhone,
                  "label": vm.addressLabel,
                  "detail": vm.addressDetail
                }),
                (this.__k3 || (this.__k3 = new SizedBox({
                  "height": 10
                }))),
                new CheckoutDelivery({
                  "mode": vm.deliveryMode,
                  "eta": vm.etaText,
                  "onPick": (m) => { return vm.pickDelivery(m); }
                }),
                (this.__k3 || (this.__k3 = new SizedBox({
                  "height": 10
                }))),
                ...(() => { var out = []; for (let i = 0; (i < stores.length); (i++)) { out.push.apply(out, [new CheckoutStoreBlock({
                        "store": stores[i]
                      })]); } return out; })(),
                (this.__k4 || (this.__k4 = new SizedBox({
                  "height": 2
                }))),
                new CheckoutAmount({
                  "goods": vm.goodsText,
                  "pack": vm.packText,
                  "coupon": vm.couponText,
                  "couponName": vm.couponName,
                  "pay": vm.payText,
                  "count": vm.checkedQty
                }),
                (this.__k3 || (this.__k3 = new SizedBox({
                  "height": 10
                }))),
                (this.__k5 || (this.__k5 = new CheckoutServiceNote({})))
              ]
            })
          }),
          new CheckoutFooter({
            "pay": vm.payText,
            "count": vm.checkedQty,
            "onSubmit": () => { return vm.submitOrder(); }
          })
        ]
      })
    });
  }
}

