/// 原生页面注册表（宿主专用，不参与翻译）。
///
/// 新增页面：写页面文件 → 在这里 `registerNativePage('key', ...)` 注册一次 →
/// 在 `assets/api/route_mode.json` 里给路由填上同一个 `native` 键。
/// 路由分发（`app_routes.dart`）与主壳 tab（`mp_tab_host_impl.dart`）都不用再改。
library;

import 'package:flutter/widgets.dart';

/// 页面工厂：入参是路由上的 query（`/travel?tab=1` → `{'tab': '1'}`）。
typedef NativePageBuilder = Widget Function(Map<String, String> query);

final Map<String, NativePageBuilder> _builders = <String, NativePageBuilder>{};

/// 注册（同 key 重复注册以后者为准，便于覆盖实现）。
void registerNativePage(String key, NativePageBuilder builder) {
  if (key.isEmpty) return;
  _builders[key] = builder;
}

/// 未注册返回 null，由分发逻辑给出可读的错误页。
Widget? buildNativePage(String key, Map<String, String> query) {
  if (key.isEmpty) return null;
  final NativePageBuilder? builder = _builders[key];
  if (builder == null) return null;
  return builder(query);
}

bool hasNativePage(String key) => _builders.containsKey(key);

/// 已注册的全部 key（启动自检 / 配置校验用）。
List<String> get registeredNativePageKeys => _builders.keys.toList();

/// 取 query 里的整数参数（缺失或非法回退 fallback）。
int intQuery(Map<String, String> query, String key, int fallback) {
  final String? raw = query[key];
  if (raw == null || raw.isEmpty) return fallback;
  return int.tryParse(raw) ?? fallback;
}

/// 取 query 里的字符串参数。
String stringQuery(Map<String, String> query, String key, [String fallback = '']) {
  final String? raw = query[key];
  return (raw == null || raw.isEmpty) ? fallback : raw;
}
