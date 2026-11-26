/// 主壳：5 个主 Tab 的原位切换容器（不做路由跳转）。
///
/// - 底部 tab 切换只改 IndexedStack 的 index，没有页面推入动画；
/// - 首次进入某个 tab 时才构建它（JS 版本按需加载），之后保留状态；
/// - 每个 tab 是原生还是 JS 由服务端下发的路由模式决定；
/// - 二级页面仍走命名路由（AppNavigator.openPage），返回后回到主壳。
///
/// 本文件是宿主侧组合根：它可以 import 各个 tab 页面；
/// 页面之间依然互不依赖，跳转只通过 AppNavigator。
library;

import 'package:dynamic_flutter/dynamic_flutter.dart';
import 'package:flutter/material.dart';

import '../base/app_navigator.dart';
import '../base/patch_config.dart';
import '../base/route_mode_service.dart';
import '../base/route_registry.dart';
import '../widgets/mp_tab_bar.dart';
import 'cart_page.dart';
import 'home_page.dart';
import 'message_page.dart';
import 'mine_page.dart';
import 'video_page.dart';

class MainShell extends StatefulWidget {
  const MainShell({super.key, this.initialTab = MpRoutes.home});

  final String initialTab;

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

  final Map<String, Widget> _cache = {};
  late int _index;

  @override
  void initState() {
    super.initState();
    _index = _tabs.indexOf(widget.initialTab);
    if (_index < 0) _index = 0;
    _cache[_tabs[_index]] = _buildTab(_tabs[_index]);
    AppNavigator.tabSelectHandler = _select;
    RouteModeService.instance.revision.addListener(_onModeChanged);
  }

  @override
  void dispose() {
    RouteModeService.instance.revision.removeListener(_onModeChanged);
    if (AppNavigator.tabSelectHandler == _select) {
      AppNavigator.tabSelectHandler = null;
    }
    super.dispose();
  }

  void _select(String route) {
    final i = _tabs.indexOf(route);
    if (i < 0 || !mounted) return;
    setState(() {
      if (!_cache.containsKey(route)) {
        _cache[route] = _buildTab(route);
      }
      _index = i;
    });
  }

  void _onModeChanged() {
    if (!mounted) return;
    setState(() {
      _cache.clear();
      final current = _tabs[_index];
      _cache[current] = _buildTab(current);
    });
  }

  Widget _buildTab(String route) {
    final info = mpRouteInfoOf(route);
    if (info != null &&
        info.hasJs &&
        RouteModeService.instance.modeFor(route) == RouteModeService.modeJs) {
      return JsUiWidget(
        jsAsset: patchUrl(info.component, info.entry),
        showBuildTime: true,
      );
    }
    switch (route) {
      case MpRoutes.home:
        return const HomePage();
      case MpRoutes.video:
        return const VideoPage();
      case MpRoutes.message:
        return const MessagePage();
      case MpRoutes.cart:
        return const CartPage();
      case MpRoutes.mine:
        return const MinePage();
    }
    return const SizedBox.shrink();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFFF5F5F5),
      body: IndexedStack(
        index: _index,
        children: [
          for (var i = 0; i < _tabs.length; i++)
            _cache[_tabs[i]] ?? const SizedBox.shrink(),
        ],
      ),
      bottomNavigationBar: MpTabBar(
        active: _tabs[_index],
        dark: _tabs[_index] == MpRoutes.video,
      ),
    );
  }
}
