import 'dart:convert';

import 'package:dynamic_flutter/dynamic_flutter.dart';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:meituan_app/app.dart';
import 'package:meituan_app/base/api_client.dart';
import 'package:meituan_app/base/app_routes.dart';
import 'package:meituan_app/base/route_mode_service.dart';
import 'package:meituan_app/base/route_registry.dart';
import 'package:meituan_app/pages/tuangou_page.dart';
import 'package:meituan_app/viewmodels/tuangou_vm.dart';

/// 团购链路数据（不依赖 asset 加载）。
Future<Object?> _tuangouFetch(String path) async {
  if (path == 'assets/api/tuangou/feed.json') {
    return {
      'specials': [
        {
          'id': 'guoquan',
          'image': 'assets/tuangou_deal.jpg',
          'shop': '锅圈食汇火锅',
          'desc': '8选3火锅丸子',
          'price': '9',
          'tag': '6.6折',
        },
      ],
      'cats': [
        {'emoji': '🔥', 'label': '推荐', 'c1': 4294961609, 'c2': 4294955146},
        {'emoji': '🍽️', 'label': '美食', 'c1': 4294960853, 'c2': 4294951838},
      ],
      'chips': ['附近', '排序'],
      'deals': [
        {
          'id': 'qiucuihua',
          'image': 'assets/tuangou_deal.jpg',
          'title': '【惠锅限量】单人牛肉无限续自助火锅（不含锅底/小料）',
          'sub': '热卖1万+ | 含推荐菜雪花上脑',
          'rating': '4.4分',
          'shop': '南京万寿店',
          'distance': '4.2km',
          'price': '58',
          'discount': '2.2折',
          'oldPrice': '¥276',
          'tag': '特价团',
        },
      ],
    };
  }
  if (path == 'assets/api/tuangou/detail.json') {
    return {
      'items': {
        'qiucuihua': {
          'hero': 'assets/tuangou_hero.jpg',
          'title': '【惠锅限量】单人牛肉无限续自助火锅（不含锅底/小料）',
          'tag': '这家牛肉火锅，鲜嫩多汁',
          'price': 58,
          'groupPrice': 55.3,
          'oldPrice': 276,
          'discount': '2.2折',
          'sold': '已售1.2万+',
          'service': ['先用后付', '周一至周日可用', '随时退·过期自动退'],
          'store': {
            'image': 'assets/tuangou_deal.jpg',
            'name': '邱翠花·鲜切牛肉自助火锅(南京万寿店)',
            'rating': '4.4',
            'kind': '火锅自助',
            'avg': '¥76/人',
            'labels': ['万寿商业街自助餐好评榜第8名'],
            'addr': '距您4.2km，迈皋桥街道迈化路南门面房20号',
            'hours': '营业中 11:00-24:00',
            'cashback': '¥5',
          },
          'order': {
            'save': '170',
            'tip': '本单将于30天后过期，请注意周末、节假日是否可用',
            'recommend': {
              'image': 'assets/tomato_mix.jpg',
              'title': '招牌鸳鸯锅锅底',
              'shop': '同门店商品',
              'sales': '半年售9999+',
              'price': 34.8,
              'oldPrice': 96,
              'discount': '3.63折',
            },
          },
        },
      },
    };
  }
  return null;
}

/// 团购页测试壳：根路由命名 `/tuangou`（与真实链路一致），后续
/// push / popUntil 都走 [appOnGenerateRoute]。
Widget _harness() => MaterialApp(
      navigatorKey: appNavigatorKey,
      onGenerateInitialRoutes: (String initial) => [
        MaterialPageRoute<void>(
          settings: const RouteSettings(name: '/tuangou'),
          builder: (_) => const TuangouPage(),
        ),
      ],
      onGenerateRoute: appOnGenerateRoute,
    );

