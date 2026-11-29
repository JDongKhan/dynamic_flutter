/// 权限设置 VM：相机 / 位置 / 通知 / 麦克风等开关（仅本地状态）。
library;

import 'package:flutter/foundation.dart';

import '../base/app_navigator.dart';

class PermissionSettingsVm extends ChangeNotifier {
  /// 权限项：标题 / 说明 / 本地开关状态。
  final List<Map<String, dynamic>> items = [
    {
      'emoji': '📷',
      'title': '相机',
      'desc': '扫码、拍摄头像与评价图片',
      'enabled': true,
    },
    {
      'emoji': '📍',
      'title': '位置信息',
      'desc': '推荐附近商家与配送范围',
      'enabled': true,
    },
    {
      'emoji': '🔔',
      'title': '通知',
      'desc': '订单状态与优惠提醒',
      'enabled': false,
    },
    {
      'emoji': '🎤',
      'title': '麦克风',
      'desc': '语音搜索与客服语音',
      'enabled': false,
    },
    {
      'emoji': '🖼️',
      'title': '相册',
      'desc': '上传头像与评价图片',
      'enabled': false,
    },
  ];

  /// 切换某一项：先落本地状态并刷新，再给出轻提示。
  void toggle(int index) {
    final Map<String, dynamic> item = items[index];
    final bool next = item['enabled'] != true;
    item['enabled'] = next;
    notifyListeners();
    final String title = '${item['title']}';
    final String action = next ? '已开启' : '已关闭';
    AppNavigator.toast('$action$title权限');
  }
}
