import 'package:flutter/material.dart';

import '../../base/app_navigator.dart';

/// 结算流程通用顶栏（确认订单 / 收银台）：返回 + 居中标题 + 右侧文案。
class CheckoutTopBar extends StatelessWidget {
  const CheckoutTopBar({super.key, required this.title, this.action = ''});

  final String title;
  final String action;

  @override
  Widget build(BuildContext context) {
    return Container(
      color: const Color(0xFFFFFFFF),
      child: SafeArea(
        bottom: false,
        child: SizedBox(
          height: 46,
          child: Row(
            children: [
              InkWell(
                onTap: () => AppNavigator.back(),
                child: const Padding(
                  padding: EdgeInsets.fromLTRB(8, 8, 4, 8),
                  child: Icon(Icons.chevron_left_rounded, size: 26, color: Color(0xFF222222)),
                ),
              ),
              Expanded(
                child: Text(
                  title,
                  textAlign: TextAlign.center,
                  style: const TextStyle(fontSize: 17, fontWeight: FontWeight.w600, color: Color(0xFF111111)),
                ),
              ),
              SizedBox(
                width: 52,
                child: Padding(
                  padding: const EdgeInsets.only(right: 8),
                  child: Text(
                    action,
                    textAlign: TextAlign.right,
                    style: const TextStyle(fontSize: 12, color: Color(0xFF888888)),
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
