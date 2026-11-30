import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../base/app_navigator.dart';
import '../viewmodels/paotui_vm.dart';
import '../widgets/mp_ui.dart';

/// 跑腿场景页（同一份代码同时产出原生与 JS 版本）。
///
/// **MVVM**：页面数据由 [PaotuiVm] 提供，页面只是 View。
@PatchEntry()
class PaotuiPage extends StatelessWidget {
  const PaotuiPage({super.key});

  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider<PaotuiVm>(
      create: (_) => PaotuiVm(),
      child: const _PaotuiView(),
    );
  }
}

class _PaotuiView extends StatelessWidget {
  const _PaotuiView();

  /// 页面滚动列表：优惠条 / 下单卡 / 服务入口 / 推广卡。
  List<Widget> _children(PaotuiVm vm) {
    final List<Widget> out = [];
    out.add(const _PinkCoupon());
    out.add(_OrderForm(items: vm.cars, from: vm.addrFrom, to: vm.addrTo));
    out.add(_ServiceRow(items: vm.services));
    out.add(_PromoPair(items: vm.promos));
    out.add(const SizedBox(height: 10));
    return out;
  }

  @override
  Widget build(BuildContext context) {
    final vm = context.watch<PaotuiVm>();
    return Scaffold(
      backgroundColor: MpColors.bg,
      body: Column(
        children: [
          _PtHeader(items: vm.pills),
          Expanded(
            child: ListView(
              padding: const EdgeInsets.only(bottom: 10),
              children: _children(vm),
            ),
          ),
          const MpSubNav(
            items: ['🏃|跑腿', '📋|订单', '🙂|我的'],
            active: 0,
            targets: ['/paotui', '/orders', '/mine'],
          ),
        ],
      ),
    );
  }
}

class _PtHeader extends StatelessWidget {
  const _PtHeader({required this.items});

  final List<Map<String, dynamic>> items;

  /// 服务胶囊依次排列，胶囊之间留 8 的间距。
  List<Widget> _cells() {
    final List<Widget> out = [];
    for (var i = 0; i < items.length; i++) {
      if (i > 0) out.add(const SizedBox(width: 8));
      final Map<String, dynamic> cell70 = items[i];
      out.add(_PtPill(data: cell70));
    }
    return out;
  }

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: const BoxDecoration(
        gradient: LinearGradient(
          begin: Alignment.topCenter,
          end: Alignment.bottomCenter,
          colors: [Color(0xFFFFE96B), Color(0xFFFFDE45), Color(0xFFFFF6D6)],
          stops: [0.0, 0.7, 1.0],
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
                  const Text('跑腿', style: TextStyle(fontSize: 18, fontWeight: FontWeight.w700)),
                  const SizedBox(width: 4),
                  const Text('南京市', style: TextStyle(fontSize: 11.5, color: Color(0xFF4A3700))),
                  const Icon(Icons.chevron_right, size: 14, color: Color(0xFF4A3700)),
                  const Spacer(),
                  const Text('🎧', style: TextStyle(fontSize: 18)),
                ],
              ),
            ),
            Padding(
              padding: const EdgeInsets.fromLTRB(14, 4, 14, 0),
              child: Row(children: _cells()),
            ),
            Padding(
              padding: const EdgeInsets.fromLTRB(20, 14, 16, 14),
              child: Row(
                children: [
                  Expanded(
                    child: Text.rich(
                      const TextSpan(
                        children: [
                          TextSpan(text: '“随叫随到\n', style: TextStyle(color: Color(0xFF2B2200))),
                          TextSpan(text: '省时省心”', style: TextStyle(color: Color(0xFFE2371E))),
                        ],
                      ),
                      style: const TextStyle(fontSize: 23, height: 1.35, fontWeight: FontWeight.w800),
                    ),
                  ),
                  const Text('🛵', style: TextStyle(fontSize: 54)),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class _PtPill extends StatelessWidget {
  const _PtPill({required this.data});

  final Map<String, dynamic> data;

  @override
  Widget build(BuildContext context) {
    final bool active = data['active'] == true;
    final String? badge = data['badge'];
    final String label = '${data['label']}';
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 11, vertical: 7),
      decoration: BoxDecoration(
        color: active ? const Color(0xFFFFFFFF) : const Color(0x33FFFFFF),
        borderRadius: BorderRadius.circular(18),
        border: Border.all(color: active ? const Color(0xFFFFFFFF) : const Color(0x66FFFFFF), width: 0.6),
      ),
      child: Row(
        children: [
          Text(
            label,
            style: TextStyle(fontSize: 12.5, fontWeight: active ? FontWeight.w700 : FontWeight.w500, color: const Color(0xFF3A2D00)),
          ),
          if (badge != null)
            Container(
              margin: const EdgeInsets.only(left: 4),
              padding: const EdgeInsets.symmetric(horizontal: 3, vertical: 1),
              decoration: BoxDecoration(color: const Color(0xFFFF4B2B), borderRadius: BorderRadius.circular(4)),
              child: Text(badge, style: const TextStyle(fontSize: 7.5, color: Colors.white)),
            ),
        ],
      ),
    );
  }
}

class _PinkCoupon extends StatelessWidget {
  const _PinkCoupon();

  @override
  Widget build(BuildContext context) {
    return Container(
      margin: const EdgeInsets.fromLTRB(12, 10, 12, 0),
      padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 10),
      decoration: const BoxDecoration(
        gradient: LinearGradient(colors: [Color(0xFFFF6C8E), Color(0xFFFF9A5A)]),
        borderRadius: BorderRadius.vertical(top: Radius.circular(12)),
      ),
      child: Row(
        children: [
          const Text('🎁', style: TextStyle(fontSize: 14)),
          const SizedBox(width: 6),
          const Expanded(
            child: Text('限时领新人福利', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w600, color: Colors.white)),
          ),
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 4),
            decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(13)),
            child: const Text('领18元券', style: TextStyle(fontSize: 11, fontWeight: FontWeight.w700, color: Color(0xFFFF5A7A))),
          ),
        ],
      ),
    );
  }
}

