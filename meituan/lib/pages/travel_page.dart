import 'package:flutter/material.dart';

import '../base/app_navigator.dart';
import '../widgets/mp_ui.dart';

/// 酒店旅行场景页（仅原生）：4 个分段面板。
class TravelPage extends StatefulWidget {
  const TravelPage({super.key});

  @override
  State<TravelPage> createState() => _TravelPageState();
}

class _TravelPageState extends State<TravelPage> {
  int _tab = 0;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: MpColors.bg,
      body: Column(
        children: [
          _TravelHeader(tab: _tab, onTap: (i) => setState(() => _tab = i)),
          Expanded(
            child: ListView(
              padding: const EdgeInsets.only(bottom: 10),
              children: [
                switch (_tab) {
                  0 => const _HotelPanel(),
                  1 => const _FlightPanel(),
                  2 => const _ScenicPanel(),
                  _ => const _TourPanel(),
                },
                const SizedBox(height: 8),
              ],
            ),
          ),
          const MpSubNav(items: ['🏨|酒店旅行', '⭐|收藏浏览', '✦|旅行助手', '📋|行程订单', '🙂|我的'], active: 0),
        ],
      ),
    );
  }
}

class _TravelHeader extends StatelessWidget {
  const _TravelHeader({required this.tab, required this.onTap});

  final int tab;
  final ValueChanged<int> onTap;

