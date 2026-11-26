import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';

import '../widgets/mp_ui.dart';

/// 外卖场景页（同一份代码同时产出原生与 JS 版本）。
@PatchEntry()
class WaimaiPage extends StatelessWidget {
  const WaimaiPage({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: MpColors.bg,
      body: Column(
        children: [
          const _WaimaiHeader(),
          Expanded(
            child: ListView(
              padding: const EdgeInsets.only(bottom: 10),
              children: const [
                _CatRow(),
                _DualCards(),
                _NearbyTitle(),
                _MerchantCard(),
                _CoffeeBanner(),
              ],
            ),
          ),
          const MpSubNav(items: ['🥡|外卖', '🎟️|神券', '📋|订单', '🙂|我的'], active: 0),
        ],
      ),
    );
  }
}

class _WaimaiHeader extends StatelessWidget {
  const _WaimaiHeader();

  @override
  Widget build(BuildContext context) {
    return const MpSubHeader(
      title: '外卖',
      background: Color(0xFFFFD83A),
      trailing: _HeadTabs(),
      bottom: Padding(
        padding: EdgeInsets.fromLTRB(14, 0, 14, 10),
        child: Column(
          children: [
            Row(
              children: [
                Icon(Icons.location_on, size: 14, color: Color(0xFF4A3700)),
                SizedBox(width: 2),
                Text('跃新园小区', style: TextStyle(fontSize: 12.5, color: Color(0xFF3A2D00))),
                Icon(Icons.chevron_right, size: 15, color: Color(0xFF3A2D00)),
                Spacer(),
                _ChatFab(),
              ],
            ),
            SizedBox(height: 8),
            Row(
              children: [
                Expanded(
                  child: SizedBox(
                    height: 38,
                    child: DecoratedBox(
                      decoration: BoxDecoration(
                        color: Color(0xFFFFFFFF),
                        borderRadius: BorderRadius.all(Radius.circular(19)),
                      ),
                      child: Padding(
                        padding: EdgeInsets.symmetric(horizontal: 12),
                        child: Row(
                          children: [
                            Text('🔍', style: TextStyle(fontSize: 13)),
                            SizedBox(width: 6),
                            Text('杨枝甘露', style: TextStyle(fontSize: 13, color: Color(0xFF9A9A9A))),
                          ],
                        ),
                      ),
                    ),
                  ),
                ),
                SizedBox(width: 8),
                SizedBox(
                  height: 34,
                  child: DecoratedBox(
                    decoration: BoxDecoration(
                      color: Color(0xFFFFF0A8),
                      borderRadius: BorderRadius.all(Radius.circular(17)),
                    ),
                    child: Padding(
                      padding: EdgeInsets.symmetric(horizontal: 17),
                      child: Center(
                        child: Text(
                          '搜索',
                          style: TextStyle(fontSize: 13, fontWeight: FontWeight.w700, color: Color(0xFF3D2F00)),
                        ),
                      ),
                    ),
                  ),
                ),
              ],
            ),
          ],
        ),
      ),
    );
  }
}

class _HeadTabs extends StatelessWidget {
  const _HeadTabs();

  @override
  Widget build(BuildContext context) {
    return Row(
      crossAxisAlignment: CrossAxisAlignment.end,
      children: [
        Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            const Text('首页', style: TextStyle(fontSize: 15, fontWeight: FontWeight.w700)),
            Container(
              width: 18,
              height: 2.5,
              margin: const EdgeInsets.only(top: 3),
              color: const Color(0xFF111111),
            ),
          ],
        ),
        const SizedBox(width: 16),
        const Padding(
          padding: EdgeInsets.only(bottom: 6),
          child: Text('自取', style: TextStyle(fontSize: 15, color: Color(0xFF6B5A00))),
        ),
      ],
    );
  }
}

class _ChatFab extends StatelessWidget {
  const _ChatFab();

