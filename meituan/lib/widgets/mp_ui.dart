import 'package:flutter/material.dart';

import '../base/app_navigator.dart';
import '../viewmodels/simple_vm.dart';

/// 全局配色（与 HTML 原型一致）。
class MpColors {
  const MpColors._();

  static const Color yellow = Color(0xFFFFD400);
  static const Color yellowSoft = Color(0xFFFFF4C9);
  static const Color ink = Color(0xFF111111);
  static const Color sub = Color(0xFF8B8B8B);
  static const Color line = Color(0xFFF1F1F1);
  static const Color bg = Color(0xFFF5F5F5);
  static const Color red = Color(0xFFFF3B2F);
  static const Color orange = Color(0xFFFF6B00);
  static const Color green = Color(0xFF00B96B);
  static const Color blue = Color(0xFF2F7BFF);
}

/// 白色圆角分区。
class MpSection extends StatelessWidget {
  const MpSection({
    super.key,
    required this.child,
    this.padding = const EdgeInsets.all(12),
    this.margin = const EdgeInsets.fromLTRB(8, 8, 8, 0),
    this.radius = 12,
  });

  final Widget child;
  final EdgeInsets padding;
  final EdgeInsets margin;
  final double radius;

  @override
  Widget build(BuildContext context) {
    return Container(
      margin: margin,
      padding: padding,
      decoration: BoxDecoration(
        color: const Color(0xFFFFFFFF),
        borderRadius: BorderRadius.circular(radius),
      ),
      child: child,
    );
  }
}

/// 小标签。
class MpTag extends StatelessWidget {
  const MpTag({
    super.key,
    required this.text,
    this.bg = const Color(0xFFFFF1E6),
    this.fg = const Color(0xFFFF6B00),
    this.fontSize = 10,
  });

  final String text;
  final Color bg;
  final Color fg;
  final double fontSize;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 5, vertical: 1),
      decoration: BoxDecoration(
        color: bg,
        borderRadius: BorderRadius.circular(4),
      ),
      child: Text(
        text,
        style: TextStyle(fontSize: fontSize, color: fg, fontWeight: FontWeight.w500),
      ),
    );
  }
}

/// 固定尺寸圆角图片。
class MpThumb extends StatelessWidget {
  const MpThumb({
    super.key,
    required this.image,
    required this.width,
    required this.height,
    this.radius = 8,
  });

  final String image;
  final double width;
  final double height;
  final double radius;

  @override
  Widget build(BuildContext context) {
    return ClipRRect(
      borderRadius: BorderRadius.circular(radius),
      child: Image.asset(image, width: width, height: height, fit: BoxFit.cover),
    );
  }
}

/// 二级页面通用返回头。
class MpSubHeader extends StatelessWidget {
  const MpSubHeader({
    super.key,
    required this.title,
    required this.background,
    this.titleColor = const Color(0xFF111111),
    this.subtitle,
    this.subtitleColor,
    this.trailing,
    this.bottom,
  });

  final String title;
  final Color background;
  final Color titleColor;
  final String? subtitle;
  final Color? subtitleColor;
  final Widget? trailing;
  final Widget? bottom;

  @override
  Widget build(BuildContext context) {
    return Container(
      color: background,
      child: SafeArea(
        bottom: false,
        child: Column(
          children: [
            Padding(
              padding: const EdgeInsets.fromLTRB(8, 4, 12, 8),
              child: Row(
                children: [
                  IconButton(
                    onPressed: () => AppNavigator.back(),
                    icon: Icon(Icons.chevron_left_rounded, size: 28, color: titleColor),
                  ),
                  Text(
                    title,
                    style: TextStyle(
                      fontSize: 18,
                      fontWeight: FontWeight.w700,
                      color: titleColor,
                    ),
                  ),
                  if (subtitle != null)
                    Padding(
                      padding: const EdgeInsets.only(left: 6),
                      child: Text(
                        subtitle!,
                        style: TextStyle(
                          fontSize: 12,
                          color: subtitleColor ?? titleColor,
                        ),
                      ),
                    ),
                  const Spacer(),
                  ?trailing,
                ],
              ),
            ),
            ?bottom,
          ],
        ),
      ),
    );
  }
}

/// 主 tab 路由集合：这些地址走 `openTab`（原位切主壳 tab），其余走 `openPage`。
const List<String> _kMainTabRoutes = <String>[
  MpRoutes.home,
  MpRoutes.video,
  MpRoutes.message,
  MpRoutes.cart,
  MpRoutes.mine,
];

