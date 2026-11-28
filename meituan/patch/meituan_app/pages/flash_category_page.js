// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/pages/flash_category_page.dart 自动生成
// 重新生成：dart run build_runner build

import { FlashStoreVm } from '../viewmodels/flash_store_vm.js';
import { FlashStore } from '../viewmodels/flash_store_vm.js';
import { MarketTopBar } from '../widgets/flash_market/market_top_bar.js';
import { MarketNav } from '../widgets/flash_market/market_nav.js';
import { MarketList } from '../widgets/flash_market/market_list.js';
import { ChangeNotifierProvider } from '../../packages/provider.js';
import { Color, Column, CrossAxisAlignment, Expanded, Row, Scaffold, StatelessWidget } from '../../flutter.js';

// 组件 FlashCategoryPage
export class FlashCategoryPage extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return ChangeNotifierProvider.value({
      "value": FlashStore.vm,
      "child": (this.__k0 || (this.__k0 = new FlashCategoryView({}))),
      "typeArguments": {"T": "FlashStoreVm"}
    });
  }
}

// 组件 FlashCategoryView
export class FlashCategoryView extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    const vm = context.watch({ typeArguments: {"T": "FlashStoreVm"} });
    return new Scaffold({
      "backgroundColor": (this.__k0 || (this.__k0 = new Color({
        "value": 0xFFF7F7F7
      }))),
      "body": new Column({
        "children": [
          new MarketTopBar({
            "vm": vm
          }),
          new Expanded({
            "child": new Row({
              "crossAxisAlignment": CrossAxisAlignment.stretch,
              "children": [
                new MarketNav({
                  "vm": vm
                }),
                new Expanded({
                  "child": new MarketList({
                    "vm": vm
                  })
                })
              ]
            })
          })
        ]
      })
    });
  }
}

