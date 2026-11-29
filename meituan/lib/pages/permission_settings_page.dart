import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../viewmodels/permission_settings_vm.dart';
import '../widgets/mp_ui.dart';

/// 权限设置页（`/settings/permissions`）：本地开关，不接系统权限。
@PatchEntry()
class PermissionSettingsPage extends StatelessWidget {
  const PermissionSettingsPage({super.key});

  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider<PermissionSettingsVm>(
      create: (_) => PermissionSettingsVm(),
      child: const _PermissionSettingsView(),
    );
  }
}

class _PermissionSettingsView extends StatelessWidget {
  const _PermissionSettingsView();

  List<Widget> _rows(PermissionSettingsVm vm) {
    final List<Widget> out = [];
    for (var i = 0; i < vm.items.length; i++) {
      if (i > 0) out.add(const _PermissionDivider());
      final Map<String, dynamic> item = vm.items[i];
      out.add(_row(item, i, vm));
    }
    return out;
  }

  Widget _row(Map<String, dynamic> item, int index, PermissionSettingsVm vm) {
    final String emoji = '${item['emoji']}';
    final String title = '${item['title']}';
    final String desc = '${item['desc']}';
    final bool enabled = item['enabled'] == true;
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 8),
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
                  desc,
                  style: const TextStyle(
                    fontSize: 10.5,
                    color: Color(0xFF999999),
                  ),
                ),
              ],
            ),
          ),
          Switch(
            value: enabled,
            activeTrackColor: MpColors.yellow,
            onChanged: (_) => vm.toggle(index),
          ),
        ],
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final vm = context.watch<PermissionSettingsVm>();
    return Scaffold(
      backgroundColor: MpColors.bg,
      body: Column(
        children: [
          const MpSubHeader(title: '权限设置', background: Color(0xFFFFFFFF)),
          Expanded(
            child: ListView(
              padding: const EdgeInsets.only(bottom: 20),
              children: [
                MpSection(
                  padding: const EdgeInsets.fromLTRB(14, 2, 14, 2),
                  child: Column(children: _rows(vm)),
                ),
                const Padding(
                  padding: EdgeInsets.fromLTRB(16, 14, 16, 0),
                  child: Text(
                    '演示版本：开关仅保存在本地，不会申请或修改系统权限。',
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

class _PermissionDivider extends StatelessWidget {
  const _PermissionDivider();

  @override
  Widget build(BuildContext context) {
    return Container(height: 0.5, color: const Color(0xFFF2F2F2));
  }
}
