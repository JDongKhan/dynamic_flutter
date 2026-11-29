import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';

import '../base/app_navigator.dart';
import '../viewmodels/goods_vm.dart';
import '../widgets/mp_ui.dart';

/// 店里在卖的团购套餐。
class _ShopDeal {
  const _ShopDeal(
    this.title,
    this.image,
    this.price,
    this.oldPrice,
    this.sold,
    this.desc,
  );

  final String title;
  final String image;
  final num price;
  final num oldPrice;
  final String sold;
  final String desc;
}

/// 一条网友评价。
class _ShopReview {
  const _ShopReview(this.name, this.stars, this.text);

  final String name;
  final String stars;
  final String text;
}

/// 宝记烧烤店铺页（`/shop`）：首页楼层「宝记烧烤」卡片的落地页。
///
/// 门头图 + 店铺信息 + 团购套餐 + 网友评价，套餐点进去是商品详情。
@PatchEntry()
class ShopPage extends StatelessWidget {
  const ShopPage({super.key});

  static const List<_ShopDeal> _deals = <_ShopDeal>[
    _ShopDeal(
      '【2 人夜宵】烤串 40 串 + 啤酒 2 瓶',
      'assets/skewers.jpg',
      68,
      128,
      '已售 1.2 万+',
      '含羊肉串 20 串 / 鸡翅 4 个 / 烤茄子 / 精酿 2 瓶',
    ),
    _ShopDeal(
      '【4 人聚会】烤肉拼盘 + 小食 4 份',
      'assets/meat_platter.jpg',
      158,
      298,
      '已售 6800+',
      '含牛小排 / 五花肉 / 烤蔬菜拼盘 / 毛豆花生',
    ),
    _ShopDeal(
      '【单人】烤串 12 串 + 主食 1 份',
      'assets/ribs.jpg',
      29.9,
      58,
      '已售 2.4 万+',
      '含羊肉串 6 串 / 鸡心 2 串 / 烤馒头片 / 酸梅汤',
    ),
  ];

