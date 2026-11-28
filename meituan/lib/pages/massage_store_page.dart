import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../viewmodels/massage_vm.dart';
import '../widgets/massage/store_deals.dart';
import '../widgets/massage/store_hero.dart';

/// 按摩足疗店铺详情（`/massage/store`，原型 `img/4.jpg`）：品牌大图 + 深棕信息区
/// + 团购页签 / 筛选 / 套餐 + 底部问小团 · 打电话 · 在线咨询。
@PatchEntry()
class MassageStorePage extends StatelessWidget {
  const MassageStorePage({super.key});

  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider<MassageVm>.value(
      value: MassageStore.vm,
      child: const MassageStoreView(),
    );
  }
}

class MassageStoreView extends StatelessWidget {
  const MassageStoreView({super.key});

  @override
  Widget build(BuildContext context) {
    final vm = context.watch<MassageVm>();
    return Scaffold(
      backgroundColor: const Color(0xFF2A1810),
      body: Column(
        children: [
          Expanded(
            child: ListView(
              padding: EdgeInsets.zero,
              children: [
                StoreHero(vm: vm),
                StoreDeals(vm: vm),
                const SizedBox(height: 10),
              ],
            ),
          ),
          StoreBottomBar(vm: vm),
        ],
      ),
    );
  }
}
