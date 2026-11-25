import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';

import '../base/app_navigator.dart';
import '../widgets/mp_tab_bar.dart';

/// 首页（主 Tab）：黄色搜索头 + 15 宫格 + 双列信息流。
///
/// 页面只依赖 [AppNavigator] 做跳转，不 import 任何场景页，天然解耦；
/// 标 `@PatchEntry` 后同一份代码会产出 JS 版本（`pages/home_page.js`）。
@PatchEntry()
class HomePage extends StatelessWidget {
  const HomePage({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFFF5F5F5),
      body: Column(
        children: [
          const _HomeHeader(),
          Expanded(
            child: ListView(
              padding: const EdgeInsets.only(bottom: 10),
              children: const [
                _HomeFeed(),
                SizedBox(height: 12),
              ],
            ),
          ),
          const MpTabBar(active: MpRoutes.home),
        ],
      ),
    );
  }
}

class _HomeHeader extends StatelessWidget {
  const _HomeHeader();

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: const BoxDecoration(
        gradient: LinearGradient(
          begin: Alignment.topCenter,
          end: Alignment.bottomCenter,
          colors: [
            Color(0xFFFFE45C),
            Color(0xFFFFDD45),
            Color(0xFFFFF7D9),
            Color(0xFFF5F5F5),
          ],
          stops: [0.0, 0.58, 0.88, 1.0],
        ),
      ),
      child: SafeArea(
        bottom: false,
        child: Column(
          children: [
            Padding(
              padding: const EdgeInsets.fromLTRB(16, 8, 12, 10),
              child: Row(
                children: [
                  const Icon(Icons.location_on, size: 16, color: Color(0xFF333333)),
                  const SizedBox(width: 3),
                  const Text(
                    '跃新园小区',
                    style: TextStyle(fontSize: 15, fontWeight: FontWeight.w600),
                  ),
                  const Icon(Icons.chevron_right, size: 18, color: Color(0xFF333333)),
                  const Spacer(),
                  InkWell(
                    onTap: () => AppNavigator.openRouteModePanel(),
                    borderRadius: BorderRadius.circular(14),
                    child: Container(
                      padding: const EdgeInsets.symmetric(horizontal: 9, vertical: 5),
                      decoration: BoxDecoration(
                        color: const Color(0x66FFFFFF),
                        borderRadius: BorderRadius.circular(14),
                      ),
                      child: const Row(
                        children: [
                          Icon(Icons.tune_rounded, size: 13, color: Color(0xFF4A3B00)),
                          SizedBox(width: 3),
                          Text(
                            '路由模式',
                            style: TextStyle(fontSize: 10.5, color: Color(0xFF4A3B00)),
                          ),
                        ],
                      ),
                    ),
                  ),
                ],
              ),
            ),
            Padding(
              padding: const EdgeInsets.fromLTRB(12, 0, 12, 12),
              child: Row(
                children: [
                  Expanded(
                    child: Container(
                      height: 40,
                      padding: const EdgeInsets.only(left: 14, right: 4),
                      decoration: BoxDecoration(
                        color: const Color(0xFFFFFFFF),
                        borderRadius: BorderRadius.circular(20),
                      ),
                      child: Row(
                        children: [
                          const Expanded(
                            child: Text(
                              '欢乐牧场自助餐厅',
                              style: TextStyle(fontSize: 13.5, color: Color(0xFF9A9A9A)),
                            ),
                          ),
                          Container(
                            height: 32,
                            padding: const EdgeInsets.symmetric(horizontal: 15),
                            decoration: BoxDecoration(
                              color: const Color(0xFFFFD400),
                              borderRadius: BorderRadius.circular(16),
                            ),
                            alignment: Alignment.center,
                            child: const Text(
                              '搜索',
                              style: TextStyle(
                                fontSize: 12.5,
                                fontWeight: FontWeight.w600,
                                color: Color(0xFF3D2F00),
                              ),
                            ),
                          ),
                        ],
                      ),
                    ),
                  ),
                  const SizedBox(width: 6),
                  const Icon(Icons.qr_code_scanner_rounded, size: 24, color: Color(0xFF222222)),
                ],
              ),
            ),
            const _HomeCats(),
            const SizedBox(height: 4),
            Row(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                Container(
                  width: 12,
                  height: 3,
                  decoration: BoxDecoration(
                    color: const Color(0xFF8A7A2E),
                    borderRadius: BorderRadius.circular(2),
                  ),
                ),
                const SizedBox(width: 4),
                Container(
                  width: 12,
                  height: 3,
                  decoration: BoxDecoration(
                    color: const Color(0xFFE3D8A8),
                    borderRadius: BorderRadius.circular(2),
                  ),
                ),
              ],
            ),
            const SizedBox(height: 6),
          ],
        ),
      ),
    );
  }
}

