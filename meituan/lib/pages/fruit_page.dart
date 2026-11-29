import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';

import '../base/app_navigator.dart';
import '../viewmodels/goods_vm.dart';
import '../widgets/mp_ui.dart';

/// 果园里可领的一份水果。
class _FruitItem {
  const _FruitItem(this.title, this.image, this.desc);

  final String title;
  final String image;
  final String desc;
}

/// 每日任务（做任务换水滴）。
class _FruitTask {
  const _FruitTask(
    this.emoji,
    this.title,
    this.reward,
    this.route,
    this.action,
  );

  final String emoji;
  final String title;
  final String reward;
  final String route;
  final String action;
}

/// 免费水果（`/fruit`）：首页宫格「免费水果」的落地页。
///
/// 果园进度 + 每日任务（换水滴）+ 0 元领水果，点水果进商品详情。
@PatchEntry()
class FruitPage extends StatefulWidget {
  const FruitPage({super.key});

  @override
  State<FruitPage> createState() => _FruitPageState();
}

class _FruitPageState extends State<FruitPage> {
  /// 今日可领份数 / 已领份数 / 水滴余额 / 已浇次数。
  static const int _dailyQuota = 3;
  int _claimed = 1;
  int _drops = 24;
  int _watered = 0;

  static const List<_FruitTask> _tasks = <_FruitTask>[
    _FruitTask('👀', '浏览闪购商品 30 秒', '+1 滴', '/flash', '去逛逛'),
    _FruitTask('🎟️', '看一个团购套餐', '+2 滴', '/tuangou', '去看看'),
    _FruitTask('🐘', '逛小象超市加购 1 件', '+3 滴', '/market', '去逛超市'),
    _FruitTask('🎁', '领取今日签到福利', '+5 滴', '/coupon', '去签到'),
  ];

  static const List<_FruitItem> _fruits = <_FruitItem>[
    _FruitItem('智利车厘子 500g（JJ 级）', 'assets/cherries.jpg', '空运直达 · 坏果包赔'),
    _FruitItem('阳光玫瑰葡萄 1 斤', 'assets/grapes.jpg', '树上熟 · 顺丰冷链次日达'),
    _FruitItem('麒麟西瓜 1 只（约 8 斤）', 'assets/watermelon.jpg', '现摘现发 · 甜度 13°+'),
    _FruitItem('赣南脐橙 5 斤', 'assets/mandarins.jpg', '下单即返 10 元券 · 果园直发'),
  ];

  void _water() {
    if (_drops <= 0) {
      AppNavigator.toast('水滴不够啦，先去做任务攒水滴');
      return;
    }
    setState(() {
      _drops = _drops - 1;
      _watered = _watered + 1;
    });
  }

