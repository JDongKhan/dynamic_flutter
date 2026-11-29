// 三方库 JS（宿主维护）：flutter_bloc
//
// 生成器不生成 flutter_bloc.js —— 三方库的 JS 由宿主放在工程根的 `js/` 目录，
// 构建时由 `ui_third_party_js` 原样拷贝到 `patch/packages/flutter_bloc.js`。
// 文件名即 Dart 包名（`js/flutter_bloc.js` ↔ `package:flutter_bloc`）；Dart
// 产物按 `import { BlocBuilder, BlocListener, BlocProvider } from
// '../packages/flutter_bloc.js'` 取用，`Cubit` 本体来自 `./bloc.js`。
//
// **支持面**：
//   - `BlocProvider(value:)` / `BlocProvider.value`：把 bloc 实例登记为按
//     `props.typeArguments[0]`（Cubit 类型名）键控的继承结点，`build` 返回
//     child；`create:` 由 provider 负责 `close`，`.value` 归调用方释放；
//   - `BlocBuilder<Bloc, State>`：显式 `bloc:` 优先，否则按类型名从祖先
//     BlocProvider 查找；订阅 bloc 的 state 变化，只重建 builder 子树，
//     支持 `buildWhen(previous, next)`；
//   - `BlocListener<Bloc, State>`：同一套订阅，state 变化只执行 `listener`，
//     不产出 UI（返回 child）；
//   - `MultiBlocProvider`：按「外层在前」嵌套包裹。
//   - **未实现**：`BlocConsumer`、`BlocSelector`、`RepositoryProvider`、
//     `BlocBuilder` 的局部 `Bloc` 生命周期（`bloc` 传入即外部持有，不 close）。
import { Component } from '../flutter.js';

var G = typeof globalThis !== 'undefined' ? globalThis : Function('return this')();
var __core = G.__core;
var __inheritElement = __core.__inheritElement;
var __notifyClients = __core.__notifyClients;
var __typeArgumentOf = __core.__typeArgumentOf;

// 告警走核心导出的通用日志入口（debug 生效、release 零开销），不新开通道。
function __warn(text) { __core.log('warn', text); }

// 同一个消费位置重复重建时不刷屏：按 (api, 类型名) 只告警一次。
function __warnMissing(anchor, props, api) {
  var type = __typeArgumentOf(props, null);
  var seen = anchor && (anchor.__warned || (anchor.__warned = {}));
  var key = type == null ? api : api + '|' + type;
  if (seen[key]) { return; }
  seen[key] = true;
  __warn('[flutter_bloc] ' + api
    + (type == null ? ' 缺少类型实参' : '(' + type + ') 未找到 bloc 实例')
    + '（未传 bloc: 且祖先没有对应 BlocProvider）');
}

// 订阅 bloc 的 state 变化：同一实例复用监听，实例被替换时精确退订旧的。
// `onState(next)` 由子类给（builder / listener 的差异只在回调体）。
function __bindBloc(inst, bloc, onState) {
  if (inst.__bloc === bloc && inst.__stateListener) {
    inst.__stateHandler = onState;
    return;
  }
  __unbindBloc(inst);
  inst.__bloc = bloc;
  inst.__stateHandler = onState;
  if (!bloc || typeof bloc.addListener !== 'function') { return; }
  inst.__stateListener = function (state) {
    var fn = inst.__stateHandler;
    if (typeof fn === 'function') { fn(state); }
  };
  bloc.addListener(inst.__stateListener);
}

function __unbindBloc(inst) {
  if (inst.__bloc && inst.__stateListener &&
      typeof inst.__bloc.removeListener === 'function') {
    inst.__bloc.removeListener(inst.__stateListener);
  }
  inst.__bloc = null;
  inst.__stateListener = null;
  inst.__stateHandler = null;
}

// 显式 `bloc:` 优先；否则按 `props.typeArguments[0]` 从祖先 BlocProvider 取。
function __resolveBloc(inst, context) {
  var props = inst.props;
  if (props.bloc != null) { return props.bloc; }
  var type = __typeArgumentOf(props, 'Bloc');
  if (type == null) { return null; }
  var scope = context.dependOnInheritedWidgetOfExactType({
    typeArguments: { T: type },
  });
  return scope == null ? null : scope.value;
}

// ---- BlocProvider ----
export class BlocProvider extends Component {
  initState() {
    var p = this.props;
    if (p.create !== undefined && p.create !== null) {
      this.__bloc = typeof p.create === 'function' ? p.create(this.context) : p.create;
      this.__owns = true;
    } else {
      this.__bloc = p.value;
      this.__owns = false;
    }
    this.__published = undefined;
  }

  get value() { return this.__bloc; }

  build() {
    // `.value` 的实例可能被父级替换：每次 build 从最新 props 取。
    if (!this.__owns && this.props.value !== undefined) {
      this.__bloc = this.props.value;
    }
    var type = __typeArgumentOf(this.props, 'BlocProvider');
    if (type != null) {
      __inheritElement(this, type);
      // 实例被替换 → 通知依赖者（BlocBuilder 无显式 bloc 时会重新取值）。
      if (this.__published !== undefined && this.__published !== this.__bloc) {
        __notifyClients(this);
      }
      this.__published = this.__bloc;
    }
    return this.props.child;
  }

  dispose() {
    if (this.__owns && this.__bloc &&
        typeof this.__bloc.close === 'function') {
      this.__bloc.close();
    }
    this.__bloc = null;
  }

  static value(props) {
    return new BlocProvider(Object.assign({}, props, { factory: 'value' }));
  }
}

// ---- MultiBlocProvider ----
// providers[0] 最外层，最后一个最内层（离 child 最近），与原生一致。
export class MultiBlocProvider extends Component {
  build() {
    var provs = this.props.providers || [];
    var node = this.props.child;
    for (var i = provs.length - 1; i >= 0; i--) {
      var prov = provs[i];
      if (!prov || typeof prov !== 'object') { continue; }
      var p = {};
      for (var k in prov.props) { p[k] = prov.props[k]; }
      p.child = node;
      prov.props = p;
      node = prov;
    }
    return node;
  }
}

// ---- BlocBuilder ----
export class BlocBuilder extends Component {
  build(context) {
    var props = this.props;
    var fn = props.builder;
    if (typeof fn !== 'function') {
      __warn('[BlocBuilder] builder 不是闭包');
      return null;
    }
    var bloc = __resolveBloc(this, context);
    if (bloc == null) {
      __warnMissing(this, props, 'BlocBuilder');
      return null;
    }
    var self = this;
    __bindBloc(this, bloc, function (next) {
      var prev = self.__lastState;
      var buildWhen = self.props.buildWhen;
      if (typeof buildWhen === 'function' &&
          !buildWhen(prev, next)) {
        self.__lastState = next;
        return;
      }
      self.__lastState = next;
      self.setState(function () {});
    });
    var state = bloc.state;
    this.__lastState = state;
    return fn(context, state, props.child);
  }

  dispose() {
    __unbindBloc(this);
  }
}

// ---- BlocListener ----
export class BlocListener extends Component {
  build(context) {
    var props = this.props;
    var bloc = __resolveBloc(this, context);
    if (bloc == null) {
      __warnMissing(this, props, 'BlocListener');
      return props.child;
    }
    var self = this;
    __bindBloc(this, bloc, function (state) {
      var fn = self.props.listener;
      if (typeof fn === 'function') { fn(self.context, state); }
    });
    return props.child;
  }

  dispose() {
    __unbindBloc(this);
  }
}
