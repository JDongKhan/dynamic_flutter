// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/pages/massage_store_page.dart 自动生成
// 重新生成：dart run build_runner build

import { MassageVm } from '../viewmodels/massage_vm.js';
import { MassageStore } from '../viewmodels/massage_vm.js';
import { StoreHero } from '../widgets/massage/store_hero.js';
import { StoreDeals } from '../widgets/massage/store_deals.js';
import { StoreBottomBar } from '../widgets/massage/store_deals.js';
import { ChangeNotifierProvider } from '../../packages/provider.js';
import { Color, Column, EdgeInsets, Expanded, ListView, Scaffold, SizedBox, StatelessWidget } from '../../flutter.js';

// 组件 MassageStorePage
export class MassageStorePage extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return ChangeNotifierProvider.value({
      "value": MassageStore.vm,
      "child": (this.__k0 || (this.__k0 = new MassageStoreView({}))),
      "typeArguments": {"T": "MassageVm"}
    });
  }
}

// 组件 MassageStoreView
export class MassageStoreView extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    const vm = context.watch({ typeArguments: {"T": "MassageVm"} });
    return new Scaffold({
      "backgroundColor": (this.__k0 || (this.__k0 = new Color({
        "value": 0xFF2A1810
      }))),
      "body": new Column({
        "children": [
          new Expanded({
            "child": new ListView({
              "padding": EdgeInsets.zero,
              "children": [
                new StoreHero({
                  "vm": vm
                }),
                new StoreDeals({
                  "vm": vm
                }),
                (this.__k1 || (this.__k1 = new SizedBox({
                  "height": 10
                })))
              ]
            })
          }),
          new StoreBottomBar({
            "vm": vm
          })
        ]
      })
    });
  }
}

