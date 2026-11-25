import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';

import '../base/app_navigator.dart';
import '../widgets/mp_tab_bar.dart';

/// 消息 tab：快捷卡片 + 消息列表 + 满意度问卷 + 通知引导条。
@PatchEntry()
class MessagePage extends StatelessWidget {
  const MessagePage({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFFF5F5F5),
      body: Column(
        children: [
          const _MessageHeader(),
          Expanded(
            child: ListView(
              padding: const EdgeInsets.only(bottom: 10),
              children: const [
                _MessageQuick(),
                Padding(
                  padding: EdgeInsets.fromLTRB(16, 14, 16, 6),
                  child: Text(
                    '2周前的消息',
                    style: TextStyle(fontSize: 12, color: Color(0xFF8A8A8A)),
                  ),
                ),
                _MessageList(),
                _SurveyCard(),
                _MessageList2(),
                SizedBox(height: 8),
                _NotifyBar(),
              ],
            ),
          ),
          const MpTabBar(active: MpRoutes.message),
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
  const _MessageQuick();

  @override
  Widget build(BuildContext context) {
    return const Padding(
      padding: EdgeInsets.fromLTRB(8, 8, 8, 0),
      child: Column(
        children: [
          Row(
            children: [
              Expanded(
                child: _QuickCard(
                  title: '订单动态',
                  color: Color(0xFF2F7BFF),
                  bg1: Color(0xFFEEF4FF),
                  bg2: Color(0xFFE3EDFF),
                  icon: '⚡',
                  name: '美团闪购',
                  desc: '商品已送达',
                ),
              ),
              SizedBox(width: 8),
              Expanded(
                child: _QuickCard(
                  title: '服务提醒',
                  color: Color(0xFFFF4D6D),
                  bg1: Color(0xFFFFF0F3),
                  bg2: Color(0xFFFFE7EC),
                  icon: '💳',
                  name: '美团钱包',
                  desc: '您月付11月账单…',
                ),
              ),
            ],
          ),
          SizedBox(height: 8),
          _QuickCard(
            title: '粉丝福利',
            color: Color(0xFFE09A00),
            bg1: Color(0xFFFFF8E3),
            bg2: Color(0xFFFFF2CC),
            icon: '🎁',
            name: '曼玲粥（墨香路…',
            desc: '您收到一张满35…',
            wide: true,
          ),
        ],
      ),
    );
  }
}

class _QuickCard extends StatelessWidget {
  const _QuickCard({
    required this.title,
    required this.color,
    required this.bg1,
    required this.bg2,
    required this.icon,
    required this.name,
    required this.desc,
    this.wide = false,
  });

  final String title;
  final Color color;
  final Color bg1;
  final Color bg2;
  final String icon;
  final String name;
  final String desc;
  final bool wide;

  @override
  Widget build(BuildContext context) {
    return Container(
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
              Text(title, style: TextStyle(fontSize: 13, fontWeight: FontWeight.w700, color: color)),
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
    );
  }
}

class _MessageList extends StatelessWidget {
  const _MessageList();

  @override
  Widget build(BuildContext context) {
    return Container(
      color: const Color(0xFFFFFFFF),
      child: Column(
        children: const [
          _MessageRow(
            image: 'assets/food_table.jpg',
            title: '李真彪盆盆水煮鱼(月苑店)',
            desc: '[优惠券] 您收到一张满25减2的李真彪…',
            date: '26/11/10',
          ),
          _MessageRow(
            image: 'assets/buffet.jpg',
            title: '锅圈食汇火锅烧烤超市(板仓…',
            desc: '[邀您点评] 订单已送达，来评价一下吧～',
            date: '26/11/08',
          ),
        ],
      ),
    );
  }
}

class _MessageList2 extends StatelessWidget {
  const _MessageList2();

  @override
  Widget build(BuildContext context) {
    return Container(
      margin: const EdgeInsets.only(top: 8),
      color: const Color(0xFFFFFFFF),
      child: Column(
        children: const [
          _MessageRow(
            emoji: '💬',
            avatarBg: Color(0xFFDDF7E3),
            title: '已结束聊天',
            desc: '您的订单已送达，如有配送问题，可先联…',
            date: '26/11/08',
          ),
          _MessageRow(
            emoji: '🏪',
            avatarBg: Color(0xFFFFE2CE),
            title: '美团官方补贴店',
            desc: '[请您核对订单信息]',
            date: '26/10/08',
            orange: true,
          ),
          _MessageRow(
            emoji: '🛒',
            avatarBg: Color(0xFFE3F3E6),
            title: '邻里生活万人药房旗舰店(快…',
            desc: '[请您核对订单信息]',
            date: '26/10/02',
          ),
        ],
      ),
    );
  }
}

class _MessageRow extends StatelessWidget {
  const _MessageRow({
    this.image,
    this.emoji,
    this.avatarBg,
    required this.title,
    required this.desc,
    required this.date,
    this.orange = false,
  });

  final String? image;
  final String? emoji;
  final Color? avatarBg;
  final String title;
  final String desc;
  final String date;
  final bool orange;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.fromLTRB(14, 12, 14, 12),
      decoration: const BoxDecoration(
        border: Border(bottom: BorderSide(color: Color(0xFFF2F2F2), width: 0.5)),
      ),
      child: Row(
        children: [
          if (image != null)
            ClipRRect(
              borderRadius: BorderRadius.circular(9),
              child: Image.asset(image!, width: 46, height: 46, fit: BoxFit.cover),
            )
          else
            Container(
              width: 46,
              height: 46,
              decoration: BoxDecoration(
                color: avatarBg ?? const Color(0xFFF0F0F0),
                borderRadius: BorderRadius.circular(9),
              ),
              alignment: Alignment.center,
              child: Text(emoji ?? '💬', style: const TextStyle(fontSize: 20)),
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
              Text(date, style: const TextStyle(fontSize: 9.5, color: Color(0xFFB5B5B5))),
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
    );
  }
}

class _SurveyCard extends StatelessWidget {
  const _SurveyCard();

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
          Row(
            children: const [
              Expanded(child: _ScaleItem(score: '1', label: '非常困难')),
              SizedBox(width: 6),
              Expanded(child: _ScaleItem(score: '2', label: '比较困难')),
              SizedBox(width: 6),
              Expanded(child: _ScaleItem(score: '3', label: '一般')),
              SizedBox(width: 6),
              Expanded(child: _ScaleItem(score: '4', label: '比较容易')),
              SizedBox(width: 6),
              Expanded(child: _ScaleItem(score: '5', label: '非常容易')),
            ],
          ),
        ],
      ),
    );
  }
}

class _ScaleItem extends StatelessWidget {
  const _ScaleItem({required this.score, required this.label});

  final String score;
  final String label;

  @override
  Widget build(BuildContext context) {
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
