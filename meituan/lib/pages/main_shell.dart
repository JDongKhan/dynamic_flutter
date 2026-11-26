import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';

import '../base/app_navigator.dart';
import '../base/mp_tab_host.dart';
import '../widgets/mp_tab_bar.dart';

/// 主壳（受控）：底部 tab + 内容容器，**原生与 JS 共用同一份实现**。
///
/// - `active` 由宿主 `ShellHost` 下发（原生直接构造，JS 通过补丁 props）；
/// - 点击 tab 统一走 `AppNavigator.openTab`，由宿主更新 `active` 再回传；
/// - 已打开过的 tab 用 `Visibility`（`maintainState`）保活；隐藏时同时关闭
///   `TickerMode`，视频等宿主组件会暂停。
@PatchEntry()
class MainShell extends StatefulWidget {
  const MainShell({super.key, this.active = MpRoutes.home});

  final String active;

  @override
  State<MainShell> createState() => _MainShellState();
}

class _MainShellState extends State<MainShell> {
  static const List<String> _tabs = [
    MpRoutes.home,
    MpRoutes.video,
    MpRoutes.message,
    MpRoutes.cart,
    MpRoutes.mine,
  ];

  /// 已构建过的 tab（懒加载：首次切到才创建，之后保活）。
  final List<bool> _built = [false, false, false, false, false];
  int _index = 0;

  @override
  void initState() {
    super.initState();
    _index = _tabs.indexOf(widget.active);
    if (_index < 0) _index = 0;
    _built[_index] = true;
  }

  @override
  void didUpdateWidget(covariant MainShell oldWidget) {
    super.didUpdateWidget(oldWidget);
    final i = _tabs.indexOf(widget.active);
    if (i >= 0 && i != _index) {
      setState(() {
        _index = i;
        _built[i] = true;
      });
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFFF5F5F5),
      body: Stack(
        fit: StackFit.expand,
        children: [
          for (var i = 0; i < _tabs.length; i++)
            Visibility(
              visible: i == _index,
              maintainState: true,
              maintainAnimation: false,
              child: _built[i]
                  ? MpTabHost(route: _tabs[i])
                  : const SizedBox.shrink(),
            ),
        ],
      ),
      bottomNavigationBar: MpTabBar(
        active: _tabs[_index],
        dark: _tabs[_index] == MpRoutes.video,
      ),
    );
  }
}
