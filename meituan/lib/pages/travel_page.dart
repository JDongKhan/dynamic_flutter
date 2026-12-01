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
  const TravelPage({super.key, this.tab = 0});

  /// 进入页面时选中的页签（0 酒店民宿 / 1 机票火车票 / 2 景点游玩 / 3 旅游度假）。
  final int tab;

  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider<TravelVm>(
      create: (_) => TravelVm(initialTab: tab),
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
    // 首/尾 tab 选中时，内容面靠屏幕那一侧的圆角会让蓝底从角上漏出来，
    // 与选中页签的白色对不上。把这一个角改成直角，白色就能沿屏幕边缘连成一体。
    final Radius panelTopLeft = Radius.circular(tab == 0 ? 0 : 18);
    final Radius panelTopRight = Radius.circular(tab == 3 ? 0 : 18);
    return Scaffold(
      backgroundColor: const Color(0xFFFFFFFF),
      body: Column(
        children: [
          _TravelHeader(tab: tab, onTap: (i) => vm.selectTab(i)),
          Expanded(
            child: Stack(
              children: [
                // 垫底：只用于露出内容面顶部两个圆角外的蓝底
                const Positioned.fill(
                  child: DecoratedBox(
                    decoration: BoxDecoration(
                      gradient: LinearGradient(
                        begin: Alignment.topLeft,
                        end: Alignment.topRight,
                        colors: [Color(0xFF1B4B96), Color(0xFF3E7CCB)],
                      ),
                    ),
                  ),
                ),
                Positioned.fill(
                  child: ClipRRect(
                    borderRadius: BorderRadius.only(
                      topLeft: panelTopLeft,
                      topRight: panelTopRight,
                    ),
                    child: Container(
              color: const Color(0xFFFFFFFF),
              child: Column(
                children: [
                  // 内容面的白色顶边：与选中 tab 两侧的白耳朵无缝衔接。
                  Container(
                    height: _TravelTab.earSize,
                    color: const Color(0xFFFFFFFF),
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
                ),
              ],
            ),
          ),
          const MpSubNav(
            items: ['🏨|酒店旅行', '⭐|收藏浏览', '✦|旅行助手', '📋|行程订单', '🙂|我的'],
            active: 0,
            // 收藏浏览 / 旅行助手共用分类页；行程订单复用订单页
            targets: [
              '/travel',
              '/travel/favorites?cat=favorites',
              '/travel/assistant?cat=assistant',
              '/orders',
              '/mine',
            ],
          ),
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
        Positioned(
          left: -earSize,
          right: -earSize,
          top: 0,
          bottom: 0,
          child: CustomPaint(
            painter: _TabSilhouettePainter(active: active, ear: earSize),
          ),
        ),
        InkWell(
          onTap: onTap,
          child: Container(
            height: 42,
            padding: const EdgeInsets.symmetric(horizontal: 8),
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

/// 选中页签的白色轮廓：一次 `Path` 合并（圆角卡片 + 左右两个底角「耳朵」）后单次填充。
///
/// 旧实现把卡片和两只耳朵分别画成三块白，相邻边缘各自做抗锯齿，
/// 于是交界处透出 1px 的缝（就是看到的竖线）。
class _TabSilhouettePainter extends CustomPainter {
  const _TabSilhouettePainter({required this.active, required this.ear});

  final bool active;
  final double ear;

  @override
  void paint(Canvas canvas, Size size) {
    if (!active) return;
    final double w = size.width;
    final double h = size.height;
    final double e = ear;
    final Path body = Path()
      ..addRRect(
        RRect.fromRectAndCorners(
          Rect.fromLTWH(e, 0, w - 2 * e, h),
          topLeft: const Radius.circular(14),
          topRight: const Radius.circular(14),
        ),
      );
    final Path leftEar = Path.combine(
      PathOperation.difference,
      Path()..addRect(Rect.fromLTWH(0, h - e, e, e)),
      Path()..addOval(Rect.fromCircle(center: Offset(0, h - e), radius: e)),
    );
    final Path rightEar = Path.combine(
      PathOperation.difference,
      Path()..addRect(Rect.fromLTWH(w - e, h - e, e, e)),
      Path()..addOval(Rect.fromCircle(center: Offset(w, h - e), radius: e)),
    );
    final Path silhouette = Path.combine(
      PathOperation.union,
      Path.combine(PathOperation.union, body, leftEar),
      rightEar,
    );
    final Paint fill = Paint()
      ..color = const Color(0xFFFFFFFF)
      ..isAntiAlias = true;
    canvas.drawPath(silhouette, fill);
  }

  @override
  bool shouldRepaint(covariant _TabSilhouettePainter oldDelegate) {
    return oldDelegate.active != active || oldDelegate.ear != ear;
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
      decoration: BoxDecoration(color: const Color(0xFFF5F5F5), borderRadius: BorderRadius.circular(18)),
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
                  border: Border.all(color: i == 0 ? const Color(0xFFEFEFEF) : const Color(0x00000000)),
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
      decoration: BoxDecoration(
        color: const Color(0xFFFFFFFF),
        borderRadius: BorderRadius.circular(12),
        border: Border.all(color: const Color(0xFFEFEFEF)),
      ),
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
      decoration: BoxDecoration(
        color: const Color(0xFFFFFFFF),
        borderRadius: BorderRadius.circular(12),
        border: Border.all(color: const Color(0xFFEFEFEF)),
      ),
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
        const _MemberBar(),
        _MiniTileRow(items: tiles),
        const _CouponBanner(),
        _ImageCards(items: images),
      ],
    );
  }
}

/// 找酒店按钮下方的一行会员权益说明（原型里贴在按钮和金刚区之间）。
class _MemberBar extends StatelessWidget {
  const _MemberBar();

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.fromLTRB(12, 9, 12, 1),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          const Text('👑', style: TextStyle(fontSize: 10)),
          const SizedBox(width: 4),
          const Text('黄金会员', style: TextStyle(fontSize: 10.5, fontWeight: FontWeight.w700, color: Color(0xFFB08200))),
          const SizedBox(width: 5),
          const Text(
            '享预订 9 折起、免费升房等 8 项权益',
            style: TextStyle(fontSize: 10, color: Color(0xFF999999)),
          ),
          const Icon(Icons.chevron_right, size: 12, color: Color(0xFFBBBBBB)),
        ],
      ),
    );
  }
}

/// 橙红券包条：跟着小象去旅游 抢1000元券包
class _CouponBanner extends StatelessWidget {
  const _CouponBanner();

  @override
  Widget build(BuildContext context) {
    return Container(
      height: 38,
      margin: const EdgeInsets.fromLTRB(12, 10, 12, 0),
      padding: const EdgeInsets.fromLTRB(12, 0, 8, 0),
      decoration: BoxDecoration(
        gradient: const LinearGradient(colors: [Color(0xFFFF7A3D), Color(0xFFF5333F)]),
        borderRadius: BorderRadius.circular(8),
      ),
      child: Row(
        children: [
          const Text('🐘', style: TextStyle(fontSize: 12)),
          const SizedBox(width: 7),
          const Expanded(
            child: Text(
              '跟着小象去旅游 抢1000元券包',
              maxLines: 1,
              overflow: TextOverflow.ellipsis,
              style: TextStyle(fontSize: 12, fontWeight: FontWeight.w600, color: Colors.white),
            ),
          ),
          Container(
            height: 20,
            padding: const EdgeInsets.symmetric(horizontal: 12),
            alignment: Alignment.center,
            decoration: BoxDecoration(color: MpColors.yellow, borderRadius: BorderRadius.circular(10)),
            child: const Text('抢', style: TextStyle(fontSize: 10.5, fontWeight: FontWeight.w700, color: Color(0xFF3A2D00))),
          ),
        ],
      ),
    );
  }
}

/// 机票页右侧的权益卡（成对摆放在特价机票右边）
class _RightsCard extends StatelessWidget {
  const _RightsCard();

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.fromLTRB(10, 10, 10, 8),
      decoration: BoxDecoration(
        color: const Color(0xFFFFFFFF),
        borderRadius: BorderRadius.circular(12),
        border: Border.all(color: const Color(0xFFEFEFEF)),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const Row(
            children: [
              Text('权益卡', style: TextStyle(fontSize: 13.5, fontWeight: FontWeight.w700)),
              SizedBox(width: 3),
              Text('🎫', style: TextStyle(fontSize: 12)),
            ],
          ),
          const SizedBox(height: 7),
          Row(
            children: [
              Expanded(
                child: Container(
                  height: 40,
                  alignment: Alignment.center,
                  decoration: BoxDecoration(color: const Color(0xFFF2F5FF), borderRadius: BorderRadius.circular(7)),
                  child: const Column(
                    mainAxisAlignment: MainAxisAlignment.center,
                    children: [
                      Text('超多航线', style: TextStyle(fontSize: 10, color: Color(0xFF2F7BFF), fontWeight: FontWeight.w600)),
                      Text('随时可退', style: TextStyle(fontSize: 9, color: Color(0xFF5B8DEF)),
                      ),
                    ],
                  ),
                ),
              ),
              const SizedBox(width: 6),
              Expanded(
                child: Container(
                  height: 40,
                  alignment: Alignment.center,
                  decoration: BoxDecoration(color: const Color(0xFFEAF7EF), borderRadius: BorderRadius.circular(7)),
                  child: const Column(
                    mainAxisAlignment: MainAxisAlignment.center,
                    children: [
                      Text('青春省飞', style: TextStyle(fontSize: 10, color: Color(0xFF00A45A), fontWeight: FontWeight.w600)),
                    ],
                  ),
                ),
              ),
            ],
          ),
          const SizedBox(height: 5),
          const Row(
            children: [
              Text('权益卡次卡', style: TextStyle(fontSize: 9, color: Color(0xFF999999))),
              Spacer(),
              Text('青年权益卡', style: TextStyle(fontSize: 9, color: Color(0xFF999999))),
            ],
          ),
        ],
      ),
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
      decoration: BoxDecoration(
        color: const Color(0xFFFFFFFF),
        borderRadius: BorderRadius.circular(10),
        border: Border.all(color: const Color(0xFFEFEFEF)),
      ),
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
                  const Text('1成人 · 0儿童 · 0婴儿', style: TextStyle(fontSize: 10, color: Color(0xFF999999))),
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
          child: Row(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              Text('单单返现金  内测模式邀请你进入，出差返百元', style: TextStyle(fontSize: 10, color: Color(0xFF2F7BFF))),
              Icon(Icons.chevron_right, size: 12, color: Color(0xFF2F7BFF)),
            ],
          ),
        ),
        Padding(
          padding: const EdgeInsets.fromLTRB(12, 10, 12, 0),
          child: IntrinsicHeight(
            child: Row(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                Expanded(
                  flex: 5,
                  child: _ColCard(
                    title: '特价机票 ✈️',
                    child: Column(
                      children: [
                        for (var i = 0; i < prices.length; i++) _PriceRow(data: prices[i]),
                      ],
                    ),
                  ),
                ),
                const SizedBox(width: 8),
                const Expanded(flex: 4, child: _RightsCard()),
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
