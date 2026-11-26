import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../base/app_navigator.dart';
import '../viewmodels/tuangou_vm.dart';
import '../widgets/mp_ui.dart';

/// 团购场景页（同一份代码同时产出原生与 JS 版本）。
///
/// **MVVM**：页面数据由 [TuangouVm] 提供，页面只是 View。
@PatchEntry()
class TuangouPage extends StatelessWidget {
  const TuangouPage({super.key});

  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider<TuangouVm>(
      create: (_) => TuangouVm(),
      child: const _TuangouView(),
    );
  }
}

class _TuangouView extends StatelessWidget {
  const _TuangouView();

  @override
  Widget build(BuildContext context) {
    final vm = context.watch<TuangouVm>();
    return Scaffold(
      backgroundColor: MpColors.bg,
      body: Column(
        children: [
          const _TgHeader(),
          Expanded(
            child: ListView(
              padding: const EdgeInsets.only(bottom: 10),
              children: [
                _SpecialSection(items: vm.specials),
                _CatSection(items: vm.cats),
                MpChipRow(labels: vm.chips),
                for (var i = 0; i < vm.deals.length; i++) _DealCard(data: vm.deals[i]),
                const SizedBox(height: 8),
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
  const _SpecialSection({required this.items});

  final List<Map<String, dynamic>> items;

  /// 四个商品等宽排列，商品之间留 8 的间距。
  List<Widget> _cells() {
    final List<Widget> out = [];
    for (var i = 0; i < items.length; i++) {
      if (i > 0) out.add(const SizedBox(width: 8));
      final Map<String, dynamic> cell147 = items[i];
      out.add(Expanded(child: _SpecialItem(data: cell147)));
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
            children: _cells(),
          ),
        ],
      ),
    );
  }
}

class _SpecialItem extends StatelessWidget {
  const _SpecialItem({required this.data});

  final Map<String, dynamic> data;

  @override
  Widget build(BuildContext context) {
    // 先取值再渲染：Map 读取只在局部变量初始化位置翻译成 `__idx`，
    // 直接写在构造实参 / 集合 if / 插值里会保留原始下标（Map 取不到值）。
    final dynamic corner = data['corner'];
    final String? cornerText = corner == null ? null : '$corner';
    final String image = '${data['image']}';
    final String shop = '${data['shop']}';
    final String desc = '${data['desc']}';
    final String price = '${data['price']}';
    final String tag = '${data['tag']}';
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Stack(
          children: [
            ClipRRect(
              borderRadius: BorderRadius.circular(8),
              child: Image.asset(image, width: double.infinity, height: 64, fit: BoxFit.cover),
            ),
            if (cornerText != null)
              Positioned(
                left: 0,
                right: 0,
                bottom: 0,
                child: Container(
                  color: const Color(0xCCFF6B00),
                  alignment: Alignment.center,
                  padding: const EdgeInsets.symmetric(vertical: 1),
                  child: Text(cornerText, style: const TextStyle(fontSize: 7.5, color: Colors.white)),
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
  const _CatSection({required this.items});

  final List<Map<String, dynamic>> items;

  /// 分类项等宽排列。
  List<Widget> _cells() {
    final List<Widget> out = [];
    for (var i = 0; i < items.length; i++) {
      final Map<String, dynamic> cell247 = items[i];
      out.add(Expanded(child: _TgCat(data: cell247)));
    }
    return out;
  }

  @override
  Widget build(BuildContext context) {
    return MpSection(
      margin: const EdgeInsets.fromLTRB(8, 8, 8, 0),
      padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 12),
      child: Row(children: _cells()),
    );
  }
}

class _TgCat extends StatelessWidget {
  const _TgCat({required this.data});

  final Map<String, dynamic> data;

  @override
  Widget build(BuildContext context) {
    final Color c1 = Color(data['c1']);
    final Color c2 = Color(data['c2']);
    final String emoji = '${data['emoji']}';
    final String label = '${data['label']}';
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
  const _DealCard({required this.data});

  final Map<String, dynamic> data;

  @override
  Widget build(BuildContext context) {
    final String image = '${data['image']}';
    final String title = '${data['title']}';
    final String sub = '${data['sub']}';
    final String rating = '${data['rating']}';
    final String shop = '${data['shop']}';
    final String distance = '${data['distance']}';
    final String price = '${data['price']}';
    final String discount = '${data['discount']}';
    final String oldPrice = '${data['oldPrice']}';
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
