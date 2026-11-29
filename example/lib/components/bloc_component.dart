// 继承自 JS 侧 Cubit 的成员（state / emit）必须以 `this.` 显式访问：裸名要求
// 成员在本类或可索引基类里，显式写法才能进入翻译产物的成员访问。该写法会触发
// lint，故整文件忽略。
// ignore_for_file: unnecessary_this
import 'package:flutter/material.dart';
import 'package:flutter_bloc/flutter_bloc.dart';
import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';

/// bloc 使用面 demo（左原生 / 右 JS 热更）。
///
/// 两侧只展示 bloc 的状态管理用法，状态处理全在 JS 侧
/// （宿主 js/bloc.js + js/flutter_bloc.js → patch/packages/）：
/// - `Cubit`：`emit` 变更状态并通知订阅者，`state` 只读；
/// - `BlocProvider.value`：把 State 持有的实例注入子树（实例归本 State 释放）；
/// - `BlocBuilder`：订阅 Cubit，state 变化只重建 builder 子树；
/// - `BlocListener`：订阅 Cubit，state 变化只执行 listener（本例用 setState
///   累计触发次数，验证回调而非重建）。
///
/// `CounterCubit` 用 super 形参（`super.initialState`）承接 Cubit 的初始状态：
/// 翻译层把子类构造统一发射为 `constructor(args) { super(args); }`，初始状态
/// 随构造实参原样转交给 JS 侧 Cubit（见 js/bloc.js 的构造读取 `args.initialState`）。
class CounterCubit extends Cubit<int> {
  CounterCubit(super.initialState);

  // 显式 `this.`：继承自 JS 侧 Cubit 的成员（state / emit）只有写成
  // `this.xxx` 才能进入翻译产物的成员访问（裸名要求成员在本类或可索引基类里）。
  void increment() => this.emit(this.state + 1);

  void reset() => this.emit(0);
}

@PatchEntry('BlocCard')
class BlocCard extends StatefulWidget {
  const BlocCard({super.key});

  @override
  State<BlocCard> createState() => _BlocCardState();
}

class _BlocCardState extends State<BlocCard> {
  final _cubit = CounterCubit(0);

  // BlocListener 的 listener 执行次数（listener 里 setState，当次渲染即显示）。
  int _listened = 0;

  @override
  Widget build(BuildContext context) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: BlocProvider<CounterCubit>.value(
          value: _cubit,
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              // BlocBuilder：只订阅 state，emit 后重跑 builder 子树。
              BlocBuilder<CounterCubit, int>(
                bloc: _cubit,
                builder: (context, state) {
                  return Text(
                    'BlocBuilder：state = $state',
                    style: const TextStyle(
                      fontSize: 20,
                      fontWeight: FontWeight.bold,
                      color: Colors.orange,
                    ),
                  );
                },
              ),
              const SizedBox(height: 12),
              // Wrap：窄屏自动折行，避免按钮行溢出。
              Wrap(
                alignment: WrapAlignment.center,
                spacing: 12,
                runSpacing: 8,
                children: [
                  ElevatedButton(
                    onPressed: () => _cubit.increment(),
                    child: const Text('+1'),
                  ),
                  ElevatedButton(
                    onPressed: () => _cubit.reset(),
                    child: const Text('Reset'),
                  ),
                ],
              ),
              const SizedBox(height: 12),
              // BlocListener：不产出 UI，只在 state 变化时执行 listener。
              BlocListener<CounterCubit, int>(
                bloc: _cubit,
                listener: (context, state) {
                  setState(() {
                    _listened++;
                  });
                },
                child: Text(
                  'BlocListener：listener 执行 $_listened 次',
                  style: const TextStyle(
                    fontSize: 20,
                    fontWeight: FontWeight.bold,
                    color: Colors.green,
                  ),
                ),
              ),
              const SizedBox(height: 12),
              const Text(
                'Cubit.emit 同时驱动 BlocBuilder 重建与 BlocListener 回调；'
                '实例由 State 持有，BlocProvider.value 不负责释放',
                style: TextStyle(fontSize: 14, color: Colors.blue),
              ),
            ],
          ),
        ),
      ),
    );
  }

  @override
  void dispose() {
    // .value 传入的实例：BlocProvider 不负责释放，归本 State。
    _cubit.close();
    super.dispose();
  }
}
