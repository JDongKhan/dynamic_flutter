import 'package:flutter/material.dart';
import 'package:dynamic_flutter/dynamic_flutter.dart';
import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';

import '../base/app_router.dart';

/// Navigator 命名路由演示：JS 热更侧直接写 `Navigator.pushNamed` / `Navigator.pop`。
///
/// 路由栈在宿主：JS 侧的 `Navigator` 方法经 flutter.js 转成宿主通道，由宿主
/// 真实 `NavigatorState` 执行 pushNamed / pop（语义与 Dart 一比一）。
///
/// 目标页与调用页可在原生 / JS 两个版本间自由组合：
///   - 原生侧（`kInJsRuntime == false`）→ 路由参数不带页面入口，路由表打开原生目标页；
///   - JS 侧（`kInJsRuntime == true`）→ 参数带 component / entry，路由表打开 JS 目标页。
/// 这套约定与首页打开 SearchPage 一致（见 app/pages/home_page.dart）。
@PatchEntry('NavigationDetail')
class NavigationDetail extends StatefulWidget {
  const NavigationDetail({super.key});

  @override
  State<NavigationDetail> createState() => _NavigationDetailState();
}

class _NavigationDetailState extends State<NavigationDetail> {
  String _lastResult = '（还没有从目标页返回）';
  int _pushes = 0;

  /// 目标页参数：JS 侧带上 JS 页入口，原生侧不带。
  Map<String, dynamic> _routeArgs() {
    if (!kInJsRuntime) return const <String, dynamic>{};
    return const <String, dynamic>{
      'component': 'NavigationTargetDetail',
      'entry': 'components/navigation_target_detail.js',
    };
  }

  /// 实例形态：`Navigator.of(context).pushNamed(...)`。
  Future<void> _pushByInstance() async {
    setState(() => _pushes += 1);
    final result = await Navigator.of(context).pushNamed<String>(
      AppRoutes.navigationTarget,
      arguments: _routeArgs(),
    );
    if (!mounted) return;
    setState(() => _lastResult = result ?? '（目标页未返回结果）');
  }

  /// 静态形态：`Navigator.pushNamed(context, ...)`。
  Future<void> _pushByStatic() async {
    setState(() => _pushes += 1);
    final result = await Navigator.pushNamed<String>(
      context,
      AppRoutes.navigationTarget,
      arguments: _routeArgs(),
    );
    if (!mounted) return;
    setState(() => _lastResult = result ?? '（目标页未返回结果）');
  }

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        const Text(
          'Navigator 命名路由',
          style: TextStyle(fontWeight: FontWeight.bold),
        ),
        const SizedBox(height: 4),
        const Text(
          'pushNamed 推入宿主命名路由，pop 关闭当前页；结果经 Future 回到调用处。',
          style: TextStyle(fontSize: 12, color: Colors.black54),
        ),
        const SizedBox(height: 12),
        Wrap(
          spacing: 8,
          runSpacing: 8,
          children: [
            ElevatedButton(
              onPressed: _pushByInstance,
              child: const Text('Navigator.of(context).pushNamed'),
            ),
            ElevatedButton(
              onPressed: _pushByStatic,
              child: const Text('Navigator.pushNamed'),
            ),
            OutlinedButton(
              onPressed: () => Navigator.of(context).pop(),
              child: const Text('Navigator.pop 关闭本页'),
            ),
          ],
        ),
        const SizedBox(height: 10),
        Text('推入次数：$_pushes', style: const TextStyle(fontSize: 12)),
        Text('目标页返回：$_lastResult', style: const TextStyle(fontSize: 12)),
      ],
    );
  }
}
