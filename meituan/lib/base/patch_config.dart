/// 补丁包地址：所有 JsUiWidget 都从这里取。
///
/// 补丁仍由本地服务分发（`meituan/server_main.dart` 暴露 `meituan/patch/`）。
/// 只允许宿主侧文件引用；页面（会参与翻译）不要 import 本文件。
library;

import 'dev_server.dart';

/// 本地补丁 zip（由 meituan/server_main.dart 暴露 meituan/patch/）。
String get patchZipUrl => '$devServerBaseUrl/patch/patch.zip';

/// 拼接单个组件的补丁 URL：
///   `<zip>?component=HomePage&entry=pages/home_page.js`
String patchUrl(String component, [String? entry]) {
  final q = StringBuffer('component=$component');
  if (entry != null) q.write('&entry=${Uri.encodeComponent(entry)}');
  return '$patchZipUrl?$q';
}
