// 三方库 JS（宿主维护）：riverpod
//
// 生成器不生成 riverpod.js —— 三方库的 JS 由宿主放在工程根的 `js/` 目录，
// 构建时由 `ui_third_party_js` 原样拷贝到 `patch/packages/riverpod.js`。
// 文件名即 Dart 包名（`js/riverpod.js` ↔ `package:riverpod`）；`StateProvider` /
// `Provider` 声明的 Dart 包就是 `riverpod`，因此它们的 JS 类归本模块，
// `Consumer` / `ProviderScope` 归 `./flutter_riverpod.js`。
//
// **支持面**：
//   - `Provider`：`create(ref)` 懒计算 + 缓存；create 里 `ref.watch` 登记上游
//     依赖，上游变化时重算，值变化才通知下游；
//   - `StateProvider`：可写状态，`notifier.state` 读写；写入即通知；
//   - `ref.watch` 订阅、`ref.read` 不订阅（只取值 / 取 notifier）；
//   - **未实现**：`AutoDispose` / `Family` / `AsyncValue` / `Notifier` 系列、
//     `select`、`ProviderContainer` 作用域隔离（本例 provider 是顶层实例，
//     `ProviderScope` 只做 child 透传）。
//
// 本模块只被 flutter_riverpod.js 与业务产物引用，不产出宿主结点。

export class Provider {
  constructor(args) {
    var p = args || {};
    // Dart 构造形参名是 `_createFn`（riverpod 2.x）；兼容 `create` 形态。
    this._create = p._createFn !== undefined ? p._createFn : p.create;
    this._hasValue = false;
    this._value = undefined;
    this._listeners = new Set();
    // 上游 provider（create 里 watch 到的）与共享的变更回调。
    this._deps = [];
    this._depListener = null;
  }

  // 当前值：首次访问时执行 create；之后读缓存。
  _read() {
    if (!this._hasValue) { this._evaluate(); }
    return this._value;
  }

  _evaluate() {
    // 每次重算都重建依赖边：闭包里 watch 的分支可能变化。
    this._clearDeps();
    if (typeof this._create !== 'function') {
      this._value = undefined;
      this._hasValue = true;
      return;
    }
    var self = this;
    var ref = {
      watch: function (dep) { return self._trackWatch(dep); },
      read: function (dep) { return __readValue(dep); },
    };
    this._value = this._create(ref);
    this._hasValue = true;
  }

  // create 里的 `ref.watch`：登记依赖并立即取值。
  _trackWatch(dep) {
    if (!dep || typeof dep._read !== 'function') { return __readValue(dep); }
    if (this._deps.indexOf(dep) < 0) {
      this._deps.push(dep);
      if (this._depListener === null) {
        var self = this;
        this._depListener = function () { self._onDependencyChanged(); };
      }
      dep.addListener(this._depListener);
    }
    return dep._read();
  }

  _clearDeps() {
    for (var i = 0; i < this._deps.length; i++) {
      this._deps[i].removeListener(this._depListener);
    }
    this._deps = [];
  }

  _onDependencyChanged() {
    var prev = this._value;
    var had = this._hasValue;
    this._hasValue = false;
    var next = this._read();
    if (!had || next !== prev) { this._notify(); }
  }

  addListener(fn) { this._listeners.add(fn); }

  removeListener(fn) { this._listeners.delete(fn); }

  listen(fn) {
    var self = this;
    this.addListener(fn);
    return { close: function () { self.removeListener(fn); } };
  }

  _notify() {
    var ls = [];
    this._listeners.forEach(function (fn) { ls.push(fn); });
    for (var i = 0; i < ls.length; i++) { ls[i](); }
  }
}

// StateProvider：在 Provider 的缓存之上加写入通道（`notifier.state = x`）。
export class StateProvider extends Provider {
  constructor(args) {
    super(args);
    this._notifier = null;
  }

  get notifier() {
    if (this._notifier === null) { this._notifier = new StateController(this); }
    return this._notifier;
  }

  _setState(next) {
    var prev = this._read();
    this._value = next;
    this._hasValue = true;
    if (prev !== next) { this._notify(); }
  }

  // 状态是权威值：上游变化不重置已写入的 state。
  _onDependencyChanged() {}
}

// `ref.read(p.notifier)` 的落点：state 读写代理。
class StateController {
  constructor(provider) { this._provider = provider; }

  get state() { return this._provider._read(); }

  set state(next) { this._provider._setState(next); }
}

// `ref.read(x)`：x 是 provider 取值；x 是 notifier 之类的 ProviderListenable
// 原样返回（与 riverpod 的 `read(provider.notifier)` 同义）。
function __readValue(x) {
  if (x != null && typeof x._read === 'function') { return x._read(); }
  return x;
}
