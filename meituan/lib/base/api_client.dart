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

  /// 宿主注入：把「一条购物车商品行」拼成 JSON 结构的实现（`main()` 里给）。
  ///
  /// 为什么不直接在 JS 侧写字面量：Dart 的 `{}` 在 JS 产物里是原生 `Map`，
  /// 而购物车数据（`assets/api/cart.json`）解析出来是普通对象，两种承载混在
  /// 同一数组里会让页面里「原样下标」的读取取不到值。交给宿主构造、经桥回填，
  /// JS 侧拿到的就与 cart.json 的行同一种普通对象。
  static Object? Function(String image, String name, String desc, num price)?
  cartLineBuilder;

  /// 构造一条购物车行（宿主执行，返回普通对象）。
  @HostInjected()
  static Future<Object?> buildCartLine(
    String image,
    String name,
    String desc,
    num price,
  ) async {
    final b = cartLineBuilder;
    if (b == null) return null;
    return b(image, name, desc, price);
  }
}
