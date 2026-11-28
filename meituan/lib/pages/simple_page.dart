import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../base/app_navigator.dart';
import '../viewmodels/simple_vm.dart';
import '../widgets/mp_ui.dart';

/// 主按钮分流：客服进消息详情，其它回首页。
void _tapCta(String cta) {
  if (cta == '联系客服') {
    AppNavigator.openPage('/message/detail');
  } else {
    AppNavigator.openTab('/home');
  }
}

/// 通用说明页（`/simple`）：标题 + 说明 + 主按钮，承接没有独立页面的入口。
@PatchEntry()
class SimplePage extends StatelessWidget {
  const SimplePage({super.key});

  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider<SimpleVm>.value(
      value: SimpleStore.vm,
      child: const _SimpleView(),
    );
  }
}

class _SimpleView extends StatelessWidget {
  const _SimpleView();

  @override
  Widget build(BuildContext context) {
    final vm = context.watch<SimpleVm>();
    return Scaffold(
      backgroundColor: MpColors.bg,
      body: Column(
        children: [
          MpSubHeader(title: vm.title, background: const Color(0xFFFFFFFF)),
          Expanded(
            child: ListView(
              padding: const EdgeInsets.fromLTRB(10, 14, 10, 10),
              children: [
                MpSection(
                  padding: const EdgeInsets.fromLTRB(16, 22, 16, 22),
                  child: Column(
                    children: [
                      const Text('🛠️', style: TextStyle(fontSize: 40)),
                      const SizedBox(height: 12),
                      Text(
                        vm.subtitle,
                        textAlign: TextAlign.center,
                        style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w700, height: 1.4),
                      ),
                      const SizedBox(height: 8),
                      Text(
                        vm.body,
                        textAlign: TextAlign.center,
                        style: const TextStyle(fontSize: 11.5, color: Color(0xFF888888), height: 1.6),
                      ),
                      const SizedBox(height: 18),
                      InkWell(
                        onTap: () => _tapCta(vm.cta),
                        child: Container(
                          padding: const EdgeInsets.symmetric(horizontal: 22, vertical: 10),
                          decoration: BoxDecoration(
                            color: MpColors.yellow,
                            borderRadius: BorderRadius.circular(19),
                          ),
                          child: Text(
                            vm.cta,
                            style: const TextStyle(
                              fontSize: 13,
                              fontWeight: FontWeight.w700,
                              color: Color(0xFF3D2F00),
                            ),
                          ),
                        ),
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}
