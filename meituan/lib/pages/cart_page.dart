import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';

import '../base/app_navigator.dart';
import '../widgets/mp_tab_bar.dart';

/// 购物车 tab：按店铺分组的商品列表 + 底部结算条。
///
/// 数据直接写在 build 的 widget 树里（不使用顶层常量数据对象），
/// 保证 native 与 JS 两侧渲染一致。
@PatchEntry()
class CartPage extends StatelessWidget {
  const CartPage({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFFF5F5F5),
      body: Column(
        children: [
          const _CartHeader(),
          const _CartChips(),
          Expanded(
            child: ListView(
              padding: const EdgeInsets.only(top: 2, bottom: 10),
              children: [
                _StoreShell(
                  name: '小象超市',
                  tag: '30分钟达',
                  exchange: '全场换购 满9.9元，可换购超值商品',
                  child: Column(
                    children: const [
                      _CartLine(
                        image: 'assets/tomato_mix.jpg',
                        name: '缤纷什锦小番茄 400g',
                        desc: '三种小番茄拼在一起，酸甜脆爽…',
                        price: '10.9',
                        down: '比加入时降 ¥0.41',
                      ),
                      _CartLine(
                        image: 'assets/tomato_plain.jpg',
                        name: '国产千禧小番茄 500g',
                        desc: '酸酸甜甜，果肉厚实多汁，一口唤…',
                        price: '6.99',
                        count: '3',
                      ),
                    ],
                  ),
                ),
                _StoreShell(
                  name: '水浒烤肉',
                  tag: '到店吃',
                  child: Column(
                    children: const [
                      _CartLine(
                        image: 'assets/buffet.jpg',
                        name: '水浒烤肉双人自助无限量烤肉',
                        desc: '周一至周日，免预约',
                        price: '149',
                        oldPrice: '¥316',
                        isService: true,
                      ),
                    ],
                  ),
                ),
                _StoreShell(
                  name: '京兆刘福记',
                  tag: '到店吃',
                  child: Column(
                    children: const [
                      _CartLine(
                        image: 'assets/duck.jpg',
                        name: '避风塘鸭架半只北京烤鸭套餐',
                        desc: '周一至周日，免预约',
                        price: '68',
                        oldPrice: '¥128',
                        isService: true,
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),
          const _SettleBar(),
          const MpTabBar(active: MpRoutes.cart),
        ],
      ),
    );
  }
}

class _CartHeader extends StatelessWidget {
  const _CartHeader();

  @override
  Widget build(BuildContext context) {
    return Container(
      color: const Color(0xFFFFFFFF),
      child: SafeArea(
        bottom: false,
        child: Padding(
          padding: const EdgeInsets.fromLTRB(14, 8, 14, 10),
          child: Row(
            crossAxisAlignment: CrossAxisAlignment.end,
            children: [
              const Text('购物车', style: TextStyle(fontSize: 26, fontWeight: FontWeight.w700)),
              const SizedBox(width: 8),
              const Icon(Icons.location_on, size: 12, color: Color(0xFF777777)),
              const Text('跃新园小区', style: TextStyle(fontSize: 11, color: Color(0xFF777777))),
              const Icon(Icons.chevron_right, size: 15, color: Color(0xFF777777)),
              const Spacer(),
              const Text('管理', style: TextStyle(fontSize: 13, color: Color(0xFF333333))),
            ],
          ),
        ),
      ),
    );
  }
}

class _CartChips extends StatelessWidget {
  const _CartChips();

  @override
  Widget build(BuildContext context) {
    return Container(
      color: const Color(0xFFF7F7F7),
      padding: const EdgeInsets.fromLTRB(8, 8, 8, 8),
      child: Row(
        children: const [
          _CartChip(text: '全部 (8)', active: true),
          SizedBox(width: 8),
          _CartChip(text: '⭐ 收藏'),
          SizedBox(width: 8),
          _CartChip(text: '常购'),
        ],
      ),
    );
  }
}

class _CartChip extends StatelessWidget {
  const _CartChip({required this.text, this.active = false});

  final String text;
  final bool active;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 7),
      decoration: BoxDecoration(
        color: active ? const Color(0xFFFFF6D6) : const Color(0xFFFFFFFF),
        borderRadius: BorderRadius.circular(15),
        border: Border.all(
          color: active ? const Color(0xFFFFE07A) : const Color(0xFFE9E9E9),
          width: 0.6,
        ),
      ),
      child: Text(
        text,
        style: TextStyle(
          fontSize: 12,
          color: active ? const Color(0xFF7A5B00) : const Color(0xFF444444),
          fontWeight: active ? FontWeight.w600 : FontWeight.w400,
        ),
      ),
    );
  }
}

class _StoreShell extends StatelessWidget {
  const _StoreShell({
    required this.name,
    required this.tag,
    required this.child,
    this.exchange,
  });

  final String name;
  final String tag;
  final Widget child;
  final String? exchange;

  @override
  Widget build(BuildContext context) {
    return Container(
      margin: const EdgeInsets.fromLTRB(8, 8, 8, 0),
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(
        color: const Color(0xFFFFFFFF),
        borderRadius: BorderRadius.circular(12),
      ),
      child: Column(
        children: [
          Row(
            children: [
              const _Radio(),
              const SizedBox(width: 8),
              Text(name, style: const TextStyle(fontSize: 15, fontWeight: FontWeight.w600)),
              const SizedBox(width: 6),
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 4, vertical: 1),
                decoration: BoxDecoration(
                  color: const Color(0xFFFFF6EE),
                  borderRadius: BorderRadius.circular(4),
                  border: Border.all(color: const Color(0xFFFFC89B), width: 0.5),
                ),
                child: Text(tag, style: const TextStyle(fontSize: 9, color: Color(0xFFFF6B00))),
              ),
              const Icon(Icons.chevron_right, size: 16, color: Color(0xFF666666)),
            ],
          ),
          if (exchange != null)
            Container(
              margin: const EdgeInsets.only(top: 8, bottom: 2),
              padding: const EdgeInsets.symmetric(horizontal: 9, vertical: 7),
              decoration: BoxDecoration(
                color: const Color(0xFFFFF7F5),
                borderRadius: BorderRadius.circular(8),
              ),
              child: Row(
                children: [
                  const _CartTag(text: '全场换购', bg: Color(0xFFFFEBE5), fg: Color(0xFFFF4B2B)),
                  const SizedBox(width: 6),
                  Expanded(
                    child: Text(
                      exchange!,
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                      style: const TextStyle(fontSize: 10.5),
                    ),
                  ),
                  const Text('去凑单 ›', style: TextStyle(fontSize: 10.5, color: Color(0xFFFF6B00))),
                ],
              ),
            ),
          child,
        ],
      ),
    );
  }
}

