import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../base/app_navigator.dart';
import '../viewmodels/travel_vm.dart';
import '../widgets/mp_ui.dart';

/// 酒店旅行场景页（同一份代码同时产出原生与 JS 版本）：4 个分段面板。
///
/// **MVVM**：页面数据由 [TravelVm] 提供，页面只是 View。
@PatchEntry()
class TravelPage extends StatelessWidget {
  const TravelPage({super.key});

  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider<TravelVm>(
      create: (_) => TravelVm(),
      child: const _TravelView(),
    );
  }
}

class _TravelView extends StatelessWidget {
  const _TravelView();

  @override
  Widget build(BuildContext context) {
    final vm = context.watch<TravelVm>();
    final tab = vm.tab;
    return Scaffold(
      backgroundColor: MpColors.bg,
      body: Column(
        children: [
          _TravelHeader(tab: tab, onTap: (i) => vm.selectTab(i)),
          Expanded(
            child: Container(
              color: MpColors.bg,
              child: Column(
                children: [
                  // 内容面的白色顶边：与选中 tab 两侧的白耳朵无缝衔接。
                  Container(
                    height: _TravelTab.earSize,
                    decoration: const BoxDecoration(
                      color: Color(0xFFFFFFFF),
                      borderRadius: BorderRadius.only(
                        topRight: Radius.circular(16),
                      ),
                    ),
                  ),
                  Expanded(
                    child: ListView(
                      padding: const EdgeInsets.only(bottom: 10),
                      children: [
                        switch (tab) {
                          0 => _HotelPanel(
                              vm: vm,
                              segs: vm.hotelSegs,
                              tiles: vm.hotelTiles,
                              images: vm.hotelImages,
                            ),
                          1 => _FlightPanel(
                              vm: vm,
                              segs: vm.flightSegs,
                              modes: vm.flightModes,
                              prices: vm.flightPrices,
                            ),
                          2 => _ScenicPanel(
                              deals: vm.scenicDeals,
                              ranks: vm.scenicRanks,
                              images: vm.scenicImages,
                            ),
                          _ => _TourPanel(
                              tiles: vm.tourTiles,
                              nearby: vm.tourNearby,
                              routes: vm.tourRoutes,
                              images: vm.tourImages,
                            ),
                        },
                        const SizedBox(height: 8),
                      ],
                    ),
                  ),
                ],
              ),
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
            // 顶部 tab：横向图标 + 文案，选中项是贴住内容面的白色文件夹 tab。
            SingleChildScrollView(
              scrollDirection: Axis.horizontal,
              padding: const EdgeInsets.fromLTRB(14, 10, 14, 0),
              child: Row(
                mainAxisSize: MainAxisSize.min,
                children: [
                  _TravelTab(
                    icon: Icons.hotel_rounded,
                    label: '酒店民宿',
                    badge: '230减18',
                    active: tab == 0,
                    onTap: () => onTap(0),
                  ),
                  const SizedBox(width: 6),
                  _TravelTab(
                    icon: Icons.flight_rounded,
                    label: '机票火车票',
                    active: tab == 1,
                    onTap: () => onTap(1),
                  ),
                  const SizedBox(width: 6),
                  _TravelTab(
                    icon: Icons.landscape_rounded,
                    label: '景点游玩',
                    active: tab == 2,
                    onTap: () => onTap(2),
                  ),
                  const SizedBox(width: 6),
                  _TravelTab(
                    icon: Icons.beach_access_rounded,
                    label: '旅游度假',
                    active: tab == 3,
                    onTap: () => onTap(3),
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
  const _TravelTab({
    required this.icon,
    required this.label,
    required this.active,
    required this.onTap,
    this.badge,
  });

  static const double earSize = 14;

  final IconData icon;
  final String label;
  final bool active;
  final VoidCallback onTap;
  final String? badge;

  @override
  Widget build(BuildContext context) {
    return Stack(
      clipBehavior: Clip.none,
      children: [
        InkWell(
          onTap: onTap,
          borderRadius: const BorderRadius.vertical(top: Radius.circular(14)),
          child: Container(
            height: 42,
            padding: const EdgeInsets.symmetric(horizontal: 8),
            decoration: BoxDecoration(
              color: active ? const Color(0xFFFFFFFF) : const Color(0x00000000),
              borderRadius: const BorderRadius.vertical(top: Radius.circular(14)),
            ),
            child: Row(
              mainAxisSize: MainAxisSize.min,
              children: [
                Icon(
                  icon,
                  size: 15,
                  color: active ? const Color(0xFF2F7BFF) : const Color(0xE6FFFFFF),
                ),
                const SizedBox(width: 3),
                Text(
                  label,
                  style: TextStyle(
                    fontSize: 12,
                    fontWeight: active ? FontWeight.w700 : FontWeight.w400,
                    color: active ? const Color(0xFF111111) : const Color(0xE6FFFFFF),
                  ),
                ),
              ],
            ),
          ),
        ),
        if (active) Positioned(left: -earSize, bottom: 0, child: const _TabEar(left: true)),
        if (active) Positioned(right: -earSize, bottom: 0, child: const _TabEar(left: false)),
        if (badge != null)
          Positioned(
            left: 2,
            top: -9,
            child: Container(
              padding: const EdgeInsets.symmetric(horizontal: 4, vertical: 1),
              decoration: BoxDecoration(
                color: const Color(0xFFFF3B30),
                borderRadius: BorderRadius.circular(4),
              ),
              child: Text(
                badge!,
                style: const TextStyle(fontSize: 8, fontWeight: FontWeight.w600, color: Colors.white),
              ),
            ),
          ),
      ],
    );
  }
}

/// tab 底部的「白耳朵」：方形里挖掉一个四分之一圆，缺口朝外侧上方。
class _TabEar extends StatelessWidget {
  const _TabEar({required this.left});

  final bool left;

  @override
  Widget build(BuildContext context) {
    return SizedBox(
      width: _TravelTab.earSize,
      height: _TravelTab.earSize,
      child: ClipPath(
        clipper: _EarClipper(left: left),
        child: Container(color: const Color(0xFFFFFFFF)),
      ),
    );
  }
}

class _EarClipper extends CustomClipper<Path> {
  const _EarClipper({required this.left});

  final bool left;

  @override
  Path getClip(Size size) {
    final square = Path()..addRect(Rect.fromLTWH(0, 0, size.width, size.height));
    final cut = Path()
      ..addOval(
        Rect.fromCircle(
          center: left ? Offset.zero : Offset(size.width, 0),
          radius: size.width,
        ),
      );
    return Path.combine(PathOperation.difference, square, cut);
  }

  @override
  bool shouldReclip(covariant _EarClipper oldClipper) => oldClipper.left != left;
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
  const _MiniItem({required this.data});

  final Map<String, dynamic> data;

  @override
  Widget build(BuildContext context) {
    // 先取值再渲染：Map 读取只在局部变量初始化位置翻译成 `__idx`，
    // 直接写在构造实参 / 集合 if / 插值里会保留原始下标（Map 取不到值）。
    final String image = '${data['image']}';
    final dynamic corner = data['corner'];
    final String? cornerText = corner == null ? null : '$corner';
    final String title = '${data['title']}';
    final dynamic sub = data['sub'];
    final String? subText = sub == null ? null : '$sub';
    final dynamic price = data['price'];
    final String? priceText = price == null ? null : '$price';
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 4),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Stack(
            children: [
              MpThumb(image: image, width: 48, height: 48, radius: 7),
              if (cornerText != null)
                Positioned(
                  left: 0,
                  bottom: 0,
                  child: Container(
                    padding: const EdgeInsets.symmetric(horizontal: 3, vertical: 1),
                    decoration: const BoxDecoration(
                      color: Color(0x99000000),
                      borderRadius: BorderRadius.only(bottomLeft: Radius.circular(7)),
                    ),
                    child: Text(
                      cornerText,
                      style: const TextStyle(fontSize: 7.5, color: Colors.white),
                    ),
                  ),
                ),
            ],
          ),
          const SizedBox(width: 7),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  title,
                  maxLines: 2,
                  overflow: TextOverflow.ellipsis,
                  style: const TextStyle(fontSize: 10.5, fontWeight: FontWeight.w500, height: 1.25),
                ),
                if (subText != null)
                  Padding(
                    padding: const EdgeInsets.only(top: 2),
                    child: Text(
                      subText,
                      style: const TextStyle(fontSize: 8.5, color: Color(0xFFB08200)),
                    ),
                  ),
                if (priceText != null)
                  Text.rich(
                    TextSpan(children: [const TextSpan(text: '¥', style: TextStyle(fontSize: 8.5)), TextSpan(text: priceText), const TextSpan(text: '起', style: TextStyle(fontSize: 8))]),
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

/// 一列 `_MiniItem`（卡片内的纵向列表）。
class _MiniItemList extends StatelessWidget {
  const _MiniItemList({required this.items});

  final List<Map<String, dynamic>> items;

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        for (var i = 0; i < items.length; i++) _MiniItem(data: items[i]),
      ],
    );
  }
}

class _ImageCards extends StatelessWidget {
  const _ImageCards({required this.items});

  final List<Map<String, dynamic>> items;

  /// 等宽图卡，卡片之间留 8 的间距。
  List<Widget> _cards() {
    final List<Widget> out = [];
    for (var i = 0; i < items.length; i++) {
      if (i > 0) out.add(const SizedBox(width: 8));
      final Map<String, dynamic> cell527 = items[i];
      out.add(Expanded(child: _ImageCard(data: cell527)));
    }
    return out;
  }

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.fromLTRB(12, 10, 12, 0),
      child: Row(
        children: _cards(),
      ),
    );
  }
}

class _ImageCard extends StatelessWidget {
  const _ImageCard({required this.data});

  final Map<String, dynamic> data;

  @override
  Widget build(BuildContext context) {
    final String image = '${data['image']}';
    final String cap = '${data['cap']}';
    return ClipRRect(
      borderRadius: BorderRadius.circular(10),
      child: Stack(
        children: [
          Image.asset(image, width: double.infinity, height: 100, fit: BoxFit.cover),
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
                cap,
                maxLines: 1,
                overflow: TextOverflow.ellipsis,
                style: const TextStyle(fontSize: 9.5, color: Colors.white),
              ),
            ),
          ),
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
  const _HotelPanel({
    required this.vm,
    required this.segs,
    required this.tiles,
    required this.images,
  });

  final TravelVm vm;
  final List<String> segs;
  final List<Map<String, dynamic>> tiles;
  final List<Map<String, dynamic>> images;

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        _Seg(labels: segs),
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
        InkWell(
          onTap: () => vm.openHotelList(),
          child: const _Btn(label: '找酒店'),
        ),
        _MiniTileRow(items: tiles),
        _ImageCards(items: images),
      ],
    );
  }
}

class _MiniTile extends StatelessWidget {
  const _MiniTile({required this.data});

  final Map<String, dynamic> data;

  @override
  Widget build(BuildContext context) {
    final String icon = '${data['icon']}';
    final String title = '${data['title']}';
    final String sub = '${data['sub']}';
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
                child: Text(
                  title,
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: const TextStyle(fontSize: 12, fontWeight: FontWeight.w600),
                ),
              ),
            ],
          ),
          const SizedBox(height: 3),
          Text(
            sub,
            maxLines: 1,
            overflow: TextOverflow.ellipsis,
            style: const TextStyle(fontSize: 9, color: Color(0xFF999999)),
          ),
        ],
      ),
    );
  }
}

