import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';

import '../base/app_navigator.dart';
import '../widgets/mp_ui.dart';

/// 小象超市场景页（同一份代码同时产出原生与 JS 版本）。
@PatchEntry()
class MarketPage extends StatelessWidget {
  const MarketPage({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: MpColors.bg,
      body: Column(
        children: [
          const _MarketHeader(),
          Expanded(
            child: ListView(
              padding: const EdgeInsets.only(bottom: 10),
              children: const [
                _MemberCard(),
                _MarketCats(),
                _CherryBanner(),
                _MarketCols(),
                SizedBox(height: 8),
              ],
            ),
          ),
          const MpSubNav(items: ['👍|推荐', '▦|分类', '🛡️|不回本包退', '🛒|购物车', '🙂|我的'], active: 0),
        ],
      ),
    );
  }
}

class _MarketHeader extends StatelessWidget {
  const _MarketHeader();

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: const BoxDecoration(
        gradient: LinearGradient(
          begin: Alignment.topCenter,
          end: Alignment.bottomCenter,
          colors: [Color(0xFFFFF6E3), Color(0xFFFFFDF7), Color(0xFFF5F5F5)],
          stops: [0.0, 0.65, 1.0],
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
                    icon: const Icon(Icons.chevron_left_rounded, size: 28, color: Color(0xFF222222)),
                  ),
                  const Text('小象超市', style: TextStyle(fontSize: 19, fontWeight: FontWeight.w700)),
                  const SizedBox(width: 4),
                  const Text('📍 跃新园小区-4栋', style: TextStyle(fontSize: 11, color: Color(0xFF555555))),
                  const Icon(Icons.chevron_right, size: 14, color: Color(0xFF666666)),
                  const Spacer(),
                  const Icon(Icons.more_horiz, size: 18, color: Color(0xFF555555)),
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
                      decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(19)),
                      child: const Row(
                        children: [
                          Icon(Icons.qr_code_scanner_rounded, size: 16, color: Color(0xFF555555)),
                          SizedBox(width: 6),
                          Expanded(
                            child: Text(
                              '车厘子礼盒139.9元',
                              maxLines: 1,
                              overflow: TextOverflow.ellipsis,
                              style: TextStyle(fontSize: 12.5, color: Color(0xFFB0B0B0)),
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
          ],
        ),
      ),
    );
  }
}

class _MemberCard extends StatelessWidget {
  const _MemberCard();

  @override
  Widget build(BuildContext context) {
    return Container(
      margin: const EdgeInsets.fromLTRB(8, 8, 8, 0),
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(
        gradient: const LinearGradient(begin: Alignment.topLeft, end: Alignment.bottomRight, colors: [Color(0xFFFFF1D6), Color(0xFFFFE6BC)]),
        borderRadius: BorderRadius.circular(12),
        border: Border.all(color: const Color(0xFFFFE0AC), width: 0.6),
      ),
      child: Column(
        children: [
          Row(
            children: [
              Container(
                width: 17,
                height: 17,
                alignment: Alignment.center,
                decoration: const BoxDecoration(color: Color(0xFF7A5B12), shape: BoxShape.circle),
                child: const Text('V', style: TextStyle(fontSize: 9, fontWeight: FontWeight.w700, color: Color(0xFFFFE6A8))),
              ),
              const SizedBox(width: 6),
              const Text('小象会员专享权益', style: TextStyle(fontSize: 15, fontWeight: FontWeight.w800, color: Color(0xFF6B4A00))),
              const Spacer(),
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 5),
                decoration: BoxDecoration(color: const Color(0xFF6B4A00), borderRadius: BorderRadius.circular(14)),
                child: const Text('去开卡', style: TextStyle(fontSize: 10.5, fontWeight: FontWeight.w600, color: Color(0xFFFFE6A8))),
              ),
            ],
          ),
          const Align(
            alignment: Alignment.centerLeft,
            child: Padding(
              padding: EdgeInsets.only(top: 4),
              child: Text('预计年省1025元，不回本包退', style: TextStyle(fontSize: 10, color: Color(0xFFA07C2E))),
            ),
          ),
          const SizedBox(height: 10),
          const Row(
            children: [
              Expanded(child: _MemberTile(emoji: '🏷️', label: '会员折上折')),
              SizedBox(width: 6),
              Expanded(child: _MemberTile(emoji: '🚚', label: '周周免运费')),
              SizedBox(width: 6),
              Expanded(child: _MemberTile(emoji: '🛡️', label: '不回本包退')),
              SizedBox(width: 6),
              Expanded(child: _MemberTile(emoji: '🎧', label: '专属客服')),
            ],
          ),
        ],
      ),
    );
  }
}

class _MemberTile extends StatelessWidget {
  const _MemberTile({required this.emoji, required this.label});

  final String emoji;
  final String label;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(vertical: 8),
      decoration: BoxDecoration(color: const Color(0xFFFFFFFF), borderRadius: BorderRadius.circular(9)),
      child: Column(
        children: [
          Text(emoji, style: const TextStyle(fontSize: 19)),
          const SizedBox(height: 3),
          Text(label, maxLines: 1, style: const TextStyle(fontSize: 8.5, color: Color(0xFF6B5A3A))),
        ],
      ),
    );
  }
}

class _MarketCats extends StatelessWidget {
  const _MarketCats();

