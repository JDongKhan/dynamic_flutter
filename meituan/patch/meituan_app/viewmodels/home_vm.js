// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/viewmodels/home_vm.dart 自动生成
// 重新生成：dart run build_runner build

import { MpApi } from '../base/api_client.js';
import { AppNavigator } from '../base/app_navigator.js';
import { ChangeNotifier } from '../../flutter.js';

// 模型 HomeVm
export class HomeVm extends ChangeNotifier {
  constructor(args) {
    super(args);
    this.address = null;
    this.cats = null;
    this.floors = null;
    this.feed = null;
    this.failed = false;
    this.addressIndex = 0;
    this.filter = 0;
  }
  get ready() {
    return ((((__nn(this.address) != null) && (__nn(this.cats) != null)) && (__nn(this.floors) != null)) && (__nn(this.feed) != null));
  }
  get addresses() {
    return this.address["addresses"];
  }
  get catItems() {
    return this.cats["items"];
  }
  get catPageSize() {
    return this.cats["pageSize"];
  }
  get floorItems() {
    return this.floors["floors"];
  }
  get filterLabels() {
    return this.feed["filters"];
  }
  get addressName() {
    return "" + this.addresses[this.addressIndex]["name"];
  }
  async load() {
    const a = await MpApi.get("assets/api/home/address.json");
    const c = await MpApi.get("assets/api/home/cats.json");
    const f = await MpApi.get("assets/api/home/floors.json");
    const fd = await MpApi.get("assets/api/home/feed.json");
    this.address = a;
    this.cats = c;
    this.floors = f;
    this.feed = fd;
    this.failed = ((((__nn(a) == null) || (__nn(c) == null)) || (__nn(f) == null)) || (__nn(fd) == null));
    this.addressIndex = 0;
    this.filter = 0;
    this.notifyListeners();
  }
  selectFilter(index) {
    this.filter = index;
    this.notifyListeners();
  }
  get feedItems() {
    const out = [];
    const items = this.feed["items"];
    for (let i = 0; (i < items.length); (i++)) {
      out.add(items[i]);
    }
    if ((this.filter === 1)) {
      for (let i = 0; (i < out.length); (i++)) {
        for (let j = (i + 1); (j < out.length); (j++)) {
          if ((out[j]["distanceKm"] < out[i]["distanceKm"])) {
            const tmp = out[i];
            out[i] = out[j];
            out[j] = tmp;
          }
        }
      }
    } else {
      if ((this.filter === 2)) {
        for (let i = 0; (i < out.length); (i++)) {
          for (let j = (i + 1); (j < out.length); (j++)) {
            if ((out[j]["sales"] > out[i]["sales"])) {
              const tmp = out[i];
              out[i] = out[j];
              out[j] = tmp;
            }
          }
        }
      }
    }
    return out;
  }
  async openAddressSheet() {
    const picked = await AppNavigator.openAddressSheet(this.addresses, this.addressIndex);
    if ((__nn(picked) == null)) {
      return;
    }
    this.addressIndex = picked;
    this.notifyListeners();
  }
  async scan() {
    const code = await AppNavigator.scanQrCode();
    if ((__nn(code) == null)) {
      return;
    }
    await AppNavigator.toast("扫码结果：" + code);
  }
}

