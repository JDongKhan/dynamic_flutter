import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../viewmodels/message_detail_vm.dart';
import '../viewmodels/message_vm.dart';

/// 消息 tab：快捷卡片 + 消息列表 + 满意度问卷 + 通知引导条。
///
/// **MVVM**：页面数据由 [MessageVm] 提供，页面只是 View。
@PatchEntry()
class MessagePage extends StatelessWidget {
  const MessagePage({super.key});

  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider<MessageVm>(
      create: (_) => MessageVm(),
      child: const _MessageView(),
    );
  }
}

class _MessageView extends StatelessWidget {
  const _MessageView();

  @override
  Widget build(BuildContext context) {
    final vm = context.watch<MessageVm>();
    return Scaffold(
      backgroundColor: const Color(0xFFF5F5F5),
      body: Column(
        children: [
          const _MessageHeader(),
          Expanded(
            child: ListView(
              padding: const EdgeInsets.only(bottom: 10),
              children: [
                _MessageQuick(items: vm.quickCards),
                const Padding(
                  padding: EdgeInsets.fromLTRB(16, 14, 16, 6),
                  child: Text(
                    '2周前的消息',
                    style: TextStyle(fontSize: 12, color: Color(0xFF8A8A8A)),
                  ),
                ),
                _MessageList(rows: vm.recent),
                _SurveyCard(items: vm.scale),
                _MessageList2(rows: vm.earlier),
                const SizedBox(height: 8),
                const _NotifyBar(),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

class _MessageHeader extends StatelessWidget {
  const _MessageHeader();

  @override
  Widget build(BuildContext context) {
    return Container(
      color: const Color(0xFFFFFFFF),
      child: SafeArea(
        bottom: false,
        child: Padding(
          padding: const EdgeInsets.fromLTRB(16, 6, 16, 12),
          child: Row(
            crossAxisAlignment: CrossAxisAlignment.end,
            children: [
              const Text('消息', style: TextStyle(fontSize: 24, fontWeight: FontWeight.w700)),
              const Spacer(),
              _HeaderAction(icon: '🧹', label: '清除未读'),
              const SizedBox(width: 14),
              _HeaderAction(icon: '⚙️', label: '消息设置'),
            ],
          ),
        ),
      ),
    );
  }
}

class _HeaderAction extends StatelessWidget {
  const _HeaderAction({required this.icon, required this.label});

  final String icon;
  final String label;

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        Text(icon, style: const TextStyle(fontSize: 16)),
        const SizedBox(height: 2),
        Text(label, style: const TextStyle(fontSize: 9.5, color: Color(0xFF555555))),
      ],
    );
  }
}

class _MessageQuick extends StatelessWidget {
  const _MessageQuick({required this.items});

  final List<Map<String, dynamic>> items;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.fromLTRB(8, 8, 8, 0),
      child: Column(
        children: [
          Row(
            children: [
              Expanded(child: _QuickCard(data: items[0])),
              const SizedBox(width: 8),
              Expanded(child: _QuickCard(data: items[1])),
            ],
          ),
          const SizedBox(height: 8),
          _QuickCard(data: items[2]),
        ],
      ),
    );
  }
}

class _QuickCard extends StatelessWidget {
  const _QuickCard({required this.data});

  final Map<String, dynamic> data;

  @override
  Widget build(BuildContext context) {
    final Color color = Color(data['color']);
    final Color bg1 = Color(data['bg1']);
    final Color bg2 = Color(data['bg2']);
    final bool wide = data['wide'] == true;
    final String title = '${data['title']}';
    final String icon = '${data['icon']}';
    final String name = '${data['name']}';
    final String desc = '${data['desc']}';
    final String kind = title == '订单动态' ? 'order' : 'coupon';
    return InkWell(
      onTap: () => MessageDetailStore.vm.open(name, desc, '今天 09:12', kind),
      child: Container(
      padding: const EdgeInsets.all(10),
      decoration: BoxDecoration(
        gradient: LinearGradient(
          begin: Alignment.topLeft,
          end: Alignment.bottomRight,
          colors: [bg1, bg2],
        ),
        borderRadius: BorderRadius.circular(12),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Text(
                title,
                style: TextStyle(fontSize: 13, fontWeight: FontWeight.w700, color: color),
              ),
              const SizedBox(width: 2),
              Icon(Icons.chevron_right, size: 14, color: color),
            ],
          ),
          SizedBox(height: wide ? 6 : 8),
          Row(
            children: [
              Container(
                width: 34,
                height: 34,
                decoration: BoxDecoration(
                  color: const Color(0xFFFFFFFF),
                  borderRadius: BorderRadius.circular(9),
                ),
                alignment: Alignment.center,
                child: Text(icon, style: const TextStyle(fontSize: 18)),
              ),
              const SizedBox(width: 8),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      name,
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                      style: const TextStyle(fontSize: 12, fontWeight: FontWeight.w600),
                    ),
                    Text(
                      desc,
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                      style: const TextStyle(fontSize: 10, color: Color(0xFF8A8A8A)),
                    ),
                  ],
                ),
              ),
            ],
          ),
        ],
      ),
      ),
    );
  }
}

