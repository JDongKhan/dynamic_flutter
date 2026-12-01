// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/viewmodels/collection_vm.dart 自动生成
// 重新生成：dart run build_runner build

import { MpApi } from '../base/api_client.js';
import { ChangeNotifier } from '../../flutter.js';

export const collectionSources = new Map([["shows", "assets/api/movie/shows.json"], ["favorites", "assets/api/travel/favorites.json"], ["assistant", "assets/api/travel/assistant.json"], ["nearby", "assets/api/leisure/nearby.json"], ["category", "assets/api/market/category.json"], ["guarantee", "assets/api/market/guarantee.json"], ["birthday", "assets/api/flash/birthday.json"], ["home", "assets/api/flash/home.json"]]);

// 模型 CollectionVm
export class CollectionVm extends ChangeNotifier {
  constructor(args) {
    super(args);
    this.cat = "";
    this.doc = null;
    this.loading = false;
    this.failed = false;
  }
  get title() {
    return ((__nn(this.doc) == null) ? "分类" : "" + this.doc["title"]);
  }
  get subtitle() {
    return ((__nn(this.doc) == null) ? "" : "" + this.doc["subtitle"]);
  }
  get hero() {
    return ((__nn(this.doc) == null) ? "" : "" + this.doc["hero"]);
  }
  get sections() {
    return ((__nn(this.doc) == null) ? null : this.doc["sections"]);
  }
  get notes() {
    return ((__nn(this.doc) == null) ? null : this.doc["notes"]);
  }
  async load(key) {
    if (((key === this.cat) && (__nn(this.doc) != null))) {
      return;
    }
    this.cat = key;
    this.loading = true;
    this.failed = false;
    this.doc = null;
    this.notifyListeners();
    const sources = collectionSources;
    const path = __nn(__idx(sources, key));
    const data = ((__nn(path) == null) ? null : await MpApi.get(path));
    this.doc = data;
    this.failed = (__nn(data) == null);
    this.loading = false;
    this.notifyListeners();
  }
}

// 模型 CollectionStore
export class CollectionStore {
  constructor() {
  }
  // 命名构造 CollectionStore._
  static _(args) {
    const __o = new CollectionStore(args);
    return __o;
  }
}
CollectionStore.vm = new CollectionVm();