  static const _cats = [
    ('🍒', '水果鲜花'),
    ('🥦', '蔬菜豆制品'),
    ('🥩', '肉禽蛋'),
    ('🐟', '海鲜水产'),
    ('🥛', '乳品烘焙'),
    ('🍱', '熟食快手菜'),
    ('🥟', '冻品面点'),
    ('🍺', '酒水饮料'),
    ('🍪', '休闲零食'),
    ('🍚', '粮油调味'),
    ('🍲', '火锅到家'),
    ('🐘', '小象独家'),
    ('🧴', '日用清洁'),
    ('💄', '个护美妆'),
    ('🥗', '轻食沙拉'),
  ];

  @override
  Widget build(BuildContext context) {
    return MpSection(
      margin: const EdgeInsets.fromLTRB(8, 8, 8, 0),
      padding: const EdgeInsets.symmetric(horizontal: 4, vertical: 10),
      child: Column(
        children: [
          for (var row = 0; row < 3; row++) ...[
            if (row > 0) const SizedBox(height: 12),
            Row(
              children: [
                for (var i = 0; i < 5; i++)
                  Expanded(
                    child: _MCat(
                      emoji: _cats[row * 5 + i].$1,
                      label: _cats[row * 5 + i].$2,
                      color: _catColors[(row * 5 + i) % _catColors.length],
                    ),
                  ),
              ],
            ),
          ],
        ],
      ),
    );
  }

  static const _catColors = [Color(0xFFFFF4E6), Color(0xFFEFF8E9), Color(0xFFEAF4FF), Color(0xFFFFEFEF)];
}

class _MCat extends StatelessWidget {
  const _MCat({required this.emoji, required this.label, required this.color});

  final String emoji;
  final String label;
  final Color color;

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        Container(
          width: 50,
          height: 50,
          decoration: BoxDecoration(color: color, shape: BoxShape.circle),
          alignment: Alignment.center,
          child: Text(emoji, style: const TextStyle(fontSize: 25)),
        ),
        const SizedBox(height: 4),
        Text(label, maxLines: 1, style: const TextStyle(fontSize: 9, color: Color(0xFF333333))),
      ],
    );
  }
}

class _CherryBanner extends StatelessWidget {
  const _CherryBanner();

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.fromLTRB(8, 8, 8, 0),
      child: ClipRRect(
        borderRadius: BorderRadius.circular(12),
        child: Stack(
          children: [
            Image.asset('assets/cherries.jpg', width: double.infinity, height: 116, fit: BoxFit.cover),
            Positioned(
              right: 8,
              bottom: 8,
              child: Container(
                padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
                decoration: BoxDecoration(color: const Color(0xE6FFFFFF), borderRadius: BorderRadius.circular(10)),
                child: const Text('GO ›', style: TextStyle(fontSize: 10, fontWeight: FontWeight.w700, color: Color(0xFFC0392B))),
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class _MarketCols extends StatelessWidget {
  const _MarketCols();

  @override
  Widget build(BuildContext context) {
    return const Padding(
      padding: EdgeInsets.fromLTRB(8, 8, 8, 0),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Expanded(
            child: _MarketCol(
              title: '🌙 夜场秒杀',
              sub: '每晚6点 准时开抢',
              images: ['assets/tomato_mix.jpg', 'assets/veg.jpg'],
            ),
          ),
          SizedBox(width: 8),
          Expanded(
            child: _MarketCol(
              title: '✅ 严选好物',
              sub: '品质保障 · 假一赔十',
              images: ['assets/latte.jpg', 'assets/tomato_plain.jpg'],
            ),
          ),
          SizedBox(width: 8),
          Expanded(
            child: DecoratedBox(
              decoration: BoxDecoration(
                gradient: LinearGradient(begin: Alignment.topLeft, end: Alignment.bottomRight, colors: [Color(0xFFFFF5D6), Color(0xFFFFE9A8)]),
                borderRadius: BorderRadius.all(Radius.circular(12)),
              ),
              child: Padding(
                padding: EdgeInsets.all(9),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text('🎫 领券', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w700)),
                    SizedBox(height: 4),
                    Text('福利中心 · 每天领', style: TextStyle(fontSize: 9, color: Color(0xFF999999))),
                    SizedBox(height: 6),
                    Text('🧧', style: TextStyle(fontSize: 26)),
                  ],
                ),
              ),
            ),
          ),
        ],
      ),
    );
  }
}

class _MarketCol extends StatelessWidget {
  const _MarketCol({required this.title, required this.sub, required this.images});

  final String title;
  final String sub;
  final List<String> images;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(9),
      decoration: BoxDecoration(color: const Color(0xFFFFFFFF), borderRadius: BorderRadius.circular(12)),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(title, style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w700)),
          const SizedBox(height: 4),
          Text(sub, maxLines: 1, style: const TextStyle(fontSize: 9, color: Color(0xFF999999))),
          const SizedBox(height: 8),
          Row(
            children: [
              _MarketThumb(image: images.first),
              const SizedBox(width: 5),
              _MarketThumb(image: images.last),
            ],
          ),
        ],
      ),
    );
  }
}

class _MarketThumb extends StatelessWidget {
  const _MarketThumb({required this.image});

  final String image;

  @override
  Widget build(BuildContext context) {
    return MpThumb(image: image, width: 34, height: 34, radius: 6);
  }
}
