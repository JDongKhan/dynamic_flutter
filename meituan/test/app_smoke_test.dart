import 'package:dynamic_flutter/dynamic_flutter.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:meituan_app/app.dart';
import 'package:meituan_app/base/api_client.dart';

/// 最小首页楼层数据（测试不依赖 asset 加载）。
Future<Object?> _fakeFetch(String path) async {
  if (path == 'assets/api/home/address.json') {
    return {
      'addresses': [
        {'name': '跃新园小区', 'detail': '玄武区'},
      ],
    };
  }
  if (path == 'assets/api/home/cats.json') {
    return {
      'pageSize': 15,
      'items': [
        for (var i = 0; i < 30; i++)
          {
            'emoji': '🥡',
            'label': i == 0 ? '外卖' : '分类$i',
            'route': i == 0 ? '/waimai' : '',
            'badge': '',
          },
      ],
    };
  }
  if (path == 'assets/api/home/floors.json') {
    return {'floors': []};
  }
  if (path == 'assets/api/home/feed.json') {
    return {
      'filters': ['推荐', '附近', '销量'],
      'items': [
        {
          'type': 'food',
          'image': 'assets/food_table.jpg',
          'tag': '团购',
          'distance': '· 2.1km',
          'title': '神券 | 清味小厨3-4人餐',
          'desc': '100%好评',
          'price': 139,
          'cut': '已减281元',
          'distanceKm': 2.1,
          'sales': 2100,
        },
      ],
    };
  }
  return null;
}

void main() {
  setUp(() {
    MpApi.fetcher = _fakeFetch;
  });

  tearDown(() {
    MpApi.fetcher = null;
  });

  testWidgets('原生路由：首页 → 外卖 → 返回 → 视频 tab', (tester) async {
    JsRuntimeManager.navigatorKey = appNavigatorKey;

    await tester.pumpWidget(const MeituanApp());
    await tester.pumpAndSettle();

    expect(find.text('跃新园小区'), findsOneWidget);
    expect(find.text('推荐'), findsWidgets);

    // 宫格入口 → 外卖场景页（命名路由）。
    await tester.tap(find.text('外卖'));
    await tester.pumpAndSettle();
    expect(find.text('附近商家'), findsOneWidget);

    // 返回首页。
    await tester.tap(find.byIcon(Icons.chevron_left_rounded));
    await tester.pumpAndSettle();
    expect(find.text('推荐'), findsWidgets);

    // 底部 tab 切换 → 视频页（走 openTab / 命名路由）。
    await tester.tap(find.text('视频'));
    await tester.pumpAndSettle();
    expect(find.text('误把神药当成登徒子'), findsOneWidget);
  });
}
