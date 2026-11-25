/// meituan App 本地服务入口（仿照仓库 `tool/patch_server.dart` 的两类路由）。
///
///   - `/patch/*`、`/`        → [PatchRoute]（meituan/patch/ 静态产物）
///   - `/api/route-mode`      → [RouteModeRoute]（原生 / JS 路由模式配置，可读写）
///   - 其余路径                → [MockRoute]（meituan/mock/ 下按路径对应的 json）
///
/// 启动（两种位置都可以，服务会自动识别 meituan 工程根）：
///   - 在 meituan/ 下：`dart server_main.dart`
///   - 在仓库根：    `dart run meituan/server_main.dart`
/// 端口 8766，避开 example 的 8765。
library;

import 'dart:async';
import 'dart:io';

import 'server/router.dart';

const int _port = 8766;

Future<void> main(List<String> args) async {
  final projectRoot = _detectProjectRoot();
  final router = ServerRouter(projectRoot: projectRoot);

  if (!router.patchRoot.existsSync()) {
    stderr.writeln('[meituan_server] patch 目录不存在：${router.patchRoot.path}');
    stderr.writeln(
      '先在 meituan/ 跑 `dart run build_runner build --delete-conflicting-outputs` 生成产物。',
    );
    exit(1);
  }

  final server = await HttpServer.bind(InternetAddress.anyIPv4, _port);
  stdout.writeln('[meituan_server] 已启动 http://localhost:$_port/');
  stdout.writeln('[meituan_server] 工程根：$projectRoot');
  stdout.writeln('[meituan_server] patch 根：${router.patchRoot.path}');
  stdout.writeln('[meituan_server] mock 根：${router.mockRoot.path}');
  stdout.writeln('[meituan_server] 路由模式：GET/POST http://localhost:$_port/api/route-mode');
  stdout.writeln('[meituan_server] 补丁包：http://localhost:$_port/patch/patch.zip');

  await for (final request in server) {
    unawaited(router.handle(request));
  }
}

/// 兼容「在 meituan 目录启动」与「在仓库根启动」两种方式。
String _detectProjectRoot() {
  bool looksLikeProject(String dir) =>
      File('$dir/server_main.dart').existsSync();

  final cwd = Directory.current.path;
  if (looksLikeProject(cwd)) return cwd;

  final nested = '$cwd/meituan';
  if (looksLikeProject(nested)) return nested;

  final scriptDir = File(Platform.script.toFilePath()).parent.path;
  if (looksLikeProject(scriptDir)) return scriptDir;

  return cwd;
}
