import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../base/app_navigator.dart';
import '../viewmodels/tuangou_vm.dart';
import '../widgets/mp_ui.dart';

/// 团购商品详情页（`/tuangou/detail`）：头图 / 价格 / 服务 / 适用门店 / 拼团规则。
///
/// 底部「2 人拼团 / 直接购买」push 到确认订单 `/tuangou/order`；
/// 数据来自 [TuangouStore.vm]（列表页已选中商品）。
@PatchEntry()
class TuangouDetailPage extends StatelessWidget {
  const TuangouDetailPage({super.key});

  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider<TuangouVm>.value(
      value: TuangouStore.vm,
      child: const _DetailView(),
    );
  }
}

class _DetailView extends StatelessWidget {
  const _DetailView();

  @override
  Widget build(BuildContext context) {
    final vm = context.watch<TuangouVm>();
    if (!vm.ready) {
      return Scaffold(
        backgroundColor: MpColors.bg,
        body: Center(
          child: vm.failed
              ? InkWell(
                  onTap: () => vm.load(),
                  child: const Padding(
                    padding: EdgeInsets.all(16),
                    child: Text(
                      '数据加载失败，点此重试',
                      style: TextStyle(fontSize: 13, color: Color(0xFF888888)),
                    ),
                  ),
                )
              : const Text(
                  '加载中…',
                  style: TextStyle(fontSize: 13, color: Color(0xFF888888)),
                ),
        ),
      );
    }
    if (vm.detail == null) {
      return Scaffold(
        backgroundColor: MpColors.bg,
        body: Column(
          children: [
            _subHeader('商品详情'),
            const Expanded(
              child: Center(
                child: Text(
                  '商品信息已失效，请返回团购重新选择',
                  style: TextStyle(fontSize: 13, color: Color(0xFF888888)),
                ),
              ),
            ),
          ],
        ),
      );
    }
    return Scaffold(
      backgroundColor: MpColors.bg,
      body: Column(
        children: [
          Expanded(
            child: ListView(
              padding: EdgeInsets.zero,
              children: [
                _DetailHero(vm: vm),
                _DetailPrice(vm: vm),
                _DetailBody(vm: vm),
                const SizedBox(height: 8),
              ],
            ),
          ),
          _DetailBar(vm: vm),
        ],
      ),
    );
  }
}

Widget _subHeader(String title) {
  return Container(
    color: const Color(0xFFFFFFFF),
    child: SafeArea(
      bottom: false,
      child: SizedBox(
        height: 48,
        child: Stack(
          children: [
            Align(
              alignment: Alignment.centerLeft,
              child: IconButton(
                onPressed: () => AppNavigator.back(),
                icon: const Icon(
                  Icons.chevron_left_rounded,
                  size: 28,
                  color: Color(0xFF1A1A1A),
                ),
              ),
            ),
            Align(
              alignment: Alignment.center,
              child: Text(
                title,
                style: const TextStyle(fontSize: 16.5, fontWeight: FontWeight.w700),
              ),
            ),
          ],
        ),
      ),
    ),
  );
}

class _DetailHero extends StatelessWidget {
  const _DetailHero({required this.vm});

  final TuangouVm vm;

  Widget _circle({required IconData icon, required VoidCallback onTap}) {
    return InkWell(
      onTap: () => onTap(),
      borderRadius: BorderRadius.circular(18),
      child: Container(
        width: 32,
        height: 32,
        decoration: const BoxDecoration(
          color: Color(0x66000000),
          shape: BoxShape.circle,
        ),
        alignment: Alignment.center,
        child: Icon(icon, size: 19, color: Colors.white),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final String hero = vm.hero;
    final IconData favIcon = vm.favorited ? Icons.star : Icons.star_border_rounded;
    return SizedBox(
      height: 210,
      child: Stack(
        children: [
          Positioned.fill(
            child: Image.asset(hero, fit: BoxFit.cover),
          ),
          const Positioned(
            left: 0,
            right: 0,
            top: 0,
            height: 70,
            child: DecoratedBox(
              decoration: BoxDecoration(
                gradient: LinearGradient(
                  begin: Alignment.topCenter,
                  end: Alignment.bottomCenter,
                  colors: [Color(0x66000000), Color(0x00000000)],
                ),
              ),
            ),
          ),
          Positioned(
            left: 0,
            right: 0,
            top: 0,
            child: SafeArea(
              bottom: false,
              child: Padding(
                padding: const EdgeInsets.fromLTRB(8, 4, 10, 0),
                child: Row(
                  children: [
                    _circle(
                      icon: Icons.chevron_left_rounded,
                      onTap: () => vm.goBack(),
                    ),
                    const Spacer(),
                    _circle(icon: Icons.search, onTap: () => vm.tapSearch()),
                    const SizedBox(width: 8),
                    _circle(icon: favIcon, onTap: () => vm.tapFavorite()),
                    const SizedBox(width: 8),
                    _circle(icon: Icons.share_outlined, onTap: () => vm.tapShare()),
                  ],
                ),
              ),
            ),
          ),
          Positioned(
            right: 10,
            bottom: 10,
            child: Container(
              padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 2),
              decoration: BoxDecoration(
                color: const Color(0x99000000),
                borderRadius: BorderRadius.circular(9),
              ),
              child: const Text(
                '1/2',
                style: TextStyle(fontSize: 9, color: Colors.white),
              ),
            ),
          ),
        ],
      ),
    );
  }
}

class _DetailPrice extends StatelessWidget {
  const _DetailPrice({required this.vm});

