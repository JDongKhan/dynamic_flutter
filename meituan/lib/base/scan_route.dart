/// 扫码入口（**宿主专用**）：打开原生扫码页并回传结果。
///
/// 页面不要 import 本文件，只通过 `AppNavigator.scanQrCode()`。
library;

import 'package:dynamic_flutter/dynamic_flutter.dart';
import 'package:flutter/material.dart';

import '../pages/scan_page.dart';

Future<String?> openScannerRoute() async {
  final ctx = JsRuntimeManager.navigatorKey?.currentContext;
  if (ctx == null) return null;
  return Navigator.of(ctx).push<String>(
    MaterialPageRoute<String>(builder: (_) => const ScanPage()),
  );
}
