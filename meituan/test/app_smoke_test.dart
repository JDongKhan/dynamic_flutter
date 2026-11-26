import 'package:dynamic_flutter/dynamic_flutter.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:meituan_app/app.dart';
import 'package:meituan_app/base/api_client.dart';
import 'package:meituan_app/base/mp_tab_host.dart';
import 'package:meituan_app/base/mp_tab_host_impl.dart';
import 'package:meituan_app/base/route_mode_service.dart';
import 'package:meituan_app/base/route_registry.dart';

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
  if (path == 'assets/api/video/feed.json') {
    return {
      'tabs': ['推荐'],
      'activeTab': 0,
      'items': [
        {
          'url': '',
          'cover': 'assets/skewers.jpg',
          'title': '误把神药当成登徒子',
          'subtitle': '第1集',
          'author': '@短剧小剧场',
          'likes': '12.3万',
          'tags': ['现代'],
        },
      ],
    };
  }
  if (path == 'assets/api/waimai/address.json') {
    return {
      'selected': 0,
      'addresses': [
        {'name': '跃新园小区', 'detail': '玄武区'},
      ],
    };
  }
  if (path == 'assets/api/waimai/floors.json') {
    return {
      'floors': [
        {'id': 'cats', 'type': 'cats', 'file': 'assets/api/waimai/cats.json'},
        {
          'id': 'nearby',
          'type': 'sectionTitle',
          'title': '附近商家',
          'subtitle': '特价外卖',
          'badge': '一键下单',
        },
        {'id': 'merchants', 'type': 'merchants', 'file': 'assets/api/waimai/merchants.json'},
      ],
    };
  }
  if (path == 'assets/api/waimai/cats.json') {
    return {
      'pageSize': 10,
      'items': [
        for (var i = 0; i < 20; i++) {'emoji': '🍜', 'label': '分类$i', 'route': ''},
      ],
    };
  }
  if (path == 'assets/api/waimai/merchants.json') {
    return {
      'items': [
        {
          'image': 'assets/skewers.jpg',
          'name': '新疆和田热合曼烧烤(墨香山)',
          'rating': '4.4',
          'sales': '月售2000+',
          'avg': '人均￥32',
          'minOrder': '起送￥35',
          'free': true,
          'distance': '2.6km',
          'time': '20分钟',
          'delivery': '美团快送',
          'tags': [
            {'text': '大众点评高分店铺'},
          ],
        },
      ],
    };
  }
  return null;
}

void main() {
  // 本用例验证「原生路由」链路：路由模式默认全 js，这里显式切回 native
  //（切换只影响内存，不改 asset）。
  setUp(() async {
    MpApi.fetcher = _fakeFetch;
    // 主壳只通过注入的 builder 取 tab 内容（与 main() 的装配一致）。
    installTabHost();
    for (final info in mpRouteInfos) {
      await RouteModeService.instance.setMode(info.route, RouteModeService.modeNative);
    }
  });

  tearDown(() {
    MpApi.fetcher = null;
    mpTabHostBuilder = null;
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
