/// meituan App 本地服务入口（仿照仓库 `tool/patch_server.dart` 的两类路由）。
///
///   - `/patch/*`、`/`        → [PatchRoute]（meituan/patch/ 静态产物）
///   - 其余路径                → [MockRoute]（meituan/mock/ 下按路径对应的 json）
///
/// 路由模式与页面数据已改为读 assets（`assets/api/**`），服务端不再提供
/// `/api/route-mode`。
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

  // 启动前先关掉本机残留的同端口旧服务，避免 Address already in use。
  await _releaseDevPort(_port);

  HttpServer? server;
  Object? lastError;
  for (var i = 0; i < 10; i++) {
    try {
      server = await HttpServer.bind(InternetAddress.anyIPv4, _port);
      break;
    } on SocketException catch (e) {
      lastError = e;
      await Future<void>.delayed(const Duration(milliseconds: 250));
    }
  }
  if (server == null) {
    stderr.writeln('[meituan_server] 端口 $_port 仍被占用：$lastError');
    stderr.writeln('可手动执行：lsof -ti tcp:$_port | xargs kill -9');
    exit(2);
  }

  stdout.writeln('[meituan_server] 已启动 http://localhost:$_port/');
  stdout.writeln('[meituan_server] 工程根：$projectRoot');
  stdout.writeln('[meituan_server] patch 根：${router.patchRoot.path}');
  stdout.writeln('[meituan_server] mock 根：${router.mockRoot.path}');
  stdout.writeln('[meituan_server] 路由模式：GET/POST http://localhost:$_port/api/route-mode');
  stdout.writeln('[meituan_server] 补丁包：http://localhost:$_port/patch/meituan_app.zip');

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

/// 关掉占用端口的旧 meituan 服务（只杀命令行包含 server_main.dart 的进程）。
Future<void> _releaseDevPort(int port) async {
  if (!Platform.isMacOS && !Platform.isLinux) return;
  try {
    final lsof = Process.runSync('lsof', ['-ti', 'tcp:$port']);
    final pids = lsof.stdout
        .toString()
        .split('\n')
        .map((e) => e.trim())
        .where((e) => e.isNotEmpty)
        .toList();
    if (pids.isEmpty) return;
    var killed = 0;
    for (final pid in pids) {
      final ps = Process.runSync('ps', ['-p', pid, '-o', 'command=']);
      final cmd = ps.stdout.toString().trim();
      if (!cmd.contains('server_main.dart')) {
        stderr.writeln('[meituan_server] 端口 $port 被其他进程占用（pid $pid）：$cmd');
        continue;
      }
      final result = Process.runSync('kill', ['-9', pid]);
      if (result.exitCode == 0) {
        killed++;
        stdout.writeln('[meituan_server] 已关闭旧服务进程 $pid');
      }
    }
    if (killed > 0) {
      await Future<void>.delayed(const Duration(milliseconds: 300));
    }
  } catch (e) {
    stderr.writeln('[meituan_server] 尝试释放端口 $port 失败：$e');
  }
}