  static const _tabs = [('🏨', '酒店民宿'), ('✈️', '机票火车票'), ('🏞️', '景点游玩'), ('🏖️', '旅游度假')];

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: const BoxDecoration(
        gradient: LinearGradient(
          begin: Alignment.topLeft,
          end: Alignment.bottomRight,
          colors: [Color(0xFF0E2C63), Color(0xFF1B4B96), Color(0xFF3E7CCB)],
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
                  const Text('酒店旅行', style: TextStyle(fontSize: 18, fontWeight: FontWeight.w700, color: Colors.white)),
                  const Spacer(),
                  const Text('🌃', style: TextStyle(fontSize: 24)),
                ],
              ),
            ),
            Padding(
              padding: const EdgeInsets.fromLTRB(12, 2, 12, 10),
              child: Row(
                children: [
                  for (var i = 0; i < _tabs.length; i++)
                    Expanded(
                      child: _TravelTab(
                        icon: _tabs[i].$1,
                        label: _tabs[i].$2,
                        active: i == tab,
                        onTap: () => onTap(i),
                      ),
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

class _TravelTab extends StatelessWidget {
  const _TravelTab({required this.icon, required this.label, required this.active, required this.onTap});

  final String icon;
  final String label;
  final bool active;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    return InkWell(
      onTap: onTap,
      borderRadius: BorderRadius.circular(10),
      child: Container(
        margin: const EdgeInsets.symmetric(horizontal: 2),
        padding: const EdgeInsets.symmetric(vertical: 6),
        decoration: BoxDecoration(
          color: active ? const Color(0xFFFFFFFF) : const Color(0x00000000),
          borderRadius: BorderRadius.circular(10),
        ),
        child: Column(
          children: [
            Text(icon, style: const TextStyle(fontSize: 15)),
            const SizedBox(height: 2),
            Text(
              label,
              maxLines: 1,
              overflow: TextOverflow.ellipsis,
              style: TextStyle(
                fontSize: 10.5,
                color: active ? const Color(0xFF111111) : const Color(0xE6FFFFFF),
                fontWeight: active ? FontWeight.w700 : FontWeight.w400,
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class _Seg extends StatelessWidget {
  const _Seg({required this.labels});

  final List<String> labels;

  @override
  Widget build(BuildContext context) {
    return Container(
      margin: const EdgeInsets.fromLTRB(12, 10, 12, 0),
      padding: const EdgeInsets.all(3),
      decoration: BoxDecoration(color: const Color(0xFFF2F2F2), borderRadius: BorderRadius.circular(18)),
      child: Row(
        children: [
          for (var i = 0; i < labels.length; i++)
            Expanded(
              child: Container(
                padding: const EdgeInsets.symmetric(vertical: 7),
                alignment: Alignment.center,
                decoration: BoxDecoration(
                  color: i == 0 ? const Color(0xFFFFFFFF) : const Color(0x00000000),
                  borderRadius: BorderRadius.circular(15),
                ),
                child: Text(
                  labels[i],
                  style: TextStyle(
                    fontSize: 12.5,
                    color: i == 0 ? const Color(0xFF111111) : const Color(0xFF666666),
                    fontWeight: i == 0 ? FontWeight.w600 : FontWeight.w400,
                  ),
                ),
              ),
            ),
        ],
      ),
    );
  }
}

class _FormCard extends StatelessWidget {
  const _FormCard({required this.child});

  final Widget child;

  @override
  Widget build(BuildContext context) {
    return Container(
      margin: const EdgeInsets.fromLTRB(12, 10, 12, 0),
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(color: const Color(0xFFFFFFFF), borderRadius: BorderRadius.circular(12)),
      child: child,
    );
  }
}

class _CitySearch extends StatelessWidget {
  const _CitySearch({required this.city, required this.hint, this.prefix});

  final String city;
  final String hint;
  final String? prefix;

  @override
  Widget build(BuildContext context) {
    return Row(
      children: [
        Text(city, style: const TextStyle(fontSize: 18, fontWeight: FontWeight.w700)),
        if (prefix != null)
          Padding(
            padding: const EdgeInsets.only(left: 3),
            child: Text(prefix!, style: const TextStyle(fontSize: 10.5, color: Color(0xFF999999))),
          ),
        const Icon(Icons.chevron_right, size: 16, color: Color(0xFF777777)),
        const SizedBox(width: 12),
        const Text('🔍', style: TextStyle(fontSize: 12)),
        const SizedBox(width: 4),
        Expanded(
          child: Text(
            hint,
            maxLines: 1,
            overflow: TextOverflow.ellipsis,
            style: const TextStyle(fontSize: 12.5, color: Color(0xFFB0B0B0)),
          ),
        ),
        const Icon(Icons.my_location, size: 16, color: Color(0xFF2F7BFF)),
      ],
    );
  }
}

class _Btn extends StatelessWidget {
  const _Btn({required this.label});

  final String label;

  @override
  Widget build(BuildContext context) {
    return Container(
      margin: const EdgeInsets.fromLTRB(12, 12, 12, 0),
      height: 44,
      alignment: Alignment.center,
      decoration: BoxDecoration(color: MpColors.yellow, borderRadius: BorderRadius.circular(22)),
      child: Text(label, style: const TextStyle(fontSize: 15, fontWeight: FontWeight.w700, color: Color(0xFF3A2D00))),
    );
  }
}

class _ColCard extends StatelessWidget {
  const _ColCard({required this.title, required this.child});

  final String title;
  final Widget child;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(10),
      decoration: BoxDecoration(color: const Color(0xFFFFFFFF), borderRadius: BorderRadius.circular(12)),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Text(title, style: const TextStyle(fontSize: 13.5, fontWeight: FontWeight.w700)),
              const Spacer(),
              const Text('更多 ›', style: TextStyle(fontSize: 9, color: Color(0xFF999999))),
            ],
          ),
          const SizedBox(height: 2),
          child,
        ],
      ),
    );
  }
}

class _MiniItem extends StatelessWidget {
  const _MiniItem({required this.image, required this.title, this.sub, this.price, this.corner});

  final String image;
  final String title;
  final String? sub;
  final String? price;
  final String? corner;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 4),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Stack(
            children: [
              MpThumb(image: image, width: 48, height: 48, radius: 7),
              if (corner != null)
                Positioned(
                  left: 0,
                  bottom: 0,
                  child: Container(
                    padding: const EdgeInsets.symmetric(horizontal: 3, vertical: 1),
                    decoration: const BoxDecoration(
                      color: Color(0x99000000),
                      borderRadius: BorderRadius.only(bottomLeft: Radius.circular(7)),
                    ),
                    child: Text(corner!, style: const TextStyle(fontSize: 7.5, color: Colors.white)),
                  ),
                ),
            ],
          ),
          const SizedBox(width: 7),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(title, maxLines: 2, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 10.5, fontWeight: FontWeight.w500, height: 1.25)),
                if (sub != null)
                  Padding(
                    padding: const EdgeInsets.only(top: 2),
                    child: Text(sub!, style: const TextStyle(fontSize: 8.5, color: Color(0xFFB08200))),
                  ),
                if (price != null)
                  Text.rich(
                    TextSpan(children: [const TextSpan(text: '¥', style: TextStyle(fontSize: 8.5)), TextSpan(text: price), const TextSpan(text: '起', style: TextStyle(fontSize: 8))]),
                    style: const TextStyle(fontSize: 12.5, color: Color(0xFFFF3B2F), fontWeight: FontWeight.w700),
                  ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

class _ImageCards extends StatelessWidget {
  const _ImageCards({required this.images, required this.caps});

  final List<String> images;
  final List<String> caps;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.fromLTRB(12, 10, 12, 0),
      child: Row(
        children: [
          for (var i = 0; i < images.length; i++) ...[
            if (i > 0) const SizedBox(width: 8),
            Expanded(
              child: ClipRRect(
                borderRadius: BorderRadius.circular(10),
                child: Stack(
                  children: [
                    Image.asset(images[i], width: double.infinity, height: 100, fit: BoxFit.cover),
                    Positioned(
                      left: 0,
                      right: 0,
                      bottom: 0,
                      child: Container(
                        padding: const EdgeInsets.fromLTRB(8, 14, 8, 6),
                        decoration: const BoxDecoration(
                          gradient: LinearGradient(
                            begin: Alignment.topCenter,
                            end: Alignment.bottomCenter,
                            colors: [Color(0x00000000), Color(0xB3000000)],
                          ),
                        ),
                        child: Text(
                          caps[i],
                          maxLines: 1,
                          overflow: TextOverflow.ellipsis,
                          style: const TextStyle(fontSize: 9.5, color: Colors.white),
                        ),
                      ),
                    ),
                  ],
                ),
              ),
            ),
          ],
        ],
      ),
    );
  }
}

class _WideBanner extends StatelessWidget {
  const _WideBanner({required this.image, required this.title, required this.sub});

  final String image;
  final String title;
  final String sub;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.fromLTRB(12, 10, 12, 0),
      child: ClipRRect(
        borderRadius: BorderRadius.circular(12),
        child: Stack(
          children: [
            Image.asset(image, width: double.infinity, height: 96, fit: BoxFit.cover),
            Positioned.fill(
              child: Container(
                padding: const EdgeInsets.symmetric(horizontal: 16),
                alignment: Alignment.centerLeft,
                color: const Color(0x33000000),
                child: Column(
                  mainAxisAlignment: MainAxisAlignment.center,
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(title, style: const TextStyle(fontSize: 15, fontWeight: FontWeight.w800, color: Colors.white)),
                    const SizedBox(height: 4),
                    Text(sub, style: const TextStyle(fontSize: 10, color: Color(0xCCFFFFFF))),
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

class _HotelPanel extends StatelessWidget {
  const _HotelPanel();

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        const _Seg(labels: ['国内', '民宿', '钟点房']),
        _FormCard(
          child: Column(
            children: [
              const _CitySearch(city: '绍兴', hint: '位置/品牌/酒店'),
              const SizedBox(height: 8),
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 9, vertical: 7),
                decoration: BoxDecoration(color: const Color(0xFFFFF9E6), borderRadius: BorderRadius.circular(8)),
                child: Row(
                  children: [
                    const Expanded(
                      child: Text(
                        '您是否想去“南京，跃新园小区”',
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                        style: TextStyle(fontSize: 10.5, color: Color(0xFF8A6D00)),
                      ),
                    ),
                    Container(
                      padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 2),
                      decoration: BoxDecoration(color: MpColors.yellow, borderRadius: BorderRadius.circular(10)),
                      child: const Text('立即切换', style: TextStyle(fontSize: 10, fontWeight: FontWeight.w600, color: Color(0xFF4A3700))),
                    ),
                    const SizedBox(width: 5),
                    const Text('✕', style: TextStyle(fontSize: 10, color: Color(0xFFB9A25A))),
                  ],
                ),
              ),
              const SizedBox(height: 8),
              const Row(
                children: [
                  Text('11.25', style: TextStyle(fontSize: 17, fontWeight: FontWeight.w700)),
                  SizedBox(width: 4),
                  Text('住', style: TextStyle(fontSize: 12)),
                  Text(' — ', style: TextStyle(color: Color(0xFFBBBBBB))),
                  Text('11.26', style: TextStyle(fontSize: 17, fontWeight: FontWeight.w700)),
                  SizedBox(width: 4),
                  Text('离', style: TextStyle(fontSize: 12)),
                  SizedBox(width: 8),
                  Text('共1晚', style: TextStyle(fontSize: 10.5, color: Color(0xFF999999))),
                  Spacer(),
                  Icon(Icons.chevron_right, size: 16, color: Color(0xFF777777)),
                ],
              ),
              const SizedBox(height: 4),
              const Row(
                mainAxisAlignment: MainAxisAlignment.end,
                children: [
                  Text('1间 · 1成人 · 0儿童', style: TextStyle(fontSize: 10.5, color: Color(0xFF999999))),
                  Icon(Icons.chevron_right, size: 16, color: Color(0xFF777777)),
                ],
              ),
            ],
          ),
        ),
        const _Btn(label: '找酒店'),
        const Padding(
          padding: EdgeInsets.fromLTRB(12, 10, 12, 0),
          child: Row(
            children: [
              Expanded(child: _MiniTile(icon: '🏷️', title: '特价酒店', sub: '好酒店 真便宜')),
              SizedBox(width: 8),
              Expanded(child: _MiniTile(icon: '🎟️', title: '酒店团购', sub: '全国通兑百元起')),
              SizedBox(width: 8),
              Expanded(child: _MiniTile(icon: '🧭', title: '旅行攻略', sub: '美团官方精选')),
            ],
          ),
        ),
        const _ImageCards(images: ['assets/hotel_room.jpg', 'assets/guesthouse.jpg'], caps: ['🏨 酒店 · 仓桥直街', '🏠 民宿 · 鲁迅故居']),
      ],
    );
  }
}

class _MiniTile extends StatelessWidget {
  const _MiniTile({required this.icon, required this.title, required this.sub});

  final String icon;
  final String title;
  final String sub;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(9),
      decoration: BoxDecoration(color: const Color(0xFFFFFFFF), borderRadius: BorderRadius.circular(10)),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Text(icon, style: const TextStyle(fontSize: 13)),
              const SizedBox(width: 3),
              Flexible(
                child: Text(title, maxLines: 1, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 12, fontWeight: FontWeight.w600)),
              ),
            ],
          ),
          const SizedBox(height: 3),
          Text(sub, maxLines: 1, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 9, color: Color(0xFF999999))),
        ],
      ),
    );
  }
}

