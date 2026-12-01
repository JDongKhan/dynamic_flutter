import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../base/app_navigator.dart';
import '../viewmodels/message_detail_vm.dart';
import '../viewmodels/mine_vm.dart';
import '../viewmodels/orders_vm.dart';
import '../viewmodels/simple_vm.dart';

/// 没有独立页面的入口统一落到通用说明页 `/simple`。
void _openSimple(String label) {
  SimpleStore.vm.open(
    label,
    label,
    '「$label」入口已经接上路由，演示版本用说明页承接，方便演示点击链路。',
    '返回首页',
  );
}

/// 订单入口：先按标签定好筛选，再进订单列表。
void _openOrders(String label) {
  int chip = 0;
  if (label == '待收货/使用') chip = 2;
  if (label == '待评价') chip = 3;
  if (label == '退款售后') chip = 4;
  OrderStore.vm.openList(chip);
}

/// 头部圆按钮：客服进会话，设置进设置页。
void _tapHeader(String label) {
  if (label == '客服') {
    MessageDetailStore.vm.open('美团客服', '您好，我是美团客服，请问有什么可以帮您？', '刚刚', 'chat');
  } else {
    AppNavigator.openSettings();
  }
}

/// 我的 tab：会员金卡 + 服务入口 + 订单 / 钱包 / 工具。
///
/// **MVVM**：页面数据由 [MineVm] 提供，页面只是 View。
@PatchEntry()
class MinePage extends StatelessWidget {
  const MinePage({super.key});

  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider<MineVm>(
      create: (_) => MineVm(),
      child: const _MineView(),
    );
  }
}

class _MineView extends StatelessWidget {
  const _MineView();

