/// 美团 JS 页面的统一宿主入口（宿主侧，不参与翻译）。
///
/// 所有 JS 页面都通过本组件创建：补丁策略、更新确认、调试角标与加载态只在
/// 这里配置一次，各路由不再逐个传 `JsUiWidget` 的公共参数。
library;

import 'package:dynamic_flutter/dynamic_flutter.dart';
import 'package:flutter/material.dart';

import 'patch_config.dart';

class MpJsUiWidget extends JsUiWidget {
  MpJsUiWidget({
    super.key,
    required super.jsAsset,
    super.params = const {},
    super.showBuildTime = true,
  }) : super(
          patchPolicy: patchPolicy,
          confirmPatchUpdate: true,
          loadingBuilder: _buildLoading,
        );
}

/// 补丁 zip 从 GitHub Pages 下载，转圈下方提示网络需可达。
Widget _buildLoading(BuildContext context) {
  return const Material(
    color: Colors.white,
    child: Center(
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          CircularProgressIndicator(),
          SizedBox(height: 16),
          Padding(
            padding: EdgeInsets.symmetric(horizontal: 24),
            child: Text(
              '请保证您的网络能正常访问 GitHub',
              textAlign: TextAlign.center,
              style: TextStyle(fontSize: 13, color: Color(0xFF666666)),
            ),
          ),
        ],
      ),
    ),
  );
}
