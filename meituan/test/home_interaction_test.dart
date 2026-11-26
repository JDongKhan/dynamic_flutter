import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:meituan_app/base/api_client.dart';
import 'package:meituan_app/base/app_navigator.dart';
import 'package:meituan_app/pages/home_page.dart';

/// 首页定位选择器：点击地址 → 路由弹层 → 选中后 header 更新。
///
/// 弹层本身是独立的 JS 页面（`AddressSheet`），测试里只验证首页对结果的处理：
/// 注入一个固定返回下标的 opener，避免依赖 JS 运行时。
Future<Object?> _homeFetch(String path) async {
  if (path == 'assets/api/home/address.json') {
    return {
      'addresses': [
        {'name': '跃新园小区', 'detail': '江苏省南京市玄武区月苑南路 12 号'},
        {'name': '父母家', 'detail': '南京市栖霞区仙林大道 6 号'},
      ],
    };
  }
  if (path == 'assets/api/home/cats.json') {
    return {
      'pageSize': 15,
      'items': [
        for (var i = 0; i < 15; i++)
          {'emoji': '🥡', 'label': '分类$i', 'route': '', 'badge': ''},
      ],
    };
  }
  if (path == 'assets/api/home/floors.json') {
    return {'floors': []};
  }
  if (path == 'assets/api/home/feed.json') {
    return {'filters': ['推荐', '附近', '销量'], 'items': []};
  }
  return null;
}

void main() {
  setUp(() {
    MpApi.fetcher = _homeFetch;
    AppNavigator.addressSheetOpener = (addresses, selected) async => 1;
  });

  tearDown(() {
    MpApi.fetcher = null;
    AppNavigator.addressSheetOpener = null;
  });

  testWidgets('首页：定位选择器切换收货地址', (tester) async {
    await tester.pumpWidget(const MaterialApp(home: HomePage()));
    await tester.pumpAndSettle();

    expect(find.text('跃新园小区'), findsOneWidget);

    // 点击顶部地址 → 弹层（测试里由注入的 opener 直接返回下标）。
    await tester.tap(find.text('跃新园小区'));
    await tester.pumpAndSettle();

    expect(find.text('父母家'), findsOneWidget);
    expect(find.text('跃新园小区'), findsNothing);
  });
}