class _MessageList extends StatelessWidget {
  const _MessageList({required this.rows});

  final List<Map<String, dynamic>> rows;

  @override
  Widget build(BuildContext context) {
    return Container(
      color: const Color(0xFFFFFFFF),
      child: Column(
        children: [
          for (var i = 0; i < rows.length; i++) _MessageRow(data: rows[i]),
        ],
      ),
    );
  }
}

class _MessageList2 extends StatelessWidget {
  const _MessageList2({required this.rows});

  final List<Map<String, dynamic>> rows;

  @override
  Widget build(BuildContext context) {
    return Container(
      margin: const EdgeInsets.only(top: 8),
      color: const Color(0xFFFFFFFF),
      child: Column(
        children: [
          for (var i = 0; i < rows.length; i++) _MessageRow(data: rows[i]),
        ],
      ),
    );
  }
}

class _MessageRow extends StatelessWidget {
  const _MessageRow({required this.data});

  final Map<String, dynamic> data;

  @override
  Widget build(BuildContext context) {
    // 先取值再渲染：Map 读取只在局部变量初始化位置翻译成 `__idx`，
    // 直接写在构造实参 / 集合 if / 插值里会保留原始下标（Map 取不到值）。
    final bool orange = data['orange'] == true;
    final dynamic avatar = data['avatarBg'];
    final Color avatarBg = avatar == null ? const Color(0xFFF0F0F0) : Color(avatar);
    final dynamic image = data['image'];
    final String imageName = image == null ? '' : '$image';
    final dynamic emoji = data['emoji'];
    final String emojiText = '${emoji ?? '💬'}';
    final String title = '${data['title']}';
    final String desc = '${data['desc']}';
    final String date = '${data['date']}';
    final String kind = imageName == '' ? 'chat' : 'order';
    return InkWell(
      onTap: () => MessageDetailStore.vm.open(
        title,
        desc == '' ? '您的订单有新动态，点击查看详情。' : desc,
        date,
        kind,
      ),
      child: Container(
      padding: const EdgeInsets.fromLTRB(14, 12, 14, 12),
      decoration: const BoxDecoration(
        border: Border(bottom: BorderSide(color: Color(0xFFF2F2F2), width: 0.5)),
      ),
      child: Row(
        children: [
          if (imageName != '')
            ClipRRect(
              borderRadius: BorderRadius.circular(9),
              child: Image.asset(imageName, width: 46, height: 46, fit: BoxFit.cover),
            )
          else
            Container(
              width: 46,
              height: 46,
              decoration: BoxDecoration(
                color: avatarBg,
                borderRadius: BorderRadius.circular(9),
              ),
              alignment: Alignment.center,
              child: Text(
                emojiText,
                style: const TextStyle(fontSize: 20),
              ),
            ),
          const SizedBox(width: 10),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  title,
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w600),
                ),
                const SizedBox(height: 4),
                Text(
                  desc,
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: TextStyle(
                    fontSize: 12,
                    color: orange ? const Color(0xFFFF6B00) : const Color(0xFF999999),
                  ),
                ),
              ],
            ),
          ),
          const SizedBox(width: 8),
          Column(
            crossAxisAlignment: CrossAxisAlignment.end,
            children: [
              Text(
                date,
                style: const TextStyle(fontSize: 9.5, color: Color(0xFFB5B5B5)),
              ),
              const SizedBox(height: 8),
              Container(
                width: 6,
                height: 6,
                decoration: BoxDecoration(
                  color: const Color(0xFFC9C9C9),
                  borderRadius: BorderRadius.circular(3),
                ),
              ),
            ],
          ),
        ],
      ),
      ),
    );
  }
}

