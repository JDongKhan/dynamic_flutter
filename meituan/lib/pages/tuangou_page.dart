import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';

import '../base/app_navigator.dart';
import '../widgets/mp_ui.dart';

/// 团购场景页（同一份代码同时产出原生与 JS 版本）。
@PatchEntry()
class TuangouPage extends StatelessWidget {
  const TuangouPage({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: MpColors.bg,
      body: Column(
        children: [
          const _TgHeader(),
          Expanded(
            child: ListView(
              padding: const EdgeInsets.only(bottom: 10),
              children: const [
                _SpecialSection(),
                _CatSection(),
                MpChipRow(labels: ['附近', '排序', '1km内', '神券膨胀', '上新推荐', '高']),
                _DealCard(
                  image: 'assets/buffet.jpg',
                  title: '欢乐牧场主题自助料理【江苏六店|单人畅吃】原切牛肉 + 烤生...',
                  sub: '热卖1万+ | 含推荐菜红虾、烤生蚝',
                  rating: '4.8分',
                  shop: '山西路烤肉自助好评第1名',
                  distance: '5.7km',
                  price: '71',
                  discount: '5.6折',
                  oldPrice: '¥128',
                ),
                _DealCard(
                  image: 'assets/meat_platter.jpg',
                  title: '邱翠花·自助火锅【惠锅限量】单人牛肉无限续自助火锅',
                  sub: '热卖1万+ | 含推荐菜雪花上脑、极上脆骨',
                  rating: '4.4分',
                  shop: '南京万寿店',
                  distance: '4.2km',
                  price: '57.62',
                  discount: '2.1折',
                  oldPrice: '¥276',
                ),
                _DealCard(
                  image: 'assets/buffet.jpg',
                  title: '欢乐牧场主题自助料理【双人畅吃】原切牛肉 + 烤生蚝 + 牛排',
                  sub: '热卖1万+ | 含推荐菜红虾、烤生蚝',
                  rating: '4.8分',
                  shop: '山西路烤肉自助好评第1名',
                  distance: '5.7km',
                  price: '149',
                  discount: '5.9折',
                  oldPrice: '¥256',
                ),
                SizedBox(height: 8),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

class _TgHeader extends StatelessWidget {
  const _TgHeader();

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: const BoxDecoration(
        gradient: LinearGradient(
          begin: Alignment.topCenter,
          end: Alignment.bottomCenter,
          colors: [Color(0xFFFFF0F4), Color(0xFFFFF7F9), Color(0xFFF5F5F5)],
          stops: [0.0, 0.65, 1.0],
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
                    icon: const Icon(Icons.chevron_left_rounded, size: 28, color: Color(0xFF111111)),
                  ),
                  const Text('团购', style: TextStyle(fontSize: 19, fontWeight: FontWeight.w700)),
                  const SizedBox(width: 6),
                  Container(
                    padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
                    decoration: BoxDecoration(color: const Color(0xFFFFE3E9), borderRadius: BorderRadius.circular(9)),
                    child: const Text('吃喝玩乐 全站低价', style: TextStyle(fontSize: 9.5, color: Color(0xFFE23E5C))),
                  ),
                  const Spacer(),
                  const Text('跃新园小区', style: TextStyle(fontSize: 11, color: Color(0xFF555555))),
                  const Icon(Icons.chevron_right, size: 14, color: Color(0xFF777777)),
                ],
              ),
            ),
            Padding(
              padding: const EdgeInsets.fromLTRB(12, 4, 12, 12),
              child: Row(
                children: [
                  Expanded(
                    child: Container(
                      height: 38,
                      padding: const EdgeInsets.symmetric(horizontal: 12),
                      decoration: BoxDecoration(color: const Color(0xFFFFFFFF), borderRadius: BorderRadius.circular(19)),
                      child: const Row(
                        children: [
                          Text('🔍', style: TextStyle(fontSize: 13)),
                          SizedBox(width: 6),
                          Text('自助餐', style: TextStyle(fontSize: 13, color: Color(0xFF9A9A9A))),
                        ],
                      ),
                    ),
                  ),
                  const SizedBox(width: 8),
                  Container(
                    height: 34,
                    padding: const EdgeInsets.symmetric(horizontal: 15),
                    decoration: BoxDecoration(color: MpColors.yellow, borderRadius: BorderRadius.circular(17)),
                    alignment: Alignment.center,
                    child: const Text('搜索', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w700, color: Color(0xFF3D2F00))),
                  ),
                  const SizedBox(width: 10),
                  const Column(
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      Text('📋', style: TextStyle(fontSize: 15)),
                      Text('订单', style: TextStyle(fontSize: 9, color: Color(0xFF555555))),
                    ],
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class _SpecialSection extends StatelessWidget {
  const _SpecialSection();

  @override
  Widget build(BuildContext context) {
    return MpSection(
      margin: const EdgeInsets.fromLTRB(8, 8, 8, 0),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const Row(
            children: [
              Text('特价团', style: TextStyle(fontSize: 15, fontWeight: FontWeight.w700)),
              SizedBox(width: 5),
              Text('天天有低价', style: TextStyle(fontSize: 9.5, color: Color(0xFFFF6B00))),
              Spacer(),
              Text('查看更多', style: TextStyle(fontSize: 9.5, color: Color(0xFF999999))),
              Icon(Icons.chevron_right, size: 13, color: Color(0xFF999999)),
            ],
          ),
          const SizedBox(height: 10),
          Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: const [
              Expanded(child: _SpecialItem(image: 'assets/burger.jpg', shop: '麦当劳', desc: '【升级加薯】随心配1', price: '13', tag: '已抢52%', corner: '特色堡4选1')),
              SizedBox(width: 8),
              Expanded(child: _SpecialItem(image: 'assets/burger.jpg', shop: '塔斯汀中国汉堡', desc: '【爆款汉堡】单堡4', price: '7', tag: '5.6折', corner: '特色堡4选1')),
              SizedBox(width: 8),
              Expanded(child: _SpecialItem(image: 'assets/lemonade.jpg', shop: '蜜雪冰城', desc: '满杯百香果', price: '6', tag: '8.8折')),
              SizedBox(width: 8),
              Expanded(child: _SpecialItem(image: 'assets/meat_platter.jpg', shop: '锅圈食汇火锅', desc: '8选3火锅丸子', price: '9', tag: '6.6折', corner: '送3盒丸子')),
            ],
          ),
        ],
      ),
    );
  }
}

class _SpecialItem extends StatelessWidget {
  const _SpecialItem({
    required this.image,
    required this.shop,
    required this.desc,
    required this.price,
    required this.tag,
    this.corner,
  });

  final String image;
  final String shop;
  final String desc;
  final String price;
  final String tag;
  final String? corner;

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Stack(
          children: [
            ClipRRect(
              borderRadius: BorderRadius.circular(8),
              child: Image.asset(image, width: double.infinity, height: 64, fit: BoxFit.cover),
            ),
            if (corner != null)
              Positioned(
                left: 0,
                right: 0,
                bottom: 0,
                child: Container(
                  color: const Color(0xCCFF6B00),
                  alignment: Alignment.center,
                  padding: const EdgeInsets.symmetric(vertical: 1),
                  child: Text(corner!, style: const TextStyle(fontSize: 7.5, color: Colors.white)),
                ),
              ),
          ],
        ),
        const SizedBox(height: 4),
        Text(shop, maxLines: 1, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 11, fontWeight: FontWeight.w600)),
        Text(desc, maxLines: 1, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 9.5, color: Color(0xFF777777))),
        const SizedBox(height: 2),
        Text.rich(
          TextSpan(children: [const TextSpan(text: '¥', style: TextStyle(fontSize: 8.5)), TextSpan(text: price)]),
          style: const TextStyle(fontSize: 14, color: Color(0xFFFF3B2F), fontWeight: FontWeight.w700),
        ),
        const SizedBox(height: 2),
        Container(
          padding: const EdgeInsets.symmetric(horizontal: 4, vertical: 1),
          decoration: BoxDecoration(color: const Color(0xFFFFF6D9), borderRadius: BorderRadius.circular(3)),
          child: Text(tag, style: const TextStyle(fontSize: 8.5, color: Color(0xFFB08200))),
        ),
      ],
    );
  }
}

class _CatSection extends StatelessWidget {
  const _CatSection();

