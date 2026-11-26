/// 模拟接口的本地读取实现（**宿主专用**）。
///
/// 数据放在 `assets/api/**`，由宿主用 `rootBundle` 读取并解析，**不需要启动
/// 本地服务**。本文件只在宿主 import，不进入页面 / JS 依赖图。
library;

import 'dart:convert';

import 'package:flutter/foundation.dart';
import 'package:flutter/services.dart';

/// 读取并解析一个 asset JSON；失败（文件不存在 / 解析失败）返回 null。
Future<Object?> loadAssetJson(String path) async {
  try {
    final text = await rootBundle.loadString(path);
    return jsonDecode(text);
  } catch (e) {
    debugPrint('[api] 读取 $path 失败：$e');
    return null;
  }
}
