// 三方库 JS（宿主维护）：bloc
//
// 生成器不生成 bloc.js —— 三方库的 JS 由宿主放在工程根的 `js/` 目录，
// 构建时由 `ui_third_party_js` 原样拷贝到 `patch/packages/bloc.js`。
// 文件名即 Dart 包名（`js/bloc.js` ↔ `package:bloc`）；Dart 类 `extends Cubit`
// 的翻译产物按 `import { Cubit } from '../packages/bloc.js'` 取用。
//
// **支持面（本文件只实现 Cubit 子集）**：
//   - `Cubit<State>`：`state` 只读、`emit(next)` 变更并通知、`addListener` /
//     `removeListener` / `listen`（返回可 `close` 的订阅）、`close`；
//   - 初始状态：Dart 子类构造统一发射为 `constructor(args) { super(args); }`，
//     本类构造从 `args.initialState` 读取（与 `Cubit(State initialState)` 的
//     形参名一致）；兼容直接传原始值。
//   - **未实现**：`Bloc`（事件 `add` / `on<Event>`）、`BlocObserver`；`emit`
//     的相等性判定用 JS `===`（Dart 自定义 `==` 不参与）。

export class Cubit {
  constructor(args) {
    // 构造实参由翻译层按构造签名映射成对象（`new CounterCubit({initialState: 0})`）；
    // 兼容直接传原始值（手写测试 / 非位置参数形态）。
    var state = args;
    if (args != null && typeof args === 'object' &&
        Object.prototype.hasOwnProperty.call(args, 'initialState')) {
      state = args.initialState;
    }
    this._state = state;
    this._listeners = new Set();
    this._closed = false;
  }

  get state() { return this._state; }

  // 状态变更：一次性快照监听者再逐个回调，回调里增删监听不影响本轮。
  emit(next) {
    if (this._closed) { return; }
    if (next === this._state) { return; }
    this._state = next;
    var ls = [];
    this._listeners.forEach(function (fn) { ls.push(fn); });
    for (var i = 0; i < ls.length; i++) { ls[i](next); }
  }

  addListener(fn) { this._listeners.add(fn); }

  removeListener(fn) { this._listeners.delete(fn); }

  // Dart `Cubit.listen` 的订阅形态（StreamSubscription 的 close 子集）。
  listen(fn) {
    var self = this;
    this.addListener(fn);
    return {
      close: function () { self.removeListener(fn); },
    };
  }

  close() {
    if (this._closed) { return; }
    this._closed = true;
    this._listeners.clear();
  }
}
