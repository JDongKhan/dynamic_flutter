/// 测试专用：把「路由表」里的所有路由切到原生。
///
/// 路由的唯一来源是 `assets/api/route_mode.json`（[RouteModeService]），Dart 侧
/// 不再有静态的路由清单；widget 测试不加载 JS 产物，所以进测试前先读一遍配置，
/// 再把每条带 JS 版本的路由显式切到 `native`（切换只改内存）。
library;

import 'package:meituan_app/base/native_pages_builtin.dart';
import 'package:meituan_app/base/route_mode_service.dart';

Future<void> useNativeRoutes() async {
  // 原生页由宿主注册（main() 里同样调一次）：tab 内容按 route_mode.json 的
  // native 键查表，没注册就会拿到空页面。
  registerBuiltinNativePages();
  final RouteModeService service = RouteModeService.instance;
  await service.load();
  for (final spec in service.specs) {
    await service.setMode(spec.route, RouteModeService.modeNative);
  }
}