class _HomeCats extends StatelessWidget {
  const _HomeCats();

  @override
  Widget build(BuildContext context) {
    return const Column(
      children: [
        Padding(
          padding: EdgeInsets.symmetric(horizontal: 6),
          child: Row(
            children: [
              Expanded(child: _HomeCat(emoji: '🥡', label: '外卖', route: MpRoutes.waimai, bg: Color(0xFFFFF3B0))),
              Expanded(child: _HomeCat(emoji: '🎟️', label: '团购', route: MpRoutes.tuangou, bg: Color(0xFFFFF6CC))),
              Expanded(child: _HomeCat(emoji: '🏨', label: '酒店民宿', route: MpRoutes.travel, bg: Color(0xFFE8F1FF))),
              Expanded(child: _HomeCat(emoji: '⚡', label: '闪购', route: MpRoutes.flash, bg: Color(0xFFFFF1D6))),
              Expanded(child: _HomeCat(emoji: '💊', label: '看病买药', route: '', bg: Color(0xFFFFF0E6))),
            ],
          ),
        ),
        SizedBox(height: 8),
        Padding(
          padding: EdgeInsets.symmetric(horizontal: 6),
          child: Row(
            children: [
              Expanded(child: _HomeCat(emoji: '🐘', label: '小象超市', route: MpRoutes.market, bg: Color(0xFFEAFBF1), badge: '车厘子')),
              Expanded(child: _HomeCat(emoji: '🍜', label: '美食', route: MpRoutes.tuangou, bg: Color(0xFFFFECEC))),
              Expanded(child: _HomeCat(emoji: '🎡', label: '休闲玩乐', route: MpRoutes.leisure, bg: Color(0xFFF3E9FF))),
              Expanded(child: _HomeCat(emoji: '🏛️', label: '景点游玩', route: MpRoutes.travel, bg: Color(0xFFE8F4FF), badge: '神券')),
              Expanded(child: _HomeCat(emoji: '🎬', label: '电影演出', route: MpRoutes.movie, bg: Color(0xFFFFEDF3))),
            ],
          ),
        ),
        SizedBox(height: 8),
        Padding(
          padding: EdgeInsets.symmetric(horizontal: 6),
          child: Row(
            children: [
              Expanded(child: _HomeCat(emoji: '💆', label: '按摩足疗', route: MpRoutes.leisure, bg: Color(0xFFFDE9F2))),
              Expanded(child: _HomeCat(emoji: '✈️', label: '机票火车票', route: MpRoutes.travel, bg: Color(0xFFE7F2FF))),
              Expanded(child: _HomeCat(emoji: '🏃', label: '跑腿', route: MpRoutes.paotui, bg: Color(0xFFFFF6DC))),
              Expanded(child: _HomeCat(emoji: '🍎', label: '免费水果', route: '', bg: Color(0xFFEAF8E7))),
              Expanded(child: _HomeCat(emoji: '🏖️', label: '旅游度假', route: MpRoutes.travel, bg: Color(0xFFE6F7FA))),
            ],
          ),
        ),
      ],
    );
  }
}

class _HomeCat extends StatelessWidget {
  const _HomeCat({
    required this.emoji,
    required this.label,
    required this.route,
    required this.bg,
    this.badge,
  });

  final String emoji;
  final String label;
  final String route;
  final Color bg;
  final String? badge;

  void _open() {
    if (route != '') {
      AppNavigator.openPage(route);
    }
  }

