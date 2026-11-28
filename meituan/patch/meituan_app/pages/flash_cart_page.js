// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/pages/flash_cart_page.dart 自动生成
// 重新生成：dart run build_runner build

import { FlashStoreVm } from '../viewmodels/flash_store_vm.js';
import { FlashStore } from '../viewmodels/flash_store_vm.js';
import { CartLineRow } from '../widgets/flash_market/cart_lines.js';
import { CartHeader } from '../widgets/flash_market/cart_header.js';
import { CartAssistantBar } from '../widgets/flash_market/cart_lines.js';
import { CartSettleBar } from '../widgets/flash_market/cart_lines.js';
import { ChangeNotifierProvider } from '../../packages/provider.js';
import { Color, Column, EdgeInsets, Expanded, ListView, Scaffold, SizedBox, StatelessWidget } from '../../flutter.js';

// 组件 FlashCartPage
export class FlashCartPage extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return ChangeNotifierProvider.value({
      "value": FlashStore.vm,
      "child": (this.__k0 || (this.__k0 = new FlashCartView({}))),
      "typeArguments": {"T": "FlashStoreVm"}
    });
  }
}

// 组件 FlashCartView
export class FlashCartView extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  lines(vm) {
    const out = [];
    for (let i = 0; (i < vm.cart.length); (i++)) {
      const idx = i;
      out.add(new CartLineRow({
        "vm": vm,
        "index": idx
      }));
    }
    return out;
  }
  build(context) {
    const vm = context.watch({ typeArguments: {"T": "FlashStoreVm"} });
    vm.seedCartIfEmpty();
    return new Scaffold({
      "backgroundColor": (this.__k0 || (this.__k0 = new Color({
        "value": 0xFFF5F5F5
      }))),
      "body": new Column({
        "children": [
          new CartHeader({
            "vm": vm
          }),
          new Expanded({
            "child": new ListView({
              "padding": EdgeInsets.zero,
              "children": [
                (this.__k1 || (this.__k1 = new SizedBox({
                  "height": 8
                }))),
                new Column({
                  "children": this.lines(vm)
                }),
                new CartAssistantBar({
                  "vm": vm
                })
              ]
            })
          }),
          new CartSettleBar({
            "vm": vm
          })
        ]
      })
    });
  }
}

