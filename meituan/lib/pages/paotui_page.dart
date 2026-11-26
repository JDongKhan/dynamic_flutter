import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';

import '../base/app_navigator.dart';
import '../widgets/mp_ui.dart';

/// 跑腿场景页（同一份代码同时产出原生与 JS 版本）。
@PatchEntry()
class PaotuiPage extends StatelessWidget {
  const PaotuiPage({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: MpColors.bg,
      body: Column(
        children: [
          const _PtHeader(),
          Expanded(
            child: ListView(
              padding: const EdgeInsets.only(bottom: 10),
              children: const [
                _PinkCoupon(),
                _OrderForm(),
                _ServiceRow(),
                _PromoPair(),
                SizedBox(height: 10),
              ],
            ),
          ),
          const MpSubNav(items: ['🏃|跑腿', '📋|订单', '🙂|我的'], active: 0),
        ],
      ),
    );
  }
}

class _PtHeader extends StatelessWidget {
  const _PtHeader();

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
            const Padding(
              padding: EdgeInsets.fromLTRB(14, 4, 14, 0),
              child: Row(
                children: [
                  _PtPill(label: '🧺 帮取送', active: true),
                  SizedBox(width: 8),
                  _PtPill(label: '🛍️ 帮我买'),
                  SizedBox(width: 8),
                  _PtPill(label: '🙋 帮个忙', badge: '帮搬运'),
                ],
              ),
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
  const _PtPill({required this.label, this.active = false, this.badge});

  final String label;
  final bool active;
  final String? badge;

  @override
  Widget build(BuildContext context) {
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
              child: Text(badge!, style: const TextStyle(fontSize: 7.5, color: Colors.white)),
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
  const _OrderForm();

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
              _CarPill(text: '两轮车', active: true),
              const SizedBox(width: 4),
              _CarPill(text: '汽车'),
            ],
          ),
          const SizedBox(height: 7),
          const Text('附近有242位骑手，预计1分钟内接单', style: TextStyle(fontSize: 10, color: Color(0xFF999999))),
          const SizedBox(height: 10),
          const Row(
            children: [
              _AddrBadge(text: '取', color: Color(0xFFFF8A00)),
              SizedBox(width: 8),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text('跃新园小区-4栋-4单元', style: TextStyle(fontSize: 14, fontWeight: FontWeight.w600)),
                    Text('请填发件人', style: TextStyle(fontSize: 11, color: Color(0xFFBBBBBB))),
                  ],
                ),
              ),
              Icon(Icons.chevron_left, size: 16, color: Color(0xFFBBBBBB)),
            ],
          ),
          const SizedBox(height: 10),
          Row(
            children: [
              const _AddrBadge(text: '收', color: Color(0xFF00B96B)),
              const SizedBox(width: 8),
              Expanded(
                child: Container(
                  padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 9),
                  decoration: BoxDecoration(
                    border: Border.all(color: const Color(0xFFEFEFEF), width: 0.8),
                    borderRadius: BorderRadius.circular(10),
                  ),
                  child: const Row(
                    children: [
                      Text('送到哪里？', style: TextStyle(fontSize: 13, color: Color(0xFFBBBBBB))),
                      Spacer(),
                      _CarPill(text: '地址簿'),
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
  const _CarPill({required this.text, this.active = false});

  final String text;
  final bool active;

  @override
  Widget build(BuildContext context) {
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
  const _AddrBadge({required this.text, required this.color});

  final String text;
  final Color color;

  @override
  Widget build(BuildContext context) {
    return Container(
      width: 20,
      height: 20,
      alignment: Alignment.center,
      decoration: BoxDecoration(color: color, borderRadius: BorderRadius.circular(5)),
      child: Text(text, style: const TextStyle(fontSize: 10.5, fontWeight: FontWeight.w700, color: Colors.white)),
    );
  }
}

class _ServiceRow extends StatelessWidget {
  const _ServiceRow();

  @override
  Widget build(BuildContext context) {
    return Container(
      margin: const EdgeInsets.fromLTRB(12, 10, 12, 0),
      padding: const EdgeInsets.symmetric(vertical: 12),
      decoration: BoxDecoration(color: const Color(0xFFFFFFFF), borderRadius: BorderRadius.circular(12)),
      child: const Row(
        children: [
          Expanded(child: _Service(icon: '🎫', label: '帮我办事', badge: '新升级')),
          Expanded(child: _Service(icon: '🍽️', label: '餐厅取号')),
          Expanded(child: _Service(icon: '🧺', label: '点餐帮取')),
          Expanded(child: _Service(icon: '📦', label: '帮取快递')),
          Expanded(child: _Service(icon: '💬', label: '更多服务')),
        ],
      ),
    );
  }
}

class _Service extends StatelessWidget {
  const _Service({required this.icon, required this.label, this.badge});

  final String icon;
  final String label;
  final String? badge;

  @override
  Widget build(BuildContext context) {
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
                  child: Text(badge!, style: const TextStyle(fontSize: 7, color: Colors.white)),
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
  const _PromoPair();

  @override
  Widget build(BuildContext context) {
    return const Padding(
      padding: EdgeInsets.fromLTRB(12, 10, 12, 0),
      child: Row(
        children: [
          Expanded(
            child: DecoratedBox(
              decoration: BoxDecoration(color: Color(0xFFFFFFFF), borderRadius: BorderRadius.all(Radius.circular(12))),
              child: Padding(
                padding: EdgeInsets.all(12),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text('美团跑腿', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w700)),
                    SizedBox(height: 3),
                    Text('神券大抢购', style: TextStyle(fontSize: 10, color: Color(0xFFFF6B00))),
                  ],
                ),
              ),
            ),
          ),
          SizedBox(width: 8),
          Expanded(
            child: DecoratedBox(
              decoration: BoxDecoration(color: Color(0xFFFFF6D6), borderRadius: BorderRadius.all(Radius.circular(12))),
              child: Padding(
                padding: EdgeInsets.all(12),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text('充值赠', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w700, color: Color(0xFF7A5B00))),
                    SizedBox(height: 3),
                    Text('1个红包可用', style: TextStyle(fontSize: 10, color: Color(0xFFB08200))),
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
