import 'package:dynamic_flutter/dynamic_flutter.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:meituan_app/app.dart';
import 'package:meituan_app/base/api_client.dart';
import 'package:meituan_app/base/mp_tab_host.dart';
import 'package:meituan_app/base/mp_tab_host_impl.dart';
import 'package:meituan_app/base/route_mode_service.dart';
import 'package:meituan_app/base/route_registry.dart';

/// 外卖下单链路用的最小假数据：首页入口 + 一家带菜单的店 + 收银台配置。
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
        for (var i = 0; i < 15; i++)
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
    return {'filters': ['推荐'], 'items': []};
  }
  if (path == 'assets/api/waimai/address.json') {
    return {
      'selected': 0,
      'addresses': [
        {
          'name': '跃新园小区-4栋 3单元306',
          'detail': '玄武区锁金村街道',
          'contact': '金东先生',
          'phone': '18551823061',
        },
      ],
    };
  }
  if (path == 'assets/api/waimai/floors.json') {
    return {
      'floors': [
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
  if (path == 'assets/api/waimai/merchants.json') {
    return {
      'items': [
        {
          'image': 'assets/duck.jpg',
          'name': '东东卤菜店',
          'rating': '4.6',
          'sales': '月售100+',
          'avg': '人均￥20',
          'minOrder': '起送￥20',
          'minFee': 20,
          'menu': 'lucai',
          'free': true,
          'distance': '0.4km',
          'time': '15分钟',
          'delivery': '美团快送',
          'tags': [
            {'text': '神券', 'kind': 'orange'},
          ],
        },
      ],
    };
  }
  if (path == 'assets/api/waimai/store.json') {
    return {
      'menus': {
        'lucai': {
          'notice': '本店食材每日现卤',
          'packFee': 1.9,
          'deliveryFee': 3.4,
          'eta': '20:11-20:21',
          'avgEta': '平均15分钟',
          'coupons': [],
          'promos': [],
          'categories': [
            {'id': 'rec', 'name': '推荐', 'emoji': '🍱'},
            {'id': 'set', 'name': '招牌套餐', 'emoji': '🍚'},
          ],
          'dishes': [
            {
              'id': 'd101',
              'cat': 'set',
              'rec': true,
              'name': '烤鸭饭(烤鸭+米饭+素拼+饮)',
              'image': 'assets/duck.jpg',
              'sales': '月售5',
              'price': 25.8,
              'origin': 36.9,
              'tags': ['招牌', '套餐'],
              'desc': '米饭1碗+素拼+脆皮烤鸭+冰红茶',
              'button': '选套餐',
              'combo': [
                {'name': '精致香米饭1碗', 'spec': '400克', 'image': 'assets/food_table.jpg'},
                {'name': '素拼一份', 'spec': '1碗', 'image': 'assets/food_table.jpg'},
                {'name': '脆皮烤鸭', 'spec': '小份', 'image': 'assets/duck.jpg'},
                {'name': '冰红茶', 'spec': '250ml', 'image': 'assets/cola.jpg'},
              ],
            },
            {
              'id': 'd102',
              'cat': 'set',
              'rec': true,
              'name': '脆皮烤鸭',
              'image': 'assets/duck.jpg',
              'sales': '月售15',
              'price': 16.9,
              'origin': 23.9,
              'tags': ['招牌'],
              'desc': '肉质细嫩',
              'button': '选规格',
              'specs': [
                {'name': '小份', 'desc': '约半斤', 'price': 16.9, 'origin': 23.9},
                {'name': '整只', 'desc': '约两斤', 'price': 32.9, 'origin': 45.9},
              ],
            },
          ],
        },
      },
    };
  }
  if (path == 'assets/api/waimai/pay.json') {
    return {
      'redPacket': {'amount': 3},
      'invoice': '未选择',
      'rights': ['号码保护', '放心吃', '青山公益'],
      'groups': [
        {
          'title': '',
          'rows': [
            {'id': 'fast', 'title': '极速支付', 'desc': '再减¥0.02', 'cut': 0.02},
            {'id': 'monthly', 'title': '美团月付', 'desc': '再减¥0.04', 'cut': 0.04},
          ],
        },
        {
          'title': '美团支付',
          'rows': [
            {'id': 'cmb4551', 'title': '招商银行储蓄卡(4551)', 'desc': '', 'cut': 0},
            {'id': 'cmb8183', 'title': '招商银行储蓄卡(8183)', 'desc': '', 'cut': 0},
          ],
        },
        {
          'title': '',
          'rows': [
            {'id': 'wechat', 'title': '微信支付', 'desc': '', 'cut': 0},
            {'id': 'friend', 'title': '找人代付', 'desc': '', 'cut': 0},
          ],
        },
      ],
    };
  }
  return null;
}

void main() {
  setUp(() async {
    MpApi.fetcher = _fakeFetch;
    installTabHost();
    for (final info in mpRouteInfos) {
      await RouteModeService.instance.setMode(
        info.route,
        RouteModeService.modeNative,
      );
    }
  });

  tearDown(() {
    MpApi.fetcher = null;
    mpTabHostBuilder = null;
  });

  testWidgets('外卖：选店 → 加购物车 → 确认订单 → 收银台 → 支付成功', (tester) async {
    JsRuntimeManager.navigatorKey = appNavigatorKey;
    tester.view.physicalSize = const Size(1116, 2400);
    tester.view.devicePixelRatio = 3.0;
    addTearDown(tester.view.resetPhysicalSize);
    addTearDown(tester.view.resetDevicePixelRatio);

    await tester.pumpWidget(const MeituanApp());
    await tester.pumpAndSettle();

    // 1. 首页 → 外卖（选店列表）
    await tester.tap(find.text('外卖'));
    await tester.pumpAndSettle();
    expect(find.text('附近商家'), findsOneWidget);

    // 2. 点商家卡片进店（点菜页）
    await tester.tap(find.text('东东卤菜店'));
    await tester.pumpAndSettle();
    expect(find.text('烤鸭饭(烤鸭+米饭+素拼+饮)'), findsOneWidget);
    expect(find.text('20元起送'), findsOneWidget);

    // 3. 打开套餐弹层 → 加入购物车
    await tester.tap(find.text('选套餐'));
    await tester.pumpAndSettle();
    expect(find.text('套餐包含'), findsOneWidget);

    await tester.tap(find.text('加入购物车'));
    await tester.pumpAndSettle();
    // 已选商品面板 + 结算按钮出现
    expect(find.text('去结算'), findsOneWidget);

    // 4. 去结算 → 确认订单
    await tester.tap(find.text('去结算'));
    await tester.pumpAndSettle();
    expect(find.text('确认订单'), findsOneWidget);
    expect(find.textContaining('¥25.8'), findsWidgets);

    // 5. 立即支付 → 收银台
    await tester.tap(find.text('立即支付'));
    await tester.pumpAndSettle();
    expect(find.text('收银台'), findsOneWidget);
    expect(find.text('美团月付'), findsOneWidget);

    // 6. 收银台立即支付 → 支付成功
    await tester.tap(find.text('立即支付'));
    await tester.pumpAndSettle();
    expect(find.text('支付成功'), findsOneWidget);
    expect(find.text('查看订单'), findsOneWidget);

    // 7. 返回首页，购物车已清空
    await tester.tap(find.text('返回首页'));
    await tester.pumpAndSettle();
    expect(find.text('附近商家'), findsOneWidget);
  });
}
