// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/viewmodels/about_vm.dart 自动生成
// 重新生成：dart run build_runner build

import { AppNavigator } from '../base/app_navigator.js';
import { ChangeNotifier } from '../../flutter.js';

// 模型 AboutVm
export class AboutVm extends ChangeNotifier {
  constructor(args) {
    super(args);
    this.version = "读取中...";
    this.failed = false;
  }
  async load() {
    try {
      const raw = await AppNavigator.appVersion();
      const formatted = this._format(raw);
      if (formatted.isEmpty) {
        this.version = "未知";
        this.failed = true;
      } else {
        this.version = formatted;
        this.failed = false;
      }
    } catch (__e) {
      const e = __e;
      this.version = "未知";
      this.failed = true;
    }
    this.notifyListeners();
  }
  _format(raw) {
    if (raw.isEmpty) {
      return "";
    }
    const parts = raw.split("+");
    if ((parts.length !== 2)) {
      return raw;
    }
    const name = parts[0];
    const build = parts[1];
    if ((name.isEmpty || build.isEmpty)) {
      return raw;
    }
    return name + " (" + build + ")";
  }
}

