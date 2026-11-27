import 'package:dynamic_flutter/dynamic_flutter.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:meituan_app/app.dart';
import 'package:meituan_app/base/api_client.dart';
import 'package:meituan_app/base/mp_tab_host.dart';
import 'package:meituan_app/base/mp_tab_host_impl.dart';
import 'package:meituan_app/base/route_mode_service.dart';
import 'package:meituan_app/base/route_registry.dart';

/// 酒店旅行两条链路用的最小假数据：首页入口 + 酒店 / 房型 / 火车方案 / 车次详情。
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
            'emoji': '🏨',
            'label': i == 0 ? '酒店民宿' : '分类$i',
            'route': i == 0 ? '/travel' : '',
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
  if (path == 'assets/api/travel/hotels.json') {
    return {
      'city': '绍兴',
      'checkIn': '住 11.27',
      'checkOut': '离 11.28',
      'keyword': '鲁迅故里',
      'sorts': ['智能排序', '位置距离', '价格·星级', '筛选'],
      'chips': ['神券商家', '2年以内', '免费停车场'],
      'items': [
        {
          'id': 'h1',
          'badge': '美团住吧',
          'badgeKind': 'pip',
          'image': 'assets/hotel_mile.jpg',
          'name': '里程酒店(柯桥中国轻纺城地铁站店)',
          'type': '高档型',
          'crown': true,
          'rating': '4.7',
          'ratingWord': '棒',
          'quote': '“家庭房儿童拖鞋，细节满分”',
          'where': '近中国轻纺城地铁站',
          'tags': ['住就送·20元券包', '停车场'],
          'stat': '连续46位住客好评',
          'statKind': 'good',
          'sales': '3万+消费',
          'price': 102,
          'origin': 220,
          'coupon': '神券',
          'cut': '立减118',
        },
      ],
    };
  }
  if (path == 'assets/api/travel/hotel.json') {
    return {
      'gallery': [
        {'image': 'assets/hotel_ext.jpg', 'tab': '封面'},
      ],
      'live': true,
      'name': '里程酒店(柯桥中国轻纺城地铁站店)',
      'type': '经济型',
      'opened': '2013年开业',
      'brand': '锦江旗下',
      'crown': true,
      'sales': '3万+',
      'salesLabel': '销量',
      'latest': '7分钟前',
      'latestLabel': '最新预订',
      'amenities': [
        {'icon': '🛏', 'label': '品牌床垫'},
      ],
      'rating': '4.7',
      'ratingWord': '棒',
      'reviews': '5285条',
      'quote': '“机器人送货超有特色”',
      'distance': '距明珠广场地铁站驾车1.6公里，约6分钟',
      'address': '柯桥地区',
      'coupons': ['支付红包5'],
      'tabs': ['预订', '评价', '设施', '周边'],
      'date': {
        'checkIn': '11月27日',
        'inLabel': '今天',
        'nights': '1晚',
        'checkOut': '11月28日',
        'outLabel': '明天',
        'rooms': '1间 · 1人',
      },
      'quickChips': ['黄金会员', '大床房'],
      'rooms': [
        {
          'id': 'r1',
          'name': '高级大床',
          'hint': '柔光窗帘映衬宁静舒适大床',
          'image': 'assets/hotel_king.jpg',
          'desc': '1张1.8米大床 | 16-20m² | 2人入住',
          'policy': '无早餐 | 不可取消',
          'tags': ['住就送·20元券包'],
          'price': 119,
          'left': 2,
          'breakfast': '无早餐',
          'window': '窗户较小',
          'smoke': '禁烟',
          'cancel': '不可取消',
          'confirm': '预计5分钟确认',
        },
      ],
      'member': {
        'level': '黄金会员',
        'stars': 4,
        'noDiscount': '暂无可用优惠',
        'benefits': [
          {'title': '延迟退房至14:00', 'sub': '安心离店不匆忙'},
        ],
      },
      'roomTip': '客房紧张 该客房仅剩最后1间，马上下单以免错失！',
      'guest': {
        'name': '王金东',
        'phone': '185 5182 3061',
        'arrive': '11月27日 21:00前',
      },
    };
  }
  if (path == 'assets/api/travel/trains.json') {
    return {
      'from': '南京',
      'to': '绍兴',
      'swapTip': '轻松换城市',
      'headline': '当日无直飞 推荐火车出行',
      'sectionTitle': '火车出行',
      'aiTip': '无直飞航班？小团帮你选择出行方案',
      'dates': [
        {'week': '周五', 'day': '今天', 'date': '11.27', 'price': '¥-'},
        {'week': '周六', 'day': '28', 'date': '11.28', 'price': '¥54.5'},
      ],
      'options': [
        {
          'id': 't1',
          'tag': '价格最低中转',
          'depart': '22:26',
          'fromStation': '南京南',
          'arrive': '05:34',
          'arriveNext': '+1',
          'toStation': '绍兴',
          'duration': '全程7时8分',
          'transfer': '马鞍山东|芜湖',
          'transferTime': '换乘2时25分',
          'kind': '高铁转普快',
          'legs': [
            {'code': 'C3657', 'seat': '二等座', 'stock': '有票'},
            {'code': 'V3403', 'seat': '硬座', 'stock': '1张'},
          ],
          'price': '70.5',
          'priceList': ['73'],
        },
      ],
    };
  }
  if (path == 'assets/api/travel/train.json') {
    return {
      'dateHead': '11月27日 今天出发',
      'notice': '购票须知',
      'depart': '22:26',
      'fromStation': '南京南站',
      'arrive': '05:34',
      'arriveNext': '+1',
      'toStation': '绍兴站',
      'duration': '全程7小时8分钟',
      'transfer': '马鞍山东|芜湖',
      'transferTime': '换乘2时25分',
      'warning': '余票紧张 仅剩 1 张，建议尽快下单',
      'legs': [
        {
          'index': 1,
          'dateText': '11月27日 今天',
          'code': 'C3657',
          'badge': '静',
          'departTime': '22:26',
          'arriveTime': '22:42',
          'from': '南京南',
          'to': '马鞍山东',
          'seats': [
            {'id': 's11', 'name': '二等座', 'price': '17', 'priceNum': 17, 'stock': '有票'},
          ],
        },
        {
          'index': 2,
          'dateText': '11月28日 明天',
          'code': 'V3403',
          'badge': '',
          'departTime': '01:07',
          'arriveTime': '05:34',
          'from': '芜湖',
          'to': '绍兴',
          'seats': [
            {'id': 's21', 'name': '硬座', 'price': '53.5', 'priceNum': 53.5, 'stock': '1张'},
          ],
        },
      ],
      'transferNote': '异站换乘 请在 2时25分 内完成换乘',
      'transferHelp': '如何换乘?',
      'loginTip': '登录12306账号 出票快，成功率高',
      'loginBtn': '去登录',
      'passengerTitle': '请选择乘车人',
      'passengerTip': '填好乘车人信息后即可提交订单',
      'addPassenger': '添加/修改乘车人（成人/学生/儿童）',
      'passengerChoices': ['王金东（成人）'],
      'phone': '185 5182 3061',
      'agreement': '点击提交订单表示已阅读并同意《预订须知》',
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

  testWidgets('酒店旅行：酒店列表 → 详情 → 确认订单 → 支付成功', (tester) async {
    JsRuntimeManager.navigatorKey = appNavigatorKey;
    // 与 macOS 窗口一致（916×1600 逻辑像素），避免窄屏把行内元素挤到溢出
    tester.view.physicalSize = const Size(1832, 3200);
    tester.view.devicePixelRatio = 2.0;
    addTearDown(tester.view.resetPhysicalSize);
    addTearDown(tester.view.resetDevicePixelRatio);

    await tester.pumpWidget(const MeituanApp());
    await tester.pumpAndSettle();

    // 1. 首页金刚区 → 酒店旅行查询页（酒店民宿页签）
    await tester.tap(find.text('酒店民宿'));
    await tester.pumpAndSettle();
    expect(find.text('酒店旅行'), findsWidgets);
    expect(find.text('找酒店'), findsOneWidget);

    // 1.1 查询页「找酒店」→ 酒店查询列表
    await tester.tap(find.text('找酒店'));
    await tester.pumpAndSettle();
    expect(find.text('里程酒店(柯桥中国轻纺城地铁站店)'), findsOneWidget);
    expect(find.text('¥102'), findsOneWidget);

    // 2. 点酒店卡片 → 详情页
    await tester.tap(find.text('里程酒店(柯桥中国轻纺城地铁站店)'));
    await tester.pumpAndSettle();
    expect(find.text('高级大床'), findsWidgets);
    expect(find.textContaining('119'), findsWidgets);

    // 3. 房型「抢」→ 确认订单
    await tester.tap(find.text('抢'));
    await tester.pumpAndSettle();
    expect(find.text('确认订单'), findsOneWidget);
    expect(find.textContaining('客房紧张'), findsOneWidget);
    expect(find.text('王金东'), findsOneWidget);

    // 4. 极速支付 → 支付成功
    await tester.tap(find.text('极速支付'));
    await tester.pumpAndSettle();
    expect(find.text('支付成功'), findsOneWidget);
    expect(find.text('HT2611270001'), findsOneWidget);
  });

  testWidgets('酒店旅行：火车方案 → 车次预订 → 提交订单', (tester) async {
    JsRuntimeManager.navigatorKey = appNavigatorKey;
    // 与 macOS 窗口一致（916×1600 逻辑像素），避免窄屏把行内元素挤到溢出
    tester.view.physicalSize = const Size(1832, 3200);
    tester.view.devicePixelRatio = 2.0;
    addTearDown(tester.view.resetPhysicalSize);
    addTearDown(tester.view.resetDevicePixelRatio);

    await tester.pumpWidget(const MeituanApp());
    await tester.pumpAndSettle();

    await tester.tap(find.text('酒店民宿'));
    await tester.pumpAndSettle();

    // 1. 查询页切到「机票火车票」页签 → 「找机票」→ 火车查询列表
    await tester.tap(find.text('机票火车票').last);
    await tester.pumpAndSettle();
    expect(find.text('找机票'), findsOneWidget);
    await tester.tap(find.text('找机票'));
    await tester.pumpAndSettle();
    expect(find.text('火车出行'), findsOneWidget);
    expect(find.text('价格最低中转'), findsOneWidget);

    // 2. 点方案卡片 → 车次预订
    await tester.tap(find.text('价格最低中转'));
    await tester.pumpAndSettle();
    expect(find.text('11月27日 今天出发'), findsWidgets);
    expect(find.textContaining('余票紧张'), findsOneWidget);

    // 3. 添加乘车人 → 提交订单
    await tester.tap(find.text('添加/修改乘车人（成人/学生/儿童）'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('王金东（成人）'));
    await tester.pumpAndSettle();
    expect(find.textContaining('70.5'), findsWidgets);

    await tester.tap(find.text('提交订单'));
    await tester.pumpAndSettle();
    expect(find.text('订单已提交，正在出票'), findsOneWidget);
    expect(find.text('TR26112701'), findsOneWidget);
  });
}
