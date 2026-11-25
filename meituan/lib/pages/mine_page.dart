import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';

import '../base/app_navigator.dart';
import '../widgets/mp_tab_bar.dart';

/// 我的 tab：会员金卡 + 服务入口 + 订单 / 钱包 / 工具。
@PatchEntry()
class MinePage extends StatelessWidget {
  const MinePage({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFFF5F5F5),
      body: Column(
        children: [
          Expanded(
            child: ListView(
              padding: EdgeInsets.zero,
              children: const [
                _MineHeader(),
                _ServiceRow(),
                _OrdersPanel(),
                _WalletPanel(),
                _ToolsPanel(),
                SizedBox(height: 12),
              ],
            ),
          ),
          const MpTabBar(active: MpRoutes.mine),
        ],
      ),
    );
  }
}

class _MineHeader extends StatelessWidget {
  const _MineHeader();

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: const BoxDecoration(
        gradient: LinearGradient(
          begin: Alignment.topCenter,
          end: Alignment.bottomCenter,
          colors: [Color(0xFFFFE05A), Color(0xFFFFE98B), Color(0xFFFFF6DA)],
          stops: [0.0, 0.55, 1.0],
        ),
      ),
      child: SafeArea(
        bottom: false,
        child: Padding(
          padding: const EdgeInsets.fromLTRB(14, 8, 14, 4),
          child: Column(
            children: [
              Row(
                children: [
                  Container(
                    width: 54,
                    height: 54,
                    decoration: const BoxDecoration(
                      color: Color(0xFFFFFFFF),
                      shape: BoxShape.circle,
                    ),
                    alignment: Alignment.center,
                    child: const Text('🐨', style: TextStyle(fontSize: 30)),
                  ),
                  const SizedBox(width: 10),
                  const Text(
                    'MNM7745825...',
                    style: TextStyle(fontSize: 17, fontWeight: FontWeight.w700, letterSpacing: 0.3),
                  ),
                  const Spacer(),
                  const _GlassAction(icon: '🎧', label: '客服'),
                  const SizedBox(width: 8),
                  const _GlassAction(icon: '⚙️', label: '设置'),
                ],
              ),
              const SizedBox(height: 12),
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 9),
                decoration: BoxDecoration(
                  color: const Color(0xEBFFFFFF),
                  borderRadius: BorderRadius.circular(11),
                ),
                child: Row(
                  children: const [
                    Text('🐘 会员中心', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w600)),
                    Icon(Icons.chevron_right, size: 16, color: Color(0xFF4A3B00)),
                    Spacer(),
                    Text('查看11项权益', style: TextStyle(fontSize: 10, color: Color(0xFF999999))),
                  ],
                ),
              ),
              const SizedBox(height: 8),
              Container(
                padding: const EdgeInsets.all(10),
                decoration: BoxDecoration(
                  gradient: const LinearGradient(
                    begin: Alignment.topLeft,
                    end: Alignment.bottomRight,
                    colors: [Color(0xFFF6DFA9), Color(0xFFE8C173), Color(0xFFD9AE60)],
                  ),
                  borderRadius: BorderRadius.circular(14),
                ),
                child: Container(
                  padding: const EdgeInsets.all(12),
                  decoration: BoxDecoration(
                    gradient: const LinearGradient(
                      begin: Alignment.topLeft,
                      end: Alignment.bottomRight,
                      colors: [Color(0xFFC69A4F), Color(0xFFB9853A), Color(0xFFA9742C)],
                    ),
                    borderRadius: BorderRadius.circular(11),
                  ),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Row(
                        children: const [
                          Text('🥇 黄金会员', style: TextStyle(fontSize: 15, fontWeight: FontWeight.w700, color: Color(0xFFFFF2CF))),
                          SizedBox(width: 5),
                          Text('★★★★★', style: TextStyle(fontSize: 8, color: Color(0xFFFFE3A0))),
                        ],
                      ),
                      const SizedBox(height: 3),
                      const Text(
                        '成长值 2090 / 5000',
                        style: TextStyle(fontSize: 10.5, color: Color(0xCCFFF2CF)),
                      ),
                      const SizedBox(height: 10),
                      Row(
                        children: const [
                          Expanded(child: _GoldTile(emoji: '🎁', label: '惊喜多选1')),
                          SizedBox(width: 6),
                          Expanded(child: _GoldTile(emoji: '💰', label: '会员神券包')),
                          SizedBox(width: 6),
                          Expanded(child: _GoldTile(emoji: '🕒', label: '延迟退房')),
                        ],
                      ),
                      const SizedBox(height: 8),
                      Container(
                        padding: const EdgeInsets.symmetric(vertical: 9, horizontal: 2),
                        decoration: BoxDecoration(
                          color: const Color(0xFFFFFFFF),
                          borderRadius: BorderRadius.circular(10),
                        ),
                        child: Row(
                          children: const [
                            Expanded(child: _GoldCell(price: '12', label: '外卖大额神券')),
                            SizedBox(width: 1, height: 34, child: DecoratedBox(decoration: BoxDecoration(color: Color(0xFFF2EBDA)))),
                            Expanded(child: _GoldCell(price: '12', label: '堂食膨胀神券')),
                            SizedBox(width: 1, height: 34, child: DecoratedBox(decoration: BoxDecoration(color: Color(0xFFF2EBDA)))),
                            Expanded(child: _GoldCell(price: '9', label: '堂食神券')),
                            SizedBox(width: 1, height: 34, child: DecoratedBox(decoration: BoxDecoration(color: Color(0xFFF2EBDA)))),
                            Expanded(child: _GoldCta()),
                          ],
                        ),
                      ),
                    ],
                  ),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

class _GlassAction extends StatelessWidget {
  const _GlassAction({required this.icon, required this.label});

  final String icon;
  final String label;

  @override
  Widget build(BuildContext context) {
    return Container(
      width: 36,
      height: 36,
      decoration: BoxDecoration(
        color: const Color(0x8CFFFFFF),
        shape: BoxShape.circle,
      ),
      child: Column(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          Text(icon, style: const TextStyle(fontSize: 12, height: 1)),
          const SizedBox(height: 1),
          Text(label, style: const TextStyle(fontSize: 8, color: Color(0xFF4A3B00), height: 1)),
        ],
      ),
    );
  }
}

class _GoldTile extends StatelessWidget {
  const _GoldTile({required this.emoji, required this.label});

