// Navigator（Dart 类名 1:1）：同时承载「弹层面板」与「页面级命名路由」两种语义。
//
// 设计边界：
//   - 页面路由的栈在宿主（Dart NavigatorState），JS 侧只发起请求：
//     `pushNamed` / `pop` / `maybePop` 经宿主通道 `jsuiPagePushNamed` /
//     `jsuiPagePop` 交给宿主执行，返回值（路由结果）再经 Promise 回填。
//   - 弹层面板（showDialog 系列）仍由 Panel 管：`pop` / `maybePop` 先按
//     BuildContext 找弹层面板，命中则走 Panel.pop（结果留在 JS 端结算），
//     未命中才落到宿主页面路由。
//   - `push` 不在支持范围：PageRoute 的参数（builder / 路由对象）无法跨桥，
//     页面跳转统一用命名路由 `pushNamed`。
//
// 面板的路由栈同样在宿主侧，打开/关闭的 JS 侧落点（`Panel.pop` / `Panel.of`）
// 与 `showDialog` 系列同属 Flutter SDK 面子层，都在本模块（flutter.js）里——
// 见 dialogs_js.dart。二者同一模块作用域，直接互调，不再经 `G.__core`。
const String navigatorJsSource = r'''
  export class Navigator {
    constructor(context) { this.__context = context; }
    static of(context, opts) { return new Navigator(context); }
    static maybeOf(context, opts) { return new Navigator(context); }

    // 命名路由：JS 侧与 Dart 同形（`Navigator.pushNamed(ctx, name, arguments: …)`
    // / `Navigator.of(ctx).pushNamed(name, arguments: …)`）。返回的 Promise 与
    // Dart 的 Future 同义：目标路由 pop 后以其结果结算。
    static pushNamed(context, name, opts) {
      return Navigator.__pushNamed(context, name, opts);
    }
    pushNamed(name, opts) { return Navigator.__pushNamed(this.__context, name, opts); }

    // 关闭：先按 BuildContext 找弹层面板（嵌套 showDialog 不串台），
    // 没有面板才落到宿主页面路由。
    static pop(context, result) {
      if (Panel.of(context)) { return Panel.pop(context, result); }
      return Navigator.__popPage(context, result, false);
    }
    static maybePop(context, result) {
      if (Panel.of(context)) { return Panel.pop(context, result); }
      return Navigator.__popPage(context, result, true);
    }
    pop(result) { return Navigator.pop(this.__context, result); }
    maybePop(result) { return Navigator.maybePop(this.__context, result); }
    canPop() { return Panel.of(this.__context) !== null; }

    // BuildContext 代理上的结点 id：宿主据此定位真实 Flutter element，
    // 再取其最近的 NavigatorState（与 Panel.open 的锚点同一套约定）。
    static __anchorOf(context) {
      return context && context.__nodeId ? context.__nodeId : null;
    }

    static __pushNamed(context, name, opts) {
      var payload = { name: name, anchor: Navigator.__anchorOf(context) };
      if (opts && opts.arguments !== undefined) { payload.arguments = opts.arguments; }
      return __invokeHostMethod('jsuiPagePushNamed', [payload]);
    }

    static __popPage(context, result, maybe) {
      var payload = { anchor: Navigator.__anchorOf(context), maybe: maybe };
      if (result !== undefined) { payload.result = result; }
      __invokeHostMethod('jsuiPagePop', [payload]).then(function () {}, function (err) {
        __warn('jsui: Navigator.pop 页面路由失败：' + err);
      });
      // 与 Panel.pop 一致返回布尔（Dart 侧为 void，返回值仅用于 JS 内部判断）。
      return true;
    }
  }
''';
