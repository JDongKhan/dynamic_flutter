import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../base/app_navigator.dart';
import '../viewmodels/tuangou_vm.dart';
import '../widgets/mp_ui.dart';

/// 团购确认订单页（`/tuangou/order`）：数量 / 加购搭配 / 费用明细。
///
/// 「提交订单」push 到收银台 `/tuangou/pay`；数据来自 [TuangouStore.vm]。
@PatchEntry()
class TuangouOrderPage extends StatelessWidget {
  const TuangouOrderPage({super.key});

  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider<TuangouVm>.value(
      value: TuangouStore.vm,
      child: const _OrderView(),
    );
  }
}

class _OrderView extends StatelessWidget {
  const _OrderView();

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
            _subHeader('确认订单'),
            const Expanded(
              child: Center(
                child: Text(
                  '订单信息已失效，请返回团购重新选择',
                  style: TextStyle(fontSize: 13, color: Color(0xFF888888)),
                ),
              ),
            ),
          ],
        ),
      );
    }
    final List<Widget> children = [];
    children.add(_saveBanner(vm));
    children.add(_goods(vm));
    children.add(_expireNote(vm));
    children.add(_fees(vm));
    children.add(_recommend(vm));
    children.add(_rights(vm));
    return Scaffold(
      backgroundColor: MpColors.bg,
      body: Column(
        children: [
          _subHeader('确认订单'),
          Expanded(
            child: ListView(
              padding: const EdgeInsets.only(bottom: 10),
              children: children,
            ),
          ),
          _orderBar(vm),
        ],
      ),
    );
  }

  Widget _saveBanner(TuangouVm vm) {
    return Container(
      margin: const EdgeInsets.fromLTRB(8, 8, 8, 0),
      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 8),
      decoration: BoxDecoration(
        gradient: const LinearGradient(
          colors: [Color(0xFFFFE3EA), Color(0xFFFFF2F5)],
        ),
        borderRadius: BorderRadius.circular(10),
      ),
      child: Row(
        children: [
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 5, vertical: 1),
            decoration: BoxDecoration(
              color: const Color(0xFFE23E5C),
              borderRadius: BorderRadius.circular(4),
            ),
            child: const Text(
              '特价团',
              style: TextStyle(fontSize: 9, color: Colors.white),
            ),
          ),
          const SizedBox(width: 6),
          Text(
            '本单为你额外节省 ¥${vm.saveText}',
            style: const TextStyle(fontSize: 11.5, color: Color(0xFFB4233C)),
          ),
        ],
      ),
    );
  }

  Widget _goods(TuangouVm vm) {
    final String image = vm.hero;
    final String title = vm.title;
    final String origin = vm.originText;
    return MpSection(
      margin: const EdgeInsets.fromLTRB(8, 8, 8, 0),
      padding: const EdgeInsets.fromLTRB(10, 12, 10, 12),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              MpThumb(image: image, width: 62, height: 62, radius: 8),
              const SizedBox(width: 9),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      title,
                      maxLines: 2,
                      overflow: TextOverflow.ellipsis,
                      style: const TextStyle(
                        fontSize: 13,
                        fontWeight: FontWeight.w600,
                        height: 1.3,
                      ),
                    ),
                    const SizedBox(height: 4),
                    InkWell(
                      onTap: () => vm.tapValidity(),
                      child: const Padding(
                        padding: EdgeInsets.symmetric(vertical: 1),
                        child: Row(
                          mainAxisSize: MainAxisSize.min,
                          children: [
                            Text(
                              '周一至周日',
                              style: TextStyle(
                                fontSize: 10,
                                color: Color(0xFF999999),
                              ),
                            ),
                            Icon(
                              Icons.help_outline,
                              size: 12,
                              color: Color(0xFFBBBBBB),
                            ),
                          ],
                        ),
                      ),
                    ),
                  ],
                ),
              ),
            ],
          ),
          const SizedBox(height: 8),
          Row(
            children: [
              Text(
                '¥$origin',
                style: const TextStyle(fontSize: 15, color: Color(0xFF333333)),
              ),
              const Spacer(),
              _Step(
                count: '${vm.qty}',
                onMinus: () => vm.changeQty(-1),
                onPlus: () => vm.changeQty(1),
              ),
            ],
          ),
        ],
      ),
    );
  }

  Widget _expireNote(TuangouVm vm) {
    return Container(
      margin: const EdgeInsets.fromLTRB(8, 6, 8, 0),
      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 7),
      decoration: BoxDecoration(
        color: const Color(0xFFFFF7F9),
        borderRadius: BorderRadius.circular(8),
      ),
      child: Row(
        children: [
          const Icon(
            Icons.notifications_none,
            size: 13,
            color: Color(0xFFE23E5C),
          ),
          const SizedBox(width: 5),
          Expanded(
            child: Text(
              vm.expireTip,
              style: const TextStyle(fontSize: 10.5, color: Color(0xFFB4233C)),
            ),
          ),
        ],
      ),
    );
  }

  Widget _fees(TuangouVm vm) {
    final String origin = vm.goodsOriginText;
    final String saved = vm.savedText;
    final String payable = vm.payableText;
    return MpSection(
      margin: const EdgeInsets.fromLTRB(8, 8, 8, 0),
      padding: const EdgeInsets.fromLTRB(12, 4, 12, 4),
      child: Column(
        children: [
          _feeRow('商品总价', '¥$origin', const Color(0xFF333333), false),
          _feeRow('优惠共减', '-¥$saved', const Color(0xFFE23E5C), false),
          _feeRow('实付', '¥$payable', const Color(0xFFFF3B2F), true),
        ],
      ),
    );
  }

  Widget _feeRow(String label, String value, Color color, bool bold) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 8),
      child: Row(
        children: [
          Text(
            label,
            style: const TextStyle(fontSize: 12.5, color: Color(0xFF333333)),
          ),
          const Spacer(),
          Text(
            value,
            style: TextStyle(
              fontSize: bold ? 15 : 12.5,
              fontWeight: bold ? FontWeight.w700 : FontWeight.w400,
              color: color,
            ),
          ),
        ],
      ),
    );
  }

  Widget _recommend(TuangouVm vm) {
    final dynamic rec = vm.recommend;
    if (rec == null) return const SizedBox.shrink();
    final String image = '${rec['image']}';
    final String title = '${rec['title']}';
    final String shop = '${rec['shop']}';
    final String sales = '${rec['sales']}';
    final String price = vm.comboPriceText;
    final String oldPrice = vm.comboOriginText;
    final String discount = '${rec['discount']}';
    final bool added = vm.comboAdded;
    final Color plusBg = added ? const Color(0xFFE23E5C) : const Color(0xFFF6F6F6);
    final Color plusFg = added ? Colors.white : const Color(0xFF666666);
    final IconData plusIcon = added ? Icons.check : Icons.add;
    return MpSection(
      margin: const EdgeInsets.fromLTRB(8, 8, 8, 0),
      padding: const EdgeInsets.fromLTRB(10, 10, 10, 12),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              const Text(
                '顺路买更便宜',
                style: TextStyle(fontSize: 13, fontWeight: FontWeight.w700),
              ),
              const SizedBox(width: 6),
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 5, vertical: 1),
                decoration: BoxDecoration(
                  color: const Color(0xFFFFF0F2),
                  borderRadius: BorderRadius.circular(4),
                ),
                child: const Text(
                  '热销搭配 一次购齐',
                  style: TextStyle(fontSize: 8.5, color: Color(0xFFE23E5C)),
                ),
              ),
              const Spacer(),
              InkWell(
                onTap: () => vm.tapMoreCombo(),
                child: const Padding(
                  padding: EdgeInsets.symmetric(horizontal: 2, vertical: 2),
                  child: Row(
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      Text(
                        '更多',
                        style: TextStyle(fontSize: 10, color: Color(0xFF999999)),
                      ),
                      Icon(
                        Icons.chevron_right,
                        size: 13,
                        color: Color(0xFF999999),
                      ),
                    ],
                  ),
                ),
              ),
            ],
          ),
          const SizedBox(height: 10),
          Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              MpThumb(image: image, width: 56, height: 56, radius: 8),
              const SizedBox(width: 9),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      title,
                      maxLines: 2,
                      overflow: TextOverflow.ellipsis,
                      style: const TextStyle(fontSize: 11.5, height: 1.3),
                    ),
                    const SizedBox(height: 3),
                    Text(
                      '$shop · $sales',
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                      style: const TextStyle(
                        fontSize: 9.5,
                        color: Color(0xFF999999),
                      ),
                    ),
                    const SizedBox(height: 4),
                    Row(
                      crossAxisAlignment: CrossAxisAlignment.end,
                      children: [
                        Text(
                          '¥$price',
                          style: const TextStyle(
                            fontSize: 14,
                            fontWeight: FontWeight.w700,
                            color: Color(0xFFFF3B2F),
                          ),
                        ),
                        const SizedBox(width: 4),
                        Container(
                          padding: const EdgeInsets.symmetric(
                            horizontal: 3,
                            vertical: 1,
                          ),
                          decoration: BoxDecoration(
                            border: Border.all(
                              color: const Color(0xFFFFC7C2),
                              width: 0.6,
                            ),
                            borderRadius: BorderRadius.circular(2),
                          ),
                          child: Text(
                            discount,
                            style: const TextStyle(
                              fontSize: 8.5,
                              color: Color(0xFFE23E5C),
                            ),
                          ),
                        ),
                        const SizedBox(width: 4),
                        Text(
                          oldPrice,
                          style: const TextStyle(
                            fontSize: 9,
                            color: Color(0xFFA6A6A6),
                            decoration: TextDecoration.lineThrough,
                          ),
                        ),
                      ],
                    ),
                  ],
                ),
              ),
              const SizedBox(width: 6),
              InkWell(
                onTap: () => vm.toggleCombo(),
                child: Container(
                  width: 24,
                  height: 24,
                  decoration: BoxDecoration(
                    color: plusBg,
                    borderRadius: BorderRadius.circular(12),
                  ),
                  alignment: Alignment.center,
                  child: Icon(plusIcon, size: 15, color: plusFg),
                ),
              ),
            ],
          ),
        ],
      ),
    );
  }

  Widget _rights(TuangouVm vm) {
    return InkWell(
      onTap: () => vm.tapRights(),
      borderRadius: BorderRadius.circular(12),
      child: MpSection(
        margin: const EdgeInsets.fromLTRB(8, 8, 8, 0),
        padding: const EdgeInsets.fromLTRB(12, 10, 12, 10),
        child: Column(
          children: [
            Row(
              children: [
                const Text(
                  '评价后享',
                  style: TextStyle(fontSize: 12, color: Color(0xFF333333)),
                ),
                const Spacer(),
                const Text(
                  '评价可得最高100积分',
                  style: TextStyle(fontSize: 11, color: Color(0xFFE23E5C)),
                ),
              ],
            ),
            const SizedBox(height: 8),
            Row(
              children: [
                const Text(
                  '安心吃',
                  style: TextStyle(fontSize: 12, color: Color(0xFF333333)),
                ),
                const Icon(Icons.help_outline, size: 12, color: Color(0xFFBBBBBB)),
                const Spacer(),
                const Text(
                  '投保结果以核销门店为准',
                  style: TextStyle(fontSize: 11, color: Color(0xFF999999)),
                ),
              ],
            ),
          ],
        ),
      ),
    );
  }

  Widget _orderBar(TuangouVm vm) {
    final String payable = vm.payableText;
    return Container(
      color: const Color(0xFFFFFFFF),
      padding: const EdgeInsets.fromLTRB(14, 8, 12, 8),
      child: SafeArea(
        top: false,
        child: Row(
          children: [
            Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text.rich(
                  TextSpan(
                    children: [
                      const TextSpan(text: '实付 ', style: TextStyle(fontSize: 12)),
                      TextSpan(text: '¥$payable'),
                    ],
                  ),
                  style: const TextStyle(
                    fontSize: 20,
                    fontWeight: FontWeight.w800,
                    color: Color(0xFFFF3B2F),
                  ),
                ),
                Text(
                  '共${vm.qty}件',
                  style: const TextStyle(fontSize: 10, color: Color(0xFF999999)),
                ),
              ],
            ),
            const Spacer(),
            InkWell(
              onTap: () => vm.submitOrder(),
              borderRadius: BorderRadius.circular(22),
              child: Container(
                padding: const EdgeInsets.symmetric(horizontal: 34, vertical: 12),
                decoration: BoxDecoration(
                  color: const Color(0xFFE23E5C),
                  borderRadius: BorderRadius.circular(22),
                ),
                child: const Text(
                  '提交订单',
                  style: TextStyle(
                    fontSize: 15,
                    fontWeight: FontWeight.w700,
                    color: Colors.white,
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

class _Step extends StatelessWidget {
  const _Step({required this.count, required this.onMinus, required this.onPlus});

  final String count;
  final VoidCallback onMinus;
  final VoidCallback onPlus;

  @override
  Widget build(BuildContext context) {
    return Row(
      mainAxisSize: MainAxisSize.min,
      children: [
        InkWell(
          onTap: () => onMinus(),
          child: Container(
            width: 25,
            height: 25,
            decoration: BoxDecoration(
              color: const Color(0xFFF6F6F6),
              borderRadius: BorderRadius.circular(4),
            ),
            alignment: Alignment.center,
            child: const Text(
              '－',
              style: TextStyle(fontSize: 12, color: Color(0xFF666666)),
            ),
          ),
        ),
        Container(
          width: 34,
          alignment: Alignment.center,
          child: Text(count, style: const TextStyle(fontSize: 13)),
        ),
        InkWell(
          onTap: () => onPlus(),
          child: Container(
            width: 25,
            height: 25,
            decoration: BoxDecoration(
              color: const Color(0xFFFFF1F5),
              borderRadius: BorderRadius.circular(4),
            ),
            alignment: Alignment.center,
            child: const Text(
              '＋',
              style: TextStyle(fontSize: 12, color: Color(0xFFE23E5C)),
            ),
          ),
        ),
      ],
    );
  }
}
