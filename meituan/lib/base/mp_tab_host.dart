import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/widgets.dart';

/// 主壳 Tab 内容宿主（薄壳）。
///
/// 真实实现由宿主注入（`mp_tab_host_impl.dart`）：本文件保持零宿主依赖，
/// 翻译时只产出同名包装类，不会把路由表 / 补丁地址等宿主模块带进 JS。
typedef MpTabHostBuilder = Widget Function(String route);

MpTabHostBuilder? mpTabHostBuilder;

@PatchIgnore(isComponent: true)
class MpTabHost extends StatelessWidget {
  const MpTabHost({super.key, required this.route});

  final String route;

  @override
  Widget build(BuildContext context) {
    final builder = mpTabHostBuilder;
    if (builder == null) return const SizedBox.shrink();
    return builder(route);
  }
}
