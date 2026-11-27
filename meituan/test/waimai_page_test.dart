import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:provider/provider.dart';
import 'package:meituan_app/base/api_client.dart';
import 'package:meituan_app/pages/waimai_page.dart';
import 'package:meituan_app/viewmodels/waimai_vm.dart';

/// 外卖首页楼层数据（不依赖 asset 加载）。
Future<Object?> _waimaiFetch(String path) async {
  if (path == 'assets/api/waimai/address.json') {
    return {
      'selected': 0,
      'addresses': [
        {'name': '跃新园小区', 'detail': '江苏省南京市玄武区月苑南路 12 号'},
        {'name': '公司', 'detail': '南京市建邺区新城科技园'},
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
        {
          'id': 'merchants',
          'type': 'merchants',
          'file': 'assets/api/waimai/merchants.json',
        },
      ],
    };
  }
  if (path == 'assets/api/waimai/cats.json') {
    return {
      'pageSize': 10,
      'items': [
        for (var i = 0; i < 20; i++)
          {'emoji': '🍜', 'label': '分类$i', 'route': ''},
      ],
    };
  }
  if (path == 'assets/api/waimai/merchants.json') {
    return {
      'items': [
        for (var i = 0; i < 10; i++)
          {
            'image': 'assets/skewers.jpg',
            'name': '商家$i',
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
  testWidgets('选店页：楼层数据缺失时不渲染该层、不抛异常', (tester) async {
    final vm = WaimaiVm();
    // floors 已有，但楼层数据还没到（真实场景：async 加载中途 / bundle 切换）。
    vm.address = {
      'addresses': [
        {'name': '跃新园小区-4栋 3单元306', 'detail': '玄武区'},
      ],
    };
    vm.floors = [
      {'type': 'sectionTitle', 'title': '附近商家'},
      {'type': 'merchants', 'file': 'assets/api/waimai/merchants.json'},
    ];
    await tester.pumpWidget(
      ChangeNotifierProvider<WaimaiVm>.value(
        value: vm,
        child: const MaterialApp(home: WaimaiPage()),
      ),
    );
    await tester.pump();
    expect(tester.takeException(), isNull);
  });

  setUp(() {
    MpApi.fetcher = _waimaiFetch;
  });

  tearDown(() {
    MpApi.fetcher = null;
  });

  testWidgets('外卖首页：金刚区左右翻页', (tester) async {
    await tester.pumpWidget(const MaterialApp(home: WaimaiPage()));
    await tester.pumpAndSettle();

    // 第一页（10 项）可见，第二页首项尚未构建。
    expect(find.text('分类0'), findsOneWidget);
    expect(find.text('分类9'), findsOneWidget);
    expect(find.text('分类10'), findsNothing);

    final Size pager = tester.getSize(find.byType(PageView));
    await tester.drag(find.byType(PageView), Offset(-pager.width * 0.9, 0));
    await tester.pumpAndSettle();

    // 翻到第二页：10~19 项可见，第一页已滑出。
    expect(find.text('分类10'), findsOneWidget);
    expect(find.text('分类19'), findsOneWidget);
  });

  testWidgets('外卖首页：楼层顺序与商家列表滚动', (tester) async {
    await tester.pumpWidget(const MaterialApp(home: WaimaiPage()));
    await tester.pumpAndSettle();

    // 楼层按 floors.json 顺序渲染：金刚区 → 附近商家标题 → 商家列表。
    expect(find.text('附近商家'), findsOneWidget);
    expect(find.text('商家0'), findsOneWidget);

    // 列表数据足够多：滚到底部能看到第 10 家商家。
    for (var i = 0; i < 6; i++) {
      await tester.drag(find.byType(ListView).first, const Offset(0, -600));
      await tester.pump();
    }
    await tester.pumpAndSettle();
    expect(find.text('商家9'), findsOneWidget);
  });
}