  final String emoji;
  final String label;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(vertical: 8, horizontal: 4),
      decoration: BoxDecoration(
        color: const Color(0xEDFFFFFF),
        borderRadius: BorderRadius.circular(9),
      ),
      child: Column(
        children: [
          Text(emoji, style: const TextStyle(fontSize: 18)),
          const SizedBox(height: 3),
          Text(label, style: const TextStyle(fontSize: 9.5, color: Color(0xFF6B4D1C), fontWeight: FontWeight.w600)),
        ],
      ),
    );
  }
}

class _GoldCell extends StatelessWidget {
  const _GoldCell({required this.price, required this.label});

  final String price;
  final String label;

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        Row(
          mainAxisAlignment: MainAxisAlignment.center,
          crossAxisAlignment: CrossAxisAlignment.end,
          children: [
            const Text('¥', style: TextStyle(fontSize: 9, color: Color(0xFFE2371E), fontWeight: FontWeight.w700)),
            Text(price, style: const TextStyle(fontSize: 16, color: Color(0xFFE2371E), fontWeight: FontWeight.w700)),
          ],
        ),
        const SizedBox(height: 2),
        Text(label, style: const TextStyle(fontSize: 8.5, color: Color(0xFF8A7A5C))),
      ],
    );
  }
}

class _GoldCta extends StatelessWidget {
  const _GoldCta();

  @override
  Widget build(BuildContext context) {
    return Column(
      mainAxisAlignment: MainAxisAlignment.center,
      children: [
        const Text('每日领券', style: TextStyle(fontSize: 8.5, color: Color(0xFF6B5A3A))),
        const SizedBox(height: 2),
        Container(
          padding: const EdgeInsets.symmetric(horizontal: 7, vertical: 3),
          decoration: BoxDecoration(
            color: const Color(0xFFFFD400),
            borderRadius: BorderRadius.circular(9),
          ),
          child: const Text('一键领取', style: TextStyle(fontSize: 8.5, fontWeight: FontWeight.w700, color: Color(0xFF4A3700))),
        ),
      ],
    );
  }
}

