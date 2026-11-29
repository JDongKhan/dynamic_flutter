// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/viewmodels/permission_settings_vm.dart 自动生成
// 重新生成：dart run build_runner build

import { AppNavigator } from '../base/app_navigator.js';
import { ChangeNotifier } from '../../flutter.js';

// 模型 PermissionSettingsVm
export class PermissionSettingsVm extends ChangeNotifier {
  constructor(args) {
    super(args);
    this.items = [new Map([["emoji", "📷"], ["title", "相机"], ["desc", "扫码、拍摄头像与评价图片"], ["enabled", true]]), new Map([["emoji", "📍"], ["title", "位置信息"], ["desc", "推荐附近商家与配送范围"], ["enabled", true]]), new Map([["emoji", "🔔"], ["title", "通知"], ["desc", "订单状态与优惠提醒"], ["enabled", false]]), new Map([["emoji", "🎤"], ["title", "麦克风"], ["desc", "语音搜索与客服语音"], ["enabled", false]]), new Map([["emoji", "🖼️"], ["title", "相册"], ["desc", "上传头像与评价图片"], ["enabled", false]])];
  }
  toggle(index) {
    const item = this.items[index];
    const next = (__idx(item, "enabled") !== true);
    __idxSet(item, "enabled", next);
    this.notifyListeners();
    const title = "" + __nn(__idx(item, "title"));
    const action = (next ? "已开启" : "已关闭");
    AppNavigator.toast(action + title + "权限");
  }
}

