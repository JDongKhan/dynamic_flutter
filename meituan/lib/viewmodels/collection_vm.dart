/// 通用分类页 VM：给「有入口、没有真页面」的二级分类提供统一渲染数据。
///
/// 一个分类 = 一个 key = 一份 `assets/api/<场景>/<key>.json`，结构固定：
/// ```
/// {
///   "title": "演出",
///   "subtitle": "音乐会 · 话剧 · 亲子剧场",
///   "hero": "assets/xxx.jpg",
///   "sections": [{"title": "本周热演", "items": [{"image","title","desc","price","origin","tag","action"}]}],
///   "notes": ["说明 1", "说明 2"]
/// }
/// ```
/// 加分类只加一行 [collectionSources] + 一份 JSON，页面不动。
///
/// 写法约束：JSON 先整体存在 `doc` 里，字段用 `doc == null ? … : doc['x']`
/// 取值（与 travel / home 等 VM 一致），不要在 `load()` 里做 `as` / `is` 判断，
/// 否则翻译器会在 JS 产物里丢掉这些分支。
library;

import 'package:flutter/foundation.dart';

import '../base/api_client.dart';

/// 分类 key → 数据文件（唯一映射表）。
const Map<String, String> collectionSources = {
  'shows': 'assets/api/movie/shows.json',
  'favorites': 'assets/api/travel/favorites.json',
  'assistant': 'assets/api/travel/assistant.json',
  'nearby': 'assets/api/leisure/nearby.json',
  'category': 'assets/api/market/category.json',
  'guarantee': 'assets/api/market/guarantee.json',
  'birthday': 'assets/api/flash/birthday.json',
  'home': 'assets/api/flash/home.json',
};

class CollectionVm extends ChangeNotifier {
  /// 当前分类 key。
  String cat = '';

  /// 原始 JSON。
  dynamic doc;

  bool loading = false;

  /// 读取失败（文件缺失 / 解析失败）——页面必须显式提示，不静默降级。
  bool failed = false;

  String get title => doc == null ? '分类' : '${doc['title']}';

  String get subtitle => doc == null ? '' : '${doc['subtitle']}';

  String get hero => doc == null ? '' : '${doc['hero']}';

  dynamic get sections => doc == null ? null : doc['sections'];

  dynamic get notes => doc == null ? null : doc['notes'];

  Future<void> load(String key) async {
    if (key == cat && doc != null) return;
    cat = key;
    loading = true;
    failed = false;
    doc = null;
    notifyListeners();

    // 显式标注接收者类型：翻 `Map` 下标时才走 `__idx(m, k)`（原生 Map 用 get）。
    final Map<String, String> sources = collectionSources;
    final String? path = sources[key];
    // 三目里带 await（翻译器支持：await 是表达式，三目分支同形直译）。
    final dynamic data = path == null ? null : await MpApi.get(path);
    doc = data;
    failed = data == null;
    loading = false;
    notifyListeners();
  }
}

class CollectionStore {
  const CollectionStore._();

  static final CollectionVm vm = CollectionVm();
}
