import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../base/app_navigator.dart';
import '../viewmodels/flash_vm.dart';
import '../widgets/mp_ui.dart';

/// 闪购场景页（同一份代码同时产出原生与 JS 版本）。
///
/// **MVVM**：页面数据由 [FlashVm] 提供，页面只是 View。
@PatchEntry()
class FlashPage extends StatelessWidget {
  const FlashPage({super.key});

  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider<FlashVm>(
      create: (_) => FlashVm(),
      child: const _FlashView(),
    );
  }
}

class _FlashView extends StatelessWidget {
  const _FlashView();

  /// 页面滚动列表：神价 / 分类 / 筛选 + 商家卡片（数量由数据决定）。
  List<Widget> _children(FlashVm vm) {
    final List<Widget> out = [];
    out.add(_TodayDeals(items: vm.deals));
    out.add(_FlashCats(items: vm.cats));
    out.add(_FlashFilter(items: vm.filters));
    for (var i = 0; i < vm.stores.length; i++) {
      final Map<String, dynamic> cell35 = vm.stores[i];
      out.add(_FlashStore(data: cell35));
    }
    out.add(const SizedBox(height: 8));
    return out;
  }

  @override
  Widget build(BuildContext context) {
    final vm = context.watch<FlashVm>();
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
                  children: _children(vm),
                ),
              ),
              const MpSubNav(
                items: ['⚡|闪购', '🧧|奥雪生日会', '🎟️|神券', '🏠|宅家', '📋|订单'],
                active: 0,
                // 奥雪生日会 / 宅家共用分类页（`?cat=` 取数据）
                targets: [
                  '/flash',
                  '/flash/birthday?cat=birthday',
                  '/coupon',
                  '/flash/home?cat=home',
                  '/orders',
                ],
              ),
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
  const _TodayDeals({required this.items});

  final List<Map<String, dynamic>> items;

  /// 商品等宽排列，商品之间留 7 的间距（数量由数据决定，横向滚动）。
  List<Widget> _cells() {
    final List<Widget> out = [];
    for (var i = 0; i < items.length; i++) {
      if (i > 0) out.add(const SizedBox(width: 7));
      final Map<String, dynamic> cell192 = items[i];
      out.add(SizedBox(
        width: 78,
        child: _DealProduct(data: cell192),
      ));
    }
    return out;
  }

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
          SingleChildScrollView(
            scrollDirection: Axis.horizontal,
            child: Row(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: _cells(),
            ),
          ),
        ],
      ),
    );
  }
}

class _DealProduct extends StatelessWidget {
  const _DealProduct({required this.data});

  final Map<String, dynamic> data;

  @override
  Widget build(BuildContext context) {
    final String image = '${data['image']}';
    final String price = '${data['price']}';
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
  const _FlashCats({required this.items});

  final List<Map<String, dynamic>> items;

  /// 六个分类入口等宽排列。
  List<Widget> _cells() {
    final List<Widget> out = [];
    for (var i = 0; i < items.length; i++) {
      final Map<String, dynamic> cell260 = items[i];
      out.add(Expanded(child: _FCat(data: cell260)));
    }
    return out;
  }

  @override
  Widget build(BuildContext context) {
    return MpSection(
      margin: const EdgeInsets.fromLTRB(8, 8, 8, 0),
      padding: const EdgeInsets.symmetric(horizontal: 4, vertical: 10),
      child: Row(children: _cells()),
    );
  }
}

class _FCat extends StatelessWidget {
  const _FCat({required this.data});

  final Map<String, dynamic> data;

