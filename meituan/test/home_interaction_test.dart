import 'package:dynamic_flutter/dynamic_flutter.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:meituan_app/app.dart';
import 'package:meituan_app/base/api_client.dart';
import 'package:meituan_app/pages/home_page.dart';

/// 首页定位选择器：点击地址 → 宿主弹层 → 选中后 header 更新。
Future<Object?> _homeFetch(String path) async {
  if (path != '/api/home') return null;
  return {
    'address': {'name': '跃新园小区', 'detail': '玄武区'},
    'addresses': [
      {'name': '跃新园小区', 'detail': '江苏省南京市玄武区月苑南路 12 号'},
      {'name': '父母家', 'detail': '南京市栖霞区仙林大道 6 号'},
    ],
    'filters': ['推荐', '附近', '销量'],
    'cats': [
      for (var i = 0; i < 15; i++)
        {
          'emoji': '🥡',
          'label': '分类$i',
          'route': '',
          'badge': '',
        },
    ],
    'feed': [
      {'type': 'elephant', 'distanceKm': 0.8, 'sales': 9999},
    ],
  };
}

void main() {
  setUp(() {
    MpApi.fetcher = _homeFetch;
    JsRuntimeManager.navigatorKey = appNavigatorKey;
  });

  tearDown(() {
    MpApi.fetcher = null;
  });

  testWidgets('首页：定位选择器切换收货地址', (tester) async {
    await tester.pumpWidget(
      MaterialApp(navigatorKey: appNavigatorKey, home: const HomePage()),
    );
    await tester.pumpAndSettle();

    expect(find.text('跃新园小区'), findsOneWidget);

    // 点击顶部地址 → 宿主选项弹层。
    await tester.tap(find.text('跃新园小区'));
    await tester.pumpAndSettle();
    expect(find.text('选择收货地址'), findsOneWidget);

    // 选「父母家」→ header 地址更新。
    await tester.tap(find.text('父母家 · 南京市栖霞区仙林大道 6 号'));
    await tester.pumpAndSettle();
    expect(find.text('父母家'), findsOneWidget);
    expect(find.text('跃新园小区'), findsNothing);
  });
}
