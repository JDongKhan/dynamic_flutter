import 'package:dynamic_flutter/dynamic_flutter.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:meituan_app/base/app_navigator.dart';
import 'package:meituan_app/viewmodels/simple_vm.dart';
import 'package:meituan_app/widgets/mp_ui.dart';

/// 二级页底部导航（MpSubNav）的点击行为：主 tab 原位切、普通路由 push、
/// 空串落到通用说明页。
void main() {
  late GlobalKey<NavigatorState> navKey;

  setUp(() {
    navKey = GlobalKey<NavigatorState>();
    JsRuntimeManager.navigatorKey = navKey;
  });

  tearDown(() {
    JsRuntimeManager.navigatorKey = null;
    AppNavigator.tabSelectHandler = null;
  });

  Widget host(Widget child) {
    return MaterialApp(
      navigatorKey: navKey,
      home: Scaffold(body: child),
      routes: <String, WidgetBuilder>{
        '/coupon': (_) => const Scaffold(body: Text('COUPON_PAGE')),
        '/simple': (_) => const Scaffold(body: Text('SIMPLE_PAGE')),
      },
    );
  }

  testWidgets('普通路由：点一下就 push 目标页', (tester) async {
    await tester.pumpWidget(
      host(
        const MpSubNav(
          items: ['🎟️|神券'],
          // active 不是 0：当前项点击应当无效，这里要测的是跳到别的分类
          active: 1,
          targets: ['/coupon'],
        ),
      ),
    );
    await tester.tap(find.text('神券'));
    await tester.pumpAndSettle();
    expect(find.text('COUPON_PAGE'), findsOneWidget);
  });

  testWidgets('主 tab 路由：走 openTab（回根 + 切 tab），不 push 新页', (tester) async {
    String? switched;
    AppNavigator.tabSelectHandler = (String route) => switched = route;
    await tester.pumpWidget(
      host(
        const MpSubNav(
          items: ['🙂|我的'],
          active: 3,
          targets: ['/mine'],
        ),
      ),
    );
    await tester.tap(find.text('我的'));
    await tester.pumpAndSettle();
    expect(switched, '/mine');
    expect(find.text('SIMPLE_PAGE'), findsNothing);
  });

  testWidgets('当前项（active）点了不跳转', (tester) async {
    await tester.pumpWidget(
      host(
        const MpSubNav(
          items: ['🥡|外卖'],
          active: 0,
          targets: ['/coupon'],
        ),
      ),
    );
    await tester.tap(find.text('外卖'));
    await tester.pumpAndSettle();
    expect(find.text('COUPON_PAGE'), findsNothing);
  });

  testWidgets('没有对应页面的分类：落到通用说明页并带上标题', (tester) async {
    await tester.pumpWidget(
      host(
        const MpSubNav(
          items: ['🧧|奥雪生日会'],
          active: 1,
          targets: [''],
        ),
      ),
    );
    await tester.tap(find.text('奥雪生日会'));
    await tester.pumpAndSettle();
    expect(SimpleStore.vm.title, '奥雪生日会');
    expect(find.text('SIMPLE_PAGE'), findsOneWidget);
  });
}