  @override
  Widget build(BuildContext context) {
    return InkWell(
      onTap: () => _open(),
      child: Padding(
        padding: const EdgeInsets.symmetric(vertical: 4),
        child: Column(
          children: [
            Stack(
              clipBehavior: Clip.none,
              children: [
                Container(
                  width: 46,
                  height: 46,
                  decoration: BoxDecoration(
                    color: bg,
                    borderRadius: BorderRadius.circular(14),
                  ),
                  alignment: Alignment.center,
                  child: Text(emoji, style: const TextStyle(fontSize: 25)),
                ),
                if (badge != null)
                  Positioned(
                    top: -7,
                    right: -8,
                    child: Container(
                      padding: const EdgeInsets.symmetric(horizontal: 3, vertical: 1),
                      decoration: BoxDecoration(
                        color: const Color(0xFFFF4B2B),
                        borderRadius: BorderRadius.circular(4),
                      ),
                      child: Text(
                        badge!,
                        style: const TextStyle(fontSize: 8, color: Color(0xFFFFFFFF)),
                      ),
                    ),
                  ),
              ],
            ),
            const SizedBox(height: 5),
            Text(label, style: const TextStyle(fontSize: 11, color: Color(0xFF2A2A2A))),
          ],
        ),
      ),
    );
  }
}

