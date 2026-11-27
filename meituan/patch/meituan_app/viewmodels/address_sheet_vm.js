// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/viewmodels/address_sheet_vm.dart 自动生成
// 重新生成：dart run build_runner build

import { AppNavigator } from '../base/app_navigator.js';
import { ChangeNotifier } from '../../flutter.js';

// 模型 AddressSheetVm
export class AddressSheetVm extends ChangeNotifier {
  constructor(args) {
    super(args);
    this.__applyProps(args);
    const addresses = args.addresses;
    const selected = args.selected !== undefined ? args.selected : 0;
    this.selectedIndex = 0;
    this.selectedIndex = selected;
  }
  __applyProps(args) {
    this.addresses = (args && args.addresses !== undefined) ? args.addresses : null;
  }
  pick(index) {
    this.select(index);
    AppNavigator.closeAddressSheet(index);
  }
  select(index) {
    this.selectedIndex = index;
    this.notifyListeners();
  }
}

