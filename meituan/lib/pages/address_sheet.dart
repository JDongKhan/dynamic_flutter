import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../base/app_navigator.dart';
import '../viewmodels/address_sheet_vm.dart';

/// 收货地址选择弹层（**JS 版本**）。
///
/// 由宿主用 `DialogRoute` 打开，内容完全由 JS 渲染；点选 / 取消都通过
/// `AppNavigator.closeAddressSheet(...)` 把结果回传给打开它的路由。
///
/// **MVVM**：地址与选中项由 [AddressSheetVm] 持有，页面只是 View。
@PatchEntry()
class AddressSheet extends StatelessWidget {
  const AddressSheet({super.key, required this.addresses, this.selected = 0});

  final dynamic addresses;
  final int selected;

  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider<AddressSheetVm>(
      create: (_) => AddressSheetVm(addresses: addresses, selected: selected),
      child: const _AddressSheetView(),
    );
  }
}

class _AddressSheetView extends StatelessWidget {
  const _AddressSheetView();

  @override
  Widget build(BuildContext context) {
    final vm = context.watch<AddressSheetVm>();
    final addresses = vm.addresses;
    return Container(
      decoration: const BoxDecoration(
        color: Color(0xFFFFFFFF),
        borderRadius: BorderRadius.vertical(top: Radius.circular(16)),
      ),
      child: SafeArea(
        top: false,
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            Padding(
              padding: const EdgeInsets.fromLTRB(16, 14, 12, 6),
              child: Row(
                children: [
                  const Expanded(
                    child: Text(
                      '选择收货地址',
                      style: TextStyle(fontSize: 14, fontWeight: FontWeight.w700),
                    ),
                  ),
                  InkWell(
                    onTap: () => AppNavigator.closeAddressSheet(-1),
                    child: const Icon(
                      Icons.close_rounded,
                      size: 18,
                      color: Color(0xFF999999),
                    ),
                  ),
                ],
              ),
            ),
            for (var i = 0; i < addresses.length; i++)
              InkWell(
                onTap: () => vm.pick(i),
                child: Container(
                  padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 13),
                  decoration: const BoxDecoration(
                    border: Border(
                      top: BorderSide(color: Color(0xFFF2F2F2), width: 0.5),
                    ),
                  ),
                  child: Row(
                    children: [
                      Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text(
                              '${addresses[i]['name']}',
                              style: const TextStyle(
                                fontSize: 13,
                                fontWeight: FontWeight.w600,
                              ),
                            ),
                            const SizedBox(height: 3),
                            Text(
                              '${addresses[i]['detail']}',
                              style: const TextStyle(
                                fontSize: 11,
                                color: Color(0xFF999999),
                              ),
                            ),
                          ],
                        ),
                      ),
                      if (i == vm.selectedIndex)
                        const Icon(Icons.check_rounded, size: 18, color: Color(0xFFFFB300))
                      else
                        const SizedBox(width: 18),
                    ],
                  ),
                ),
              ),
            const SizedBox(height: 8),
          ],
        ),
      ),
    );
  }
}
