/// 请求分发：只判断前缀，具体处理交给对应路由文件。
///
/// 路由模式已改为读 asset（`assets/api/route_mode.json`），服务端不再提供
/// `/api/route-mode`。
library;

import 'dart:io';

import 'mock_route.dart';
import 'patch_route.dart';

class ServerRouter {
  ServerRouter({required String projectRoot})
      : patchRoute = PatchRoute(projectRoot: projectRoot),
        mockRoute = MockRoute(projectRoot: projectRoot);

  final PatchRoute patchRoute;
  final MockRoute mockRoute;

  Directory get patchRoot => patchRoute.root;
  Directory get mockRoot => mockRoute.root;

  Future<void> handle(HttpRequest request) async {
    final path = request.uri.path;
    if (path.isEmpty || path == '/' || path.startsWith('/patch/')) {
      await patchRoute.handle(request);
      return;
    }
    await mockRoute.handle(request);
  }
}
