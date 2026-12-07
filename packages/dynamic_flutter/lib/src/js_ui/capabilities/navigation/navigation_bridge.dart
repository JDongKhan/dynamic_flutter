// ===== Navigator 页面级命名路由：JS → 宿主的桥 =====
//
// 与 builders/core_js_builder/js/flutter/navigator_js.dart **对称**（该片段随
// patch/flutter.js 发布）：JS 侧的 `Navigator.pushNamed` / `pop` / `maybePop`
// 不在 JS 内闭环——路由栈在宿主，由 Dart 的真实 NavigatorState 执行。
//
// 通道（JS 只发起、宿主只应答）：
//   - `jsuiPagePushNamed`：`[{name, arguments, anchor}]` → 宿主
//     `Navigator.of(ctx).pushNamed(...)`；返回的 Future 由 registerHostMethod
//     回填 JS 的 Promise（目标路由 pop 后以结果结算，与 Dart 语义一致）。
//   - `jsuiPagePop`：`[{anchor, result, maybe}]` → 宿主 `pop` / `maybePop`
//     当前路由；返回 bool（路由栈无可返回页面时为 false）。
//
// `anchor` 是 JS BuildContext 代理上的宿主结点 id：宿主据此取真实 BuildContext
// （与 DialogLibrary 的弹层锚点同一套约定），取不到时退回
// `JsRuntimeManager.navigatorKey.currentContext`。
//
// 弹层面板（showDialog 系列）在 JS 侧已优先由 Panel.pop 处理，不会走到本通道。
import 'package:flutter/widgets.dart';

import '../../../services/js_runtime_manager.dart';
import '../../../utils/dynamic_flutter_log.dart';
import '../build_context/build_context_bridge.dart';

bool _channelsReady = false;

/// 幂等登记页面路由通道（由 NavigationLibrary.ensureChannels 调用）。
void ensureNavigationChannels() {
  if (_channelsReady) return;
  _channelsReady = true;
  JsRuntimeManager.registerHostMethod('jsuiPagePushNamed', _onPushNamed);
  JsRuntimeManager.registerHostMethod('jsuiPagePop', _onPop);
}

/// `jsuiPagePushNamed`：按 JS 请求的命名路由推入宿主页面。
///
/// 与弹层一样先让出当前栈：本处理器由 `_app_host_.invoke` 在 JS 求值期内同步
/// 调用，而路由入栈/失败回填都可能再次 evaluate 回 JS，求值期内重入引擎不安全。
Future<Object?> _onPushNamed(Map payload) async {
  await Future<void>.value();
  final name = payload['name']?.toString() ?? '';
  if (name.isEmpty) {
    // 不静默：没有路由名就没法跳转，抛回 JS 调用者（await 处可 catch）。
    throw StateError('Navigator.pushNamed: 路由名缺失（name 为空）');
  }
  final anchorNode = payload['anchor']?.toString();
  final ctx = (anchorNode == null ? null : jsBuildContextOfNode(anchorNode)) ??
      JsRuntimeManager.navigatorKey?.currentContext;
  if (ctx == null || !ctx.mounted) {
    throw StateError(
      'Navigator.pushNamed: 找不到可用的 BuildContext，无法推入路由 "$name"',
    );
  }
  return Navigator.of(ctx).pushNamed<Object?>(
    name,
    arguments: payload['arguments'],
  );
}

/// `jsuiPagePop`：关闭当前路由。
///
/// `maybe=true` 走 `maybePop`（尊重 PopScope 的拦截），否则直接 `pop`；
/// 路由栈已到根页面时告警并返回 false，不把整个 App 弹空。
Future<bool> _onPop(Map payload) async {
  await Future<void>.value();
  final anchorNode = payload['anchor']?.toString();
  final ctx = (anchorNode == null ? null : jsBuildContextOfNode(anchorNode)) ??
      JsRuntimeManager.navigatorKey?.currentContext;
  if (ctx == null || !ctx.mounted) {
    JsLog.warn('Navigator.pop: 找不到可用的 BuildContext，忽略本次返回');
    return false;
  }
  final navigator = Navigator.of(ctx);
  if (!navigator.canPop()) {
    JsLog.warn('Navigator.pop: 当前路由栈没有可返回的页面');
    return false;
  }
  final result = payload['result'];
  if (payload['maybe'] == true) {
    return navigator.maybePop<Object?>(result);
  }
  navigator.pop<Object?>(result);
  return true;
}