class _CartLine extends StatelessWidget {
  const _CartLine({
    required this.image,
    required this.name,
    required this.desc,
    required this.price,
    this.oldPrice,
    this.count = '1',
    this.down,
    this.isService = false,
  });

  final String image;
  final String name;
  final String desc;
  final String price;
  final String? oldPrice;
  final String count;
  final String? down;
  final bool isService;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.only(top: 12),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const Padding(padding: EdgeInsets.only(top: 26), child: _Radio()),
          const SizedBox(width: 8),
          ClipRRect(
            borderRadius: BorderRadius.circular(8),
            child: Image.asset(image, width: 76, height: 76, fit: BoxFit.cover),
          ),
          const SizedBox(width: 9),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  name,
                  maxLines: 2,
                  overflow: TextOverflow.ellipsis,
                  style: const TextStyle(fontSize: 13.5, fontWeight: FontWeight.w600, height: 1.35),
                ),
                const SizedBox(height: 4),
                Text(
                  desc,
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: const TextStyle(fontSize: 10.5, color: Color(0xFF999999)),
                ),
                const SizedBox(height: 6),
                Row(
                  crossAxisAlignment: CrossAxisAlignment.end,
                  children: [
                    const Text('¥', style: TextStyle(fontSize: 10, color: Color(0xFFFF3B2F), fontWeight: FontWeight.w700)),
                    Text(
                      price,
                      style: const TextStyle(fontSize: 18, color: Color(0xFFFF3B2F), fontWeight: FontWeight.w700),
                    ),
                    if (oldPrice != null)
                      Padding(
                        padding: const EdgeInsets.only(left: 4),
                        child: Text(
                          oldPrice!,
                          style: const TextStyle(
                            fontSize: 10,
                            color: Color(0xFFA6A6A6),
                            decoration: TextDecoration.lineThrough,
                          ),
                        ),
                      ),
                    const Spacer(),
                    if (isService)
                      Text('×$count', style: const TextStyle(fontSize: 12, color: Color(0xFF555555)))
                    else
                      _Stepper(count: count),
                  ],
                ),
                if (down != null)
                  Padding(
                    padding: const EdgeInsets.only(top: 3),
                    child: Text(down!, style: const TextStyle(fontSize: 9.5, color: Color(0xFFFF8A00))),
                  ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

class _Radio extends StatelessWidget {
  const _Radio();

  @override
  Widget build(BuildContext context) {
    return Container(
      width: 20,
      height: 20,
      decoration: BoxDecoration(
        color: const Color(0xFFFFFFFF),
        shape: BoxShape.circle,
        border: Border.all(color: const Color(0xFFD6D6D6), width: 1.4),
      ),
    );
  }
}

class _Stepper extends StatelessWidget {
  const _Stepper({required this.count});

  final String count;

  @override
  Widget build(BuildContext context) {
    return Container(
      height: 24,
      decoration: BoxDecoration(
        border: Border.all(color: const Color(0xFFE5E5E5), width: 0.6),
        borderRadius: BorderRadius.circular(6),
      ),
      child: Row(
        children: [
          Container(
            width: 24,
            height: 23,
            color: const Color(0xFFF7F7F7),
            alignment: Alignment.center,
            child: const Text('−', style: TextStyle(fontSize: 13, color: Color(0xFF555555))),
          ),
          Container(
            width: 26,
            alignment: Alignment.center,
            decoration: const BoxDecoration(
              border: Border(
                left: BorderSide(color: Color(0xFFEEEEEE), width: 0.5),
                right: BorderSide(color: Color(0xFFEEEEEE), width: 0.5),
              ),
            ),
            child: Text(count, style: const TextStyle(fontSize: 11)),
          ),
          Container(
            width: 24,
            height: 23,
            color: const Color(0xFFF7F7F7),
            alignment: Alignment.center,
            child: const Text('+', style: TextStyle(fontSize: 13, color: Color(0xFF555555))),
          ),
        ],
      ),
    );
  }
}

class _SettleBar extends StatelessWidget {
  const _SettleBar();

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.fromLTRB(14, 9, 12, 9),
      decoration: const BoxDecoration(
        color: Color(0xFFFFFFFF),
        border: Border(top: BorderSide(color: Color(0xFFEFEFEF), width: 0.5)),
      ),
      child: Row(
        children: [
          const _Radio(),
          const SizedBox(width: 6),
          const Text('全选', style: TextStyle(fontSize: 12.5)),
          const Spacer(),
          const Text('合计:', style: TextStyle(fontSize: 12)),
          const Text('¥0', style: TextStyle(fontSize: 18, fontWeight: FontWeight.w700)),
          const SizedBox(width: 10),
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 22, vertical: 9),
            decoration: BoxDecoration(
              color: const Color(0xFFFFD400),
              borderRadius: BorderRadius.circular(19),
            ),
            child: const Text(
              '结算',
              style: TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: Color(0xFF3A2B00)),
            ),
          ),
        ],
      ),
    );
  }
}

class _CartTag extends StatelessWidget {
  const _CartTag({required this.text, required this.bg, required this.fg});

  final String text;
  final Color bg;
  final Color fg;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 4, vertical: 1),
      decoration: BoxDecoration(color: bg, borderRadius: BorderRadius.circular(4)),
      child: Text(text, style: TextStyle(fontSize: 9.5, color: fg)),
    );
  }
}