class _ServiceRow extends StatelessWidget {
  const _ServiceRow();

  @override
  Widget build(BuildContext context) {
    return Container(
      color: const Color(0xFFFFFFFF),
      padding: const EdgeInsets.symmetric(vertical: 14),
      child: const Row(
        children: [
          Expanded(child: _ServiceItem(emoji: '⭐', label: '收藏')),
          Expanded(child: _ServiceItem(emoji: '🕘', label: '浏览记录')),
          Expanded(child: _ServiceItem(emoji: '🎫', label: '红包卡券')),
          Expanded(child: _ServiceItem(emoji: '🪙', label: '美团币', badge: '25')),
        ],
      ),
    );
  }
}

class _ServiceItem extends StatelessWidget {
  const _ServiceItem({required this.emoji, required this.label, this.badge});

  final String emoji;
  final String label;
  final String? badge;

  @override
  Widget build(BuildContext context) {
    return Stack(
      clipBehavior: Clip.none,
      children: [
        Column(
          children: [
            Text(emoji, style: const TextStyle(fontSize: 22)),
            const SizedBox(height: 5),
            Text(label, style: const TextStyle(fontSize: 11, color: Color(0xFF333333))),
          ],
        ),
        if (badge != null)
          Positioned(
            top: -3,
            right: 26,
            child: Container(
              padding: const EdgeInsets.symmetric(horizontal: 3),
              decoration: BoxDecoration(
                color: const Color(0xFF666666),
                borderRadius: BorderRadius.circular(7),
              ),
              child: Text(badge!, style: const TextStyle(fontSize: 8, color: Color(0xFFFFFFFF))),
            ),
          ),
      ],
    );
  }
}

class _OrdersPanel extends StatelessWidget {
  const _OrdersPanel();

  @override
  Widget build(BuildContext context) {
    return Container(
      margin: const EdgeInsets.only(top: 8),
      color: const Color(0xFFFFFFFF),
      padding: const EdgeInsets.fromLTRB(14, 12, 14, 14),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: const [
              Text('订单', style: TextStyle(fontSize: 15, fontWeight: FontWeight.w700)),
              Spacer(),
              Text('全部订单', style: TextStyle(fontSize: 10.5, color: Color(0xFF999999))),
              Icon(Icons.chevron_right, size: 14, color: Color(0xFF999999)),
            ],
          ),
          const SizedBox(height: 12),
          Row(
            children: const [
              Expanded(child: _OrderItem(emoji: '📋', label: '全部订单')),
              Expanded(child: _OrderItem(emoji: '🕐', label: '待收货/使用')),
              Expanded(child: _OrderItem(emoji: '💬', label: '待评价', dot: true)),
              Expanded(child: _OrderItem(emoji: '💴', label: '退款售后')),
            ],
          ),
        ],
      ),
    );
  }
}

class _OrderItem extends StatelessWidget {
  const _OrderItem({required this.emoji, required this.label, this.dot = false});

  final String emoji;
  final String label;
  final bool dot;

  @override
  Widget build(BuildContext context) {
    return Stack(
      clipBehavior: Clip.none,
      children: [
        Column(
          children: [
            Text(emoji, style: const TextStyle(fontSize: 22)),
            const SizedBox(height: 6),
            Text(label, style: const TextStyle(fontSize: 11, color: Color(0xFF333333))),
          ],
        ),
        if (dot)
          Positioned(
            top: -2,
            right: 26,
            child: Container(
              width: 7,
              height: 7,
              decoration: const BoxDecoration(
                color: Color(0xFFFF3B30),
                shape: BoxShape.circle,
              ),
            ),
          ),
      ],
    );
  }
}