  @override
  Widget build(BuildContext context) {
    return MpSection(
      margin: const EdgeInsets.fromLTRB(8, 8, 8, 0),
      padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 12),
      child: const Row(
        children: [
          Expanded(child: _TgCat(emoji: '🔥', label: '推荐', c1: Color(0xFFFFE9C9), c2: Color(0xFFFFD08A))),
          Expanded(child: _TgCat(emoji: '🍽️', label: '美食', c1: Color(0xFFFFE6D5), c2: Color(0xFFFFC39E))),
          Expanded(child: _TgCat(emoji: '🎡', label: '休闲玩乐', c1: Color(0xFFF3E9FF), c2: Color(0xFFD6C2FF))),
          Expanded(child: _TgCat(emoji: '💇', label: '丽人美发', c1: Color(0xFFFFE4F0), c2: Color(0xFFFFBFD9))),
          Expanded(child: _TgCat(emoji: '💆', label: '按摩足疗', c1: Color(0xFFFFE9F6), c2: Color(0xFFFFC0E2))),
          Expanded(child: _TgCat(emoji: '🧋', label: '奶茶咖啡', c1: Color(0xFFE8F5E6), c2: Color(0xFFC3E8BE))),
        ],
      ),
    );
  }
}

class _TgCat extends StatelessWidget {
  const _TgCat({required this.emoji, required this.label, required this.c1, required this.c2});