/// 场景页底部导航（原生与 JS 共用）。
///
/// [targets] 与 [items] 一一对应：主 tab 路由（`/home` `/mine` 等）原地切 tab，
/// 其余路由 `pushNamed` 进页面；空串 = 该分类暂无页面，点了给轻提示。
/// 不传 [targets] 时与旧行为一致（纯展示）。
class MpSubNav extends StatelessWidget {
  const MpSubNav({
    super.key,
    required this.items,
    required this.active,
    this.targets,
  });

  /// 形如「🥡|外卖」的字符串列表。
  final List<String> items;
  final int active;

  /// 每项点击后去的路由（长度与 [items] 对齐，空串表示没有对应页面）。
  final List<String>? targets;

  /// `🥡|外卖` → `外卖`（没有 `|` 时整串就是文案）。
  String _labelOf(int index) {
    final List<String> parts = items[index].split('|');
    return parts.length > 1 ? parts[1] : (parts.isEmpty ? '' : parts[0]);
  }

  void _go(int index) {
    final List<String>? routes = targets;
    if (routes == null || index >= routes.length) return;
    final String route = routes[index];
    if (route.isEmpty) {
      // 没有独立页面的分类统一落到通用说明页，与「我的」页的承接方式一致：
      // 点得进去、能看到入口说明，而不是点了没反应。
      final String label = _labelOf(index);
      SimpleStore.vm.open(
        label,
        label,
        '「$label」入口已接入路由，演示版本用说明页承接，方便演示点击链路。',
        '返回',
      );
      return;
    }
    if (index == active) return;
    if (_kMainTabRoutes.contains(route)) {
      AppNavigator.openTab(route);
      return;
    }
    AppNavigator.openPage(route);
  }

  @override
  Widget build(BuildContext context) {
    return Container(
      color: const Color(0xFFFFFFFF),
      padding: const EdgeInsets.fromLTRB(2, 7, 2, 8),
      child: Row(
        children: [
          for (var i = 0; i < items.length; i++)
            Expanded(child: _navItem(i)),
        ],
      ),
    );
  }

  Widget _navItem(int index) {
    final parts = items[index].split('|');
    final icon = parts.isNotEmpty ? parts[0] : '⦿';
    final label = parts.length > 1 ? parts[1] : '';
    final bool on = index == active;
    return InkWell(
      onTap: () => _go(index),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          Container(
            width: 30,
            height: 26,
            decoration: BoxDecoration(
              color: on ? MpColors.yellow : const Color(0x00000000),
              borderRadius: BorderRadius.circular(13),
            ),
            alignment: Alignment.center,
            child: Text(icon, style: const TextStyle(fontSize: 16)),
          ),
          const SizedBox(height: 3),
          Text(
            label,
            style: TextStyle(
              fontSize: 10,
              color: on ? const Color(0xFF111111) : const Color(0xFF666666),
              fontWeight: on ? FontWeight.w600 : FontWeight.w400,
            ),
          ),
        ],
      ),
    );
  }
}

/// 通用横向筛选条（可点击切换选中项）。
class MpChipRow extends StatelessWidget {
  const MpChipRow({
    super.key,
    required this.labels,
    this.active = 0,
    this.onTap,
  });

  final List<String> labels;
  final int active;

  /// 点击某一项的回调（可空：只展示不交互的页面不传）。
  final void Function(int index)? onTap;

  void _select(int index) {
    final callback = onTap;
    if (callback == null) return;
    callback(index);
  }

  Widget _chipItem(int i) {
    final bool on = i == active;
    final Color bg = on ? MpColors.yellowSoft : const Color(0xFFFFFFFF);
    final Color borderColor = on ? const Color(0xFFFFE07A) : const Color(0xFFE9E9E9);
    final Color labelColor = on ? const Color(0xFF7A5B00) : const Color(0xFF444444);
    final FontWeight weight = on ? FontWeight.w600 : FontWeight.w400;
    final String label = labels[i];
    return InkWell(
      onTap: () => _select(i),
      borderRadius: BorderRadius.circular(16),
      child: Container(
        margin: const EdgeInsets.only(right: 8),
        padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 7),
        decoration: BoxDecoration(
          color: bg,
          borderRadius: BorderRadius.circular(16),
          border: Border.all(color: borderColor, width: 0.6),
        ),
        child: Text(
          label,
          style: TextStyle(
            fontSize: 12,
            color: labelColor,
            fontWeight: weight,
          ),
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final List<Widget> chips = [];
    for (var i = 0; i < labels.length; i++) {
      chips.add(_chipItem(i));
    }
    return SingleChildScrollView(
      scrollDirection: Axis.horizontal,
      padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 8),
      child: Row(children: chips),
    );
  }
}
