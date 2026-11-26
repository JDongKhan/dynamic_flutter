import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';

import '../base/app_navigator.dart';
import '../widgets/mp_ui.dart';

/// 休闲玩乐场景页（同一份代码同时产出原生与 JS 版本）。
@PatchEntry()
class LeisurePage extends StatelessWidget {
  const LeisurePage({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: MpColors.bg,
      body: Stack(
        children: [
          Column(
            children: [
              const _LeisureHeader(),
              Expanded(
                child: ListView(
                  padding: EdgeInsets.zero,
                  children: const [
                    _LeisureSheet(),
                    SizedBox(height: 10),
                  ],
                ),
              ),
              const MpSubNav(items: ['🎡|休闲玩乐', '🎟️|优惠', '✦|小团', '📍|附近活动', '📋|订单'], active: 0),
            ],
          ),
          const Positioned(right: 12, bottom: 96, child: _FloatRank()),
        ],
      ),
    );
  }
}

class _LeisureHeader extends StatelessWidget {
  const _LeisureHeader();

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: const BoxDecoration(
        gradient: LinearGradient(
          begin: Alignment.topLeft,
          end: Alignment.bottomRight,
          colors: [Color(0xFF132A52), Color(0xFF1B3F73), Color(0xFF2C5E9E)],
        ),
      ),
      child: SafeArea(
        bottom: false,
        child: Column(
          children: [
            Padding(
              padding: const EdgeInsets.fromLTRB(8, 4, 14, 0),
              child: Row(
                children: [
                  IconButton(
                    onPressed: () => AppNavigator.back(),
                    icon: const Icon(Icons.chevron_left_rounded, size: 28, color: Colors.white),
                  ),
                  const Text('休闲玩乐', style: TextStyle(fontSize: 18, fontWeight: FontWeight.w700, color: Colors.white)),
                  const SizedBox(width: 6),
                  const Text('📍 跃新园小区', style: TextStyle(fontSize: 10, color: Color(0xBFFFFFFF))),
                  const Spacer(),
                  const Icon(Icons.more_horiz, size: 20, color: Color(0xBFFFFFFF)),
                ],
              ),
            ),
            Padding(
              padding: const EdgeInsets.fromLTRB(12, 4, 12, 0),
              child: Row(
                children: [
                  Expanded(
                    child: Container(
                      height: 38,
                      padding: const EdgeInsets.symmetric(horizontal: 12),
                      decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(19)),
                      child: const Row(
                        children: [
                          Text('🔥', style: TextStyle(fontSize: 13)),
                          SizedBox(width: 6),
                          Text('密室主题榜全新发布', style: TextStyle(fontSize: 12.5, color: Color(0xFF666666))),
                        ],
                      ),
                    ),
                  ),
                  const SizedBox(width: 8),
                  Container(
                    height: 34,
                    padding: const EdgeInsets.symmetric(horizontal: 16),
                    alignment: Alignment.center,
                    decoration: BoxDecoration(color: MpColors.yellow, borderRadius: BorderRadius.circular(17)),
                    child: const Text('搜索', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w700, color: Color(0xFF3A2D00))),
                  ),
                ],
              ),
            ),
            Padding(
              padding: const EdgeInsets.fromLTRB(12, 10, 12, 0),
              child: ClipRRect(
                borderRadius: const BorderRadius.vertical(top: Radius.circular(12)),
                child: Image.asset('assets/escape.jpg', width: double.infinity, height: 94, fit: BoxFit.cover),
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class _LeisureSheet extends StatelessWidget {
  const _LeisureSheet();

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: const BoxDecoration(
        color: Color(0xFFFFFFFF),
        borderRadius: BorderRadius.vertical(top: Radius.circular(14)),
      ),
      padding: const EdgeInsets.only(top: 8),
      child: Column(
        children: [
          const _CatGrid(),
          Row(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              Container(width: 14, height: 3, decoration: BoxDecoration(color: const Color(0xFFFF6B2C), borderRadius: BorderRadius.circular(2))),
              const SizedBox(width: 4),
              Container(width: 14, height: 3, decoration: BoxDecoration(color: const Color(0xFFEDEDED), borderRadius: BorderRadius.circular(2))),
            ],
          ),
          const SizedBox(height: 8),
          const SingleChildScrollView(
            scrollDirection: Axis.horizontal,
            padding: EdgeInsets.symmetric(horizontal: 12),
            child: Row(
              children: [
                _FilterChip(text: '全部', active: true),
                _FilterChip(text: '推拿养生'),
                _FilterChip(text: 'SPA'),
                _FilterChip(text: '休闲足浴'),
              ],
            ),
          ),
          const SizedBox(height: 8),
          const SingleChildScrollView(
            scrollDirection: Axis.horizontal,
            padding: EdgeInsets.symmetric(horizontal: 12),
            child: Row(
              children: [
                Text('附近', style: TextStyle(fontSize: 11.5, color: Color(0xFF555555))),
                SizedBox(width: 14),
                Text('智能排序', style: TextStyle(fontSize: 11.5, color: Color(0xFF555555))),
                SizedBox(width: 14),
                Text('筛选', style: TextStyle(fontSize: 11.5, color: Color(0xFF555555))),
                SizedBox(width: 14),
                Text('🕐 1小时内可订', style: TextStyle(fontSize: 11.5, color: Color(0xFFFF6B2C))),
                SizedBox(width: 14),
                Text('神券', style: TextStyle(fontSize: 11.5, color: Color(0xFFFF6B2C))),
              ],
            ),
          ),
          const SizedBox(height: 6),
          const _StoreCard(
            image: 'assets/spa.jpg',
            name: '洛尘轩轻奢SPA养生',
            rating: '3.4分',
            sold: '400+人消费',
            tags: ['精油SPA', '珠江路沿线'],
            distance: '直线 5.2km',
            price1: '215',
            discount1: '6.6折',
            old1: '¥329',
            desc1: '【手艺绽放】镇店团队',
            price2: '194',
            discount2: '4.9折',
            old2: '¥399',
            desc2: '【即刻预约】过程很放松',
          ),
          const _StoreCard(
            image: 'assets/spa.jpg',
            name: '凯康盲人推拿',
            rating: '暂无星级',
            sold: '3人消费',
            tags: ['推拿养生', '鼓楼区'],
            distance: '直线 4.2km',
            price1: '14.9',
            discount1: '2.8折',
            old1: '¥53.6',
            desc1: '除湿拔罐 15 分钟',
            price2: '23.8',
            discount2: '4.2折',
            old2: '¥58',
            desc2: '全身任选刮痧 | 祛湿刮痧',
          ),
        ],
      ),
    );
  }
}

class _CatGrid extends StatelessWidget {
  const _CatGrid();

