/// 关于我们 VM：从宿主读取 App 版本号并格式化为 `1.0.0 (12)`。
library;

import 'package:flutter/foundation.dart';

import '../base/app_navigator.dart';

class AboutVm extends ChangeNotifier {
  /// 展示用版本号；读取中 / 失败时各有独立文案。
  String version = '读取中...';

  /// 读取失败标记：界面据此显示「未知」与失败说明，不静默吞掉。
  bool failed = false;

  Future<void> load() async {
    try {
      final String raw = await AppNavigator.appVersion();
      final String formatted = _format(raw);
      if (formatted.isEmpty) {
        version = '未知';
        failed = true;
      } else {
        version = formatted;
        failed = false;
      }
    } catch (e) {
      version = '未知';
      failed = true;
    }
    notifyListeners();
  }

  /// `1.0.0+12` → `1.0.0 (12)`；格式不符时原样返回。
  String _format(String raw) {
    if (raw.isEmpty) return '';
    final List<String> parts = raw.split('+');
    if (parts.length != 2) return raw;
    final String name = parts[0];
    final String build = parts[1];
    if (name.isEmpty || build.isEmpty) return raw;
    return '$name ($build)';
  }
}
