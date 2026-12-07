// ===== Navigation 能力：页面级命名路由的宿主通道 =====
//
// 纯宿主侧能力（无组件映射）：`Navigator.pushNamed` / `pop` 在 JS 侧只发起
// 请求，路由栈与页面构造都在宿主（见 navigation_bridge.dart）。
// JS 片段随 patch/flutter.js 发布（生成器 navigator_js.dart）。
import '../js_ui_library.dart';
import 'navigation_bridge.dart';

class NavigationLibrary extends JsUiLibrary {
  const NavigationLibrary();

  @override
  String get id => 'navigation';

  @override
  void ensureChannels() => ensureNavigationChannels();
}
