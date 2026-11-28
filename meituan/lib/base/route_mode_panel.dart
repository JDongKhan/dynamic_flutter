/// 「路由模式」面板（宿主侧 UI）：控制每个主 Tab 打开原生版还是 JS 版。
///
/// 初始值来自 asset（`assets/api/route_mode.json`，默认全部 js）；切换后只改
/// 内存并通知主壳重建，不影响文件、也不请求服务，重启即回到默认值。
library;

import 'package:dynamic_flutter/dynamic_flutter.dart';
import 'package:flutter/material.dart';

import 'route_config.dart';
import 'route_mode_service.dart';

Future<void> showRouteModePanel() async {
  final ctx = JsRuntimeManager.navigatorKey?.currentContext;
  if (ctx == null) return;
  await showModalBottomSheet<void>(
    context: ctx,
    isScrollControlled: true,
    backgroundColor: Colors.transparent,
    builder: (_) => const RouteModeSheet(),
  );
}

class RouteModeSheet extends StatefulWidget {
  const RouteModeSheet({super.key});

  @override
  State<RouteModeSheet> createState() => _RouteModeSheetState();
}

class _RouteModeSheetState extends State<RouteModeSheet> {
  final RouteModeService _service = RouteModeService.instance;

  bool _busy = false;
  String? _message;
  int _revision = 0;

  @override
  void initState() {
    super.initState();
    // 打开时直接展示当前内存里的模式（启动时已 load 过）；不重新读 asset，
    // 否则面板里刚切的值会被默认配置覆盖。需要重读用标题栏的刷新按钮。
    _message = _service.lastError;
  }

  Future<void> _refresh() async {
    setState(() => _busy = true);
    await _service.load();
    if (!mounted) return;
    setState(() {
      _busy = false;
      _revision++;
      _message = _service.lastError;
    });
  }

  Future<void> _toggle(String route, bool toJs) async {
    setState(() {
      _busy = true;
      _message = null;
    });
    try {
      await _service.setMode(route, toJs
          ? RouteModeService.modeJs
          : RouteModeService.modeNative);
      if (!mounted) return;
      setState(() {
        _busy = false;
        _revision++;
        _message = '已切换（仅本次运行）：$route → ${toJs ? 'JS 版本' : '原生版本'}';
      });
    } catch (e) {
      if (!mounted) return;
      setState(() {
        _busy = false;
        _message = '切换失败：$e';
      });
    }
  }

  @override
  Widget build(BuildContext context) {
    final List<RouteSpec> specs = _service.specs;
    final shells = specs.where((e) => e.group == '主壳').toList();
    final tabs = specs.where((e) => e.group == '主 Tab').toList();
    final scenes = specs
        .where((e) => e.group != '主壳' && e.group != '主 Tab')
        .toList();
    return Container(
      height: 600,
      decoration: const BoxDecoration(
        color: Color(0xFFFFFFFF),
        borderRadius: BorderRadius.vertical(top: Radius.circular(20)),
      ),
      child: Column(
        children: [
          Container(
            width: 36,
            height: 4,
            margin: const EdgeInsets.only(top: 8),
            decoration: BoxDecoration(
              color: const Color(0xFFE4E4E4),
              borderRadius: BorderRadius.circular(2),
            ),
          ),
          Padding(
            padding: const EdgeInsets.fromLTRB(18, 10, 10, 6),
            child: Row(
              children: [
                const Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        '路由模式',
                        style: TextStyle(fontSize: 18, fontWeight: FontWeight.w700),
                      ),
                      SizedBox(height: 3),
                      Text(
                        '接口控制每个路由打开原生页面还是 JS 版本',
                        style: TextStyle(fontSize: 11, color: Color(0xFF8B8B8B)),
                      ),
                    ],
                  ),
                ),
                IconButton(
                  onPressed: _busy ? null : _refresh,
                  icon: _busy
                      ? const SizedBox(
                          width: 18,
                          height: 18,
                          child: CircularProgressIndicator(strokeWidth: 2),
                        )
                      : const Icon(Icons.refresh_rounded, size: 22),
                ),
                IconButton(
                  onPressed: () => Navigator.of(context).maybePop(),
                  icon: const Icon(Icons.close_rounded, size: 22),
                ),
              ],
            ),
          ),
          if (_message != null)
            Container(
              width: double.infinity,
              margin: const EdgeInsets.symmetric(horizontal: 16),
              padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 8),
              decoration: BoxDecoration(
                color: const Color(0xFFFFF7E0),
                borderRadius: BorderRadius.circular(8),
              ),
              child: Text(
                _message!,
                style: const TextStyle(fontSize: 11, color: Color(0xFF8A6A00)),
              ),
            ),
          Expanded(
            child: ListView(
              key: ValueKey<int>(_revision),
              padding: const EdgeInsets.fromLTRB(16, 12, 16, 22),
              children: [
                if (shells.isNotEmpty) ...[
                  _section('主壳 · 可切换版本'),
                  for (final info in shells)
                    _switchRow(
                      info,
                      _service.modeFor(info.route) == RouteModeService.modeJs,
                    ),
                  const SizedBox(height: 14),
                ],
                _section('主 Tab · 可切换版本'),
                for (final info in tabs)
                  _switchRow(
                    info,
                    _service.modeFor(info.route) == RouteModeService.modeJs,
                  ),
                const SizedBox(height: 14),
                _section('场景页 · 可切换版本'),
                for (final info in scenes)
                  _switchRow(
                    info,
                    _service.modeFor(info.route) == RouteModeService.modeJs,
                  ),
                const SizedBox(height: 18),
                Text(
                  '配置来源：${_service.sourceLabel}'
                  '（assets/api/route_mode.json，声明 remote 即优先用远程配置；切换只影响本次运行）'
                  '${_service.loaded ? '' : '（读取失败，使用内置默认）'}',
                  style: const TextStyle(fontSize: 10, color: Color(0xFFA6A6A6)),
                ),
                const SizedBox(height: 6),
                const Text(
                  '主 Tab 切换后主壳会立即按新模式重建对应 tab（无需重新进入页面）；'
                  '场景页在下一次进入该路由时生效。底部 tab 是原位切换，不会产生页面推入动画。',
                  style: TextStyle(fontSize: 10, color: Color(0xFFA6A6A6)),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }

  Widget _section(String title) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 2),
      child: Text(
        title,
        style: const TextStyle(
          fontSize: 12,
          fontWeight: FontWeight.w600,
          color: Color(0xFF4A4A4A),
        ),
      ),
    );
  }

  Widget _switchRow(RouteSpec spec, bool value) {
    final bool canToggle = spec.hasJs;
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 4),
      child: Row(
        children: [
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  spec.label,
                  style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w600),
                ),
                const SizedBox(height: 2),
                Text(
                  '${spec.route}  ·  '
                  '${canToggle ? (value ? 'JS 版本' : '原生版本') : '只有原生实现'}',
                  style: TextStyle(
                    fontSize: 11,
                    color: value
                        ? const Color(0xFF2F7BFF)
                        : const Color(0xFF9A9A9A),
                  ),
                ),
              ],
            ),
          ),
          Switch(
            value: value,
            activeThumbColor: const Color(0xFFFFD400),
            activeTrackColor: const Color(0xFFFFEFA6),
            onChanged: (_busy || !canToggle)
                ? null
                : (v) => _toggle(spec.route, v),
          ),
        ],
      ),
    );
  }
}
