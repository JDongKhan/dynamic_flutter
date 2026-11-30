/// 收货地址弹层的路由实现（**宿主专用**）。
///
/// 用 [DialogRoute] 打开，内容是一个独立的 [JsUiWidget]（`AddressSheet`）——
/// 弹层 UI 由 JS 渲染，原生与 JS 页面共用同一套交互。
/// 页面不要 import 本文件（含补丁地址），只通过 `AppNavigator.openAddressSheet`。
library;

import 'package:dynamic_flutter/dynamic_flutter.dart';
import 'package:flutter/material.dart';

import 'patch_config.dart';

/// 打开地址选择弹层；返回选中下标，取消 / 关闭返回 null。
Future<int?> openAddressSheetRoute(dynamic addresses, int selected) async {
  final ctx = JsRuntimeManager.navigatorKey?.currentContext;
  if (ctx == null) return null;
  final result = await Navigator.of(ctx).push<int>(
    DialogRoute<int>(
      context: ctx,
      barrierDismissible: true,
      // 弹层自身用 SafeArea 处理内容留白；路由层不能再套 SafeArea，
      // 否则弹层底部会被抬到安全区上沿，露出遮罩下的一条页面底色。
      useSafeArea: false,
      barrierColor: const Color(0x66000000),
      builder: (routeCtx) => Dialog(
        backgroundColor: Colors.transparent,
        elevation: 0,
        insetPadding: EdgeInsets.zero,
        alignment: Alignment.bottomCenter,
        child: JsUiWidget(
          jsAsset: patchUrl('AddressSheet', 'pages/address_sheet.js'),
          params: {'addresses': addresses, 'selected': selected},
          patchPolicy: patchPolicy,
          confirmPatchUpdate: true,
        ),
      ),
    ),
  );
  if (result == null || result < 0) return null;
  return result;
}
