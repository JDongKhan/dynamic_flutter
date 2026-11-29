/// 主壳宿主：管理当前 tab，并决定整壳走原生还是 JS（**不参与翻译**）。
///
/// 壳 UI（底部 tab、切换、保活）由 `MainShell` 渲染：原生模式下直接用它，
/// JS 模式下用 `JsUiWidget` 加载 `pages/main_shell.js`，并通过 `params.active`
/// 把当前 tab 同步进去。
library;

import 'package:dynamic_flutter/dynamic_flutter.dart';
import 'package:flutter/material.dart';

import '../pages/main_shell.dart';
import 'app_navigator.dart';
import 'patch_config.dart';
import 'route_mode_service.dart';

class ShellHost extends StatefulWidget {
  const ShellHost({super.key, this.initialTab = MpRoutes.home});

  final String initialTab;

  @override
  State<ShellHost> createState() => _ShellHostState();
}

class _ShellHostState extends State<ShellHost> {
  static const List<String> _tabs = [
    MpRoutes.home,
    MpRoutes.video,
    MpRoutes.message,
    MpRoutes.cart,
    MpRoutes.mine,
  ];

  late String _active;

  @override
  void initState() {
    super.initState();
    _active = widget.initialTab;
    AppNavigator.tabSelectHandler = _select;
  }

  @override
  void dispose() {
    if (AppNavigator.tabSelectHandler == _select) {
      AppNavigator.tabSelectHandler = null;
    }
    super.dispose();
  }

  void _select(String route) {
    if (!mounted || !_tabs.contains(route)) return;
    setState(() {
      _active = route;
    });
  }

  @override
  Widget build(BuildContext context) {
    // 面板切换模式后 revision 自增：本壳立即按新模式重建。
    // JS 壳换 key 强制重挂（当前 tab 通过 params.active 回填），这样壳内
    // 每个 tab 的 MpTabHost 也会重新按新模式下发，无需重启 App。
    return ValueListenableBuilder<int>(
      valueListenable: RouteModeService.instance.revision,
      builder: (context, revision, _) {
        final useJs =
            RouteModeService.instance.modeFor('/') == RouteModeService.modeJs;
        if (useJs) {
          return JsUiWidget(
            key: ValueKey<String>('main-shell-js-$revision'),
            jsAsset: patchUrl('MainShell', 'pages/main_shell.js'),
            params: {'active': _active},
            showBuildTime: true,
            patchPolicy: patchPolicy,
            confirmPatchUpdate: true,
          );
        }
        return MainShell(active: _active);
      },
    );
  }
}
