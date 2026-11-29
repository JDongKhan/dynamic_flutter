/// 补丁包地址：所有 JsUiWidget 都从这里取。
///
/// debug 由本地服务分发（`meituan/server_main.dart` 暴露 `meituan/patch/`），
/// release 走 `docs/blog/` 的 GitHub 直链（见 dev_server.dart）。
/// 只允许宿主侧文件引用；页面（会参与翻译）不要 import 本文件。
library;

import 'package:dynamic_flutter/dynamic_flutter.dart' show RemotePatchPolicy;
import 'package:flutter/foundation.dart';

import 'dev_server.dart';

/// 补丁加载策略（所有 `JsUiWidget` 统一传这个，别各写一套）：
/// - debug 走 [RemotePatchPolicy.fresh]：每次进页面都等网络拿最新包，
///   改完补丁重启即可看到，方便开发；
/// - release 走 [RemotePatchPolicy.autoRefresh]：先用本地旧包秒开，后台下到
///   新包后弹框询问（见 `confirmPatchUpdate`）——「立即刷新」才换，「稍后」
///   留到下次启动；更新失败 / 断网只影响「更新」本身，页面照旧能进。
///   首次安装本地无缓存，页面内显示加载中，等一次下载即可。
RemotePatchPolicy get patchPolicy =>
    kReleaseMode ? RemotePatchPolicy.autoRefresh : RemotePatchPolicy.fresh;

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
