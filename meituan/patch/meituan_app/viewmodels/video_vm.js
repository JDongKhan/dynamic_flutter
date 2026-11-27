// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/viewmodels/video_vm.dart 自动生成
// 重新生成：dart run build_runner build

import { MpApi } from '../base/api_client.js';
import { ChangeNotifier } from '../../flutter.js';

// 模型 VideoVm
export class VideoVm extends ChangeNotifier {
  constructor(args) {
    super(args);
    this.data = null;
    this.failed = false;
    this.tab = 0;
  }
  get ready() {
    return (__nn(this.data) != null);
  }
  get items() {
    return this.data["items"];
  }
  get tabs() {
    return this.data["tabs"];
  }
  async load() {
    const feed = await MpApi.get("assets/api/video/feed.json");
    this.data = feed;
    this.failed = (__nn(feed) == null);
    this.tab = ((__nn(feed) == null) ? 0 : feed["activeTab"]);
    this.notifyListeners();
  }
  selectTab(index) {
    this.tab = index;
    this.notifyListeners();
  }
}