  @override
  Widget build(BuildContext context) {
    return Stack(
      clipBehavior: Clip.none,
      children: [
        Container(
          width: 30,
          height: 30,
          decoration: const BoxDecoration(color: Color(0xFFFF5A7A), shape: BoxShape.circle),
          alignment: Alignment.center,
          child: const Text('💬', style: TextStyle(fontSize: 13)),
        ),
        Positioned(
          top: -5,
          right: -5,
          child: Container(
            padding: const EdgeInsets.symmetric(horizontal: 3, vertical: 1),
            decoration: BoxDecoration(
              color: const Color(0xFFFF3B30),
              borderRadius: BorderRadius.circular(7),
              border: Border.all(color: Colors.white, width: 0.8),
            ),
            child: const Text('27', style: TextStyle(fontSize: 8, color: Colors.white)),
          ),
        ),
      ],
    );
  }
}

class _CatData {
  const _CatData(this.emoji, this.label, this.c1, this.c2);

  final String emoji;
  final String label;
  final Color c1;
  final Color c2;
}

const List<_CatData> _catItems = [
  _CatData('🍜', '美食', Color(0xFFFFE9C9), Color(0xFFFFD08A)),
  _CatData('🧋', '甜点饮品', Color(0xFFFFE4EF), Color(0xFFFFC0D8)),
  _CatData('🏪', '超市便利', Color(0xFFE6F2FF), Color(0xFFBBD8FF)),
  _CatData('🍎', '蔬菜水果', Color(0xFFE6F8E7), Color(0xFFB7E8BA)),
  _CatData('💊', '看病买药', Color(0xFFFFF4D6), Color(0xFFFFDD8A)),
  _CatData('🍚', '晚餐', Color(0xFFEEE7FF), Color(0xFFCFC3FF)),
  _CatData('🍱', '拼好饭', Color(0xFFFFEFE3), Color(0xFFFFC9A8)),
  _CatData('🪙', '天天津贴', Color(0xFFFFE7E5), Color(0xFFFFBDB8)),
  _CatData('🏃', '跑腿', Color(0xFFFFECF4), Color(0xFFFFC2DA)),
  _CatData('💐', '浪漫鲜花', Color(0xFFFFE8F3), Color(0xFFFFC0DC)),
];

class _CatRow extends StatelessWidget {
  const _CatRow();

  @override
  Widget build(BuildContext context) {
    return Container(
      color: const Color(0xFFFFFFFF),
      padding: const EdgeInsets.fromLTRB(4, 10, 4, 6),
      child: Column(
        children: [
          Row(children: [for (var i = 0; i < 5; i++) Expanded(child: _CatCell(data: _catItems[i]))]),
          const SizedBox(height: 10),
          Row(children: [for (var i = 5; i < 10; i++) Expanded(child: _CatCell(data: _catItems[i]))]),
          const SizedBox(height: 6),
          Row(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              Container(width: 12, height: 3, decoration: BoxDecoration(color: const Color(0xFFFFC400), borderRadius: BorderRadius.circular(2))),
              const SizedBox(width: 4),
              Container(width: 12, height: 3, decoration: BoxDecoration(color: const Color(0xFFEDEDED), borderRadius: BorderRadius.circular(2))),
            ],
          ),
        ],
      ),
    );
  }
}

class _CatCell extends StatelessWidget {
  const _CatCell({required this.data});

  final _CatData data;

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        Container(
          width: 44,
          height: 44,
          decoration: BoxDecoration(
            gradient: LinearGradient(
              begin: Alignment.topLeft,
              end: Alignment.bottomRight,
              colors: [data.c1, data.c2],
            ),
            borderRadius: BorderRadius.circular(14),
          ),
          alignment: Alignment.center,
          child: Text(data.emoji, style: const TextStyle(fontSize: 24)),
        ),
        const SizedBox(height: 5),
        Text(data.label, maxLines: 1, style: const TextStyle(fontSize: 10.5, color: Color(0xFF333333))),
      ],
    );
  }
}

class _DualCards extends StatelessWidget {
  const _DualCards();

