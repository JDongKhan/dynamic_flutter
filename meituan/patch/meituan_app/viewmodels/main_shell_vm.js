// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/viewmodels/main_shell_vm.dart 自动生成
// 重新生成：dart run build_runner build

import { MpRoutes } from '../base/app_navigator.js';
import { ChangeNotifier } from '../../flutter.js';

// 模型 MainShellVm
export class MainShellVm extends ChangeNotifier {
  constructor(args) {
    super(args);
    this.built = [false, false, false, false, false];
  }
  indexOf(route) {
    const i = MainShellVm.tabs.indexOf(route);
    return ((i < 0) ? 0 : i);
  }
  markBuilt(index) {
    this.built[index] = true;
  }
}
MainShellVm.tabs = [MpRoutes.home, MpRoutes.video, MpRoutes.message, MpRoutes.cart, MpRoutes.mine];

