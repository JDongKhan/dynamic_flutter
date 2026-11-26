import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../base/app_navigator.dart';
import '../base/mp_tab_host.dart';
import '../viewmodels/main_shell_vm.dart';
import '../widgets/mp_tab_bar.dart';

/// 主壳（受控）：底部 tab + 内容容器，**原生与 JS 共用同一份实现**。
///
/// - `active` 由宿主 `ShellHost` 下发（原生直接构造，JS 通过补丁 props）；
/// - 点击 tab 统一走 `AppNavigator.openTab`，由宿主更新 `active` 再回传；
/// - 「已构建过的 tab」记在 [MainShellVm]（懒加载 + 保活）；隐藏的 tab 同时
///   关闭 `TickerMode`，视频等宿主组件会暂停。
@PatchEntry()
class MainShell extends StatelessWidget {
  const MainShell({super.key, this.active = MpRoutes.home});

  final String active;

  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider<MainShellVm>(
      create: (_) => MainShellVm(),
      child: _MainShellView(active: active),
    );
  }
}

class _MainShellView extends StatelessWidget {
  const _MainShellView({required this.active});

  final String active;

  @override
  Widget build(BuildContext context) {
    final vm = context.watch<MainShellVm>();
    final tabs = MainShellVm.tabs;
    final index = vm.indexOf(active);
    // 当前 tab 视为已构建（幂等写入，不触发重建）。
    vm.markBuilt(index);
    return Scaffold(
      backgroundColor: const Color(0xFFF5F5F5),
      body: Stack(
        fit: StackFit.expand,
        children: [
          for (var i = 0; i < tabs.length; i++)
            Visibility(
              visible: i == index,
              maintainState: true,
              maintainAnimation: false,
              child: vm.built[i]
                  ? MpTabHost(route: tabs[i])
                  : const SizedBox.shrink(),
            ),
        ],
      ),
      bottomNavigationBar: MpTabBar(
        active: tabs[index],
        dark: tabs[index] == MpRoutes.video,
      ),
    );
  }
}