void main() {
  setUp(() async {
    MpApi.fetcher = _tuangouFetch;
    // 五屏共用单例 VM（模块只求值一次）：进测试前先加载好数据。
    await TuangouStore.vm.load();
    JsRuntimeManager.navigatorKey = appNavigatorKey;
    for (final info in mpRouteInfos) {
      await RouteModeService.instance.setMode(
        info.route,
        RouteModeService.modeNative,
      );
    }
  });

  tearDown(() {
    MpApi.fetcher = null;
  });

  testWidgets('团购：列表 → 详情 → 确认订单 → 收银台 → 支付成功', (tester) async {
    await tester.pumpWidget(_harness());
    await tester.pumpAndSettle();

    expect(find.text('特价团'), findsWidgets);
    expect(find.text('【惠锅限量】单人牛肉无限续自助火锅（不含锅底/小料）'), findsOneWidget);

    // 点商品 → 独立详情页（push /tuangou/detail）。
    await tester.tap(find.text('【惠锅限量】单人牛肉无限续自助火锅（不含锅底/小料）'));
    await tester.pumpAndSettle();
    expect(find.text('适用门店'), findsOneWidget);
    expect(find.text('拼团规则'), findsOneWidget);

    // 直接购买 → 独立确认订单页。
    await tester.tap(find.textContaining('直接购买'));
    await tester.pumpAndSettle();
    expect(find.text('确认订单'), findsOneWidget);
    expect(find.text('商品总价'), findsOneWidget);

    // 提交订单 → 收银台页。
    await tester.tap(find.text('提交订单'));
    await tester.pumpAndSettle();
    expect(find.text('收银台'), findsOneWidget);
    expect(find.text('微信支付'), findsOneWidget);

    // 立即支付 → 成功页（券码）。
    await tester.tap(find.text('立即支付'));
    await tester.pumpAndSettle();
    expect(find.text('支付成功'), findsOneWidget);
    expect(find.text('8823 4567 1209'), findsOneWidget);

    // 返回团购：一路 pop 回列表页。
    await tester.tap(find.text('返回团购'));
    await tester.pumpAndSettle();
    expect(find.text('特价团'), findsWidgets);
  });

  testWidgets('团购：2 人拼团 + 加购搭配', (tester) async {
    await tester.pumpWidget(_harness());
    await tester.pumpAndSettle();

    await tester.tap(find.text('【惠锅限量】单人牛肉无限续自助火锅（不含锅底/小料）'));
    await tester.pumpAndSettle();
    expect(find.textContaining('55.3'), findsWidgets);

    await tester.tap(find.textContaining('2人拼团'));
    await tester.pumpAndSettle();
    expect(find.text('确认订单'), findsOneWidget);
    expect(find.textContaining('55.3'), findsWidgets);

    await tester.tap(find.byIcon(Icons.add));
    await tester.pumpAndSettle();
    expect(find.textContaining('90.1'), findsWidgets);
  });

  testWidgets('团购：列表与详情的按钮都有响应', (tester) async {
    await tester.pumpWidget(_harness());
    await tester.pumpAndSettle();

    // 分类 / 筛选条：点击切换选中态（不报错且可继续操作）。
    await tester.tap(find.text('美食'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('排序'));
    await tester.pumpAndSettle();

    // 搜索：弹出选项面板 → 选中后 toast。
    await tester.tap(find.text('搜索'));
    await tester.pumpAndSettle();
    expect(find.text('搜索团购'), findsOneWidget);
    // 搜索框里也有「自助餐」占位文案，选弹层里的那一项（后者在树上更晚）。
    await tester.tap(find.text('自助餐').last);
    await tester.pumpAndSettle();
    expect(find.text('搜索：自助餐'), findsOneWidget);

    // 订单入口：toast。
    await tester.tap(find.text('订单'));
    await tester.pumpAndSettle();
    expect(find.textContaining('暂无团购订单'), findsOneWidget);

    // 进详情：收藏按钮切换图标 + toast。
    await tester.tap(find.text('【惠锅限量】单人牛肉无限续自助火锅（不含锅底/小料）'));
    await tester.pumpAndSettle();
    await tester.tap(find.byIcon(Icons.star_border_rounded));
    await tester.pumpAndSettle();
    expect(find.text('已收藏该团购'), findsOneWidget);
    expect(find.byIcon(Icons.star), findsOneWidget);

    // 拼团规则入口：先滚到可见再点，弹出选项面板。
    await tester.ensureVisible(find.text('查看拼团规则'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('查看拼团规则'));
    await tester.pumpAndSettle();
    expect(find.text('拼团规则'), findsWidgets);
    // 页面里也有「人满成团」步骤文案（非按钮），弹层项是 InkWell。
    await tester.tap(find.widgetWithText(InkWell, '人满成团'));
    await tester.pumpAndSettle();
    expect(find.textContaining('当前步骤'), findsOneWidget);
  });

  testWidgets('团购：真实 asset JSON 驱动完整链路', (tester) async {
    MpApi.fetcher = (path) async {
      final String text = await rootBundle.loadString(path);
      return jsonDecode(text);
    };

    await tester.pumpWidget(_harness());
    await tester.pumpAndSettle();

    const String dealTitle = '【惠锅限量】单人牛肉无限续自助火锅（不含锅底/小料）';
    expect(find.text(dealTitle), findsWidgets);

    await tester.tap(find.text(dealTitle).first);
    await tester.pumpAndSettle();
    expect(find.text('适用门店'), findsOneWidget);

    await tester.tap(find.textContaining('直接购买'));
    await tester.pumpAndSettle();
    expect(find.text('确认订单'), findsOneWidget);

    await tester.tap(find.text('提交订单'));
    await tester.pumpAndSettle();
    expect(find.text('收银台'), findsOneWidget);

    await tester.tap(find.text('立即支付'));
    await tester.pumpAndSettle();
    expect(find.text('支付成功'), findsOneWidget);
  });
}
