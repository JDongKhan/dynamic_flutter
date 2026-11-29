import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';

/// Riverpod 使用面 demo（左原生 / 右 JS 热更）。
///
/// 两侧只展示 Riverpod 的状态管理用法，状态处理全在 JS 侧
/// （宿主 js/riverpod.js + js/flutter_riverpod.js → patch/packages/）：
/// - `ProviderScope`：作用域根，本例直接返回 child（providers 是顶层实例）；
/// - `StateProvider`：可写状态，`ref.read(p.notifier).state = …` 触发通知；
/// - `Provider`：派生值，create 里 `ref.watch` 上游 provider；
/// - `Consumer`：build 期间 `ref.watch` 自动登记依赖，只有当前 Consumer 重建；
///   `ref.read` 只取值、不订阅（事件回调里用）。
///
/// 不用 `ConsumerWidget`：它的 `build(context, ref)` 与翻译层
/// `Component.build(context)` 的类方法签名冲突，统一用 `Consumer`。
final counterProvider = StateProvider<int>((ref) => 0);

/// 派生值：依赖 counterProvider，上游变化时重新计算。
final doubleCounterProvider = Provider<int>(
  (ref) => ref.watch(counterProvider) * 2,
);

@PatchEntry('RiverpodCard')
class RiverpodCard extends StatelessWidget {
  const RiverpodCard({super.key});

  @override
  Widget build(BuildContext context) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: ProviderScope(
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              Consumer(
                builder: (context, ref, child) {
                  final count = ref.watch(counterProvider);
                  return Text(
                    'Consumer：count = $count',
                    style: const TextStyle(
                      fontSize: 20,
                      fontWeight: FontWeight.bold,
                      color: Colors.orange,
                    ),
                  );
                },
              ),
              const SizedBox(height: 8),
              // 派生值：只订阅 doubleCounterProvider 的这一个 Consumer。
              Consumer(
                builder: (context, ref, child) {
                  final doubled = ref.watch(doubleCounterProvider);
                  return Text(
                    'Provider 派生：count × 2 = $doubled',
                    style: const TextStyle(
                      fontSize: 20,
                      fontWeight: FontWeight.bold,
                      color: Colors.green,
                    ),
                  );
                },
              ),
              const SizedBox(height: 12),
              Wrap(
                alignment: WrapAlignment.center,
                spacing: 12,
                runSpacing: 8,
                children: [
                  Consumer(
                    builder: (context, ref, child) {
                      return ElevatedButton(
                        // read：只取 notifier，不建立订阅。
                        onPressed: () =>
                            ref.read(counterProvider.notifier).state++,
                        child: const Text('+1'),
                      );
                    },
                  ),
                  Consumer(
                    builder: (context, ref, child) {
                      return ElevatedButton(
                        onPressed: () =>
                            ref.read(counterProvider.notifier).state = 0,
                        child: const Text('Reset'),
                      );
                    },
                  ),
                ],
              ),
              const SizedBox(height: 12),
              const Text(
                'ref.watch 在 build 期间登记依赖：count 变化只重建订阅它的'
                ' Consumer；ref.read 不订阅',
                style: TextStyle(fontSize: 14, color: Colors.blue),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