class _FlightPanel extends StatelessWidget {
  const _FlightPanel();

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        const _Seg(labels: ['机票', '火车票', '汽车票']),
        const _Seg(labels: ['单程', '往返']),
        _FormCard(
          child: Column(
            children: [
              const Row(
                children: [
                  Text('南京', style: TextStyle(fontSize: 18, fontWeight: FontWeight.w700)),
                  SizedBox(width: 12),
                  Text('✈️', style: TextStyle(fontSize: 14)),
                  SizedBox(width: 12),
                  Text('绍兴', style: TextStyle(fontSize: 18, fontWeight: FontWeight.w700)),
                  Spacer(),
                  Icon(Icons.swap_horiz, size: 18, color: Color(0xFF2F7BFF)),
                ],
              ),
              const SizedBox(height: 8),
              const Divider(height: 1, color: Color(0xFFF2F2F2)),
              const SizedBox(height: 8),
              const Row(
                children: [
                  Text('11月25日', style: TextStyle(fontSize: 16, fontWeight: FontWeight.w700)),
                  SizedBox(width: 6),
                  Text('今天', style: TextStyle(fontSize: 10.5, color: Color(0xFF999999))),
                  Spacer(),
                  Icon(Icons.chevron_right, size: 16, color: Color(0xFF777777)),
                ],
              ),
              const SizedBox(height: 8),
              Row(
                children: [
                  Container(
                    padding: const EdgeInsets.symmetric(horizontal: 9, vertical: 4),
                    decoration: BoxDecoration(color: const Color(0xFFF4F6FF), borderRadius: BorderRadius.circular(6)),
                    child: const Text('经济舱', style: TextStyle(fontSize: 10.5, color: Color(0xFF2F7BFF))),
                  ),
                  const SizedBox(width: 8),
                  const Text('公务/头等舱', style: TextStyle(fontSize: 10.5, color: Color(0xFF999999))),
                  const Spacer(),
                  const Icon(Icons.chevron_right, size: 16, color: Color(0xFF777777)),
                ],
              ),
            ],
          ),
        ),
        const _Btn(label: '找机票'),
        const Padding(
          padding: EdgeInsets.only(top: 10),
          child: Text('单单返现金 · 出差返百元', style: TextStyle(fontSize: 10, color: Color(0xFF2F7BFF))),
        ),
        const Padding(
          padding: EdgeInsets.fromLTRB(12, 10, 12, 0),
          child: _ColCard(
            title: '特价机票 ✈️',
            child: Column(
              children: [
                _PriceRow(label: '南京 → 大连', price: '150'),
                _PriceRow(label: '南京 → 揭阳', price: '184'),
              ],
            ),
          ),
        ),
        const _WideBanner(image: 'assets/lake.jpg', title: '观演专享 领出行好礼', sub: '演出门票 + 机票一站式预订'),
      ],
    );
  }
}