  @override
  Widget build(BuildContext context) {
    final dynamic color = data['color'];
    final Color bg = Color(color);
    final String emoji = '${data['emoji']}';
    final String label = '${data['label']}';
    return Column(
      children: [
        Container(
          width: 38,
          height: 38,
          decoration: BoxDecoration(color: bg, shape: BoxShape.circle),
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
  const _FlashFilter({required this.items});

  final List<Map<String, dynamic>> items;

  /// 筛选项依次排列，项之间留 14 的间距。
  List<Widget> _cells() {
    final List<Widget> out = [];
    for (var i = 0; i < items.length; i++) {
      if (i > 0) out.add(const SizedBox(width: 14));
      final Map<String, dynamic> item = items[i];
      final bool active = item['active'] == true;
      final String label = '${item['label']}';
      out.add(
        Text(
          label,
          style: TextStyle(
            fontSize: 12,
            fontWeight: active ? FontWeight.w700 : FontWeight.w400,
            color: active ? const Color(0xFFFF4B2B) : const Color(0xFF555555),
          ),
        ),
      );
    }
    return out;
  }

  @override
  Widget build(BuildContext context) {
    return SingleChildScrollView(
      scrollDirection: Axis.horizontal,
      padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 9),
      child: Row(children: _cells()),
    );
  }
}

class _FlashStore extends StatelessWidget {
  const _FlashStore({required this.data});

  final Map<String, dynamic> data;

  /// 商品等宽排列，商品之间留 7 的间距（数量由数据决定，横向滚动）。
  List<Widget> _goodsCells() {
    final List<Map<String, dynamic>> goods = data['goods'];
    final List<Widget> out = [];
    for (var i = 0; i < goods.length; i++) {
      if (i > 0) out.add(const SizedBox(width: 7));
      final Map<String, dynamic> cell350 = goods[i];
      out.add(SizedBox(
        width: 76,
        child: _GoodsCard(data: cell350),
      ));
    }
    return out;
  }

  @override
  Widget build(BuildContext context) {
    final dynamic brandColorValue = data['brandColor'];
    final Color brandColor = Color(brandColorValue);
    final String thumb = '${data['thumb']}';
    final String? thumbBadge = data['thumbBadge'];
    final String brand = '${data['brand']}';
    final String name = '${data['name']}';
    final String delivery = '${data['delivery']}';
    final String rating = '${data['rating']}';
    final String start = '${data['start']}';
    final String free = '${data['free']}';
    final String distance = '${data['distance']}';
    final String sold = '${data['sold']}';
    final String? coupon = data['coupon'];
    final String couponDesc = '${data['couponDesc'] ?? ''}';
    // 点店铺卡 → 店铺页（img/1.jpg 小象超市）
    return InkWell(
      onTap: () => AppNavigator.openPage(MpRoutes.flashStore),
      child: Container(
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
                        child: Text(thumbBadge, style: const TextStyle(fontSize: 7.5, color: Colors.white)),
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
                  Text(coupon, style: const TextStyle(fontSize: 15, fontWeight: FontWeight.w700, color: Color(0xFFFF3B2F))),
                  const SizedBox(width: 7),
                  Expanded(child: Text(couponDesc, style: const TextStyle(fontSize: 9, color: Color(0xFFFF6B00)))),
                  Container(
                    padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
                    decoration: BoxDecoration(color: const Color(0xFFFF3B2F), borderRadius: BorderRadius.circular(10)),
                    child: const Text('去领取', style: TextStyle(fontSize: 9, color: Colors.white)),
                  ),
                ],
              ),
            ),
          const SizedBox(height: 10),
          SingleChildScrollView(
            scrollDirection: Axis.horizontal,
            child: Row(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: _goodsCells(),
            ),
          ),
        ],
      ),
      ),
    );
  }
}

class _GoodsCard extends StatelessWidget {
  const _GoodsCard({required this.data});

  final Map<String, dynamic> data;

  @override
  Widget build(BuildContext context) {
    final String? oldPrice = data['oldPrice'];
    final String image = '${data['image']}';
    final String name = '${data['name']}';
    final String price = '${data['price']}';
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        ClipRRect(
          borderRadius: BorderRadius.circular(8),
          child: AspectRatio(aspectRatio: 1, child: Image.asset(image, fit: BoxFit.cover)),
        ),
        const SizedBox(height: 4),
        Text(name, maxLines: 1, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 9.5, color: Color(0xFF555555))),
        Text.rich(
          TextSpan(
            children: [
              const TextSpan(text: '¥', style: TextStyle(fontSize: 8)),
              TextSpan(text: price),
              if (oldPrice != null)
                TextSpan(
                  text: ' $oldPrice',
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
