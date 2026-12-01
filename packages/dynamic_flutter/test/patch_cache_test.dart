import 'dart:io';

import 'package:dynamic_flutter/dynamic_flutter.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:path_provider_platform_interface/path_provider_platform_interface.dart';

/// 用临时目录冒充 `<document>`，验证补丁缓存的统计与清空真的作用在文件系统上。
class _FakePathProvider extends PathProviderPlatform {
  _FakePathProvider(this.root);

  final String root;

  @override
  Future<String?> getApplicationDocumentsPath() async => root;
}

void main() {
  late Directory tmp;

  setUp(() {
    tmp = Directory.systemTemp.createTempSync('df_patch_cache_');
    PathProviderPlatform.instance = _FakePathProvider(tmp.path);
  });

  tearDown(() {
    if (tmp.existsSync()) tmp.deleteSync(recursive: true);
  });

  test('jsPatchCacheBytes 统计 <document>/dynamic_flutter 的字节数', () async {
    final base = Directory('${tmp.path}/dynamic_flutter');
    final a = Directory('${base.path}/hashA')..createSync(recursive: true);
    final b = Directory('${base.path}/hashB')..createSync(recursive: true);
    File('${a.path}/manifest.json').writeAsStringSync('x' * 1000);
    File('${b.path}/_last_modified.txt').writeAsStringSync('y' * 24);

    expect(await jsPatchCacheBytes(), 1024);

    // 目录外（同级）的文件不计入。
    File('${tmp.path}/outside.bin').writeAsStringSync('z' * 4096);
    expect(await jsPatchCacheBytes(), 1024);
  });

  test('无缓存时 jsPatchCacheBytes 为 0', () async {
    expect(await jsPatchCacheBytes(), 0);
  });

  test('jsClearPatchCache 删除整棵缓存目录，清完统计归零', () async {
    final base = Directory('${tmp.path}/dynamic_flutter');
    final a = Directory('${base.path}/hashA/pages')..createSync(recursive: true);
    File('${a.path}/home_page.js').writeAsStringSync('x' * 512);
    File('${base.path}/hashA.old/manifest.json')
      ..createSync(recursive: true)
      ..writeAsStringSync('y' * 128);

    expect(await jsPatchCacheBytes(), 640);

    await jsClearPatchCache();

    expect(base.existsSync(), isFalse, reason: '缓存根目录应被整棵删除');
    expect(await jsPatchCacheBytes(), 0);
    // 清理只动缓存目录，不能波及 document 下的其它数据。
    expect(tmp.existsSync(), isTrue);
  });

  test('同一补丁根内容被替换后，force 激活会丢弃旧资源缓存', () async {
    final root = Directory('${tmp.path}/patch')..createSync();
    final feed = File('${root.path}/assets/api/home/feed.json')
      ..createSync(recursive: true)
      ..writeAsStringSync('{"n":1}');

    JsAssets.activate(root.path, force: true);
    expect(
      await JsAssets.bundle.loadString('assets/api/home/feed.json'),
      '{"n":1}',
    );

    // 补丁更新：同一 URL 解压到同一个根，磁盘内容被原地替换。
    feed.writeAsStringSync('{"n":2}');
    // 普通激活复用 bundle 实例，CachingAssetBundle 仍返回旧文本（复现旧行为）。
    JsAssets.activate(root.path);
    expect(
      await JsAssets.bundle.loadString('assets/api/home/feed.json'),
      '{"n":1}',
    );

    // force 激活重建实例，缓存失效，读到新内容（修复后的行为）。
    JsAssets.activate(root.path, force: true);
    expect(
      await JsAssets.bundle.loadString('assets/api/home/feed.json'),
      '{"n":2}',
    );
    JsAssets.reset();
  });
}
