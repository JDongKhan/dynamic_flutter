/// 视频页 VM：视频流数据（`assets/api/video/feed.json`）+ 顶部频道选中项。
library;

import 'package:flutter/foundation.dart';

import '../base/api_client.dart';

class VideoVm extends ChangeNotifier {
  dynamic data;
  bool failed = false;

  /// 顶部频道下标（`tabs` 的选中项）。
  int tab = 0;

  bool get ready => data != null;

  dynamic get items => data['items'];
  dynamic get tabs => data['tabs'];

  Future<void> load() async {
    final dynamic feed = await MpApi.get('assets/api/video/feed.json');
    data = feed;
    failed = feed == null;
    tab = feed == null ? 0 : feed['activeTab'];
    notifyListeners();
  }

  void selectTab(int index) {
    tab = index;
    notifyListeners();
  }
}