  final String emoji;
  final String label;
  final Color c1;
  final Color c2;

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        Container(
          width: 38,
          height: 38,
          decoration: BoxDecoration(
            gradient: LinearGradient(begin: Alignment.topLeft, end: Alignment.bottomRight, colors: [c1, c2]),
            borderRadius: BorderRadius.circular(12),
          ),
          alignment: Alignment.center,
          child: Text(emoji, style: const TextStyle(fontSize: 20)),
        ),
        const SizedBox(height: 4),
        Text(label, maxLines: 1, style: const TextStyle(fontSize: 9, color: Color(0xFF444444))),
      ],
    );
  }
}

class _DealCard extends StatelessWidget {
  const _DealCard({
    required this.image,
    required this.title,
    required this.sub,
    required this.rating,
    required this.shop,
    required this.distance,
    required this.price,
    required this.discount,
    required this.oldPrice,
  });

  final String image;
  final String title;
  final String sub;
  final String rating;
  final String shop;
  final String distance;
  final String price;
  final String discount;
  final String oldPrice;

  @override
  Widget build(BuildContext context) {
    return Container(
      margin: const EdgeInsets.fromLTRB(8, 8, 8, 0),
      padding: const EdgeInsets.all(10),
      decoration: BoxDecoration(color: const Color(0xFFFFFFFF), borderRadius: BorderRadius.circular(12)),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Stack(
            children: [
              MpThumb(image: image, width: 100, height: 100, radius: 9),
              Positioned(
                left: 0,
                bottom: 0,
                child: Container(
                  padding: const EdgeInsets.symmetric(horizontal: 4, vertical: 1),
                  decoration: const BoxDecoration(
                    color: Color(0xCCFF6B00),
                    borderRadius: BorderRadius.only(topRight: Radius.circular(5)),
                  ),
                  child: const Text('特价团', style: TextStyle(fontSize: 8, color: Colors.white)),
                ),
              ),
            ],
          ),
          const SizedBox(width: 10),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  title,
                  maxLines: 2,
                  overflow: TextOverflow.ellipsis,
                  style: const TextStyle(fontSize: 13.5, fontWeight: FontWeight.w600, height: 1.3),
                ),
                const SizedBox(height: 4),
                Text(sub, maxLines: 1, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 10, color: Color(0xFF777777))),
                const SizedBox(height: 5),
                Row(
                  children: [
                    Text(rating, style: const TextStyle(fontSize: 9.5, fontWeight: FontWeight.w600, color: Color(0xFFFF6B00))),
                    const SizedBox(width: 6),
                    Expanded(
                      child: Text(shop, maxLines: 1, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 9.5, color: Color(0xFF999999))),
                    ),
                    Text(distance, style: const TextStyle(fontSize: 9.5, color: Color(0xFF999999))),
                  ],
                ),
                const SizedBox(height: 5),
                Row(
                  crossAxisAlignment: CrossAxisAlignment.end,
                  children: [
                    Text.rich(
                      TextSpan(children: [const TextSpan(text: '¥', style: TextStyle(fontSize: 10)), TextSpan(text: price)]),
                      style: const TextStyle(fontSize: 18, color: Color(0xFFFF3B2F), fontWeight: FontWeight.w700),
                    ),
                    const SizedBox(width: 6),
                    Text(discount, style: const TextStyle(fontSize: 9, color: Color(0xFFB08200))),
                    const SizedBox(width: 5),
                    Text(
                      oldPrice,
                      style: const TextStyle(fontSize: 9.5, color: Color(0xFFA6A6A6), decoration: TextDecoration.lineThrough),
                    ),
                    const Spacer(),
                    Container(
                      padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 5),
                      decoration: BoxDecoration(
                        gradient: const LinearGradient(colors: [Color(0xFFFF8A00), Color(0xFFFF6B00)]),
                        borderRadius: BorderRadius.circular(14),
                      ),
                      child: const Text('抢', style: TextStyle(fontSize: 12, fontWeight: FontWeight.w700, color: Colors.white)),
                    ),
                  ],
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}
