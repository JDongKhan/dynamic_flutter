import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';

import '../base/app_navigator.dart';
import '../widgets/mp_ui.dart';

/// 闪购场景页（同一份代码同时产出原生与 JS 版本）。
@PatchEntry()
class FlashPage extends StatelessWidget {
  const FlashPage({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: MpColors.bg,
      body: Stack(
        children: [
          Column(
            children: [
              const _FlashHeader(),
              Expanded(
                child: ListView(
                  padding: const EdgeInsets.only(bottom: 10),
                  children: const [
                    _TodayDeals(),
                    _FlashCats(),
                    _FlashFilter(),
                    _FlashStore(
                      thumb: 'assets/veg.jpg',
                      thumbBadge: '火锅季',
                      brand: '美团自营',
                      brandColor: Color(0xFFFF6B00),
                      name: '小象超市（玄武红山店）',
                      delivery: '商家自配',
                      rating: '4.6分',
                      start: '起送¥19.8',
                      free: '满¥35免配送费',
                      distance: '3.0km',
                      sold: '月售8000+',
                      coupon: '¥6',
                      couponDesc: '满79可用 · 全店通用',
                      goods: [
                        _Goods(image: 'assets/meat_platter.jpg', name: '原切牛肉卷', price: '48.9', oldPrice: '¥68'),
                        _Goods(image: 'assets/tomato_mix.jpg', name: '缤纷小番茄 400g', price: '17.31', oldPrice: '¥27'),
                        _Goods(image: 'assets/tomato_plain.jpg', name: '千禧小番茄 500g', price: '4.69', oldPrice: '¥7.9'),
                        _Goods(image: 'assets/skewers.jpg', name: '烧烤肉串', price: '16.8', oldPrice: '¥28'),
                      ],
                    ),
                    _FlashStore(
                      thumb: 'assets/burger.jpg',
                      brand: '品牌',
                      brandColor: Color(0xFF2F7BFF),
                      name: '好想来品牌零食（花园路店）',
                      delivery: '美团配送',
                      rating: '4.4分',
                      start: '起送¥20',
                      free: '满¥20免配送费',
                      distance: '1.8km',
                      sold: '月售3000+',
                      goods: [
                        _Goods(image: 'assets/lemonade.jpg', name: '冰鲜柠檬水', price: '6.9'),
                        _Goods(image: 'assets/burger.jpg', name: '香辣鸡腿堡', price: '12.9'),
                        _Goods(image: 'assets/duck.jpg', name: '烤鸭半只', price: '29.9'),
                        _Goods(image: 'assets/latte.jpg', name: '茉莉拿铁', price: '9.9'),
                      ],
                    ),
                    SizedBox(height: 8),
                  ],
                ),
              ),
              const MpSubNav(items: ['⚡|闪购', '🧧|奥雪生日会', '🎟️|神券', '🏠|宅家', '📋|订单'], active: 0),
            ],
          ),
          const Positioned(right: 14, bottom: 96, child: _CartFab()),
        ],
      ),
    );
  }
}