  @override
  Widget build(BuildContext context) {
    final vm = context.watch<MineVm>();
    return Scaffold(
      backgroundColor: const Color(0xFFF5F5F5),
      body: Column(
        children: [
          Expanded(
            child: ListView(
              padding: EdgeInsets.zero,
              children: [
                _MineHeader(
                  actions: vm.headerActions,
                  tiles: vm.goldTiles,
                  cells: vm.goldCells,
                ),
                _ServiceRow(items: vm.serviceItems),
                _OrdersPanel(items: vm.orderItems),
                _WalletPanel(left: vm.walletLeft, right: vm.walletRight),
                _ToolsPanel(items: vm.tools),
                const SizedBox(height: 12),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

class _MineHeader extends StatelessWidget {
  const _MineHeader({required this.actions, required this.tiles, required this.cells});

  final List<Map<String, dynamic>> actions;
  final List<Map<String, dynamic>> tiles;
  final List<Map<String, dynamic>> cells;

  /// 头像 + 昵称 + 客服 / 设置按钮（按钮之间留 8 的间距）。
  List<Widget> _titleRow() {
    final List<Widget> out = [];
    out.add(
      InkWell(
        onTap: () => AppNavigator.openPage(MpRoutes.profile),
        borderRadius: BorderRadius.circular(27),
        child: Container(
          width: 54,
          height: 54,
          decoration: const BoxDecoration(
            color: Color(0xFFFFFFFF),
            shape: BoxShape.circle,
          ),
          alignment: Alignment.center,
          child: const Text('🐨', style: TextStyle(fontSize: 30)),
        ),
      ),
    );
    out.add(const SizedBox(width: 10));
    out.add(
      const Text(
        'MNM7745825...',
        style: TextStyle(fontSize: 17, fontWeight: FontWeight.w700, letterSpacing: 0.3),
      ),
    );
    out.add(const Spacer());
    for (var i = 0; i < actions.length; i++) {
      if (i > 0) out.add(const SizedBox(width: 8));
      final Map<String, dynamic> cell88 = actions[i];
      final String label88 = '${cell88['label']}';
      out.add(
        InkWell(
          onTap: () => _tapHeader(label88),
          child: _GlassAction(data: cell88),
        ),
      );
    }
    return out;
  }

  /// 三个权益入口等宽排列，之间留 6 的间距。
  List<Widget> _tiles() {
    final List<Widget> out = [];
    for (var i = 0; i < tiles.length; i++) {
      if (i > 0) out.add(const SizedBox(width: 6));
      final Map<String, dynamic> cell98 = tiles[i];
      out.add(Expanded(child: _GoldTile(data: cell98)));
    }
    return out;
  }

  /// 三张神券 + 一键领取，之间用 1 宽的竖线分隔。
  List<Widget> _cells() {
    final List<Widget> out = [];
    for (var i = 0; i < cells.length; i++) {
      if (i > 0) {
        out.add(
          const SizedBox(
            width: 1,
            height: 34,
            child: DecoratedBox(decoration: BoxDecoration(color: Color(0xFFF2EBDA))),
          ),
        );
      }
      final Map<String, dynamic> cell116 = cells[i];
      out.add(Expanded(
        child: InkWell(
          onTap: () => AppNavigator.openPage('/profile'),
          child: _GoldCell(data: cell116),
        ),
      ));
    }
    out.add(
      const SizedBox(
        width: 1,
        height: 34,
        child: DecoratedBox(decoration: BoxDecoration(color: Color(0xFFF2EBDA))),
      ),
    );
    out.add(Expanded(
      child: InkWell(
        onTap: () => AppNavigator.toast('已领取 3 张神券，可在红包卡券里查看'),
        child: const _GoldCta(),
      ),
    ));
    return out;
  }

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
              Row(children: _titleRow()),
              const SizedBox(height: 12),
              InkWell(
                onTap: () => AppNavigator.openPage('/profile'),
                borderRadius: BorderRadius.circular(11),
                child: Container(
                  padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 9),
                  decoration: BoxDecoration(
                    color: const Color(0xEBFFFFFF),
                    borderRadius: BorderRadius.circular(11),
                  ),
                  child: const Row(
                    children: [
                      Text('🐘 会员中心', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w600)),
                      Icon(Icons.chevron_right, size: 16, color: Color(0xFF4A3B00)),
                      Spacer(),
                      Text('查看11项权益', style: TextStyle(fontSize: 10, color: Color(0xFF999999))),
                    ],
                  ),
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
                      const Row(
                        children: [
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
                      Row(children: _tiles()),
                      const SizedBox(height: 8),
                      Container(
                        padding: const EdgeInsets.symmetric(vertical: 9, horizontal: 2),
                        decoration: BoxDecoration(
                          color: const Color(0xFFFFFFFF),
                          borderRadius: BorderRadius.circular(10),
                        ),
                        child: Row(children: _cells()),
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
  const _GlassAction({required this.data});

  final Map<String, dynamic> data;

  @override
  Widget build(BuildContext context) {
    final String icon = '${data['icon']}';
    final String label = '${data['label']}';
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
  const _GoldTile({required this.data});

  final Map<String, dynamic> data;

  @override
  Widget build(BuildContext context) {
    final String emoji = '${data['emoji']}';
    final String label = '${data['label']}';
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
  const _GoldCell({required this.data});

  final Map<String, dynamic> data;

  @override
  Widget build(BuildContext context) {
    final String price = '${data['price']}';
    final String label = '${data['label']}';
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
  const _ServiceRow({required this.items});

  final List<Map<String, dynamic>> items;

  List<Widget> _cells() {
    final List<Widget> out = [];
    for (var i = 0; i < items.length; i++) {
      final Map<String, dynamic> cell333 = items[i];
      final String label333 = '${cell333['label']}';
      out.add(Expanded(
        child: InkWell(
          onTap: () => _openSimple(label333),
          child: _ServiceItem(data: cell333),
        ),
      ));
    }
    return out;
  }

  @override
  Widget build(BuildContext context) {
    return Container(
      color: const Color(0xFFFFFFFF),
      padding: const EdgeInsets.symmetric(vertical: 14),
      child: Row(children: _cells()),
    );
  }
}

class _ServiceItem extends StatelessWidget {
  const _ServiceItem({required this.data});

  final Map<String, dynamic> data;

  @override
  Widget build(BuildContext context) {
    final String emoji = '${data['emoji']}';
    final String label = '${data['label']}';
    final dynamic badge = data['badge'];
    final String badgeText = badge == null ? '' : '$badge';
    return Stack(
      alignment: Alignment.center,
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
              child: Text(badgeText, style: const TextStyle(fontSize: 8, color: Color(0xFFFFFFFF))),
            ),
          ),
      ],
    );
  }
}

class _OrdersPanel extends StatelessWidget {
  const _OrdersPanel({required this.items});

  final List<Map<String, dynamic>> items;

  List<Widget> _cells() {
    final List<Widget> out = [];
    for (var i = 0; i < items.length; i++) {
      final Map<String, dynamic> cell396 = items[i];
      final String label396 = '${cell396['label']}';
      out.add(Expanded(
        child: InkWell(
          onTap: () => _openOrders(label396),
          child: _OrderItem(data: cell396),
        ),
      ));
    }
    return out;
  }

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
            children: [
              const Text('订单', style: TextStyle(fontSize: 15, fontWeight: FontWeight.w700)),
              const Spacer(),
              InkWell(
                onTap: () => _openOrders('全部订单'),
                child: const Row(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    Text('全部订单', style: TextStyle(fontSize: 10.5, color: Color(0xFF999999))),
                    Icon(Icons.chevron_right, size: 14, color: Color(0xFF999999)),
                  ],
                ),
              ),
            ],
          ),
          const SizedBox(height: 12),
          Row(children: _cells()),
        ],
      ),
    );
  }
}

class _OrderItem extends StatelessWidget {
  const _OrderItem({required this.data});

  final Map<String, dynamic> data;

  @override
  Widget build(BuildContext context) {
    final bool dot = data['dot'] == true;
    final String emoji = '${data['emoji']}';
    final String label = '${data['label']}';
    return Stack(
      alignment: Alignment.center,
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
  const _WalletPanel({required this.left, required this.right});

  final Map<String, dynamic> left;
  final Map<String, dynamic> right;

  @override
  Widget build(BuildContext context) {
    final String leftTitle = '${left['title']}';
    final String leftAmount = '${left['amount']}';
    final String leftUnit = '${left['unit']}';
    final String leftDesc = '${left['desc']}';
    final dynamic leftDescRaw = left['descColor'];
    final Color leftDescColor = Color(leftDescRaw);
    final String rightTitle = '${right['title']}';
    final String rightAmount = '${right['amount']}';
    final String rightUnit = '${right['unit']}';
    final String rightDesc = '${right['desc']}';
    final dynamic rightDescRaw = right['descColor'];
    final Color rightDescColor = Color(rightDescRaw);
    return Container(
      margin: const EdgeInsets.only(top: 8),
      color: const Color(0xFFFFFFFF),
      padding: const EdgeInsets.fromLTRB(14, 12, 14, 14),
      child: Column(
        children: [
          Row(
            children: [
              const Text('钱包', style: TextStyle(fontSize: 15, fontWeight: FontWeight.w700)),
              const Spacer(),
              InkWell(
                onTap: () => AppNavigator.openPage('/profile'),
                child: const Row(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    Text('查看全部', style: TextStyle(fontSize: 10.5, color: Color(0xFF999999))),
                    Icon(Icons.chevron_right, size: 14, color: Color(0xFF999999)),
                  ],
                ),
              ),
            ],
          ),
          const SizedBox(height: 12),
          Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.center,
                  children: [
                    Row(
                      mainAxisAlignment: MainAxisAlignment.center,
                      children: [
                        Text(leftTitle, style: const TextStyle(fontSize: 12.5)),
                        const SizedBox(width: 4),
                        const _RecommendTag(),
                      ],
                    ),
                    const SizedBox(height: 7),
                    Row(
                      mainAxisAlignment: MainAxisAlignment.center,
                      crossAxisAlignment: CrossAxisAlignment.end,
                      children: [
                        Text(leftAmount, style: const TextStyle(fontSize: 22, fontWeight: FontWeight.w700)),
                        Text(leftUnit, style: const TextStyle(fontSize: 11)),
                      ],
                    ),
                    const SizedBox(height: 4),
                    Text(
                      leftDesc,
                      style: TextStyle(fontSize: 9.5, color: leftDescColor),
                    ),
                  ],
                ),
              ),
              Container(
                width: 0.5,
                height: 58,
                color: const Color(0xFFF0F0F0),
              ),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.center,
                  children: [
                    Text(rightTitle, style: const TextStyle(fontSize: 12.5)),
                    const SizedBox(height: 7),
                    Row(
                      mainAxisAlignment: MainAxisAlignment.center,
                      crossAxisAlignment: CrossAxisAlignment.end,
                      children: [
                        Text(rightAmount, style: const TextStyle(fontSize: 22, fontWeight: FontWeight.w700)),
                        Text(rightUnit, style: const TextStyle(fontSize: 11)),
                      ],
                    ),
                    const SizedBox(height: 4),
                    Text(
                      rightDesc,
                      style: TextStyle(fontSize: 9.5, color: rightDescColor),
                    ),
                  ],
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
  const _ToolsPanel({required this.items});

  final List<Map<String, dynamic>> items;

  List<Widget> _cells(int start) {
    final List<Widget> out = [];
    for (var i = start; i < start + 4 && i < items.length; i++) {
      final Map<String, dynamic> cell594 = items[i];
      final String label594 = '${cell594['label']}';
      out.add(Expanded(
        child: InkWell(
          onTap: () => _openSimple(label594),
          child: _ToolItem(data: cell594),
        ),
      ));
    }
    return out;
  }

  /// 每行 4 个，行数由数据条数决定。
  List<Widget> _rows() {
    final int count = (items.length + 3) ~/ 4;
    final List<Widget> out = [];
    for (var r = 0; r < count; r++) {
      if (r > 0) out.add(const SizedBox(height: 18));
      final int start = r * 4;
      out.add(Row(children: _cells(start)));
    }
    return out;
  }

  @override
  Widget build(BuildContext context) {
    return Container(
      margin: const EdgeInsets.only(top: 8),
      color: const Color(0xFFFFFFFF),
      padding: const EdgeInsets.fromLTRB(8, 16, 8, 16),
      child: Column(children: _rows()),
    );
  }
}

class _ToolItem extends StatelessWidget {
  const _ToolItem({required this.data});

  final Map<String, dynamic> data;

  @override
  Widget build(BuildContext context) {
    final String emoji = '${data['emoji']}';
    final String label = '${data['label']}';
    return Column(
      children: [
        Text(emoji, style: const TextStyle(fontSize: 22)),
        const SizedBox(height: 6),
        Text(label, style: const TextStyle(fontSize: 11, color: Color(0xFF333333))),
      ],
    );
  }
}
