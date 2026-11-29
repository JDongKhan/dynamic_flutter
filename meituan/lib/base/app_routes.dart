/// 命名路由分发（宿主侧，不参与翻译）。
///
/// 这里**没有页面表**：路由清单、形态、原生注册键、JS 入口全部来自
/// `assets/api/route_mode.json`，分发只做四件事——
///   tab 路由进主壳；有 JS 且模式为 js 就加载产物；否则按配置的 native 键
///   取注册好的原生页面；都没有才报错。
/// 所以新增 / 删除页面只需要改配置（+ 可选的一次原生注册），不用动这个文件。
library;

import 'package:dynamic_flutter/dynamic_flutter.dart';
import 'package:flutter/material.dart';

import 'app_navigator.dart';
import 'native_pages.dart';
import 'patch_config.dart';
import 'route_config.dart';
import 'route_mode_service.dart';
import 'shell_host.dart';

Route<dynamic>? appOnGenerateRoute(RouteSettings settings) {
  final String rawName = (settings.name == null || settings.name!.isEmpty)
      ? MpRoutes.home
      : settings.name!;
  // 路由名可带查询串（如 `/travel?tab=1`）：配置只认 path，query 转为页面入参。
  final int qIndex = rawName.indexOf('?');
  final String route = qIndex >= 0 ? rawName.substring(0, qIndex) : rawName;
  final Map<String, String> query = qIndex >= 0
      ? Uri.splitQueryString(rawName.substring(qIndex + 1))
      : const <String, String>{};

  final RouteModeService service = RouteModeService.instance;
  // MaterialApp 的 initialRoute 会先请求 '/'；配置里没写 '/' 时按首页处理。
  final String effective = (route == '/' && !service.hasRoute('/'))
      ? MpRoutes.home
      : route;
  final RouteSpec? spec = service.specOf(effective);
  if (spec == null) {
    debugPrint('[route] 未配置：$effective');
    return MaterialPageRoute<void>(
      settings: settings,
      builder: (_) => _RouteErrorPage(
        message: '路由未在 assets/api/route_mode.json 中声明：$effective',
      ),
    );
  }

  if (spec.isTab) {
    final String tab = effective == '/' ? MpRoutes.home : effective;
    debugPrint('[route] $effective -> shell(tab)');
    return MaterialPageRoute<void>(
      settings: settings,
      builder: (_) => ShellHost(initialTab: tab),
    );
  }

  if (spec.hasJs && service.modeFor(effective) == RouteModeService.modeJs) {
    debugPrint('[route] $effective -> js');
    return MaterialPageRoute<void>(
      settings: settings,
      builder: (_) => JsUiWidget(
        jsAsset: patchUrl(spec.component, spec.entry),
        params: _jsParams(query),
        showBuildTime: true,
        patchPolicy: patchPolicy,
        confirmPatchUpdate: true,
      ),
    );
  }

  debugPrint('[route] $effective -> native(${spec.native})');
  return MaterialPageRoute<void>(
    settings: settings,
    builder: (_) => _buildNative(effective, spec, query),
  );
}

Widget _buildNative(String route, RouteSpec spec, Map<String, String> query) {
  if (!spec.hasNative) {
    return _RouteErrorPage(message: '路由 $route 没有原生实现，且 JS 版本被关闭');
  }
  final Widget? page = buildNativePage(spec.native, query);
  if (page != null) return page;
  return _RouteErrorPage(
    message: '路由 $route 的原生实现「${spec.native}」还没有 registerNativePage 注册',
  );
}

/// query → JS 组件 props：纯数字转 int（页面里按 int 比较，避免字符串 `'1'` 匹配不到 tab）。
Map<String, dynamic> _jsParams(Map<String, String> query) {
  final Map<String, dynamic> out = <String, dynamic>{};
  for (final MapEntry<String, String> entry in query.entries) {
    final int? num = int.tryParse(entry.value);
    out[entry.key] = num ?? entry.value;
  }
  return out;
}

class _RouteErrorPage extends StatelessWidget {
  const _RouteErrorPage({required this.message});

  final String message;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('路由错误')),
      body: Center(
        child: Padding(
          padding: const EdgeInsets.all(24),
          child: Text(
            message,
            textAlign: TextAlign.center,
            style: const TextStyle(fontSize: 13, color: Color(0xFF4D5462)),
          ),
        ),
      ),
    );
  }
}
