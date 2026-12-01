import 'package:dynamic_flutter/dynamic_flutter.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:meituan_app/base/api_client.dart';
import 'package:meituan_app/pages/collection_page.dart';
import 'package:meituan_app/viewmodels/collection_vm.dart';

/// 通用分类页（CollectionPage）：`?cat=` → 一份 JSON → 一屏渲染。
void main() {
  late GlobalKey<NavigatorState> navKey;

  setUp(() {
    navKey = GlobalKey<NavigatorState>();
    JsRuntimeManager.navigatorKey = navKey;
    CollectionStore.vm.cat = '';
    CollectionStore.vm.doc = null;
  });

  tearDown(() {
    JsRuntimeManager.navigatorKey = null;
    MpApi.fetcher = null;
  });

  Map<String, dynamic> showsDoc() => <String, dynamic>{
    'title': '演出',
    'subtitle': '音乐会 · 话剧 · 亲子剧场',
    'hero': 'assets/cola.jpg',
    'sections': <dynamic>[
      <String, dynamic>{
        'title': '本周热演',
        'items': <dynamic>[
          <String, dynamic>{
            'image': 'assets/cola.jpg',
            'title': '南京森林音乐会',
            'desc': '周末场 · 19:30',
            'price': '¥180起',
            'origin': '¥280',
            'tag': '热卖',
            'action': '购票',
          },
        ],
      },
    ],
    'notes': <dynamic>['票品一经售出不可退换'],
  };

  Widget host(Widget child) {
    return MaterialApp(navigatorKey: navKey, home: child);
  }

  testWidgets('按 cat 取到数据：标题 / 分组 / 条目 / 说明都渲染', (tester) async {
    String? asked;
    MpApi.fetcher = (String path) async {
      asked = path;
      return showsDoc();
    };

    await tester.pumpWidget(host(const CollectionPage(cat: 'shows')));
    await tester.pumpAndSettle();

    expect(asked, 'assets/api/movie/shows.json');
    expect(find.text('演出'), findsOneWidget);
    expect(find.text('音乐会 · 话剧 · 亲子剧场'), findsOneWidget);
    expect(find.text('本周热演'), findsOneWidget);
    expect(find.text('南京森林音乐会'), findsOneWidget);
    expect(find.text('¥180起'), findsOneWidget);
    expect(find.text('购票'), findsOneWidget);
    expect(find.text('票品一经售出不可退换'), findsOneWidget);
  });

  testWidgets('数据读不到时显式提示，不静默降级', (tester) async {
    MpApi.fetcher = (String path) async => null;

    await tester.pumpWidget(host(const CollectionPage(cat: 'shows')));
    await tester.pumpAndSettle();

    expect(find.textContaining('没读到'), findsOneWidget);
  });

  test('八个分类各有一份 JSON，路径互不重复', () {
    expect(collectionSources.length, 8);
    final Set<String> paths = <String>{};
    for (final String path in collectionSources.values) {
      expect(path.startsWith('assets/api/'), isTrue, reason: path);
      expect(path.endsWith('.json'), isTrue, reason: path);
      paths.add(path);
    }
    expect(paths.length, collectionSources.length);
  });
}
