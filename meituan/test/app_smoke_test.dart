import 'package:dynamic_flutter/dynamic_flutter.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:meituan_app/app.dart';

void main() {
  testWidgets('原生路由：首页 → 外卖 → 返回 → 视频 tab', (tester) async {
    JsRuntimeManager.navigatorKey = appNavigatorKey;

    await tester.pumpWidget(const MeituanApp());
    await tester.pumpAndSettle();

    expect(find.text('跃新园小区'), findsWidgets);
    expect(find.text('推荐'), findsOneWidget);

    // 宫格入口 → 外卖场景页（命名路由）。
    await tester.tap(find.text('外卖'));
    await tester.pumpAndSettle();
    expect(find.text('附近商家'), findsOneWidget);

    // 返回首页。
    await tester.tap(find.byIcon(Icons.chevron_left_rounded));
    await tester.pumpAndSettle();
    expect(find.text('推荐'), findsOneWidget);

    // 底部 tab 切换 → 视频页（走 openTab / 命名路由）。
    await tester.tap(find.text('视频'));
    await tester.pumpAndSettle();
    expect(find.text('误把神药当成登徒子'), findsOneWidget);
  });
}
