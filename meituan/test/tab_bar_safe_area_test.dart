import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:meituan_app/widgets/mp_tab_bar.dart';

/// 底部 tab 的安全区：系统底部 inset 要变成 tab 栏的内边距，
/// 而不是被内容挤到手势条下面。
Future<double> _barHeight(WidgetTester tester, double bottomInset) async {
  await tester.pumpWidget(
    MediaQuery(
      data: MediaQueryData(padding: EdgeInsets.only(bottom: bottomInset)),
      child: const MaterialApp(
        home: Scaffold(
          bottomNavigationBar: MpTabBar(active: '/home'),
        ),
      ),
    ),
  );
  return tester.getSize(find.byType(MpTabBar)).height;
}

void main() {
  testWidgets('无手势条时保持原来的 8 底部留白', (tester) async {
    final double h = await _barHeight(tester, 0);
    // 图标 + 文案 + 上 6 / 下 8：只要不塌成 0 且随 inset 变化即可，
    // 这里留一个下界断言，防止 SafeArea 包错把内容压没。
    expect(h, greaterThan(40));
  });

  testWidgets('有手势条时底部内边距从 minimum 8 涨到系统 inset 34', (tester) async {
    final double h0 = await _barHeight(tester, 0);
    final double h34 = await _barHeight(tester, 34);
    // SafeArea 取 max(系统 padding, minimum)：无 inset 时是 8，有手势条时是 34，
    // 所以高度差是 34 - 8，而不是 34。
    expect(h34 - h0, 34 - 8);
  });
}