class _FlashHeader extends StatelessWidget {
  const _FlashHeader();

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: const BoxDecoration(
        gradient: LinearGradient(
          begin: Alignment.topCenter,
          end: Alignment.bottomCenter,
          colors: [Color(0xFFFFF7D9), Color(0xFFFFFDF2), Color(0xFFF5F5F5)],
          stops: [0.0, 0.7, 1.0],
        ),
      ),
      child: SafeArea(
        bottom: false,
        child: Column(
          children: [
            Padding(
              padding: const EdgeInsets.fromLTRB(8, 4, 12, 0),
              child: Row(
                children: [
                  IconButton(
                    onPressed: () => AppNavigator.back(),
                    icon: const Icon(Icons.chevron_left_rounded, size: 28, color: Color(0xFF111111)),
                  ),
                  const Text('闪购', style: TextStyle(fontSize: 19, fontWeight: FontWeight.w700)),
                  const SizedBox(width: 4),
                  const Text('跃新园小区', style: TextStyle(fontSize: 11.5, color: Color(0xFF555555))),
                  const Icon(Icons.chevron_right, size: 14, color: Color(0xFF666666)),
                  const Spacer(),
                  Container(
                    padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
                    decoration: BoxDecoration(color: const Color(0xFFFFE6E3), borderRadius: BorderRadius.circular(8)),
                    child: const Text('国家补贴', style: TextStyle(fontSize: 9.5, color: Color(0xFFE2371E))),
                  ),
                  const SizedBox(width: 6),
                  const Icon(Icons.more_horiz, size: 18, color: Color(0xFF555555)),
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
                          Text('🔍', style: TextStyle(fontSize: 13)),
                          SizedBox(width: 6),
                          Expanded(
                            child: Text(
                              '价探秋冬好物低至5折',
                              maxLines: 1,
                              overflow: TextOverflow.ellipsis,
                              style: TextStyle(fontSize: 12.5, color: Color(0xFF999999)),
                            ),
                          ),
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
              padding: const EdgeInsets.fromLTRB(12, 10, 12, 12),
              child: Container(
                padding: const EdgeInsets.fromLTRB(12, 10, 10, 10),
                decoration: BoxDecoration(
                  gradient: const LinearGradient(colors: [Color(0xFFFFE9A8), Color(0xFFFFD54F)]),
                  borderRadius: BorderRadius.circular(12),
                ),
                child: Row(
                  children: [
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          const Text('冬日暖锅 即刻到家', style: TextStyle(fontSize: 15, fontWeight: FontWeight.w800, color: Color(0xFF5A3D00))),
                          const SizedBox(height: 3),
                          const Text('领券满49减12元', style: TextStyle(fontSize: 10.5, color: Color(0xFF8A6D00))),
                          const SizedBox(height: 6),
                          Container(
                            padding: const EdgeInsets.symmetric(horizontal: 9, vertical: 3),
                            decoration: BoxDecoration(color: const Color(0xFF3A2D00), borderRadius: BorderRadius.circular(10)),
                            child: const Text('立即领券 ›', style: TextStyle(fontSize: 9.5, fontWeight: FontWeight.w600, color: Color(0xFFFFE9A8))),
                          ),
                        ],
                      ),
                    ),
                    MpThumb(image: 'assets/drinks_row.jpg', width: 72, height: 62, radius: 8),
                  ],
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class _TodayDeals extends StatelessWidget {
  const _TodayDeals();

  static const _deals = [
    ('assets/cola.jpg', '4.9'),
    ('assets/beer.jpg', '7.9'),
    ('assets/drinks_row.jpg', '16'),
    ('assets/latte.jpg', '4.9'),
  ];

  @override
  Widget build(BuildContext context) {
    return MpSection(
      margin: const EdgeInsets.fromLTRB(8, 8, 8, 0),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const Row(
            children: [
              Text('每日神价', style: TextStyle(fontSize: 15, fontWeight: FontWeight.w700)),
              SizedBox(width: 5),
              Text('官方补贴 天天低价', style: TextStyle(fontSize: 8.5, color: Color(0xFFFF4B2B))),
              Spacer(),
              Text('12元优惠待领', style: TextStyle(fontSize: 9, color: Color(0xFFFF6B00))),
            ],
          ),
          const SizedBox(height: 10),
          Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              for (var i = 0; i < _deals.length; i++) ...[
                if (i > 0) const SizedBox(width: 7),
                Expanded(child: _DealProduct(image: _deals[i].$1, price: _deals[i].$2)),
              ],
            ],
          ),
        ],
      ),
    );
  }
}

class _DealProduct extends StatelessWidget {
  const _DealProduct({required this.image, required this.price});

  final String image;
  final String price;

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        ClipRRect(
          borderRadius: BorderRadius.circular(8),
          child: AspectRatio(aspectRatio: 1, child: Image.asset(image, fit: BoxFit.cover)),
        ),
        const SizedBox(height: 4),
        Text.rich(
          TextSpan(children: [const TextSpan(text: '¥', style: TextStyle(fontSize: 8.5)), TextSpan(text: price)]),
          style: const TextStyle(fontSize: 14, color: Color(0xFFFF3B2F), fontWeight: FontWeight.w700),
        ),
        const Text('到手价', style: TextStyle(fontSize: 8, color: Color(0xFF999999))),
      ],
    );
  }
}

class _FlashCats extends StatelessWidget {
  const _FlashCats();