class _RecommendTag extends StatelessWidget {
  const _RecommendTag();

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 4, vertical: 1),
      decoration: BoxDecoration(
        color: const Color(0xFFFF3B2F),
        borderRadius: BorderRadius.circular(3),
      ),
      child: const Text(
        '推荐',
        style: TextStyle(fontSize: 8, color: Color(0xFFFFFFFF)),
      ),
    );
  }
}

class _WalletPanel extends StatelessWidget {
  const _WalletPanel();

  @override
  Widget build(BuildContext context) {
    return Container(
      margin: const EdgeInsets.only(top: 8),
      color: const Color(0xFFFFFFFF),
      padding: const EdgeInsets.fromLTRB(14, 12, 14, 14),
      child: Column(
        children: [
          Row(
            children: const [
              Text('钱包', style: TextStyle(fontSize: 15, fontWeight: FontWeight.w700)),
              Spacer(),
              Text('查看全部', style: TextStyle(fontSize: 10.5, color: Color(0xFF999999))),
              Icon(Icons.chevron_right, size: 14, color: Color(0xFF999999)),
            ],
          ),
          const SizedBox(height: 12),
          Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Row(
                      children: const [
                        Text('美团 借钱', style: TextStyle(fontSize: 12.5)),
                        SizedBox(width: 4),
                        _RecommendTag(),
                      ],
                    ),
                    const SizedBox(height: 7),
                    Row(
                      crossAxisAlignment: CrossAxisAlignment.end,
                      children: const [
                        Text('8,600', style: TextStyle(fontSize: 22, fontWeight: FontWeight.w700)),
                        Text('元', style: TextStyle(fontSize: 11)),
                      ],
                    ),
                    const SizedBox(height: 4),
                    const Text('点击领：14天免息券', style: TextStyle(fontSize: 9.5, color: Color(0xFFFF6B00))),
                  ],
                ),
              ),
              Container(
                width: 0.5,
                height: 58,
                color: const Color(0xFFF0F0F0),
              ),
              Expanded(
                child: Padding(
                  padding: const EdgeInsets.only(left: 14),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: const [
                      Text('美团月付', style: TextStyle(fontSize: 12.5)),
                      SizedBox(height: 7),
                      Row(
                        crossAxisAlignment: CrossAxisAlignment.end,
                        children: [
                          Text('3', style: TextStyle(fontSize: 22, fontWeight: FontWeight.w700)),
                          Text('张', style: TextStyle(fontSize: 11)),
                        ],
                      ),
                      SizedBox(height: 4),
                      Text('现金券待领', style: TextStyle(fontSize: 9.5, color: Color(0xFF999999))),
                    ],
                  ),
                ),
              ),
            ],
          ),
        ],
      ),
    );
  }
}

class _ToolsPanel extends StatelessWidget {
  const _ToolsPanel();

  @override
  Widget build(BuildContext context) {
    return Container(
      margin: const EdgeInsets.only(top: 8),
      color: const Color(0xFFFFFFFF),
      padding: const EdgeInsets.fromLTRB(8, 16, 8, 16),
      child: const Column(
        children: [
          Row(
            children: [
              Expanded(child: _ToolItem(emoji: '🧾', label: '开发票')),
              Expanded(child: _ToolItem(emoji: '👥', label: '小美评审团')),
              Expanded(child: _ToolItem(emoji: '🤝', label: '我的公益')),
              Expanded(child: _ToolItem(emoji: '🍱', label: '员工餐补')),
            ],
          ),
          SizedBox(height: 18),
          Row(
            children: [
              Expanded(child: _ToolItem(emoji: '🏷️', label: '入驻美团')),
              Expanded(child: _ToolItem(emoji: '🏪', label: '我的店铺')),
              Expanded(child: _ToolItem(emoji: '➕', label: '添加商户')),
              Expanded(child: _ToolItem(emoji: '▦', label: '更多工具')),
            ],
          ),
        ],
      ),
    );
  }
}

class _ToolItem extends StatelessWidget {
  const _ToolItem({required this.emoji, required this.label});

  final String emoji;
  final String label;

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        Text(emoji, style: const TextStyle(fontSize: 22)),
        const SizedBox(height: 6),
        Text(label, style: const TextStyle(fontSize: 11, color: Color(0xFF333333))),
      ],
    );
  }
}
