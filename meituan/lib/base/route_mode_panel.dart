/// 「路由模式」面板（宿主侧 UI）：控制每个主 Tab 打开原生版还是 JS 版。
///
/// 数据来自服务端 `/api/route-mode`；切换后立即写回服务端，同时更新宿主缓存，
/// 下一次进入对应路由即生效。
library;

import 'package:dynamic_flutter/dynamic_flutter.dart';
import 'package:flutter/material.dart';

import 'dev_server.dart';
import 'route_mode_service.dart';
import 'route_registry.dart';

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
    _refresh();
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
        _message = '已保存：$route → ${toJs ? 'JS 版本' : '原生版本'}';
      });
    } catch (e) {
      if (!mounted) return;
      setState(() {
        _busy = false;
        _message = '保存失败：$e';
      });
    }
  }

  @override
  Widget build(BuildContext context) {
    final tabs = mpRouteInfos.where((e) => e.group == '主 Tab').toList();
    final scenes = mpRouteInfos.where((e) => e.group == '场景页').toList();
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
                _section('主 Tab · 可切换版本'),
                for (final info in tabs)
                  _switchRow(
                    info,
                    _service.modeFor(info.route) == RouteModeService.modeJs,
                  ),
                const SizedBox(height: 14),
                _section('场景页 · 仅原生'),
                for (final info in scenes)
                  Padding(
                    padding: const EdgeInsets.symmetric(vertical: 9),
                    child: Row(
                      children: [
                        Expanded(
                          child: Text(
                            '${info.label}  ${info.route}',
                            style: const TextStyle(
                              fontSize: 13,
                              color: Color(0xFF6F6F6F),
                            ),
                          ),
                        ),
                        const Text(
                          '原生',
                          style: TextStyle(fontSize: 11, color: Color(0xFFA6A6A6)),
                        ),
                      ],
                    ),
                  ),
                const SizedBox(height: 18),
                Text(
                  '服务端：$devServerBaseUrl/api/route-mode'
                  '${_service.loaded ? '' : '（未连接，使用本地缓存）'}',
                  style: const TextStyle(fontSize: 10, color: Color(0xFFA6A6A6)),
                ),
                const SizedBox(height: 6),
                const Text(
                  '切换后主壳会立即按新模式重建对应 tab（无需重新进入页面）；'
                  '底部 tab 是原位切换，不会产生页面推入动画。',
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

  Widget _switchRow(MpRouteInfo info, bool value) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 4),
      child: Row(
        children: [
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  info.label,
                  style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w600),
                ),
                const SizedBox(height: 2),
                Text(
                  '${info.route}  ·  ${value ? 'JS 版本' : '原生版本'}',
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
            onChanged: _busy ? null : (v) => _toggle(info.route, v),
          ),
        ],
      ),
    );
  }
}