class _SurveyCard extends StatelessWidget {
  const _SurveyCard({required this.items});

  final List<Map<String, dynamic>> items;

  /// 五个档位等宽排列，档位之间留 6 的间距。
  List<Widget> _cells() {
    final List<Widget> out = [];
    for (var i = 0; i < items.length; i++) {
      if (i > 0) out.add(const SizedBox(width: 6));
      final Map<String, dynamic> cell351 = items[i];
      out.add(Expanded(child: _ScaleItem(data: cell351)));
    }
    return out;
  }

  @override
  Widget build(BuildContext context) {
    return Container(
      margin: const EdgeInsets.only(top: 8),
      color: const Color(0xFFFFFFFF),
      padding: const EdgeInsets.all(14),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const Text(
            '您觉得在本页面查找消息容易吗？',
            style: TextStyle(fontSize: 13.5, fontWeight: FontWeight.w600),
          ),
          const SizedBox(height: 10),
          Row(children: _cells()),
        ],
      ),
    );
  }
}

class _ScaleItem extends StatelessWidget {
  const _ScaleItem({required this.data});

  final Map<String, dynamic> data;

  @override
  Widget build(BuildContext context) {
    final String score = '${data['score']}';
    final String label = '${data['label']}';
    return Column(
      children: [
        Container(
          width: double.infinity,
          padding: const EdgeInsets.symmetric(vertical: 9),
          decoration: BoxDecoration(
            color: const Color(0xFFF7F7F7),
            borderRadius: BorderRadius.circular(6),
          ),
          alignment: Alignment.center,
          child: Text(score, style: const TextStyle(fontSize: 13)),
        ),
        const SizedBox(height: 4),
        Text(
          label,
          style: const TextStyle(fontSize: 8.5, color: Color(0xFF999999)),
        ),
      ],
    );
  }
}

class _NotifyBar extends StatelessWidget {
  const _NotifyBar();

  @override
  Widget build(BuildContext context) {
    return Container(
      margin: const EdgeInsets.fromLTRB(12, 0, 12, 6),
      padding: const EdgeInsets.fromLTRB(14, 10, 10, 10),
      decoration: BoxDecoration(
        color: const Color(0xEF1C1C1C),
        borderRadius: BorderRadius.circular(10),
      ),
      child: Row(
        children: [
          const Expanded(
            child: Text(
              '开启通知，获取外卖订单进度',
              style: TextStyle(fontSize: 11.5, color: Color(0xFFFFFFFF)),
            ),
          ),
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 5),
            decoration: BoxDecoration(
              color: const Color(0xFFFFD400),
              borderRadius: BorderRadius.circular(13),
            ),
            child: const Text(
              '去开启',
              style: TextStyle(fontSize: 11, fontWeight: FontWeight.w700, color: Color(0xFF3A2B00)),
            ),
          ),
          const SizedBox(width: 6),
          const Text('✕', style: TextStyle(fontSize: 13, color: Color(0xFF9A9A9A))),
        ],
      ),
    );
  }
}