  @override
  Widget build(BuildContext context) {
    return MpSection(
      margin: const EdgeInsets.fromLTRB(8, 8, 8, 0),
      padding: const EdgeInsets.symmetric(horizontal: 4, vertical: 10),
      child: const Row(
        children: [
          Expanded(child: _FCat(emoji: '⭐', label: '附近商家', color: Color(0xFFFFF3D6))),
          Expanded(child: _FCat(emoji: '🏪', label: '超市便利', color: Color(0xFFE8F4FF))),
          Expanded(child: _FCat(emoji: '🥬', label: '蔬菜水果', color: Color(0xFFE9F8E8))),
          Expanded(child: _FCat(emoji: '🍷', label: '名酒精酿', color: Color(0xFFFFEDE6))),
          Expanded(child: _FCat(emoji: '📱', label: '手机家电', color: Color(0xFFF0E9FF))),
          Expanded(child: _FCat(emoji: '💄', label: '美妆个护', color: Color(0xFFFFE9F3))),
        ],
      ),
    );
  }
}

class _FCat extends StatelessWidget {
  const _FCat({required this.emoji, required this.label, required this.color});

  final String emoji;
  final String label;
  final Color color;

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        Container(
          width: 38,
          height: 38,
          decoration: BoxDecoration(color: color, shape: BoxShape.circle),
          alignment: Alignment.center,
          child: Text(emoji, style: const TextStyle(fontSize: 19)),
        ),
        const SizedBox(height: 4),
        Text(label, maxLines: 1, style: const TextStyle(fontSize: 9, color: Color(0xFF444444))),
      ],
    );
  }
}

class _FlashFilter extends StatelessWidget {
  const _FlashFilter();

  @override
  Widget build(BuildContext context) {
    return const SingleChildScrollView(
      scrollDirection: Axis.horizontal,
      padding: EdgeInsets.symmetric(horizontal: 12, vertical: 9),
      child: Row(
        children: [
          Text('综合排序', style: TextStyle(fontSize: 12, color: Color(0xFF555555))),
          SizedBox(width: 14),
          Text('神券商家', style: TextStyle(fontSize: 12, fontWeight: FontWeight.w700, color: Color(0xFFFF4B2B))),
          SizedBox(width: 14),
          Text('15分钟达', style: TextStyle(fontSize: 12, color: Color(0xFF555555))),
          SizedBox(width: 14),
          Text('免配送费', style: TextStyle(fontSize: 12, color: Color(0xFF555555))),
          SizedBox(width: 14),
          Text('⚙', style: TextStyle(fontSize: 12, color: Color(0xFF555555))),
        ],
      ),
    );
  }
}

class _Goods {
  const _Goods({required this.image, required this.name, required this.price, this.oldPrice});

  final String image;
  final String name;
  final String price;
  final String? oldPrice;
}

class _FlashStore extends StatelessWidget {
  const _FlashStore({
    required this.thumb,
    required this.brand,
    required this.brandColor,
    required this.name,
    required this.delivery,
    required this.rating,
    required this.start,
    required this.free,
    required this.distance,
    required this.sold,
    required this.goods,
    this.thumbBadge,
    this.coupon,
    this.couponDesc,
  });

  final String thumb;
  final String name;
  final String brand;
  final Color brandColor;
  final String delivery;
  final String rating;
  final String start;
  final String free;
  final String distance;
  final String sold;
  final List<_Goods> goods;
  final String? thumbBadge;
  final String? coupon;
  final String? couponDesc;