class _PriceRow extends StatelessWidget {
  const _PriceRow({required this.label, required this.price});

  final String label;
  final String price;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 5),
      child: Row(
        children: [
          Expanded(child: Text(label, style: const TextStyle(fontSize: 11))),
          Text.rich(
            TextSpan(children: [const TextSpan(text: '¥'), TextSpan(text: price), const TextSpan(text: '起', style: TextStyle(fontSize: 8.5))]),
            style: const TextStyle(fontSize: 12.5, color: Color(0xFFFF3B2F), fontWeight: FontWeight.w700),
          ),
        ],
      ),
    );
  }
}

class _ScenicPanel extends StatelessWidget {
  const _ScenicPanel();

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        _FormCard(child: const _CitySearch(city: '南京', hint: '热门景点')),
        const _Btn(label: '找景点'),
        const Padding(
          padding: EdgeInsets.fromLTRB(12, 10, 12, 0),
          child: Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Expanded(
                child: _ColCard(
                  title: '天天特价 🔥',
                  child: Column(
                    children: [
                      _MiniItem(image: 'assets/lake.jpg', title: '南京欢乐谷【秋假专享】', price: '97'),
                      _MiniItem(image: 'assets/museum.jpg', title: '大报恩寺遗址景区', price: '163'),
                    ],
                  ),
                ),
              ),
              SizedBox(width: 8),
              Expanded(
                child: _ColCard(
                  title: '游玩榜单 🏆',
                  child: Column(
                    children: [
                      _MiniItem(image: 'assets/lake.jpg', title: '南京欢乐谷大摆锤', sub: '必玩乐园 TOP1'),
                      _MiniItem(image: 'assets/guesthouse.jpg', title: '红山森林动物园', sub: '周末遛娃 TOP1'),
                    ],
                  ),
                ),
              ),
            ],
          ),
        ),
        const _ImageCards(images: ['assets/lake.jpg', 'assets/museum.jpg'], caps: ['金秋出发看世界', '科举博物馆 · ¥49起']),
      ],
    );
  }
}

