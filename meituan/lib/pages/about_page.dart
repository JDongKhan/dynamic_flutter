import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../viewmodels/about_vm.dart';
import '../widgets/mp_ui.dart';

/// 关于我们（`/settings/about`）：App 名称 / 图标 / 版本号 / 简介。
@PatchEntry()
class AboutPage extends StatelessWidget {
  const AboutPage({super.key});

  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider<AboutVm>(
      create: (_) => AboutVm()..load(),
      child: const _AboutView(),
    );
  }
}

class _AboutView extends StatelessWidget {
  const _AboutView();

  @override
  Widget build(BuildContext context) {
    final vm = context.watch<AboutVm>();
    return Scaffold(
      backgroundColor: MpColors.bg,
      body: Column(
        children: [
          const MpSubHeader(title: '关于我们', background: Color(0xFFFFFFFF)),
          Expanded(
            child: ListView(
              padding: const EdgeInsets.fromLTRB(12, 16, 12, 20),
              children: [
                MpSection(
                  padding: const EdgeInsets.fromLTRB(16, 26, 16, 26),
                  child: Column(
                    children: [
                      Container(
                        width: 84,
                        height: 84,
                        decoration: const BoxDecoration(
                          color: MpColors.yellow,
                          shape: BoxShape.circle,
                        ),
                        alignment: Alignment.center,
                        child: const Text('🦘', style: TextStyle(fontSize: 44)),
                      ),
                      const SizedBox(height: 14),
                      const Text(
                        '乐享生活',
                        style: TextStyle(
                          fontSize: 20,
                          fontWeight: FontWeight.w800,
                          color: Color(0xFF222222),
                        ),
                      ),
                      const SizedBox(height: 8),
                      Text(
                        '版本 ${vm.version}',
                        style: const TextStyle(
                          fontSize: 12.5,
                          color: Color(0xFF8B8B8B),
                        ),
                      ),
                      if (vm.failed)
                        const Padding(
                          padding: EdgeInsets.only(top: 4),
                          child: Text(
                            '版本信息获取失败，已显示为「未知」',
                            style: TextStyle(
                              fontSize: 10.5,
                              color: MpColors.red,
                            ),
                          ),
                        ),
                      const SizedBox(height: 14),
                      const Text(
                        '美团风格的高保真演示 App：原生页面与 JS 热更页面混合渲染。',
                        textAlign: TextAlign.center,
                        style: TextStyle(
                          fontSize: 11.5,
                          height: 1.6,
                          color: Color(0xFF888888),
                        ),
                      ),
                    ],
                  ),
                ),
                const SizedBox(height: 12),
                const Text(
                  '© 2026 乐享生活 · dynamic_flutter 演示工程',
                  textAlign: TextAlign.center,
                  style: TextStyle(fontSize: 10, color: Color(0xFFAAAAAA)),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}