  void _claim() {
    if (_claimed >= _dailyQuota) {
      AppNavigator.toast('今天的 3 份水果已经领完，明天再来');
      return;
    }
    setState(() => _claimed = _claimed + 1);
    AppNavigator.toast('领取成功，已放进「我的果园」');
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: MpColors.bg,
      body: Column(
        children: [
          _header(),
          Expanded(
            child: ListView(
              padding: const EdgeInsets.fromLTRB(8, 8, 8, 24),
              children: [
                _orchardCard(),
                _taskCard(),
                const Padding(
                  padding: EdgeInsets.fromLTRB(4, 16, 4, 8),
                  child: Text(
                    '0 元领水果',
                    style: TextStyle(
                      fontSize: 15,
                      fontWeight: FontWeight.w800,
                      color: MpColors.ink,
                    ),
                  ),
                ),
                for (var i = 0; i < _fruits.length; i++) _fruitRow(_fruits[i]),
                _ruleCard(),
              ],
            ),
          ),
        ],
      ),
    );
  }

  Widget _header() {
    return Container(
      decoration: const BoxDecoration(
        gradient: LinearGradient(
          begin: Alignment.topCenter,
          end: Alignment.bottomCenter,
          colors: [Color(0xFF17C27C), Color(0xFF0FA968), Color(0xFF0B8F56)],
        ),
      ),
      child: SafeArea(
        bottom: false,
        child: Padding(
          padding: const EdgeInsets.fromLTRB(8, 6, 12, 14),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                children: [
                  InkWell(
                    onTap: () => AppNavigator.back(),
                    child: const Padding(
                      padding: EdgeInsets.all(4),
                      child: Icon(
                        Icons.arrow_back_ios_new_rounded,
                        size: 20,
                        color: Colors.white,
                      ),
                    ),
                  ),
                  const SizedBox(width: 2),
                  const Text(
                    '免费水果',
                    style: TextStyle(
                      fontSize: 20,
                      fontWeight: FontWeight.w800,
                      color: Colors.white,
                    ),
                  ),
                  const Spacer(),
                ],
              ),
              const SizedBox(height: 10),
              const Text(
                '每天浇水种树，水果 0 元带回家',
                style: TextStyle(fontSize: 13, color: Color(0xE6FFFFFF)),
              ),
            ],
          ),
        ),
      ),
    );
  }

  Widget _orchardCard() {
    final double progress = _claimed / _dailyQuota;
    return MpSection(
      margin: const EdgeInsets.fromLTRB(0, 0, 0, 0),
      padding: const EdgeInsets.fromLTRB(14, 14, 14, 16),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              const Text('🍎', style: TextStyle(fontSize: 26)),
              const SizedBox(width: 8),
              const Text(
                '我的果园',
                style: TextStyle(
                  fontSize: 16,
                  fontWeight: FontWeight.w800,
                  color: MpColors.ink,
                ),
              ),
              const Spacer(),
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
                decoration: BoxDecoration(
                  color: const Color(0xFFEAF9F0),
                  borderRadius: BorderRadius.circular(12),
                ),
                child: Text(
                  '💧 $_drops 滴',
                  style: const TextStyle(
                    fontSize: 12,
                    fontWeight: FontWeight.w700,
                    color: Color(0xFF0B9A58),
                  ),
                ),
              ),
            ],
          ),
          const SizedBox(height: 14),
          ClipRRect(
            borderRadius: BorderRadius.circular(6),
            child: Container(
              height: 10,
              color: const Color(0xFFEFEFEF),
              alignment: Alignment.centerLeft,
              child: FractionallySizedBox(
                widthFactor: progress,
                child: Container(
                  decoration: const BoxDecoration(
                    gradient: LinearGradient(
                      colors: [Color(0xFF17C27C), Color(0xFF0FA968)],
                    ),
                  ),
                ),
              ),
            ),
          ),
          const SizedBox(height: 8),
          Row(
            children: [
              Text(
                '今日已领 $_claimed/$_dailyQuota 份 · 已浇水 $_watered 次',
                style: const TextStyle(fontSize: 12, color: MpColors.sub),
              ),
              const Spacer(),
              Text(
                '${(progress * 100).toInt()}%',
                style: const TextStyle(
                  fontSize: 12,
                  fontWeight: FontWeight.w700,
                  color: Color(0xFF0B9A58),
                ),
              ),
            ],
          ),
          const SizedBox(height: 14),
          Row(
            children: [
              Expanded(
                child: InkWell(
                  onTap: _water,
                  borderRadius: BorderRadius.circular(20),
                  child: Container(
                    height: 40,
                    decoration: BoxDecoration(
                      color: const Color(0xFFEAF9F0),
                      borderRadius: BorderRadius.circular(20),
                    ),
                    alignment: Alignment.center,
                    child: const Text(
                      '💧 浇水一次',
                      style: TextStyle(
                        fontSize: 14,
                        fontWeight: FontWeight.w700,
                        color: Color(0xFF0B9A58),
                      ),
                    ),
                  ),
                ),
              ),
              const SizedBox(width: 10),
              Expanded(
                child: InkWell(
                  onTap: _claim,
                  borderRadius: BorderRadius.circular(20),
                  child: Container(
                    height: 40,
                    decoration: BoxDecoration(
                      color: MpColors.yellow,
                      borderRadius: BorderRadius.circular(20),
                    ),
                    alignment: Alignment.center,
                    child: const Text(
                      '领取今日水果',
                      style: TextStyle(
                        fontSize: 14,
                        fontWeight: FontWeight.w800,
                        color: Color(0xFF3D2F00),
                      ),
                    ),
                  ),
                ),
              ),
            ],
          ),
        ],
      ),
    );
  }

  Widget _taskCard() {
    return MpSection(
      margin: const EdgeInsets.only(top: 8),
      padding: const EdgeInsets.fromLTRB(14, 14, 14, 6),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const Text(
            '做任务赚水滴',
            style: TextStyle(
              fontSize: 15,
              fontWeight: FontWeight.w800,
              color: MpColors.ink,
            ),
          ),
          const SizedBox(height: 4),
          for (var i = 0; i < _tasks.length; i++) _taskRow(_tasks[i]),
        ],
      ),
    );
  }

  Widget _taskRow(_FruitTask task) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 8),
      child: Row(
        children: [
          Container(
            width: 32,
            height: 32,
            alignment: Alignment.center,
            decoration: BoxDecoration(
              color: const Color(0xFFF7F7F7),
              borderRadius: BorderRadius.circular(10),
            ),
            child: Text(task.emoji, style: const TextStyle(fontSize: 15)),
          ),
          const SizedBox(width: 10),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  task.title,
                  style: const TextStyle(
                    fontSize: 13.5,
                    fontWeight: FontWeight.w600,
                    color: MpColors.ink,
                  ),
                ),
                const SizedBox(height: 2),
                Text(
                  task.reward,
                  style: const TextStyle(
                    fontSize: 11,
                    color: Color(0xFF0B9A58),
                  ),
                ),
              ],
            ),
          ),
          InkWell(
            onTap: () => AppNavigator.openPage(task.route),
            borderRadius: BorderRadius.circular(14),
            child: Container(
              padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
              decoration: BoxDecoration(
                color: MpColors.yellowSoft,
                borderRadius: BorderRadius.circular(14),
              ),
              child: Text(
                task.action,
                style: const TextStyle(
                  fontSize: 12,
                  fontWeight: FontWeight.w700,
                  color: Color(0xFF8A6A00),
                ),
              ),
            ),
          ),
        ],
      ),
    );
  }

  Widget _fruitRow(_FruitItem item) {
    return MpSection(
      margin: const EdgeInsets.only(bottom: 8),
      padding: const EdgeInsets.all(10),
      child: InkWell(
        onTap: () => GoodsStore.vm.open(
          item.title,
          item.image,
          '免费水果',
          item.desc,
          '美团果园',
          0,
        ),
        child: Row(
          children: [
            MpThumb(image: item.image, width: 84, height: 84, radius: 10),
            const SizedBox(width: 10),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    item.title,
                    maxLines: 2,
                    overflow: TextOverflow.ellipsis,
                    style: const TextStyle(
                      fontSize: 14,
                      fontWeight: FontWeight.w700,
                      color: MpColors.ink,
                    ),
                  ),
                  const SizedBox(height: 4),
                  Text(
                    item.desc,
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                    style: const TextStyle(fontSize: 11, color: MpColors.sub),
                  ),
                  const SizedBox(height: 8),
                  Row(
                    children: [
                      const Text(
                        '¥0',
                        style: TextStyle(
                          fontSize: 17,
                          fontWeight: FontWeight.w800,
                          color: MpColors.red,
                        ),
                      ),
                      const SizedBox(width: 5),
                      const Text(
                        '需 2 滴浇水',
                        style: TextStyle(fontSize: 11, color: MpColors.sub),
                      ),
                      const Spacer(),
                      Container(
                        padding: const EdgeInsets.symmetric(
                          horizontal: 12,
                          vertical: 6,
                        ),
                        decoration: BoxDecoration(
                          color: MpColors.yellow,
                          borderRadius: BorderRadius.circular(14),
                        ),
                        child: const Text(
                          '去领取',
                          style: TextStyle(
                            fontSize: 12,
                            fontWeight: FontWeight.w800,
                            color: Color(0xFF3D2F00),
                          ),
                        ),
                      ),
                    ],
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _ruleCard() {
    return MpSection(
      margin: const EdgeInsets.only(top: 8),
      padding: const EdgeInsets.fromLTRB(14, 14, 14, 14),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: const [
          Text(
            '活动规则',
            style: TextStyle(
              fontSize: 14,
              fontWeight: FontWeight.w800,
              color: MpColors.ink,
            ),
          ),
          SizedBox(height: 8),
          Text(
            '1. 每天 0 点刷新 3 份免费水果额度，当日有效；\n'
            '2. 浇水、做任务可获得水滴，水滴可用于兑换水果；\n'
            '3. 水果由附近门店发货，预计 30 分钟送达；\n'
            '4. 同一账号每日限领 3 份，多领无效。',
            style: TextStyle(fontSize: 12, height: 1.7, color: MpColors.sub),
          ),
        ],
      ),
    );
  }
}
