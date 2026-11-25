/// patch 静态文件路由：把 `meituan/patch/` 暴露为 http 静态资源。
///
///   GET /patch/<相对路径>  → 返回 meituan/patch/ 下对应文件
///   GET /                  → 列目录（调试用）
library;

import 'dart:io';

class PatchRoute {
  PatchRoute({required String projectRoot})
      : root = Directory('$projectRoot/patch');

  final Directory root;

  static const Map<String, String> _mime = {
    '.js': 'application/javascript; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.zip': 'application/zip',
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
  };

  Future<void> handle(HttpRequest request) async {
    final path = request.uri.path;
    try {
      if (path.isEmpty || path == '/') {
        await _listIndex(request);
        return;
      }
      final rel = path.substring('/patch/'.length);
      final file = File('${root.path}/$rel');
      if (!file.existsSync()) {
        await _notFound(request);
        return;
      }
      final modified = file.statSync().modified;
      final ifModifiedSince =
          request.headers.value(HttpHeaders.ifModifiedSinceHeader);
      if (ifModifiedSince != null) {
        final since = HttpDate.parse(ifModifiedSince).toUtc();
        final modUtc = modified.toUtc();
        final modifiedSec = DateTime.utc(
          modUtc.year,
          modUtc.month,
          modUtc.day,
          modUtc.hour,
          modUtc.minute,
          modUtc.second,
        );
        if (modifiedSec.isBefore(since)) {
          request.response.statusCode = HttpStatus.notModified;
          request.response.headers.set('Last-Modified', HttpDate.format(modified));
          await request.response.close();
          return;
        }
      }
      final ext = rel.contains('.') ? rel.substring(rel.lastIndexOf('.')) : '';
      request.response.headers.contentType =
          ContentType.parse(_mime[ext] ?? 'application/octet-stream');
      request.response.headers.set('Last-Modified', HttpDate.format(modified));
      request.response.headers.set('Cache-Control', 'no-cache');
      await request.response.addStream(file.openRead());
      await request.response.close();
    } catch (e) {
      await _error(request, e);
    }
  }

  Future<void> _listIndex(HttpRequest request) async {
    final files = root
        .listSync(recursive: true)
        .whereType<File>()
        .map((f) => f.path.substring(root.path.length + 1))
        .toList()
      ..sort();
    final buf = StringBuffer('<h1>meituan patch/</h1><ul>');
    for (final f in files) {
      buf.write('<li><a href="/patch/$f">/patch/$f</a></li>');
    }
    buf.write('</ul>');
    request.response.headers.contentType = ContentType.html;
    request.response.write(buf.toString());
    await request.response.close();
  }

  Future<void> _notFound(HttpRequest request) async {
    request.response.statusCode = HttpStatus.notFound;
    await request.response.close();
  }

  Future<void> _error(HttpRequest request, Object error) async {
    try {
      request.response.statusCode = HttpStatus.internalServerError;
      request.response.write('$error');
      await request.response.close();
    } catch (_) {}
  }
}
