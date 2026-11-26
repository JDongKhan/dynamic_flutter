import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:meituan_app/base/api_client.dart';
import 'package:meituan_app/pages/cart_page.dart';

/// 购物车交互：全选 / 数量加减 / 合计实时更新。
Future<Object?> _cartFetch(String path) async {
  if (path != 'assets/api/cart.json') return null;
  return {
    'stores': [
      {
        'name': '小象超市',
        'tag': '30分钟达',
        'exchange': '全场换购',
        'lines': [
          {
            'image': 'assets/tomato_mix.jpg',
            'name': 'A',
            'desc': 'a',
            'price': 10.9,
            'count': 1,
            'checked': true,
          },
          {
            'image': 'assets/tomato_plain.jpg',
            'name': 'B',
            'desc': 'b',
            'price': 6.99,
            'count': 3,
            'checked': true,
          },
        ],
      },
      {
        'name': '水浒烤肉',
        'tag': '到店吃',
        'lines': [
          {
            'image': 'assets/buffet.jpg',
            'name': 'C',
            'desc': 'c',
            'price': 149,
            'count': 1,
            'service': true,
            'checked': true,
          },
        ],
      },
      {
        'name': '京兆刘福记',
        'tag': '到店吃',
        'lines': [
          {
            'image': 'assets/duck.jpg',
            'name': 'D',
            'desc': 'd',
            'price': 68,
            'count': 1,
            'service': true,
            'checked': false,
          },
        ],
      },
    ],
  };
}

void main() {
  setUp(() {
    MpApi.fetcher = _cartFetch;
  });

  tearDown(() {
    MpApi.fetcher = null;
  });

  testWidgets('购物车：全选与数量加减驱动合计', (tester) async {
    await tester.pumpWidget(const MaterialApp(home: CartPage()));
    await tester.pumpAndSettle();

    // 10.9 * 1 + 6.99 * 3 + 149 = 180.87（68 元那件未勾选）。
    expect(find.text('¥180.87'), findsOneWidget);

    // 全选 → 加上 68。
    await tester.tap(find.text('全选'));
    await tester.pumpAndSettle();
    expect(find.text('¥248.87'), findsOneWidget);

    // 第一件商品 +1 → 再加 10.9。
    await tester.tap(find.text('+').first);
    await tester.pumpAndSettle();
    expect(find.text('¥259.77'), findsOneWidget);

    // 第一件商品 -1 → 回到一件。
    await tester.tap(find.text('−').first);
    await tester.pumpAndSettle();
    expect(find.text('¥248.87'), findsOneWidget);
  });
}
