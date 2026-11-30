import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';

import '../base/app_navigator.dart';
import '../widgets/mp_ui.dart';

/// 设置行的统一分流：进入独立页面或给出轻提示，保证每个入口都有反馈。
void _tapSetting(String title) {
  if (title == '账号资料') {
    AppNavigator.openPage(MpRoutes.profile);
    return;
  }
  if (title == '收货地址') {
    AppNavigator.toast('收货地址管理已接入，演示版本暂不支持编辑');
    return;
  }
  if (title == '通知设置') {
    AppNavigator.toast('通知设置已保存到本地');
    return;
  }
  if (title == '权限设置') {
    AppNavigator.openPermissionSettings();
    return;
  }
  if (title == '清除缓存资源') {
    _clearPatchCache();
    return;
  }
  if (title == '关于我们') {
    AppNavigator.openAbout();
    return;
  }
  if (title == '隐私政策') {
    AppNavigator.toast('隐私政策：我们仅在本地保存演示所需的最小数据');
    return;
  }
  if (title == '用户协议') {
    AppNavigator.toast('用户协议：本 App 仅用于 dynamic_flutter 演示');
  }
}

/// 字节数的可读体积：`0 B` / `326 KB` / `12.4 MB`。
String _formatBytes(int bytes) {
  if (bytes <= 0) return '0 B';
  if (bytes < 1024) return '$bytes B';
  if (bytes < 1024 * 1024) return '${(bytes / 1024).toStringAsFixed(0)} KB';
  return '${(bytes / (1024 * 1024)).toStringAsFixed(1)} MB';
}

/// 清除缓存资源（调试用）：真删本地补丁缓存 + 图片缓存。
///
/// 流程：先问出真实占用 → 二次确认 → 清除 → 轻提示。清完当前页面不受影响
/// （JS 已在内存里），重新进入页面才会重新下载最新补丁与资源。
Future<void> _clearPatchCache() async {
  final int bytes = await AppNavigator.patchCacheBytes();
  final int? pick = await AppNavigator.showOptionSheet(
    '当前补丁缓存 ${_formatBytes(bytes)}，清除后重新进入页面将重新下载最新补丁与资源',
    ['取消', '清除'],
  );
  if (pick != 1) return;
  await AppNavigator.clearPatchCache();
  await AppNavigator.toast('补丁缓存已清除，重新进入页面即可拉取最新资源');
}

/// 退出登录：弹层二次确认，确认后再给轻提示。
Future<void> _confirmLogout() async {
  final int? pick = await AppNavigator.showOptionSheet(
    '确定要退出当前账号吗？',
    ['取消', '退出登录'],
  );
  if (pick == 1) {
    await AppNavigator.toast('已退出登录');
  }
}