class _OrderForm extends StatelessWidget {
  const _OrderForm({required this.items, required this.from, required this.to});

  /// 车型 / 地址簿胶囊：0 两轮车 / 1 汽车 / 2 地址簿。
  final List<Map<String, dynamic>> items;
  final Map<String, dynamic> from;
  final Map<String, dynamic> to;

  @override
  Widget build(BuildContext context) {
    return Container(
      margin: const EdgeInsets.symmetric(horizontal: 12),
      padding: const EdgeInsets.all(12),
      decoration: const BoxDecoration(
        color: Color(0xFFFFFFFF),
        borderRadius: BorderRadius.vertical(bottom: Radius.circular(12)),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              const Text('帮送', style: TextStyle(fontSize: 14, fontWeight: FontWeight.w700)),
              const Text('  ·  ', style: TextStyle(fontSize: 12, color: Color(0xFFBBBBBB))),
              const Text('帮取', style: TextStyle(fontSize: 14, fontWeight: FontWeight.w700)),
              const Text('  ·  ', style: TextStyle(fontSize: 12, color: Color(0xFFBBBBBB))),
              const Text('1对1急送', style: TextStyle(fontSize: 14, fontWeight: FontWeight.w700)),
              const Spacer(),
              _CarPill(data: items[0]),
              const SizedBox(width: 4),
              _CarPill(data: items[1]),
            ],
          ),
          const SizedBox(height: 7),
          const Text('附近有242位骑手，预计1分钟内接单', style: TextStyle(fontSize: 10, color: Color(0xFF999999))),
          const SizedBox(height: 10),
          Row(
            children: [
              _AddrBadge(data: from),
              const SizedBox(width: 8),
              const Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text('跃新园小区-4栋-4单元', style: TextStyle(fontSize: 14, fontWeight: FontWeight.w600)),
                    Text('请填发件人', style: TextStyle(fontSize: 11, color: Color(0xFFBBBBBB))),
                  ],
                ),
              ),
              const Icon(Icons.chevron_left, size: 16, color: Color(0xFFBBBBBB)),
            ],
          ),
          const SizedBox(height: 10),
          Row(
            children: [
              _AddrBadge(data: to),
              const SizedBox(width: 8),
              Expanded(
                child: Container(
                  padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 9),
                  decoration: BoxDecoration(
                    border: Border.all(color: const Color(0xFFEFEFEF), width: 0.8),
                    borderRadius: BorderRadius.circular(10),
                  ),
                  child: Row(
                    children: [
                      const Text('送到哪里？', style: TextStyle(fontSize: 13, color: Color(0xFFBBBBBB))),
                      const Spacer(),
                      _CarPill(data: items[2]),
                    ],
                  ),
                ),
              ),
            ],
          ),
          const SizedBox(height: 12),
          Row(
            crossAxisAlignment: CrossAxisAlignment.end,
            children: [
              Text.rich(
                const TextSpan(children: [TextSpan(text: '¥', style: TextStyle(fontSize: 11)), TextSpan(text: '4'), TextSpan(text: '起', style: TextStyle(fontSize: 11))]),
                style: const TextStyle(fontSize: 22, fontWeight: FontWeight.w700, color: Color(0xFFFF3B2F)),
              ),
              const SizedBox(width: 6),
              const Padding(
                padding: EdgeInsets.only(bottom: 3),
                child: Text('券后已减4元', style: TextStyle(fontSize: 9, color: Color(0xFF999999))),
              ),
              const Spacer(),
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 9),
                decoration: BoxDecoration(color: MpColors.yellow, borderRadius: BorderRadius.circular(19)),
                child: const Text('去下单', style: TextStyle(fontSize: 13.5, fontWeight: FontWeight.w700, color: Color(0xFF3A2D00))),
              ),
            ],
          ),
          const SizedBox(height: 8),
          const Text('🎧 隐藏真实手机号码，保护您的隐私', style: TextStyle(fontSize: 9.5, color: Color(0xFF999999))),
        ],
      ),
    );
  }
}