  @override
  Widget build(BuildContext context) {
    return const Padding(
      padding: EdgeInsets.fromLTRB(8, 8, 8, 0),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Expanded(
            child: _GCard(
              title: '晚餐一口价',
              sub: '0元起送',
              items: [
                _GItem(image: 'assets/latte.jpg', free: true, name: '瑞幸咖啡', desc: '茉莉花香拿铁', price: '12.9', note: '到手价'),
                _GItem(image: 'assets/skewers.jpg', free: true, name: '阿杜烧烤-龙', desc: '招牌神串串桶-单', price: '26.9', note: '到手价'),
              ],
            ),
          ),
          SizedBox(width: 8),
          Expanded(
            child: _GCard(
              title: '神券手',
              sub: '品质精选省心价',
              items: [
                _GItem(image: 'assets/skewers.jpg', name: '蒙卡尔烧烤店', desc: '5串羊肉串+5', price: '25', note: '低至5.8折'),
                _GItem(image: 'assets/skewers.jpg', name: '徐人徐味', desc: '5串现烤肉筋+', price: '19.9', note: '买贵必赔'),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

class _GCard extends StatelessWidget {
  const _GCard({required this.title, required this.sub, required this.items});

  final String title;
  final String sub;
  final List<_GItem> items;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(10),
      decoration: BoxDecoration(color: const Color(0xFFFFFFFF), borderRadius: BorderRadius.circular(12)),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            crossAxisAlignment: CrossAxisAlignment.end,
            children: [
              Text(title, style: const TextStyle(fontSize: 14.5, fontWeight: FontWeight.w700)),
              const SizedBox(width: 4),
              Expanded(
                child: Text(
                  sub,
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: const TextStyle(fontSize: 9, color: Color(0xFFFF6B00)),
                ),
              ),
            ],
          ),
          for (final item in items) item,
        ],
      ),
    );
  }
}

class _GItem extends StatelessWidget {
  const _GItem({
    required this.image,
    required this.name,
    required this.desc,
    required this.price,
    required this.note,
    this.free = false,
  });

