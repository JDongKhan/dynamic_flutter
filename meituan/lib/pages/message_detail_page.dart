import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../base/app_navigator.dart';
import '../viewmodels/message_detail_vm.dart';
import '../widgets/mp_ui.dart';

/// 消息详情页（`/message/detail`）：商家会话 / 通知详情，底部可直接回消息。
///
/// 消息 tab 的快捷卡片与列表项点进来前先 `MessageDetailStore.vm.select(...)`。
@PatchEntry()
class MessageDetailPage extends StatelessWidget {
  const MessageDetailPage({super.key});

  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider<MessageDetailVm>.value(
      value: MessageDetailStore.vm,
      child: const _DetailView(),
    );
  }
}

class _DetailView extends StatelessWidget {
  const _DetailView();

  @override
  Widget build(BuildContext context) {
    final vm = context.watch<MessageDetailVm>();
    return Scaffold(
      backgroundColor: MpColors.bg,
      body: Column(
        children: [
          MpSubHeader(
            title: '消息详情',
            background: const Color(0xFFFFFFFF),
            trailing: InkWell(
              onTap: () => AppNavigator.toast('已设为免打扰'),
              child: const Padding(
                padding: EdgeInsets.symmetric(horizontal: 6, vertical: 4),
                child: Text('免打扰', style: TextStyle(fontSize: 11, color: Color(0xFF666666))),
              ),
            ),
          ),
          Container(
            color: const Color(0xFFFFFFFF),
            padding: const EdgeInsets.fromLTRB(14, 10, 14, 10),
            child: Row(
              children: [
                Container(
                  width: 40,
                  height: 40,
                  decoration: BoxDecoration(
                    color: const Color(0xFFFFF3D6),
                    borderRadius: BorderRadius.circular(20),
                  ),
                  alignment: Alignment.center,
                  child: const Text('🏪', style: TextStyle(fontSize: 18)),
                ),
                const SizedBox(width: 10),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        vm.title,
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                        style: const TextStyle(fontSize: 13.5, fontWeight: FontWeight.w700),
                      ),
                      const SizedBox(height: 3),
                      Text(
                        vm.date,
                        style: const TextStyle(fontSize: 10.5, color: Color(0xFF999999)),
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),
          Expanded(
            child: ListView(
              padding: const EdgeInsets.fromLTRB(10, 12, 10, 10),
              children: [
                for (var i = 0; i < vm.left.length; i++) _bubbleLeft(vm.left[i]),
                for (var i = 0; i < vm.right.length; i++) _bubbleRight(vm.right[i]),
                if (vm.kind == 'order')
                  Padding(
                    padding: const EdgeInsets.only(top: 10),
                    child: InkWell(
                      onTap: () => AppNavigator.openPage('/orders'),
                      child: Container(
                        padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
                        decoration: BoxDecoration(
                          color: const Color(0xFFFFFFFF),
                          borderRadius: BorderRadius.circular(8),
                          border: Border.all(color: const Color(0xFFEEEEEE), width: 0.6),
                        ),
                        child: const Row(
                          mainAxisSize: MainAxisSize.min,
                          children: [
                            Text('查看订单', style: TextStyle(fontSize: 12, color: Color(0xFF333333))),
                            Icon(Icons.chevron_right, size: 14, color: Color(0xFF999999)),
                          ],
                        ),
                      ),
                    ),
                  ),
              ],
            ),
          ),
          _ReplyBar(vm: vm),
        ],
      ),
    );
  }

  Widget _bubbleLeft(String text) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 10, right: 50),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Container(
            width: 30,
            height: 30,
            decoration: BoxDecoration(
              color: const Color(0xFFFFF3D6),
              borderRadius: BorderRadius.circular(15),
            ),
            alignment: Alignment.center,
            child: const Text('🏪', style: TextStyle(fontSize: 14)),
          ),
          const SizedBox(width: 7),
          Flexible(
            child: Container(
              padding: const EdgeInsets.fromLTRB(10, 8, 10, 8),
              decoration: BoxDecoration(
                color: const Color(0xFFFFFFFF),
                borderRadius: BorderRadius.circular(9),
              ),
              child: Text(
                text,
                style: const TextStyle(fontSize: 12, height: 1.55, color: Color(0xFF333333)),
              ),
            ),
          ),
        ],
      ),
    );
  }

  Widget _bubbleRight(String text) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 10, left: 50),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.end,
        children: [
          Flexible(
            child: Container(
              padding: const EdgeInsets.fromLTRB(10, 8, 10, 8),
              decoration: BoxDecoration(
                color: const Color(0xFFFFF3C9),
                borderRadius: BorderRadius.circular(9),
              ),
              child: Text(
                text,
                style: const TextStyle(fontSize: 12, height: 1.55, color: Color(0xFF4A3700)),
              ),
            ),
          ),
        ],
      ),
    );
  }
}

class _ReplyBar extends StatelessWidget {
  const _ReplyBar({required this.vm});

  final MessageDetailVm vm;

  @override
  Widget build(BuildContext context) {
    return Container(
      color: const Color(0xFFFFFFFF),
      padding: const EdgeInsets.fromLTRB(10, 7, 10, 7),
      child: SafeArea(
        top: false,
        child: Row(
          children: [
            Expanded(
              child: Container(
                padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 9),
                decoration: BoxDecoration(
                  color: const Color(0xFFF5F5F5),
                  borderRadius: BorderRadius.circular(18),
                ),
                child: const Text(
                  '回复商家…',
                  style: TextStyle(fontSize: 12, color: Color(0xFFAAAAAA)),
                ),
              ),
            ),
            const SizedBox(width: 8),
            InkWell(
              onTap: () => vm.send('请问我的订单什么时候送到？'),
              child: Container(
                padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 9),
                decoration: BoxDecoration(
                  color: MpColors.yellow,
                  borderRadius: BorderRadius.circular(18),
                ),
                child: const Text(
                  '发送',
                  style: TextStyle(fontSize: 12, fontWeight: FontWeight.w700, color: Color(0xFF3D2F00)),
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }
}
