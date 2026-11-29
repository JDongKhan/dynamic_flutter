import 'package:flutter/material.dart';
import 'package:flutter/services.dart';

/// 页面构建出错时的兜底占位。
///
/// Flutter 默认的 `ErrorWidget` 是深红底 + 红字的大块错误信息，出现在业务页面里
/// 既刺眼又容易让人误以为业务样式出了问题。这里换成与 App 一致的浅色占位。
///
/// 展示策略：**release 也显示异常摘要**（原先只在 debug 显示，真机上出问题无从
/// 定位）。摘要 = 异常信息 + 出错 widget 上下文 + 首个栈帧，最多 400 字；
/// 长按可复制完整异常与堆栈，方便贴回来排查。
class MpErrorView extends StatefulWidget {
  const MpErrorView({super.key, required this.details});

  final FlutterErrorDetails details;

  @override
  State<MpErrorView> createState() => _MpErrorViewState();
}

class _MpErrorViewState extends State<MpErrorView> {
  bool _copied = false;

  /// 异常摘要：异常文本 + 出错 widget 上下文 + 首个栈帧（便于定位到具体页面）。
  String get _summary {
    final buffer = StringBuffer(widget.details.exceptionAsString().trim());
    final context = widget.details.context;
    if (context != null) {
      final text = context.toString().trim();
      if (text.isNotEmpty) buffer.write('\n$text');
    }
    final frame = widget.details.stack
        ?.toString()
        .split('\n')
        .firstWhere(
          (line) => line.trimLeft().startsWith('#0'),
          orElse: () => '',
        );
    if (frame != null && frame.trim().isNotEmpty) {
      buffer.write('\n${frame.trim()}');
    }
    final text = buffer.toString();
    return text.length > 400 ? '${text.substring(0, 400)}…' : text;
  }

  Future<void> _copy() async {
    final text = '${widget.details.exceptionAsString()}\n'
        '${widget.details.stack ?? ''}';
    await Clipboard.setData(ClipboardData(text: text));
    if (!mounted) return;
    setState(() => _copied = true);
  }

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      behavior: HitTestBehavior.opaque,
      onLongPress: _copy,
      child: Container(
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
                maxLines: 10,
                overflow: TextOverflow.ellipsis,
                textAlign: TextAlign.center,
                style: const TextStyle(
                  fontSize: 11,
                  height: 1.5,
                  color: Color(0xFFAAAAAA),
                ),
              ),
              const SizedBox(height: 8),
              Text(
                _copied ? '已复制错误详情' : '长按复制错误详情',
                style: const TextStyle(
                  fontSize: 10,
                  color: Color(0xFFCCCCCC),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