class _TourPanel extends StatelessWidget {
  const _TourPanel();

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        _FormCard(child: const _CitySearch(city: '南京', hint: '杭州', prefix: '出发')),
        const _Btn(label: '找套餐'),
        const Padding(
          padding: EdgeInsets.fromLTRB(12, 10, 12, 0),
          child: Row(
            children: [
              Expanded(child: _MiniTile(icon: '👥', title: '跟团游', sub: '小团更省心')),
              SizedBox(width: 8),
              Expanded(child: _MiniTile(icon: '🚌', title: '一日游', sub: '周边说走就走')),
              SizedBox(width: 8),
              Expanded(child: _MiniTile(icon: '🚗', title: '租车自驾', sub: '自由安排')),
              SizedBox(width: 8),
              Expanded(child: _MiniTile(icon: '🎫', title: '亲子', sub: '乐园套餐')),
            ],
          ),
        ),
        const Padding(
          padding: EdgeInsets.fromLTRB(12, 10, 12, 0),
          child: Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Expanded(
                child: _ColCard(
                  title: '周边游 🚗',
                  child: Column(
                    children: [
                      _MiniItem(image: 'assets/lake.jpg', title: '太湖龙之梦大马戏套餐', sub: '2天1晚', price: '693', corner: '杭州'),
                      _MiniItem(image: 'assets/museum.jpg', title: '游园林拙政园·寒山寺', sub: '11.26 周四', price: '63', corner: '苏州'),
                    ],
                  ),
                ),
              ),
              SizedBox(width: 8),
              Expanded(
                child: _ColCard(
                  title: '热门路线 🗺️',
                  child: Column(
                    children: [
                      _MiniItem(image: 'assets/poster1.jpg', title: '故宫博物院·逛胡同听京剧', sub: '5天4晚', price: '1035', corner: '北京'),
                      _MiniItem(image: 'assets/lake.jpg', title: '奔赴帕米尔·邂逅白沙湖', sub: '3天2晚', price: '1001', corner: '喀什'),
                    ],
                  ),
                ),
              ),
            ],
          ),
        ),
        const _ImageCards(images: ['assets/lake.jpg', 'assets/poster2.jpg'], caps: ['小团游 · 美团好品', '经典大团 · 故宫深度游']),
      ],
    );
  }
}
