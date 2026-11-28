/// 补丁分发基址（只服务 JS 产物与路由配置，页面数据走 assets）。
///
/// debug：本地 `meituan/server_main.dart` 暴露 `meituan/patch/`（端口 8766）；
/// release：GitHub Pages 上的 `docs/blog/`（和 example 同一个站点，打包脚本把
/// 补丁 zip 与 route_config.json 发到这里），所以下载安装包后也能拉到最新 JS，
/// 而不是指向 127.0.0.1。
///
/// 只允许宿主侧文件引用；页面（会参与翻译）不要 import 本文件。
library;

import 'package:flutter/foundation.dart';

/// 本地开发服务（补丁目录映射在 `/patch/`）。
const String localPatchBaseUrl = 'http://127.0.0.1:8766';

/// 线上补丁基址：GitHub Pages（仓库 docs/ 目录发布），与 example 一致。
const String remotePatchBaseUrl =
    'https://jdongkhan.github.io/dynamic_flutter/blog';

/// 当前该用的补丁基址。
String get patchBaseUrl => kReleaseMode ? remotePatchBaseUrl : localPatchBaseUrl;

/// 补丁 zip 地址（debug 走 `/patch/<name>.zip`，release 直接取文档目录里的同名文件）。
String get patchZipSourceUrl => kReleaseMode
    ? '$remotePatchBaseUrl/meituan_app.zip'
    : '$localPatchBaseUrl/patch/meituan_app.zip';

/// 路由配置地址：debug 读本地 patch 目录，release 读文档目录里的 route_config.json。
String get routeConfigUrl => kReleaseMode
    ? '$remotePatchBaseUrl/route_config.json'
    : '$localPatchBaseUrl/patch/route_config.json';