class _HomeFeed extends StatelessWidget {
  const _HomeFeed();

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.fromLTRB(8, 6, 8, 0),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: const [
          Expanded(
            child: Column(
              children: [
                _ElephantCard(),
                SizedBox(height: 8),
                _LiveCard(),
              ],
            ),
          ),
          SizedBox(width: 8),
          Expanded(
            child: Column(
              children: [
                _FoodCard(),
                SizedBox(height: 8),
                _CutCard(),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

class _ElephantCard extends StatelessWidget {
  const _ElephantCard();

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.fromLTRB(12, 16, 12, 0),
      decoration: BoxDecoration(
        gradient: const LinearGradient(
          begin: Alignment.topCenter,
          end: Alignment.bottomCenter,
          colors: [Color(0xFF12C074), Color(0xFF0EA65F), Color(0xFF0A8E51)],
        ),
        borderRadius: BorderRadius.circular(12),
      ),
      child: Column(
        children: [
          const Text('🐘', style: TextStyle(fontSize: 48)),
          const SizedBox(height: 4),
          const Text(
            '小象超市',
            style: TextStyle(
              fontSize: 22,
              letterSpacing: 2,
              fontWeight: FontWeight.w800,
              color: Color(0xFFFFFFFF),
            ),
          ),
          const SizedBox(height: 3),
          const Text(
            '美 团 自 营',
            style: TextStyle(fontSize: 10, letterSpacing: 4, color: Color(0xE6FFFFFF)),
          ),
          const SizedBox(height: 14),
          Container(
            width: double.infinity,
            padding: const EdgeInsets.symmetric(vertical: 8),
            decoration: const BoxDecoration(
              color: Color(0xFFFFFFFF),
              borderRadius: BorderRadius.vertical(top: Radius.circular(8)),
            ),
            alignment: Alignment.center,
            child: const Text(
              '生鲜零食百货一站购',
              style: TextStyle(fontSize: 12, fontWeight: FontWeight.w700, color: Color(0xFF0B9A58)),
            ),
          ),
          Container(
            width: double.infinity,
            padding: const EdgeInsets.fromLTRB(8, 0, 8, 10),
            decoration: const BoxDecoration(
              color: Color(0xFFFFFFFF),
              borderRadius: BorderRadius.vertical(bottom: Radius.circular(8)),
            ),
            child: Row(
              mainAxisAlignment: MainAxisAlignment.center,
              children: const [
                _MiniTag(text: '小象超市'),
                SizedBox(width: 4),
                _MiniTag(text: '最快30分钟'),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

class _MiniTag extends StatelessWidget {
  const _MiniTag({required this.text});

  final String text;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
      decoration: BoxDecoration(
        color: const Color(0xFFE8F8EF),
        borderRadius: BorderRadius.circular(7),
        border: Border.all(color: const Color(0xFFBFEAD3), width: 0.5),
      ),
      child: Text(text, style: const TextStyle(fontSize: 9, color: Color(0xFF0B9A58))),
    );
  }
}

class _LiveCard extends StatelessWidget {
  const _LiveCard();

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: BoxDecoration(
        color: const Color(0xFFFFFFFF),
        borderRadius: BorderRadius.circular(12),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Padding(
            padding: const EdgeInsets.fromLTRB(9, 9, 9, 4),
            child: Row(
              children: [
                const Text('美团直播', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w700)),
                const SizedBox(width: 4),
                Container(
                  padding: const EdgeInsets.symmetric(horizontal: 4, vertical: 1),
                  decoration: BoxDecoration(
                    color: const Color(0xFFFF2D55),
                    borderRadius: BorderRadius.circular(4),
                  ),
                  child: const Text('LIVE', style: TextStyle(fontSize: 8, color: Color(0xFFFFFFFF))),
                ),
                const Spacer(),
                const Text('23.65万观看', style: TextStyle(fontSize: 9.5, color: Color(0xFF999999))),
                const Icon(Icons.chevron_right, size: 13, color: Color(0xFF999999)),
              ],
            ),
          ),
          ClipRRect(
            borderRadius: BorderRadius.circular(8),
            child: Image.asset('assets/skewers.jpg', width: double.infinity, height: 128, fit: BoxFit.cover),
          ),
          Padding(
            padding: const EdgeInsets.fromLTRB(9, 6, 9, 10),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: const [
                _HomeTag(text: '团购'),
                SizedBox(height: 4),
                Text(
                  '宝记烧烤…【吃肉吃到爽】',
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: TextStyle(fontSize: 13, fontWeight: FontWeight.w600),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

class _HomeTag extends StatelessWidget {
  const _HomeTag({required this.text});

  final String text;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 5, vertical: 1),
      decoration: BoxDecoration(
        color: const Color(0xFFFFF1E6),
        borderRadius: BorderRadius.circular(4),
      ),
      child: Text(
        text,
        style: const TextStyle(fontSize: 10, color: Color(0xFFFF6B00)),
      ),
    );
  }
}

class _FoodCard extends StatelessWidget {
  const _FoodCard();

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: BoxDecoration(
        color: const Color(0xFFFFFFFF),
        borderRadius: BorderRadius.circular(12),
      ),
      clipBehavior: Clip.antiAlias,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Image.asset('assets/food_table.jpg', width: double.infinity, height: 128, fit: BoxFit.cover),
          Padding(
            padding: const EdgeInsets.fromLTRB(9, 8, 9, 10),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: const [
                    _HomeTag(text: '团购'),
                    SizedBox(width: 4),
                    Text('· 2.1km', style: TextStyle(fontSize: 10, color: Color(0xFF888888))),
                  ],
                ),
                const SizedBox(height: 4),
                const Text(
                  '神券 | 清味小厨3-4人餐',
                  maxLines: 2,
                  overflow: TextOverflow.ellipsis,
                  style: TextStyle(fontSize: 13.5, fontWeight: FontWeight.w600, height: 1.3),
                ),
                const SizedBox(height: 3),
                const Text(
                  '近期买过2次 100%好评',
                  style: TextStyle(fontSize: 10, color: Color(0xFF999999)),
                ),
                const SizedBox(height: 5),
                Row(
                  crossAxisAlignment: CrossAxisAlignment.end,
                  children: const [
                    Text('¥', style: TextStyle(fontSize: 11, color: Color(0xFFFF3B2F), fontWeight: FontWeight.w700)),
                    Text('139', style: TextStyle(fontSize: 18, color: Color(0xFFFF3B2F), fontWeight: FontWeight.w700)),
                    SizedBox(width: 4),
                    Text(
                      '已减281元',
                      style: TextStyle(fontSize: 10, color: Color(0xFFFF8A00)),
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

class _CutCard extends StatelessWidget {
  const _CutCard();

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: BoxDecoration(
        color: const Color(0xFFFFFFFF),
        borderRadius: BorderRadius.circular(12),
      ),
      clipBehavior: Clip.antiAlias,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Image.asset('assets/meat_platter.jpg', width: double.infinity, height: 120, fit: BoxFit.cover),
          const Padding(
            padding: EdgeInsets.fromLTRB(9, 8, 9, 10),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  '【5盒肉双原切】\n火锅大口吃肉不心疼3-4人餐',
                  style: TextStyle(fontSize: 13.5, fontWeight: FontWeight.w600, color: Color(0xFF0B9A58), height: 1.35),
                ),
                SizedBox(height: 5),
                Text('新客立减 · 免配送费', style: TextStyle(fontSize: 10, color: Color(0xFFFF8A00))),
              ],
            ),
          ),
        ],
      ),
    );
  }
}