  final TuangouVm vm;

  @override
  Widget build(BuildContext context) {
    final String price = vm.priceText;
    final String origin = vm.originText;
    final String discount = vm.discount;
    final String sold = vm.sold;
    return Container(
      color: const Color(0xFFFFF1F5),
      padding: const EdgeInsets.fromLTRB(12, 12, 10, 12),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  crossAxisAlignment: CrossAxisAlignment.end,
                  children: [
                    Text.rich(
                      TextSpan(
                        children: [
                          const TextSpan(text: '¥', style: TextStyle(fontSize: 13)),
                          TextSpan(text: price),
                        ],
                      ),
                      style: const TextStyle(
                        fontSize: 28,
                        fontWeight: FontWeight.w800,
                        color: Color(0xFFFF3B2F),
                      ),
                    ),
                    const SizedBox(width: 6),
                    Container(
                      padding: const EdgeInsets.symmetric(horizontal: 4, vertical: 1),
                      decoration: BoxDecoration(
                        color: const Color(0xFFE23E5C),
                        borderRadius: BorderRadius.circular(3),
                      ),
                      child: Text(
                        discount,
                        style: const TextStyle(fontSize: 9.5, color: Colors.white),
                      ),
                    ),
                    const SizedBox(width: 6),
                    Text(
                      '¥$origin',
                      style: const TextStyle(
                        fontSize: 10.5,
                        color: Color(0xFF9A9A9A),
                        decoration: TextDecoration.lineThrough,
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 2),
                Row(
                  children: [
                    const Text(
                      '超值价',
                      style: TextStyle(fontSize: 10, color: Color(0xFFE23E5C)),
                    ),
                    const SizedBox(width: 8),
                    Text(
                      sold,
                      style: const TextStyle(fontSize: 10, color: Color(0xFF999999)),
                    ),
                  ],
                ),
              ],
            ),
          ),
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 6),
            decoration: const BoxDecoration(
              gradient: LinearGradient(colors: [Color(0xFFFF5D7E), Color(0xFFE23E5C)]),
              borderRadius: BorderRadius.only(
                topLeft: Radius.circular(10),
                bottomLeft: Radius.circular(10),
              ),
            ),
            child: const Column(
              crossAxisAlignment: CrossAxisAlignment.end,
              children: [
                Text('限量·低价', style: TextStyle(fontSize: 10, color: Colors.white)),
                Text(
                  '特价团',
                  style: TextStyle(
                    fontSize: 12,
                    fontWeight: FontWeight.w700,
                    color: Colors.white,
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

class _DetailBody extends StatelessWidget {
  const _DetailBody({required this.vm});

  final TuangouVm vm;

  List<Widget> _serviceChips() {
    final List<Widget> out = [];
    final dynamic service = vm.service;
    if (service == null) return out;
    for (var i = 0; i < service.length; i++) {
      final dynamic item = service[i];
      final Color chipBg = i == 0 ? const Color(0xFFE8F8EF) : const Color(0xFFFFF6E5);
      final Color chipFg = i == 0 ? const Color(0xFF0B9A58) : const Color(0xFFFF8A00);
      out.add(MpTag(text: '$item', bg: chipBg, fg: chipFg));
      out.add(const SizedBox(width: 5));
    }
    return out;
  }

  List<Widget> _storeLabels() {
    final List<Widget> out = [];
    final dynamic store = vm.store;
    if (store == null) return out;
    final dynamic labels = store['labels'];
    for (var i = 0; i < labels.length; i++) {
      final dynamic label = labels[i];
      out.add(
        Padding(
          padding: const EdgeInsets.only(right: 4, bottom: 4),
          child: MpTag(
            text: '$label',
            bg: const Color(0xFFFFF1E6),
            fg: const Color(0xFFFF6B00),
          ),
        ),
      );
    }
    return out;
  }

  @override
  Widget build(BuildContext context) {
    final String title = vm.title;
    final String tag = vm.tag;
    final dynamic store = vm.store;
    final String storeImage = store == null ? '' : '${store['image']}';
    final String storeName = store == null ? '' : '${store['name']}';
    final String rating = store == null ? '' : '${store['rating']}';
    final String kind = store == null ? '' : '${store['kind']}';
    final String avg = store == null ? '' : '${store['avg']}';
    final String addr = store == null ? '' : '${store['addr']}';
    final String hours = store == null ? '' : '${store['hours']}';
    final String cashback = store == null ? '' : '${store['cashback']}';
    return Column(
      children: [
        Container(
          color: const Color(0xFFFFFFFF),
          padding: const EdgeInsets.fromLTRB(12, 12, 12, 12),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                title,
                style: const TextStyle(
                  fontSize: 17,
                  fontWeight: FontWeight.w700,
                  height: 1.35,
                ),
              ),
              const SizedBox(height: 8),
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 3),
                decoration: BoxDecoration(
                  color: const Color(0xFFF7F7F7),
                  borderRadius: BorderRadius.circular(4),
                ),
                child: Text(
                  tag,
                  style: const TextStyle(fontSize: 10, color: Color(0xFF7A5B00)),
                ),
              ),
              const SizedBox(height: 10),
              Row(children: _serviceChips()),
            ],
          ),
        ),
        MpSection(
          margin: const EdgeInsets.fromLTRB(8, 8, 8, 0),
          padding: const EdgeInsets.fromLTRB(12, 10, 12, 12),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              InkWell(
                onTap: () => vm.tapStore(),
                child: const Padding(
                  padding: EdgeInsets.symmetric(vertical: 1),
                  child: Row(
                    children: [
                      Text(
                        '适用门店',
                        style: TextStyle(fontSize: 13, fontWeight: FontWeight.w600),
                      ),
                      Spacer(),
                      Text(
                        '4家门店通用',
                        style: TextStyle(fontSize: 10.5, color: Color(0xFF999999)),
                      ),
                      Icon(
                        Icons.chevron_right,
                        size: 14,
                        color: Color(0xFFBBBBBB),
                      ),
                    ],
                  ),
                ),
              ),
              const SizedBox(height: 10),
              InkWell(
                onTap: () => vm.tapStore(),
                borderRadius: BorderRadius.circular(8),
                child: Row(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    MpThumb(image: storeImage, width: 56, height: 56, radius: 8),
                    const SizedBox(width: 9),
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Row(
                            children: [
                              Expanded(
                                child: Text(
                                  storeName,
                                  maxLines: 2,
                                  overflow: TextOverflow.ellipsis,
                                  style: const TextStyle(
                                    fontSize: 13,
                                    fontWeight: FontWeight.w600,
                                  ),
                                ),
                              ),
                              const SizedBox(width: 4),
                              const Icon(
                                Icons.chevron_right,
                                size: 15,
                                color: Color(0xFFBBBBBB),
                              ),
                            ],
                          ),
                          const SizedBox(height: 3),
                          Row(
                            children: [
                              Text(
                                '★ $rating',
                                style: const TextStyle(
                                  fontSize: 10,
                                  fontWeight: FontWeight.w700,
                                  color: Color(0xFFFF6B00),
                                ),
                              ),
                              const SizedBox(width: 6),
                              Text(
                                '$kind  $avg',
                                style: const TextStyle(
                                  fontSize: 10,
                                  color: Color(0xFF999999),
                                ),
                              ),
                              const Spacer(),
                              Container(
                                padding: const EdgeInsets.symmetric(
                                  horizontal: 4,
                                  vertical: 1,
                                ),
                                decoration: BoxDecoration(
                                  color: const Color(0xFFFFF1E6),
                                  borderRadius: BorderRadius.circular(3),
                                ),
                                child: Text(
                                  '返$cashback',
                                  style: const TextStyle(
                                    fontSize: 8.5,
                                    color: Color(0xFFFF6B00),
                                  ),
                                ),
                              ),
                            ],
                          ),
                          const SizedBox(height: 6),
                          Wrap(children: _storeLabels()),
                        ],
                      ),
                    ),
                  ],
                ),
              ),
              const SizedBox(height: 8),
              InkWell(
                onTap: () => vm.tapStore(),
                child: Row(
                  children: [
                    const Icon(
                      Icons.location_on_outlined,
                      size: 13,
                      color: Color(0xFF999999),
                    ),
                    const SizedBox(width: 4),
                    Expanded(
                      child: Text(
                        addr,
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                        style: const TextStyle(
                          fontSize: 10.5,
                          color: Color(0xFF777777),
                        ),
                      ),
                    ),
                  ],
                ),
              ),
              const SizedBox(height: 4),
              Row(
                children: [
                  const Icon(Icons.schedule, size: 13, color: Color(0xFF999999)),
                  const SizedBox(width: 4),
                  Text(
                    hours,
                    style: const TextStyle(
                      fontSize: 10.5,
                      color: Color(0xFF777777),
                    ),
                  ),
                ],
              ),
            ],
          ),
        ),
        MpSection(
          margin: const EdgeInsets.fromLTRB(8, 8, 8, 0),
          padding: const EdgeInsets.fromLTRB(12, 10, 12, 12),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              InkWell(
                onTap: () => vm.tapRules(),
                child: const Padding(
                  padding: EdgeInsets.symmetric(vertical: 1),
                  child: Row(
                    children: [
                      Text(
                        '拼团规则',
                        style: TextStyle(fontSize: 13, fontWeight: FontWeight.w600),
                      ),
                      Spacer(),
                      Text(
                        '查看拼团规则',
                        style: TextStyle(fontSize: 10, color: Color(0xFF999999)),
                      ),
                      Icon(
                        Icons.chevron_right,
                        size: 14,
                        color: Color(0xFFBBBBBB),
                      ),
                    ],
                  ),
                ),
              ),
              const SizedBox(height: 12),
              Row(
                children: [
                  _ruleStep('下单支付', true),
                  _ruleArrow(),
                  _ruleStep('邀请新用户拼团', true),
                  _ruleArrow(),
                  _ruleStep('人满成团', false),
                ],
              ),
            ],
          ),
        ),
      ],
    );
  }

  Widget _ruleStep(String text, bool active) {
    final Color dot = active ? const Color(0xFFE23E5C) : const Color(0xFFE0E0E0);
    final Color label = active ? const Color(0xFF333333) : const Color(0xFF999999);
    return Column(
      children: [
        Container(
          width: 9,
          height: 9,
          decoration: BoxDecoration(color: dot, shape: BoxShape.circle),
        ),
        const SizedBox(height: 5),
        Text(text, style: TextStyle(fontSize: 9.5, color: label)),
      ],
    );
  }

  Widget _ruleArrow() {
    return const Padding(
      padding: EdgeInsets.fromLTRB(6, 0, 6, 12),
      child: Text(
        '·······',
        style: TextStyle(fontSize: 9, color: Color(0xFFDDDDDD)),
      ),
    );
  }
}

