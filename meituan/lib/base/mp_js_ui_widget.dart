/// 美团 JS 页面的统一宿主入口（宿主侧，不参与翻译）。
///
/// 所有 JS 页面都通过本组件创建：补丁策略、更新确认、调试角标、加载态与
/// 首次加载失败态只在这里配置一次，各路由不再逐个传 `JsUiWidget` 的公共参数。
library;

import 'package:dynamic_flutter/dynamic_flutter.dart';
import 'package:flutter/material.dart';

import 'patch_config.dart';

class MpJsUiWidget extends JsUiWidget {
  MpJsUiWidget({
    super.key,
    required super.jsAsset,
    super.params = const {},
    super.showBuildTime = true,
  }) : super(
          patchPolicy: patchPolicy,
          confirmPatchUpdate: true,
          loadingBuilder: _buildLoading,
          errorBuilder: _buildError,
        );
}

/// 补丁 zip 从 GitHub Pages 下载，加载框中展示文件下载进度。
Widget _buildLoading(BuildContext context, JsUiLoadProgress progress) {
  final ThemeData theme = Theme.of(context);
  final int? percent = progress.percent;
  final int? received = progress.receivedBytes;
  final int? total = progress.totalBytes;

  final String title;
  if (progress.isDownloading) {
    title = percent == null ? '正在下载补丁包' : '正在下载补丁包 $percent%';
  } else {
    title = '正在加载页面资源';
  }

  String? downloaded;
  if (received != null && total != null) {
    downloaded = '${_formatBytes(received)} / ${_formatBytes(total)}';
  } else if (received != null && received > 0) {
    downloaded = _formatBytes(received);
  }

  return Material(
    color: Colors.white,
    child: Center(
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          CircularProgressIndicator(value: progress.fraction),
          const SizedBox(height: 16),
          Text(
            title,
            textAlign: TextAlign.center,
            style: theme.textTheme.bodyMedium?.copyWith(
              color: const Color(0xFF333333),
              fontWeight: FontWeight.w500,
            ),
          ),
          if (downloaded != null) ...[
            const SizedBox(height: 6),
            Text(
              downloaded,
              textAlign: TextAlign.center,
              style: theme.textTheme.bodySmall?.copyWith(
                color: const Color(0xFF999999),
              ),
            ),
          ],
          const SizedBox(height: 12),
          const Padding(
            padding: EdgeInsets.symmetric(horizontal: 24),
            child: Text(
              '请保证您的网络能正常访问 GitHub',
              textAlign: TextAlign.center,
              style: TextStyle(fontSize: 13, color: Color(0xFF666666)),
            ),
          ),
        ],
      ),
    ),
  );
}

String _formatBytes(int bytes) {
  if (bytes >= 1024 * 1024) {
    return '${(bytes / 1024 / 1024).toStringAsFixed(1)} MB';
  }
  if (bytes >= 1024) return '${(bytes / 1024).toStringAsFixed(1)} KB';
  return '$bytes B';
}

/// 首次加载失败：标明出错环节、错误类型，并给出重新加载入口。
Widget _buildError(
  BuildContext context,
  JsUiLoadError error,
  VoidCallback onRetry,
) {
  final ThemeData theme = Theme.of(context);
  final ColorScheme scheme = theme.colorScheme;
  return Material(
    color: theme.scaffoldBackgroundColor,
    child: Center(
      child: SingleChildScrollView(
        padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 32),
        child: ConstrainedBox(
          constraints: const BoxConstraints(maxWidth: 380),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              Icon(Icons.wifi_off_rounded, size: 56, color: scheme.error),
              const SizedBox(height: 16),
              Text(
                '页面加载失败',
                textAlign: TextAlign.center,
                style: theme.textTheme.titleMedium?.copyWith(
                  fontWeight: FontWeight.w600,
                ),
              ),
              const SizedBox(height: 20),
              _ErrorInfoRow(label: '出错环节', value: error.stage.label),
              const SizedBox(height: 8),
              _ErrorInfoRow(label: '错误类型', value: error.type),
              const SizedBox(height: 16),
              Container(
                padding: const EdgeInsets.all(12),
                decoration: BoxDecoration(
                  color: scheme.surfaceContainerHighest,
                  borderRadius: BorderRadius.circular(12),
                ),
                child: Text(
                  error.message,
                  maxLines: 6,
                  overflow: TextOverflow.ellipsis,
                  style: theme.textTheme.bodySmall?.copyWith(
                    color: scheme.onSurfaceVariant,
                    height: 1.5,
                  ),
                ),
              ),
              const SizedBox(height: 24),
              Center(
                child: FilledButton.tonalIcon(
                  onPressed: onRetry,
                  icon: const Icon(Icons.refresh_rounded, size: 18),
                  label: const Text('重新加载'),
                ),
              ),
            ],
          ),
        ),
      ),
    ),
  );
}

class _ErrorInfoRow extends StatelessWidget {
  const _ErrorInfoRow({required this.label, required this.value});

  final String label;
  final String value;

  @override
  Widget build(BuildContext context) {
    final ThemeData theme = Theme.of(context);
    return Row(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        SizedBox(
          width: 72,
          child: Text(
            label,
            style: theme.textTheme.bodySmall?.copyWith(
              color: theme.colorScheme.onSurfaceVariant,
            ),
          ),
        ),
        Expanded(
          child: Text(
            value,
            style: theme.textTheme.bodySmall?.copyWith(
              fontWeight: FontWeight.w600,
            ),
          ),
        ),
      ],
    );
  }
}