  static const _cats = [
    ('👍', '推荐'),
    ('💆', '按摩足疗'),
    ('🛁', '洗浴汗蒸'),
    ('🎤', 'KTV'),
    ('💻', '网吧电竞'),
    ('🎬', '私人影院'),
    ('🎱', '台球馆'),
    ('🃏', '棋牌室'),
    ('🧩', '组局活动'),
    ('🎭', '演出赛事'),
  ];

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.fromLTRB(4, 8, 4, 4),
      child: Column(
        children: [
          Row(children: [for (var i = 0; i < 5; i++) Expanded(child: _LCat(emoji: _cats[i].$1, label: _cats[i].$2))]),
          const SizedBox(height: 12),
          Row(children: [for (var i = 5; i < 10; i++) Expanded(child: _LCat(emoji: _cats[i].$1, label: _cats[i].$2))]),
        ],
      ),
    );
  }
}

class _LCat extends StatelessWidget {
  const _LCat({required this.emoji, required this.label});

  final String emoji;
  final String label;

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        Text(emoji, style: const TextStyle(fontSize: 24)),
        const SizedBox(height: 3),
        Text(label, maxLines: 1, style: const TextStyle(fontSize: 9.5, color: Color(0xFF333333))),
      ],
    );
  }
}

class _FilterChip extends StatelessWidget {
  const _FilterChip({required this.text, this.active = false});

  final String text;
  final bool active;

  @override
  Widget build(BuildContext context) {
    return Container(
      margin: const EdgeInsets.only(right: 8),
      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
      decoration: BoxDecoration(
        color: active ? const Color(0xFFFFF0EC) : const Color(0xFFF7F7F7),
        borderRadius: BorderRadius.circular(12),
      ),
      child: Text(
        text,
        style: TextStyle(fontSize: 11.5, color: active ? const Color(0xFFFF6B2C) : const Color(0xFF555555), fontWeight: active ? FontWeight.w600 : FontWeight.w400),
      ),
    );
  }
}

class _StoreCard extends StatelessWidget {
  const _StoreCard({
    required this.image,
    required this.name,
    required this.rating,
    required this.sold,
    required this.tags,
    required this.distance,
    required this.price1,
    required this.discount1,
    required this.old1,
    required this.desc1,
    required this.price2,
    required this.discount2,
    required this.old2,
    required this.desc2,
  });

