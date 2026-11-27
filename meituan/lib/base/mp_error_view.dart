import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';

/// 页面构建出错时的兜底占位。
///
/// Flutter 默认的 `ErrorWidget` 是深红底 + 红字的大块错误信息，出现在业务页面里
/// 既刺眼又容易让人误以为是业务样式出了问题。这里换成与 App 一致的浅色占位：
/// 平时只显示一句「页面出错了」，debug 下附一小段异常摘要，方便定位。
class MpErrorView extends StatelessWidget {
  const MpErrorView({super.key, required this.details});

  final FlutterErrorDetails details;

  String get _summary {
    if (kReleaseMode) return '请稍后重试';
    final String text = details.exceptionAsString();
    return text.length > 200 ? '${text.substring(0, 200)}…' : text;
  }

  @override
  Widget build(BuildContext context) {
    return Container(
      color: const Color(0xFFF5F5F5),
      padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 32),
      child: Center(
        child: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.center,
          children: [
            const Icon(
              Icons.error_outline_rounded,
              size: 40,
              color: Color(0xFFCCCCCC),
            ),
            const SizedBox(height: 12),
            const Text(
              '页面出错了',
              style: TextStyle(
                fontSize: 15,
                fontWeight: FontWeight.w600,
                color: Color(0xFF666666),
              ),
            ),
            const SizedBox(height: 8),
            Text(
              _summary,
              maxLines: 4,
              overflow: TextOverflow.ellipsis,
              textAlign: TextAlign.center,
              style: const TextStyle(
                fontSize: 11,
                height: 1.5,
                color: Color(0xFFAAAAAA),
              ),
            ),
          ],
        ),
      ),
    );
  }
}