  final String image;
  final String name;
  final String desc;
  final String price;
  final String note;
  final bool free;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.only(top: 7),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          MpThumb(image: image, width: 52, height: 52, radius: 7),
          const SizedBox(width: 6),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    if (free)
                      Container(
                        margin: const EdgeInsets.only(right: 3),
                        padding: const EdgeInsets.symmetric(horizontal: 3, vertical: 1),
                        decoration: BoxDecoration(color: const Color(0xFFFF4B2B), borderRadius: BorderRadius.circular(3)),
                        child: const Text('免配送费', style: TextStyle(fontSize: 7.5, color: Colors.white)),
                      ),
                    Expanded(
                      child: Text(
                        name,
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                        style: const TextStyle(fontSize: 11.5, fontWeight: FontWeight.w500),
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 2),
                Text(desc, maxLines: 1, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 10, color: Color(0xFF888888))),
                const SizedBox(height: 2),
                Text.rich(
                  TextSpan(
                    children: [
                      TextSpan(text: '¥', style: const TextStyle(fontSize: 9)),
                      TextSpan(text: price),
                      TextSpan(text: ' $note', style: const TextStyle(fontSize: 8, fontWeight: FontWeight.w400, color: Color(0xFF999999))),
                    ],
                  ),
                  style: const TextStyle(fontSize: 13, color: Color(0xFFFF3B2F), fontWeight: FontWeight.w700),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

class _NearbyTitle extends StatelessWidget {
  const _NearbyTitle();

  @override
  Widget build(BuildContext context) {
    return const Padding(
      padding: EdgeInsets.fromLTRB(12, 12, 12, 0),
      child: Row(
        children: [
          Text('附近商家', style: TextStyle(fontSize: 17, fontWeight: FontWeight.w700)),
          SizedBox(width: 6),
          Text('特价外卖', style: TextStyle(fontSize: 10.5, color: Color(0xFFFF6B00))),
          SizedBox(width: 6),
          MpTag(text: '一键下单'),
          Spacer(),
          Icon(Icons.more_horiz, size: 18, color: Color(0xFF999999)),
        ],
      ),
    );
  }
}

class _MerchantCard extends StatelessWidget {
  const _MerchantCard();

  @override
  Widget build(BuildContext context) {
    return Container(
      margin: const EdgeInsets.fromLTRB(8, 8, 8, 0),
      clipBehavior: Clip.antiAlias,
      decoration: BoxDecoration(color: const Color(0xFFFFFFFF), borderRadius: BorderRadius.circular(12)),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Image.asset('assets/skewers.jpg', width: double.infinity, height: 142, fit: BoxFit.cover),
          Padding(
            padding: const EdgeInsets.fromLTRB(10, 9, 10, 10),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Text('新疆和田热合曼烧烤(墨香山)', style: TextStyle(fontSize: 15.5, fontWeight: FontWeight.w700)),
                const SizedBox(height: 5),
                Text.rich(
                  const TextSpan(
                    children: [
                      TextSpan(text: '4.4分', style: TextStyle(color: Color(0xFFFF6B00), fontWeight: FontWeight.w700)),
                      TextSpan(text: '  月售100+  人均￥32'),
                    ],
                  ),
                  style: const TextStyle(fontSize: 10.5, color: Color(0xFF777777)),
                ),
                const SizedBox(height: 4),
                const Row(
                  children: [
                    Text('起送￥35', style: TextStyle(fontSize: 10.5, color: Color(0xFF777777))),
                    SizedBox(width: 8),
                    Text('免配送费', style: TextStyle(fontSize: 10.5, color: Color(0xFF777777))),
                    Spacer(),
                    Text('2.6km', style: TextStyle(fontSize: 10.5, color: Color(0xFF777777))),
                    SizedBox(width: 6),
                    Text('⚡ 20分钟', style: TextStyle(fontSize: 10.5, color: Color(0xFFFF6B00))),
                  ],
                ),
                const SizedBox(height: 4),
                const Row(
                  children: [
                    Text('美团快送', style: TextStyle(fontSize: 10.5, color: Color(0xFF2F7BFF))),
                    Spacer(),
                    Text('月售2000+', style: TextStyle(fontSize: 10.5, color: Color(0xFF777777))),
                  ],
                ),
                const SizedBox(height: 8),
                Wrap(
                  spacing: 4,
                  runSpacing: 4,
                  children: const [
                    MpTag(text: '大众点评高分店铺'),
                    MpTag(text: '点评收录3年'),
                    MpTag(text: '堂食店', bg: Color(0xFFE8F8EF), fg: Color(0xFF0B9A58)),
                    MpTag(text: '神券 满33减12', bg: Color(0xFFFFF1F0), fg: Color(0xFFFF3B2F)),
                    MpTag(text: '新客减2'),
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

class _CoffeeBanner extends StatelessWidget {
  const _CoffeeBanner();

  @override
  Widget build(BuildContext context) {
    return Container(
      margin: const EdgeInsets.fromLTRB(8, 8, 8, 0),
      padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 9),
      decoration: BoxDecoration(
        gradient: const LinearGradient(colors: [Color(0xFFFFF0C2), Color(0xFFFFD84D)]),
        borderRadius: BorderRadius.circular(12),
      ),
      child: Row(
        children: [
          const Text('☕', style: TextStyle(fontSize: 26)),
          const SizedBox(width: 8),
          Expanded(
            child: Text.rich(
              const TextSpan(
                children: [
                  TextSpan(text: '大牌咖啡 每日'),
                  TextSpan(text: '五折', style: TextStyle(color: Color(0xFFE2371E))),
                  TextSpan(text: '起'),
                ],
              ),
              style: const TextStyle(fontSize: 15, fontWeight: FontWeight.w800, color: Color(0xFF5A3D00)),
            ),
          ),
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 5),
            decoration: BoxDecoration(
              borderRadius: BorderRadius.circular(14),
              border: Border.all(color: const Color(0xFF7A5C00), width: 0.6),
            ),
            child: const Text('立即抢', style: TextStyle(fontSize: 11.5, fontWeight: FontWeight.w600, color: Color(0xFF5A3D00))),
          ),
        ],
      ),
    );
  }
}