class _CarPill extends StatelessWidget {
  const _CarPill({required this.data});

  final Map<String, dynamic> data;

  @override
  Widget build(BuildContext context) {
    final bool active = data['active'] == true;
    final String text = '${data['text']}';
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 2),
      decoration: BoxDecoration(
        color: active ? const Color(0xFFFFF6D6) : const Color(0xFFFFFFFF),
        borderRadius: BorderRadius.circular(10),
        border: Border.all(color: const Color(0xFFE8E8E8), width: 0.6),
      ),
      child: Text(text, style: const TextStyle(fontSize: 9.5, color: Color(0xFF666666))),
    );
  }
}

class _AddrBadge extends StatelessWidget {
  const _AddrBadge({required this.data});

  final Map<String, dynamic> data;

  @override
  Widget build(BuildContext context) {
    final dynamic color = data['color'];
    final Color badgeColor = Color(color);
    final String text = '${data['text']}';
    return Container(
      width: 20,
      height: 20,
      alignment: Alignment.center,
      decoration: BoxDecoration(color: badgeColor, borderRadius: BorderRadius.circular(5)),
      child: Text(text, style: const TextStyle(fontSize: 10.5, fontWeight: FontWeight.w700, color: Colors.white)),
    );
  }
}

class _ServiceRow extends StatelessWidget {
  const _ServiceRow({required this.items});

  final List<Map<String, dynamic>> items;

  /// 五个服务入口等宽排列。
  List<Widget> _cells() {
    final List<Widget> out = [];
    for (var i = 0; i < items.length; i++) {
      final Map<String, dynamic> cell357 = items[i];
      out.add(Expanded(child: _Service(data: cell357)));
    }
    return out;
  }

  @override
  Widget build(BuildContext context) {
    return Container(
      margin: const EdgeInsets.fromLTRB(12, 10, 12, 0),
      padding: const EdgeInsets.symmetric(vertical: 12),
      decoration: BoxDecoration(color: const Color(0xFFFFFFFF), borderRadius: BorderRadius.circular(12)),
      child: Row(children: _cells()),
    );
  }
}

class _Service extends StatelessWidget {
  const _Service({required this.data});

  final Map<String, dynamic> data;

  @override
  Widget build(BuildContext context) {
    final String? badge = data['badge'];
    final String icon = '${data['icon']}';
    final String label = '${data['label']}';
    return Column(
      children: [
        Stack(
          clipBehavior: Clip.none,
          children: [
            Text(icon, style: const TextStyle(fontSize: 22)),
            if (badge != null)
              Positioned(
                top: -6,
                right: -12,
                child: Container(
                  padding: const EdgeInsets.symmetric(horizontal: 2, vertical: 1),
                  decoration: BoxDecoration(color: const Color(0xFFFF4B2B), borderRadius: BorderRadius.circular(4)),
                  child: Text(badge, style: const TextStyle(fontSize: 7, color: Colors.white)),
                ),
              ),
          ],
        ),
        const SizedBox(height: 5),
        Text(label, maxLines: 1, style: const TextStyle(fontSize: 10, color: Color(0xFF444444))),
      ],
    );
  }
}

class _PromoPair extends StatelessWidget {
  const _PromoPair({required this.items});

  final List<Map<String, dynamic>> items;

  /// 单张推广卡（第一张白底，第二张米黄底）。
  Widget _card(Map<String, dynamic> data) {
    final dynamic bgValue = data['bg'];
    final Color bg = Color(bgValue);
    final String title = '${data['title']}';
    final dynamic titleColor = data['titleColor'];
    final String desc = '${data['desc']}';
    final dynamic descColorValue = data['descColor'];
    final Color descColor = Color(descColorValue);
    return DecoratedBox(
      decoration: BoxDecoration(color: bg, borderRadius: const BorderRadius.all(Radius.circular(12))),
      child: Padding(
        padding: const EdgeInsets.all(12),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              title,
              style: TextStyle(
                fontSize: 13,
                fontWeight: FontWeight.w700,
                color: titleColor == null ? null : Color(titleColor),
              ),
            ),
            const SizedBox(height: 3),
            Text(desc, style: TextStyle(fontSize: 10, color: descColor)),
          ],
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.fromLTRB(12, 10, 12, 0),
      child: Row(
        children: [
          Expanded(child: _card(items[0])),
          const SizedBox(width: 8),
          Expanded(child: _card(items[1])),
        ],
      ),
    );
  }
}