  @override
  Widget build(BuildContext context) {
    return Container(
      margin: const EdgeInsets.fromLTRB(8, 0, 8, 8),
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(color: const Color(0xFFFFFFFF), borderRadius: BorderRadius.circular(12)),
      child: Column(
        children: [
          Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Stack(
                children: [
                  MpThumb(image: thumb, width: 56, height: 56, radius: 8),
                  if (thumbBadge != null)
                    Positioned(
                      left: 0,
                      bottom: 0,
                      child: Container(
                        padding: const EdgeInsets.symmetric(horizontal: 3, vertical: 1),
                        decoration: const BoxDecoration(
                          color: Color(0xCCFF4B2B),
                          borderRadius: BorderRadius.only(bottomLeft: Radius.circular(8)),
                        ),
                        child: Text(thumbBadge!, style: const TextStyle(fontSize: 7.5, color: Colors.white)),
                      ),
                    ),
                ],
              ),
              const SizedBox(width: 9),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Row(
                      children: [
                        Container(
                          margin: const EdgeInsets.only(right: 4),
                          padding: const EdgeInsets.symmetric(horizontal: 3, vertical: 1),
                          decoration: BoxDecoration(color: const Color(0xFFFFF1E6), borderRadius: BorderRadius.circular(3)),
                          child: Text(brand, style: TextStyle(fontSize: 8.5, color: brandColor)),
                        ),
                        Expanded(
                          child: Text(name, maxLines: 1, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 13.5, fontWeight: FontWeight.w700)),
                        ),
                        Container(
                          margin: const EdgeInsets.only(left: 4),
                          padding: const EdgeInsets.symmetric(horizontal: 3, vertical: 1),
                          decoration: BoxDecoration(color: const Color(0xFFF5F5F5), borderRadius: BorderRadius.circular(3)),
                          child: Text(delivery, style: const TextStyle(fontSize: 8, color: Color(0xFF888888))),
                        ),
                      ],
                    ),
                    const SizedBox(height: 4),
                    Text.rich(
                      TextSpan(
                        children: [
                          TextSpan(text: rating, style: const TextStyle(color: Color(0xFFFF6B00), fontWeight: FontWeight.w700)),
                          TextSpan(text: '  $start  $free', style: const TextStyle(color: Color(0xFF777777))),
                        ],
                      ),
                      style: const TextStyle(fontSize: 9.5),
                    ),
                    const SizedBox(height: 3),
                    Row(
                      children: [
                        const Expanded(child: Text('近期下单用户好评不断', maxLines: 1, overflow: TextOverflow.ellipsis, style: TextStyle(fontSize: 9, color: Color(0xFFAAAAAA)))),
                        Text(distance, style: const TextStyle(fontSize: 9, color: Color(0xFF777777))),
                        const SizedBox(width: 5),
                        Text(sold, style: const TextStyle(fontSize: 9, color: Color(0xFF777777))),
                      ],
                    ),
                  ],
                ),
              ),
            ],
          ),
          if (coupon != null)
            Container(
              margin: const EdgeInsets.only(top: 9),
              padding: const EdgeInsets.symmetric(horizontal: 9, vertical: 7),
              decoration: BoxDecoration(color: const Color(0xFFFFF7F5), borderRadius: BorderRadius.circular(8)),
              child: Row(
                children: [
                  Text(coupon!, style: const TextStyle(fontSize: 15, fontWeight: FontWeight.w700, color: Color(0xFFFF3B2F))),
                  const SizedBox(width: 7),
                  Expanded(child: Text(couponDesc!, style: const TextStyle(fontSize: 9, color: Color(0xFFFF6B00)))),
                  Container(
                    padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
                    decoration: BoxDecoration(color: const Color(0xFFFF3B2F), borderRadius: BorderRadius.circular(10)),
                    child: const Text('去领取', style: TextStyle(fontSize: 9, color: Colors.white)),
                  ),
                ],
              ),
            ),
          const SizedBox(height: 10),
          Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              for (var i = 0; i < goods.length; i++) ...[
                if (i > 0) const SizedBox(width: 7),
                Expanded(child: _GoodsCard(goods: goods[i])),
              ],
            ],
          ),
        ],
      ),
    );
  }
}

class _GoodsCard extends StatelessWidget {
  const _GoodsCard({required this.goods});

  final _Goods goods;

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        ClipRRect(
          borderRadius: BorderRadius.circular(8),
          child: AspectRatio(aspectRatio: 1, child: Image.asset(goods.image, fit: BoxFit.cover)),
        ),
        const SizedBox(height: 4),
        Text(goods.name, maxLines: 1, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 9.5, color: Color(0xFF555555))),
        Text.rich(
          TextSpan(
            children: [
              const TextSpan(text: '¥', style: TextStyle(fontSize: 8)),
              TextSpan(text: goods.price),
              if (goods.oldPrice != null)
                TextSpan(
                  text: ' ${goods.oldPrice}',
                  style: const TextStyle(fontSize: 8, fontWeight: FontWeight.w400, color: Color(0xFFA6A6A6), decoration: TextDecoration.lineThrough),
                ),
            ],
          ),
          style: const TextStyle(fontSize: 13, color: Color(0xFFFF3B2F), fontWeight: FontWeight.w700),
        ),
      ],
    );
  }
}

class _CartFab extends StatelessWidget {
  const _CartFab();

  @override
  Widget build(BuildContext context) {
    return Container(
      width: 52,
      height: 52,
      decoration: BoxDecoration(
        color: const Color(0xFFFFFFFF),
        shape: BoxShape.circle,
        boxShadow: [BoxShadow(color: const Color(0x26000000), blurRadius: 10, offset: const Offset(0, 4))],
      ),
      alignment: Alignment.center,
      child: const Text('🛒', style: TextStyle(fontSize: 22)),
    );
  }
}
