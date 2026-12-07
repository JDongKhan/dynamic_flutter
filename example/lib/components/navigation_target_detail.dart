import 'package:flutter/material.dart';
import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';

/// [NavigationDetail] 推入的目标页。
///
/// 原生路径由 `base/app_routes.dart` 的路由表直接构造；JS 路径由路由表按
/// component / entry 打开 `components/navigation_target_detail.js`。
/// 关闭统一走 `Navigator.pop(result)`，结果经宿主路由 Future 回到调用页。
@PatchEntry('NavigationTargetDetail')
class NavigationTargetDetail extends StatelessWidget {
  const NavigationTargetDetail({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Navigator 目标页'),
        backgroundColor: Colors.white,
      ),
      body: Center(
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            const Text('这是由 Navigator.pushNamed 推入的目标页'),
            const SizedBox(height: 12),
            ElevatedButton(
              onPressed: () => Navigator.of(context).pop('目标页结果'),
              child: const Text("Navigator.pop('目标页结果')"),
            ),
          ],
        ),
      ),
    );
  }
}
