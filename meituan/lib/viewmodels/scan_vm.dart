/// 扫码页 VM：扫码控制器 + 「是否已处理」标记。
///
/// 页面是纯原生的（不参与翻译）：识别到条码后由 View 关闭路由回传内容。
library;

import 'package:flutter/foundation.dart';
import 'package:mobile_scanner/mobile_scanner.dart';

class ScanVm extends ChangeNotifier {
  final MobileScannerController controller = MobileScannerController();

  bool _handled = false;

  /// 识别回调：第一次拿到有效内容时返回它（并标记已处理），之后返回 null。
  String? onDetect(BarcodeCapture capture) {
    if (_handled) return null;
    for (final barcode in capture.barcodes) {
      final value = barcode.rawValue;
      if (value != null && value.isNotEmpty) {
        _handled = true;
        return value;
      }
    }
    return null;
  }

  @override
  void dispose() {
    controller.dispose();
    super.dispose();
  }
}
