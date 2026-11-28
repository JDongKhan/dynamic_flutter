import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../viewmodels/flash_store_vm.dart';
import '../widgets/flash_market/market_list.dart';
import '../widgets/flash_market/market_nav.dart';
import '../widgets/flash_market/market_top_bar.dart';

/// 小象超市分类商品列表（`/flash/category`，原型 `img/2.jpg`）：顶栏搜索 + 圆形品类条
/// + 左侧竖导航 + 右侧 banner / 排序 / 筛选 / 商品卡。
@PatchEntry()
class FlashCategoryPage extends StatelessWidget {
  const FlashCategoryPage({super.key});

  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider<FlashStoreVm>.value(
      value: FlashStore.vm,
      child: const FlashCategoryView(),
    );
  }
}

class FlashCategoryView extends StatelessWidget {
  const FlashCategoryView({super.key});

  @override
  Widget build(BuildContext context) {
    final vm = context.watch<FlashStoreVm>();
    return Scaffold(
      backgroundColor: const Color(0xFFF7F7F7),
      body: Column(
        children: [
          MarketTopBar(vm: vm),
          Expanded(
            child: Row(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                MarketNav(vm: vm),
                Expanded(child: MarketList(vm: vm)),
              ],
            ),
          ),
        ],
      ),
    );
  }
}
