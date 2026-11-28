// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/viewmodels/simple_vm.dart 自动生成
// 重新生成：dart run build_runner build

import { AppNavigator } from '../base/app_navigator.js';
import { ChangeNotifier } from '../../flutter.js';

// 模型 SimpleVm
export class SimpleVm extends ChangeNotifier {
  constructor(args) {
    super(args);
    this.title = "功能说明";
    this.subtitle = "";
    this.body = "";
    this.cta = "返回首页";
  }
  open(t, s, b, c) {
    this.show(t, s, b, c);
    AppNavigator.openPage("/simple");
  }
  show(t, s, b, c) {
    this.title = t;
    this.subtitle = s;
    this.body = b;
    this.cta = ((c === "") ? "返回首页" : c);
    this.notifyListeners();
  }
}

// 模型 SimpleStore
export class SimpleStore {
  constructor() {
  }
  // 命名构造 SimpleStore._
  static _(args) {
    const __o = new SimpleStore(args);
    return __o;
  }
}
SimpleStore.vm = new SimpleVm();

