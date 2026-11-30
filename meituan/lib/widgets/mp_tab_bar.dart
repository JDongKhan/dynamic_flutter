import 'package:flutter/material.dart';

import '../base/app_navigator.dart';

/// 美团风格底部导航（主 Tab 共用）。
///
/// 所有 tab 都通过 [AppNavigator.openTab] 走命名路由，页面之间不互相 import。
class MpTabBar extends StatelessWidget {
  const MpTabBar({super.key, required this.active, this.dark = false});

  /// 当前高亮的路由（MpRoutes.xxx）。
  final String active;

  /// 视频页需要深色半透明样式。
  final bool dark;

  @override
  Widget build(BuildContext context) {
    // 背景铺到屏幕最底（Container 在外层，SafeArea 只负责内容内边距），
    // 否则手势条区域会露出页面底色。
    return Container(
      color: dark ? const Color(0xF2141414) : const Color(0xFFFFFFFF),
      child: SafeArea(
        top: false,
        // 有 home indicator 用系统 padding（刘海屏 34），没有时（macOS / 安卓
        // 三键导航）退回原来的 8，两种平台都保持 6/8 的上下呼吸感。
        minimum: const EdgeInsets.only(bottom: 8),
        child: Padding(
          padding: const EdgeInsets.fromLTRB(4, 6, 4, 0),
          child: Row(
            children: [
              _TabItem(
                route: MpRoutes.home,
                label: '推荐',
                icon: Icons.home_rounded,
                active: active == MpRoutes.home,
                dark: dark,
              ),
              _TabItem(
                route: MpRoutes.video,
                label: '视频',
                icon: Icons.play_circle_outline_rounded,
                active: active == MpRoutes.video,
                dark: dark,
                badge: '1',
              ),
              _TabItem(
                route: MpRoutes.message,
                label: '消息',
                icon: Icons.chat_bubble_outline_rounded,
                active: active == MpRoutes.message,
                dark: dark,
              ),
              _TabItem(
                route: MpRoutes.cart,
                label: '购物车',
                icon: Icons.shopping_cart_outlined,
                active: active == MpRoutes.cart,
                dark: dark,
              ),
              _TabItem(
                route: MpRoutes.mine,
                label: '我的',
                icon: Icons.person_outline_rounded,
                active: active == MpRoutes.mine,
                dark: dark,
              ),
            ],
          ),
        ),
      ),
    );
  }
}

class _TabItem extends StatelessWidget {
  const _TabItem({
    required this.route,
    required this.label,
    required this.icon,
    required this.active,
    required this.dark,
    this.badge,
  });

  final String route;
  final String label;
  final IconData icon;
  final bool active;
  final bool dark;
  final String? badge;

  void _open() {
    if (!active) {
      AppNavigator.openTab(route);
    }
  }

  @override
  Widget build(BuildContext context) {
    final Color color = dark
        ? (active ? const Color(0xFFFFFFFF) : const Color(0xD9FFFFFF))
        : (active ? const Color(0xFF111111) : const Color(0xFF555555));
    return Expanded(
      child: InkWell(
        onTap: () => _open(),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            Stack(
              clipBehavior: Clip.none,
              children: [
                Container(
                  width: active ? 40 : 30,
                  height: 26,
                  decoration: BoxDecoration(
                    color: active ? const Color(0xFFFFD400) : const Color(0x00000000),
                    borderRadius: BorderRadius.circular(13),
                  ),
                  child: Icon(icon, size: 21, color: active ? const Color(0xFF111111) : color),
                ),
                if (badge != null)
                  Positioned(
                    top: -4,
                    right: 2,
                    child: Container(
                      padding: const EdgeInsets.symmetric(horizontal: 4),
                      height: 14,
                      decoration: BoxDecoration(
                        color: const Color(0xFFFF3B2F),
                        borderRadius: BorderRadius.circular(7),
                      ),
                      alignment: Alignment.center,
                      child: Text(
                        badge!,
                        style: const TextStyle(
                          fontSize: 9,
                          color: Color(0xFFFFFFFF),
                          height: 1,
                        ),
                      ),
                    ),
                  ),
              ],
            ),
            const SizedBox(height: 2),
            Text(
              label,
              style: TextStyle(
                fontSize: 10.5,
                fontWeight: active ? FontWeight.w600 : FontWeight.w400,
                color: color,
              ),
            ),
          ],
        ),
      ),
    );
  }
}