class _DetailBar extends StatelessWidget {
  const _DetailBar({required this.vm});

  final TuangouVm vm;

  @override
  Widget build(BuildContext context) {
    final String price = vm.priceText;
    final String groupPrice = vm.groupPriceText;
    return Container(
      color: const Color(0xFFFFFFFF),
      padding: const EdgeInsets.fromLTRB(12, 8, 12, 8),
      child: SafeArea(
        top: false,
        child: Row(
          children: [
            Expanded(
              child: InkWell(
                onTap: () => vm.joinGroup(),
                borderRadius: BorderRadius.circular(22),
                child: Container(
                  height: 44,
                  decoration: BoxDecoration(
                    color: const Color(0xFFFFF1F5),
                    borderRadius: BorderRadius.circular(22),
                    border: Border.all(color: const Color(0xFFE23E5C), width: 1),
                  ),
                  child: Row(
                    mainAxisAlignment: MainAxisAlignment.center,
                    children: [
                      Text(
                        '¥$groupPrice',
                        style: const TextStyle(
                          fontSize: 15,
                          fontWeight: FontWeight.w700,
                          color: Color(0xFFE23E5C),
                        ),
                      ),
                      const SizedBox(width: 4),
                      const Text(
                        '2人拼团',
                        style: TextStyle(fontSize: 10.5, color: Color(0xFFE23E5C)),
                      ),
                    ],
                  ),
                ),
              ),
            ),
            const SizedBox(width: 8),
            Expanded(
              child: InkWell(
                onTap: () => vm.buyNow(),
                borderRadius: BorderRadius.circular(22),
                child: Container(
                  height: 44,
                  alignment: Alignment.center,
                  decoration: BoxDecoration(
                    color: const Color(0xFFE23E5C),
                    borderRadius: BorderRadius.circular(22),
                  ),
                  child: Text(
                    '¥$price 直接购买',
                    style: const TextStyle(
                      fontSize: 14,
                      fontWeight: FontWeight.w700,
                      color: Colors.white,
                    ),
                  ),
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }
}
