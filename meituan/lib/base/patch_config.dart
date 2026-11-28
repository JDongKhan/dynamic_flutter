/// 补丁包地址：所有 JsUiWidget 都从这里取。
///
/// debug 由本地服务分发（`meituan/server_main.dart` 暴露 `meituan/patch/`），
/// release 走 `docs/blog/` 的 GitHub 直链（见 dev_server.dart）。
/// 只允许宿主侧文件引用；页面（会参与翻译）不要 import 本文件。
library;

import 'dev_server.dart';

/// 本 App 的补丁模块目录名（= 宿主 pubspec 的 `name`）。
///
/// 生成器把本项目产物镜像到 `patch/<patchModule>/`（`patchModule` 下的
/// `pages/` / `base/` / `viewmodels/` …），归档为 `patch/<patchModule>.zip`；
/// 多个 module 的产物按目录合并时互不覆盖。
const String patchModule = 'meituan_app';

/// 本地补丁 zip（由 meituan/server_main.dart 暴露 meituan/patch/）。
String get patchZipUrl => patchZipSourceUrl;

/// 拼接单个组件的补丁 URL：
///   `<zip>?component=HomePage&entry=meituan_app/pages/home_page.js`
///
/// [entry] 传相对产物根（模块目录内）的路径，如 `pages/home_page.js`；这里统一
/// 拼上 [patchModule] 前缀，调用方不需要关心目录规则。
String patchUrl(String component, [String? entry]) {
  final q = StringBuffer('component=$component');
  if (entry != null) {
    q.write('&entry=${Uri.encodeComponent('$patchModule/$entry')}');
  }
  return '$patchZipUrl?$q';
}