  static const List<_ShopReview> _reviews = <_ShopReview>[
    _ShopReview('吃货小陈', '★★★★★', '烤串火候刚好，羊肉不膻，啤酒冰得够透，十一点多去还排了 10 分钟队。'),
    _ShopReview('Veggie_Li', '★★★★☆', '烤茄子和烤蔬菜比肉还好吃，就是店里有点吵，适合朋友聚会。'),
  ];

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: MpColors.bg,
      body: Column(
        children: [
          Expanded(
            child: ListView(
              padding: EdgeInsets.zero,
              children: [
                _hero(),
                _infoCard(),
                _dealSection(),
                _reviewSection(),
                const SizedBox(height: 12),
              ],
            ),
          ),
          _bottomBar(),
        ],
      ),
    );
  }

  Widget _hero() {
    return Stack(
      children: [
        Image.asset(
          'assets/skewers.jpg',
          width: double.infinity,
          height: 200,
          fit: BoxFit.cover,
        ),
        Positioned.fill(
          child: DecoratedBox(
            decoration: const BoxDecoration(
              gradient: LinearGradient(
                begin: Alignment.topCenter,
                end: Alignment.bottomCenter,
                colors: [
                  Color(0x66000000),
                  Color(0x00000000),
                  Color(0x88000000),
                ],
                stops: [0.0, 0.5, 1.0],
              ),
            ),
          ),
        ),
        Positioned.fill(
          child: SafeArea(
            bottom: false,
            child: Padding(
              padding: const EdgeInsets.fromLTRB(8, 6, 12, 0),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    children: [
                      InkWell(
                        onTap: () => AppNavigator.back(),
                        child: Container(
                          width: 32,
                          height: 32,
                          alignment: Alignment.center,
                          decoration: const BoxDecoration(
                            color: Color(0x66000000),
                            shape: BoxShape.circle,
                          ),
                          child: const Icon(
                            Icons.arrow_back_ios_new_rounded,
                            size: 16,
                            color: Colors.white,
                          ),
                        ),
                      ),
                      const Spacer(),
                    ],
                  ),
                  const Spacer(),
                  const Text(
                    '烧烤 · 夜宵 · 精酿',
                    style: TextStyle(fontSize: 11, color: Color(0xE6FFFFFF)),
                  ),
                  const SizedBox(height: 2),
                ],
              ),
            ),
          ),
        ),
        Positioned(
          left: 12,
          bottom: 0,
          child: Container(
            padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 5),
            decoration: const BoxDecoration(
              color: Color(0xFFFFD400),
              borderRadius: BorderRadius.vertical(top: Radius.circular(8)),
            ),
            child: const Text(
              '月售 3200+ · 月苑夜宵榜第 1',
              style: TextStyle(
                fontSize: 11,
                fontWeight: FontWeight.w700,
                color: Color(0xFF3D2F00),
              ),
            ),
          ),
        ),
      ],
    );
  }

  Widget _infoCard() {
    return MpSection(
      margin: const EdgeInsets.fromLTRB(8, 8, 8, 0),
      padding: const EdgeInsets.fromLTRB(14, 14, 14, 14),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const Text(
            '宝记烧烤（月苑店）',
            style: TextStyle(
              fontSize: 18,
              fontWeight: FontWeight.w800,
              color: MpColors.ink,
            ),
          ),
          const SizedBox(height: 8),
          Row(
            children: const [
              Text(
                '4.7',
                style: TextStyle(
                  fontSize: 15,
                  fontWeight: FontWeight.w800,
                  color: Color(0xFFFF8A00),
                ),
              ),
              SizedBox(width: 6),
              Text(
                '★★★★★',
                style: TextStyle(fontSize: 11, color: Color(0xFFFF8A00)),
              ),
              SizedBox(width: 8),
              Text(
                '口味 4.8 · 服务 4.6 · 环境 4.5',
                style: TextStyle(fontSize: 11, color: MpColors.sub),
              ),
            ],
          ),
          const SizedBox(height: 12),
          Divider(height: 1, color: MpColors.line),
          const SizedBox(height: 12),
          _infoRow(Icons.place_outlined, '玄武区月苑西路 12 号（月苑地铁站 1 号口步行 260 米）'),
          const SizedBox(height: 8),
          _infoRow(Icons.schedule_rounded, '营业时间 17:00 - 次日 02:00'),
          const SizedBox(height: 8),
          _infoRow(Icons.local_fire_department_outlined, '堂食 · 到店自取 · 可开发票'),
          const SizedBox(height: 12),
          Row(
            children: [
              _miniButton('📞 电话', false),
              const SizedBox(width: 8),
              _miniButton('🧭 导航', false),
              const SizedBox(width: 8),
              _miniButton('🪑 在线排队', true),
            ],
          ),
        ],
      ),
    );
  }

  Widget _infoRow(IconData icon, String text) {
    return Row(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Icon(icon, size: 14, color: MpColors.sub),
        const SizedBox(width: 6),
        Expanded(
          child: Text(
            text,
            style: const TextStyle(
              fontSize: 12,
              height: 1.5,
              color: Color(0xFF555555),
            ),
          ),
        ),
      ],
    );
  }

  Widget _miniButton(String text, bool primary) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
      decoration: BoxDecoration(
        color: primary ? MpColors.yellowSoft : const Color(0xFFF7F7F7),
        borderRadius: BorderRadius.circular(14),
      ),
      child: Text(
        text,
        style: TextStyle(
          fontSize: 12,
          fontWeight: FontWeight.w600,
          color: primary ? const Color(0xFF8A6A00) : const Color(0xFF555555),
        ),
      ),
    );
  }

  Widget _dealSection() {
    final List<Widget> rows = [];
    for (var i = 0; i < _deals.length; i++) {
      rows.add(_dealRow(_deals[i]));
    }
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        const Padding(
          padding: EdgeInsets.fromLTRB(12, 16, 12, 8),
          child: Row(
            children: [
              Text(
                '店内团购',
                style: TextStyle(
                  fontSize: 15,
                  fontWeight: FontWeight.w800,
                  color: MpColors.ink,
                ),
              ),
              SizedBox(width: 6),
              Text(
                '12 个套餐',
                style: TextStyle(fontSize: 11, color: MpColors.sub),
              ),
            ],
          ),
        ),
        for (var i = 0; i < rows.length; i++) rows[i],
      ],
    );
  }

  Widget _dealRow(_ShopDeal deal) {
    return MpSection(
      margin: const EdgeInsets.only(bottom: 8),
      padding: const EdgeInsets.all(10),
      child: InkWell(
        onTap: () => GoodsStore.vm.open(
          deal.title,
          deal.image,
          '团购',
          deal.desc,
          '宝记烧烤（月苑店）',
          deal.price,
        ),
        child: Row(
          children: [
            MpThumb(image: deal.image, width: 86, height: 86, radius: 10),
            const SizedBox(width: 10),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    deal.title,
                    maxLines: 2,
                    overflow: TextOverflow.ellipsis,
                    style: const TextStyle(
                      fontSize: 14,
                      fontWeight: FontWeight.w700,
                      color: MpColors.ink,
                    ),
                  ),
                  const SizedBox(height: 4),
                  Text(
                    deal.desc,
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                    style: const TextStyle(fontSize: 11, color: MpColors.sub),
                  ),
                  const SizedBox(height: 8),
                  Row(
                    children: [
                      Text(
                        '¥${deal.price}',
                        style: const TextStyle(
                          fontSize: 17,
                          fontWeight: FontWeight.w800,
                          color: MpColors.red,
                        ),
                      ),
                      const SizedBox(width: 5),
                      Text(
                        '¥${deal.oldPrice}',
                        style: const TextStyle(
                          fontSize: 11,
                          color: MpColors.sub,
                          decoration: TextDecoration.lineThrough,
                        ),
                      ),
                      const Spacer(),
                      Text(
                        deal.sold,
                        style: const TextStyle(
                          fontSize: 11,
                          color: MpColors.sub,
                        ),
                      ),
                      const SizedBox(width: 8),
                      Container(
                        padding: const EdgeInsets.symmetric(
                          horizontal: 12,
                          vertical: 6,
                        ),
                        decoration: BoxDecoration(
                          color: MpColors.yellow,
                          borderRadius: BorderRadius.circular(14),
                        ),
                        child: const Text(
                          '抢购',
                          style: TextStyle(
                            fontSize: 12,
                            fontWeight: FontWeight.w800,
                            color: Color(0xFF3D2F00),
                          ),
                        ),
                      ),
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

  Widget _reviewSection() {
    final List<Widget> rows = [];
    for (var i = 0; i < _reviews.length; i++) {
      rows.add(_reviewRow(_reviews[i]));
    }
    return MpSection(
      margin: const EdgeInsets.only(top: 8),
      padding: const EdgeInsets.fromLTRB(14, 14, 14, 6),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: const [
              Text(
                '网友评价',
                style: TextStyle(
                  fontSize: 15,
                  fontWeight: FontWeight.w800,
                  color: MpColors.ink,
                ),
              ),
              SizedBox(width: 6),
              Text(
                '共 1286 条',
                style: TextStyle(fontSize: 11, color: MpColors.sub),
              ),
            ],
          ),
          for (var i = 0; i < rows.length; i++) rows[i],
        ],
      ),
    );
  }

  Widget _reviewRow(_ShopReview review) {
    return Padding(
      padding: const EdgeInsets.only(top: 12),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Container(
                width: 24,
                height: 24,
                alignment: Alignment.center,
                decoration: const BoxDecoration(
                  color: Color(0xFFFFF1E6),
                  shape: BoxShape.circle,
                ),
                child: Text(
                  review.name.substring(0, 1),
                  style: const TextStyle(
                    fontSize: 11,
                    fontWeight: FontWeight.w700,
                    color: Color(0xFFFF6B00),
                  ),
                ),
              ),
              const SizedBox(width: 6),
              Text(
                review.name,
                style: const TextStyle(fontSize: 12, color: Color(0xFF555555)),
              ),
              const SizedBox(width: 6),
              Text(
                review.stars,
                style: const TextStyle(fontSize: 10, color: Color(0xFFFF8A00)),
              ),
            ],
          ),
          const SizedBox(height: 6),
          Text(
            review.text,
            style: const TextStyle(
              fontSize: 12,
              height: 1.6,
              color: Color(0xFF555555),
            ),
          ),
        ],
      ),
    );
  }

  Widget _bottomBar() {
    return Container(
      color: const Color(0xFFFFFFFF),
      child: SafeArea(
        top: false,
        child: Padding(
          padding: const EdgeInsets.fromLTRB(12, 8, 12, 8),
          child: Row(
            children: [
              Column(
                children: const [
                  Icon(
                    Icons.favorite_border_rounded,
                    size: 18,
                    color: Color(0xFF555555),
                  ),
                  SizedBox(height: 2),
                  Text(
                    '收藏',
                    style: TextStyle(fontSize: 10, color: Color(0xFF555555)),
                  ),
                ],
              ),
              const SizedBox(width: 14),
              Expanded(
                child: InkWell(
                  onTap: () => AppNavigator.openPage('/tuangou'),
                  child: Container(
                    height: 42,
                    decoration: BoxDecoration(
                      gradient: const LinearGradient(
                        colors: [Color(0xFFFFD400), Color(0xFFFFC300)],
                      ),
                      borderRadius: BorderRadius.circular(21),
                    ),
                    alignment: Alignment.center,
                    child: const Text(
                      '查看全部 12 个团购',
                      style: TextStyle(
                        fontSize: 14,
                        fontWeight: FontWeight.w800,
                        color: Color(0xFF3D2F00),
                      ),
                    ),
                  ),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
