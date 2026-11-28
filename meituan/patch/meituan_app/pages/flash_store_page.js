// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/pages/flash_store_page.dart 自动生成
// 重新生成：dart run build_runner build

import { FlashStoreVm } from '../viewmodels/flash_store_vm.js';
import { FlashStore } from '../viewmodels/flash_store_vm.js';
import { ShopCard } from '../widgets/flash_store/store_header.js';
import { ShopTabs } from '../widgets/flash_store/store_nav.js';
import { CatGrid } from '../widgets/flash_store/store_nav.js';
import { ShopBanner } from '../widgets/flash_store/store_nav.js';
import { SpotRow } from '../widgets/flash_store/spot_row.js';
import { ShelfSection } from '../widgets/flash_store/shelf_section.js';
import { TopSearchBar } from '../widgets/flash_store/store_header.js';
import { BottomBar } from '../widgets/flash_store/store_bottom_bar.js';
import { CartSheet } from '../widgets/flash_store/cart_sheet.js';
import { ChangeNotifierProvider } from '../../packages/provider.js';
import { Color, Column, EdgeInsets, Expanded, ListView, Positioned, Scaffold, SizedBox, Stack, StatelessWidget } from '../../flutter.js';

// 组件 FlashStorePage
export class FlashStorePage extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return ChangeNotifierProvider.value({
      "value": FlashStore.vm,
      "child": (this.__k0 || (this.__k0 = new _FlashStoreView({}))),
      "typeArguments": {"T": "FlashStoreVm"}
    });
  }
}

// 组件 _FlashStoreView
export class _FlashStoreView extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  _sections(vm) {
    const out = [];
    out.add(new ShopCard({
      "vm": vm
    }));
    out.add(new ShopTabs({
      "vm": vm
    }));
    out.add(new CatGrid({
      "items": vm.cats
    }));
    out.add(new ShopBanner({
      "vm": vm
    }));
    out.add(new SpotRow({
      "vm": vm
    }));
    for (let i = 0; (i < vm.shelves.length); (i++)) {
      const idx = i;
      out.add(new ShelfSection({
        "vm": vm,
        "shelf": idx
      }));
    }
    out.add((this.__k0 || (this.__k0 = new SizedBox({
      "height": 12
    }))));
    return out;
  }
  build(context) {
    const vm = context.watch({ typeArguments: {"T": "FlashStoreVm"} });
    return new Scaffold({
      "backgroundColor": (this.__k1 || (this.__k1 = new Color({
        "value": 0xFFF5F5F5
      }))),
      "body": new Stack({
        "children": [
          new Column({
            "children": [
              new TopSearchBar({
                "vm": vm
              }),
              new Expanded({
                "child": new ListView({
                  "padding": EdgeInsets.zero,
                  "children": this._sections(vm)
                })
              }),
              new BottomBar({
                "vm": vm
              })
            ]
          }),
          ...(vm.cartOpen ? [Positioned.fill({
              "child": new CartSheet({
                "vm": vm
              })
            })] : [])
        ]
      })
    });
  }
}

