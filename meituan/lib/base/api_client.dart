/// 模拟接口的数据通道（原生与 JS 共用）。
///
/// JS 侧没有文件系统 / `rootBundle` / `dart:convert`，所以取数统一经宿主执行：
/// 真实读取在 `base/api_asset.dart`（`assets/api/**`，含 `rootBundle`，**不进入
/// JS 依赖图**），由 `main()` 注入到 [MpApi.fetcher]；本方法返回已解析的 JSON
/// 结构，桥用 `jsonEncode` 回填给 JS。
///
/// 与 [AppNavigator] 同一套路：本文件保持零平台依赖，页面可以安全 import。
library;

import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';

class MpApi {
  const MpApi._();

  /// 宿主注入的真实实现（`main()` 里指向 `api_http.dart` 的 `httpGetJson`）。
  static Future<Object?> Function(String path)? fetcher;

  /// GET 一个 mock 接口（如 `/api/home`），返回已解析的 JSON 结构。
  ///
  /// 失败返回 null；调用方必须显式呈现错误态，不得静默降级。
  @HostInjected()
  static Future<Object?> get(String path) async {
    final f = fetcher;
    if (f == null) return null;
    return await f(path);
  }
}