  final String image;
  final String name;
  final String rating;
  final String sold;
  final List<String> tags;
  final String distance;
  final String price1;
  final String discount1;
  final String old1;
  final String desc1;
  final String price2;
  final String discount2;
  final String old2;
  final String desc2;

  @override
  Widget build(BuildContext context) {
    return Container(
      margin: const EdgeInsets.fromLTRB(12, 5, 12, 6),
      padding: const EdgeInsets.all(10),
      decoration: BoxDecoration(
        color: const Color(0xFFFFFFFF),
        borderRadius: BorderRadius.circular(12),
        border: Border.all(color: const Color(0xFFF0F0F0), width: 0.6),
      ),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          MpThumb(image: image, width: 86, height: 86, radius: 9),
          const SizedBox(width: 10),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    Expanded(
                      child: Text(name, maxLines: 1, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 14.5, fontWeight: FontWeight.w700)),
                    ),
                    Text(distance, style: const TextStyle(fontSize: 9, color: Color(0xFF999999))),
                  ],
                ),
                const SizedBox(height: 3),
                Text.rich(
                  TextSpan(
                    children: [
                      TextSpan(text: rating, style: const TextStyle(color: Color(0xFFFF7A00), fontWeight: FontWeight.w600)),
                      TextSpan(text: '  $sold', style: const TextStyle(color: Color(0xFF999999))),
                    ],
                  ),
                  style: const TextStyle(fontSize: 9.5),
                ),
                const SizedBox(height: 5),
                Row(
                  children: [
                    for (final tag in tags)
                      Container(
                        margin: const EdgeInsets.only(right: 4),
                        padding: const EdgeInsets.symmetric(horizontal: 4, vertical: 1),
                        decoration: BoxDecoration(color: const Color(0xFFF5F5F5), borderRadius: BorderRadius.circular(3)),
                        child: Text(tag, style: const TextStyle(fontSize: 8.5, color: Color(0xFF777777))),
                      ),
                  ],
                ),
                _DealLine(price: price1, discount: discount1, oldPrice: old1, desc: desc1),
                _DealLine(price: price2, discount: discount2, oldPrice: old2, desc: desc2),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

class _DealLine extends StatelessWidget {
  const _DealLine({required this.price, required this.discount, required this.oldPrice, required this.desc});

  final String price;
  final String discount;
  final String oldPrice;
  final String desc;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.only(top: 6),
      child: Row(
        children: [
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 3, vertical: 1),
            decoration: BoxDecoration(color: const Color(0xFFFF3B30), borderRadius: BorderRadius.circular(3)),
            child: const Text('神券+', style: TextStyle(fontSize: 7.5, color: Colors.white)),
          ),
          const SizedBox(width: 4),
          Text.rich(
            TextSpan(children: [const TextSpan(text: '¥', style: TextStyle(fontSize: 9)), TextSpan(text: price)]),
            style: const TextStyle(fontSize: 14, color: Color(0xFFFF3B2F), fontWeight: FontWeight.w700),
          ),
          const SizedBox(width: 4),
          Text(discount, style: const TextStyle(fontSize: 9, color: Color(0xFFA6A6A6), decoration: TextDecoration.lineThrough)),
          const SizedBox(width: 3),
          Text(oldPrice, style: const TextStyle(fontSize: 9, color: Color(0xFFA6A6A6), decoration: TextDecoration.lineThrough)),
          const SizedBox(width: 4),
          Flexible(
            child: Container(
              padding: const EdgeInsets.symmetric(horizontal: 4, vertical: 1),
              decoration: BoxDecoration(color: const Color(0xFFFFF3E6), borderRadius: BorderRadius.circular(3)),
              child: Text(desc, maxLines: 1, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 8.5, color: Color(0xFFFF6B00))),
            ),
          ),
        ],
      ),
    );
  }
}

class _FloatRank extends StatelessWidget {
  const _FloatRank();

  @override
  Widget build(BuildContext context) {
    return Container(
      width: 58,
      height: 58,
      decoration: BoxDecoration(
        gradient: const LinearGradient(begin: Alignment.topLeft, end: Alignment.bottomRight, colors: [Color(0xFF213B63), Color(0xFF101E36)]),
        shape: BoxShape.circle,
        border: Border.all(color: const Color(0x40FFFFFF), width: 1.5),
      ),
      child: const Column(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          Text('🏆', style: TextStyle(fontSize: 16)),
          Text('密室主题榜', style: TextStyle(fontSize: 8, color: Colors.white)),
        ],
      ),
    );
  }
}