/// 设置页（`/settings`）：账号与安全 / 通用 / 关于 / 退出登录。
@PatchEntry()
class SettingsPage extends StatelessWidget {
  const SettingsPage({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: MpColors.bg,
      body: Column(
        children: [
          const MpSubHeader(title: '设置', background: Color(0xFFFFFFFF)),
          Expanded(
            child: ListView(
              padding: const EdgeInsets.only(bottom: 20),
              children: [
                const _SectionTitle(text: '账号与安全'),
                const MpSection(
                  padding: EdgeInsets.fromLTRB(14, 2, 14, 2),
                  child: Column(
                    children: [
                      _SettingRow(
                        emoji: '👤',
                        title: '账号资料',
                        subtitle: '昵称 / 头像 / 手机号',
                      ),
                      _SettingDivider(),
                      _SettingRow(
                        emoji: '📍',
                        title: '收货地址',
                        subtitle: '管理常用地址与配送偏好',
                      ),
                    ],
                  ),
                ),
                const _SectionTitle(text: '通用'),
                const MpSection(
                  padding: EdgeInsets.fromLTRB(14, 2, 14, 2),
                  child: Column(
                    children: [
                      _SettingRow(
                        emoji: '🔔',
                        title: '通知设置',
                        subtitle: '订单状态、优惠提醒',
                      ),
                      _SettingDivider(),
                      _SettingRow(
                        emoji: '🛡️',
                        title: '权限设置',
                        subtitle: '相机、位置、通知、麦克风',
                      ),
                      _SettingDivider(),
                      _SettingRow(
                        emoji: '🧹',
                        title: '清除缓存资源',
                        subtitle: '补丁包与页面资源，重新下载最新版',
                      ),
                    ],
                  ),
                ),
                const _SectionTitle(text: '关于'),
                const MpSection(
                  padding: EdgeInsets.fromLTRB(14, 2, 14, 2),
                  child: Column(
                    children: [
                      _SettingRow(
                        emoji: 'ℹ️',
                        title: '关于我们',
                        subtitle: '版本信息与产品介绍',
                      ),
                      _SettingDivider(),
                      _SettingRow(
                        emoji: '🔒',
                        title: '隐私政策',
                        subtitle: '了解我们如何保护你的信息',
                      ),
                      _SettingDivider(),
                      _SettingRow(
                        emoji: '📄',
                        title: '用户协议',
                        subtitle: '使用本 App 前请阅读',
                      ),
                    ],
                  ),
                ),
                MpSection(
                  padding: const EdgeInsets.symmetric(vertical: 2),
                  child: InkWell(
                    onTap: () => _confirmLogout(),
                    child: Container(
                      padding: const EdgeInsets.symmetric(vertical: 14),
                      alignment: Alignment.center,
                      child: const Text(
                        '退出登录',
                        style: TextStyle(
                          fontSize: 13.5,
                          fontWeight: FontWeight.w600,
                          color: MpColors.red,
                        ),
                      ),
                    ),
                  ),
                ),
                const Padding(
                  padding: EdgeInsets.fromLTRB(16, 14, 16, 0),
                  child: Text(
                    '演示版本：以上设置仅保存在本地，不会修改系统配置。',
                    style: TextStyle(fontSize: 10.5, color: Color(0xFF999999)),
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

class _SectionTitle extends StatelessWidget {
  const _SectionTitle({required this.text});

  final String text;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.fromLTRB(16, 14, 16, 2),
      child: Text(
        text,
        style: const TextStyle(
          fontSize: 12,
          fontWeight: FontWeight.w600,
          color: Color(0xFF8B8B8B),
        ),
      ),
    );
  }
}

class _SettingRow extends StatelessWidget {
  const _SettingRow({
    required this.emoji,
    required this.title,
    required this.subtitle,
  });

  final String emoji;
  final String title;
  final String subtitle;

  @override
  Widget build(BuildContext context) {
    return InkWell(
      onTap: () => _tapSetting(title),
      child: Padding(
        padding: const EdgeInsets.symmetric(vertical: 11),
        child: Row(
          children: [
            Container(
              width: 30,
              height: 30,
              decoration: BoxDecoration(
                color: const Color(0xFFF7F7F7),
                borderRadius: BorderRadius.circular(8),
              ),
              alignment: Alignment.center,
              child: Text(emoji, style: const TextStyle(fontSize: 16)),
            ),
            const SizedBox(width: 10),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    title,
                    style: const TextStyle(
                      fontSize: 13,
                      fontWeight: FontWeight.w600,
                      color: Color(0xFF222222),
                    ),
                  ),
                  const SizedBox(height: 2),
                  Text(
                    subtitle,
                    style: const TextStyle(
                      fontSize: 10.5,
                      color: Color(0xFF999999),
                    ),
                  ),
                ],
              ),
            ),
            const Icon(
              Icons.chevron_right,
              size: 16,
              color: Color(0xFFCCCCCC),
            ),
          ],
        ),
      ),
    );
  }
}

class _SettingDivider extends StatelessWidget {
  const _SettingDivider();

  @override
  Widget build(BuildContext context) {
    return Container(height: 0.5, color: const Color(0xFFF2F2F2));
  }
}