/// 一排等宽的 `_MiniTile`，块之间留 8 的间距。
class _MiniTileRow extends StatelessWidget {
  const _MiniTileRow({required this.items});

  final List<Map<String, dynamic>> items;

  List<Widget> _cells() {
    final List<Widget> out = [];
    for (var i = 0; i < items.length; i++) {
      if (i > 0) out.add(const SizedBox(width: 8));
      final Map<String, dynamic> cell751 = items[i];
      out.add(Expanded(child: _MiniTile(data: cell751)));
    }
    return out;
  }

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.fromLTRB(12, 10, 12, 0),
      child: Row(children: _cells()),
    );
  }
}

class _FlightPanel extends StatelessWidget {
  const _FlightPanel({
    required this.vm,
    required this.segs,
    required this.modes,
    required this.prices,
  });

  final TravelVm vm;
  final List<String> segs;
  final List<String> modes;
  final List<Map<String, dynamic>> prices;

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        _Seg(labels: segs),
        _Seg(labels: modes),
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
        InkWell(
          onTap: () => vm.openTrainList(),
          child: const _Btn(label: '找机票'),
        ),
        const Padding(
          padding: EdgeInsets.only(top: 10),
          child: Text('单单返现金 · 出差返百元', style: TextStyle(fontSize: 10, color: Color(0xFF2F7BFF))),
        ),
        Padding(
          padding: const EdgeInsets.fromLTRB(12, 10, 12, 0),
          child: _ColCard(
            title: '特价机票 ✈️',
            child: Column(
              children: [
                for (var i = 0; i < prices.length; i++) _PriceRow(data: prices[i]),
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
  const _PriceRow({required this.data});

  final Map<String, dynamic> data;

  @override
  Widget build(BuildContext context) {
    final String label = '${data['label']}';
    final String price = '${data['price']}';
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
  const _ScenicPanel({required this.deals, required this.ranks, required this.images});

  final List<Map<String, dynamic>> deals;
  final List<Map<String, dynamic>> ranks;
  final List<Map<String, dynamic>> images;

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        _FormCard(child: const _CitySearch(city: '南京', hint: '热门景点')),
        const _Btn(label: '找景点'),
        Padding(
          padding: const EdgeInsets.fromLTRB(12, 10, 12, 0),
          child: Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Expanded(
                child: _ColCard(
                  title: '天天特价 🔥',
                  child: _MiniItemList(items: deals),
                ),
              ),
              const SizedBox(width: 8),
              Expanded(
                child: _ColCard(
                  title: '游玩榜单 🏆',
                  child: _MiniItemList(items: ranks),
                ),
              ),
            ],
          ),
        ),
        _ImageCards(items: images),
      ],
    );
  }
}

class _TourPanel extends StatelessWidget {
  const _TourPanel({
    required this.tiles,
    required this.nearby,
    required this.routes,
    required this.images,
  });

  final List<Map<String, dynamic>> tiles;
  final List<Map<String, dynamic>> nearby;
  final List<Map<String, dynamic>> routes;
  final List<Map<String, dynamic>> images;

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        _FormCard(child: const _CitySearch(city: '南京', hint: '杭州', prefix: '出发')),
        const _Btn(label: '找套餐'),
        _MiniTileRow(items: tiles),
        Padding(
          padding: const EdgeInsets.fromLTRB(12, 10, 12, 0),
          child: Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Expanded(
                child: _ColCard(
                  title: '周边游 🚗',
                  child: _MiniItemList(items: nearby),
                ),
              ),
              const SizedBox(width: 8),
              Expanded(
                child: _ColCard(
                  title: '热门路线 🗺️',
                  child: _MiniItemList(items: routes),
                ),
              ),
            ],
          ),
        ),
        _ImageCards(items: images),
      ],
    );
  }
}
