// 三方库 JS（宿主维护）：flutter_riverpod
//
// 生成器不生成 flutter_riverpod.js —— 三方库的 JS 由宿主放在工程根的 `js/`
// 目录，构建时由 `ui_third_party_js` 原样拷贝到
// `patch/packages/flutter_riverpod.js`。文件名即 Dart 包名
// （`js/flutter_riverpod.js` ↔ `package:flutter_riverpod`）；`Provider` /
// `StateProvider` 的类在 `./riverpod.js`（它们声明在 package:riverpod）。
//
// **支持面**：
//   - `ProviderScope`：作用域根，本例 providers 是顶层实例，本类直接返回
//     child（不做 container 隔离）；
//   - `Consumer`：build 期间经 `ref.watch(provider)` 自动登记依赖；provider
//     变化只标脏当前 Consumer，重建后自动换边（旧依赖精确退订）；
//   - `ref.read` 只取值 / 取 notifier，不建立订阅。
//   - **未实现**：`ConsumerWidget` / `ConsumerStatefulWidget`（它们的 build
//     签名与翻译层 `Component.build(context)` 冲突）、`ProviderListener`、
//     局部 `overrides`。
import { Component } from '../flutter.js';
// riverpod 的 Provider / StateProvider 与本包同名可见（Dart 侧由
// flutter_riverpod 统一 export）：业务代码统一 import flutter_riverpod，
// 类实现仍留在 ./riverpod.js，这里原样转出。
export { Provider, StateProvider } from './riverpod.js';

var G = typeof globalThis !== 'undefined' ? globalThis : Function('return this')();
var __core = G.__core;

function __warn(text) { __core.log('warn', text); }

function __valueOf(x) {
  if (x != null && typeof x._read === 'function') { return x._read(); }
  return x;
}

// ---- ProviderScope ----
export class ProviderScope extends Component {
  build() { return this.props.child; }
}

// ---- Consumer ----
export class Consumer extends Component {
  initState() {
    this.__bound = [];
    this.__collecting = null;
    var self = this;
    this.__onChange = function () { self.setState(function () {}); };
    this.__ref = new _WidgetRef(this);
  }

  build(context) {
    var fn = this.props.builder;
    if (typeof fn !== 'function') {
      __warn('[Consumer] builder 不是闭包');
      return null;
    }
    var collecting = [];
    this.__collecting = collecting;
    var child;
    try {
      child = fn(context, this.__ref, this.props.child);
    } finally {
      this.__collecting = null;
      this.__rebind(collecting);
    }
    return child;
  }

  // `ref.watch(provider)`：登记本轮依赖（build 结束后统一换边）并取值。
  __watch(provider) {
    if (this.__collecting !== null &&
        this.__collecting.indexOf(provider) < 0) {
      this.__collecting.push(provider);
    }
    return __valueOf(provider);
  }

  __rebind(next) {
    // 先精确退订上一轮，再订阅本轮。
    for (var i = 0; i < this.__bound.length; i++) {
      this.__bound[i].removeListener(this.__onChange);
    }
    this.__bound = [];
    for (var j = 0; j < next.length; j++) {
      var provider = next[j];
      if (this.__bound.indexOf(provider) >= 0) { continue; }
      if (provider && typeof provider.addListener === 'function') {
        provider.addListener(this.__onChange);
        this.__bound.push(provider);
      }
    }
  }

  dispose() {
    for (var i = 0; i < this.__bound.length; i++) {
      this.__bound[i].removeListener(this.__onChange);
    }
    this.__bound = [];
  }
}

// `Consumer` 的 builder 第三参之后拿到的 WidgetRef：watch 订阅 / read 不订阅。
class _WidgetRef {
  constructor(consumer) { this.__consumer = consumer; }

  watch(provider) { return this.__consumer.__watch(provider); }

  read(provider) { return __valueOf(provider); }
}
