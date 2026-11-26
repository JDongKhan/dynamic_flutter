import 'package:flutter/material.dart';
import 'package:mobile_scanner/mobile_scanner.dart';
import 'package:provider/provider.dart';

import '../viewmodels/scan_vm.dart';

/// 原生扫码页（**不参与翻译**）：识别到条码后把内容回传给打开它的路由。
///
/// **MVVM**：控制器与识别状态在 [ScanVm]，页面只是 View。
class ScanPage extends StatelessWidget {
  const ScanPage({super.key});

  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider<ScanVm>(
      create: (_) => ScanVm(),
      child: const _ScanView(),
    );
  }
}

class _ScanView extends StatelessWidget {
  const _ScanView();

  @override
  Widget build(BuildContext context) {
    final vm = context.watch<ScanVm>();
    return Scaffold(
      backgroundColor: Colors.black,
      appBar: AppBar(
        title: const Text('扫一扫'),
        backgroundColor: Colors.black,
        foregroundColor: Colors.white,
      ),
      body: MobileScanner(
        controller: vm.controller,
        onDetect: (capture) {
          final value = vm.onDetect(capture);
          if (value == null) return;
          Navigator.of(context).pop(value);
        },
      ),
    );
  }
}
