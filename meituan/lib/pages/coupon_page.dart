import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';

import '../base/app_navigator.dart';
import '../viewmodels/goods_vm.dart';
import '../widgets/mp_ui.dart';

/// 神券节的一张券。
class _CouponItem {
  const _CouponItem(this.amount, this.threshold, this.scope, this.expire);

  final String amount;
  final String threshold;
  final String scope;
  final String expire;
}

/// 活动里主推的一个套餐。
class _CouponDeal {
  const _CouponDeal(
    this.title,
    this.image,
    this.price,
    this.oldPrice,
    this.tag,
  );

  final String title;
  final String image;
  final num price;
  final num oldPrice;
  final String tag;
}

/// 神券节（`/coupon`）：首页楼层「神券节 · 大牌自助 5 折起」的落地页。
///
/// 领券（点一次变已领取）+ 精选套餐；套餐点进去是商品详情。
@PatchEntry()
class CouponPage extends StatefulWidget {
  const CouponPage({super.key});

  @override
  State<CouponPage> createState() => _CouponPageState();
}

class _CouponPageState extends State<CouponPage> {
  final List<bool> _claimed = <bool>[false, false, false];

  static const List<_CouponItem> _coupons = <_CouponItem>[
    _CouponItem('5', '满 30 元可用', '全站通用 · 团购/外卖/闪购', '11.30 到期'),
    _CouponItem('20', '满 100 元可用', '限大牌自助 / 到店餐饮', '11.30 到期'),
    _CouponItem('15', '新客首单立减', '限神券节会场套餐', '领取后 7 天有效'),
  ];

  static const List<_CouponDeal> _deals = <_CouponDeal>[
    _CouponDeal('欢乐牧场主题自助料理（双人畅吃）', 'assets/buffet.jpg', 149, 298, '5 折'),
    _CouponDeal('惠锅单人牛肉无限续自助火锅', 'assets/tuangou_hero.jpg', 58, 276, '2.2 折'),
    _CouponDeal('宝记烧烤 2 人夜宵烤串套餐', 'assets/skewers.jpg', 68, 128, '5.3 折'),
  ];

  int get _claimedCount {
    var n = 0;
    for (var i = 0; i < _claimed.length; i++) {
      if (_claimed[i]) n = n + 1;
    }
    return n;
  }

  void _claim(int index) {
    if (_claimed[index]) {
      AppNavigator.toast('这张券已经领过啦，去「我的-优惠券」查看');
      return;
    }
    setState(() => _claimed[index] = true);
    AppNavigator.toast('领券成功，下单时自动抵扣');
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
              padding: const EdgeInsets.fromLTRB(8, 8, 8, 20),
              children: [
                for (var i = 0; i < _coupons.length; i++)
                  _couponCard(i, _coupons[i]),
                const Padding(
                  padding: EdgeInsets.fromLTRB(4, 16, 4, 8),
                  child: Row(
                    children: [
                      Text(
                        '神券节精选',
                        style: TextStyle(
                          fontSize: 15,
                          fontWeight: FontWeight.w800,
                          color: MpColors.ink,
                        ),
                      ),
                      SizedBox(width: 6),
                      Text(
                        '用券再减',
                        style: TextStyle(fontSize: 11, color: MpColors.sub),
                      ),
                    ],
                  ),
                ),
                for (var i = 0; i < _deals.length; i++) _dealRow(_deals[i]),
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
          begin: Alignment.topLeft,
          end: Alignment.bottomRight,
          colors: [Color(0xFFFF5722), Color(0xFFFF7A18), Color(0xFFFFA726)],
        ),
      ),
      child: SafeArea(
        bottom: false,
        child: Padding(
          padding: const EdgeInsets.fromLTRB(8, 6, 12, 16),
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
                    '神券节',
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
                '大牌自助 5 折起',
                style: TextStyle(
                  fontSize: 24,
                  fontWeight: FontWeight.w900,
                  color: Colors.white,
                  letterSpacing: 1,
                ),
              ),
              const SizedBox(height: 6),
              Row(
                children: [
                  Container(
                    padding: const EdgeInsets.symmetric(
                      horizontal: 8,
                      vertical: 3,
                    ),
                    decoration: BoxDecoration(
                      color: const Color(0x33FFFFFF),
                      borderRadius: BorderRadius.circular(8),
                    ),
                    child: const Text(
                      '每天 10:00 开抢',
                      style: TextStyle(
                        fontSize: 11,
                        fontWeight: FontWeight.w600,
                        color: Colors.white,
                      ),
                    ),
                  ),
                  const SizedBox(width: 8),
                  const Text(
                    '距结束 02:14:36',
                    style: TextStyle(fontSize: 11, color: Color(0xE6FFFFFF)),
                  ),
                  const SizedBox(width: 8),
                  Container(
                    padding: const EdgeInsets.symmetric(
                      horizontal: 8,
                      vertical: 3,
                    ),
                    decoration: BoxDecoration(
                      color: const Color(0x33FFFFFF),
                      borderRadius: BorderRadius.circular(8),
                    ),
                    child: Text(
                      '已领 $_claimedCount 张',
                      style: const TextStyle(fontSize: 11, color: Colors.white),
                    ),
                  ),
                ],
              ),
            ],
          ),
        ),
      ),
    );
  }

  Widget _couponCard(int index, _CouponItem item) {
    final bool on = _claimed[index];
    return Container(
      margin: const EdgeInsets.only(bottom: 8),
      padding: const EdgeInsets.fromLTRB(12, 12, 12, 12),
      decoration: BoxDecoration(
        color: const Color(0xFFFFFFFF),
        borderRadius: BorderRadius.circular(12),
      ),
      child: Row(
        children: [
          Container(
            width: 84,
            height: 84,
            decoration: BoxDecoration(
              gradient: const LinearGradient(
                begin: Alignment.topLeft,
                end: Alignment.bottomRight,
                colors: [Color(0xFFFF6A2B), Color(0xFFFF3B2F)],
              ),
              borderRadius: BorderRadius.circular(10),
            ),
            alignment: Alignment.center,
            child: Column(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                Row(
                  mainAxisAlignment: MainAxisAlignment.center,
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    const Padding(
                      padding: EdgeInsets.only(top: 6),
                      child: Text(
                        '¥',
                        style: TextStyle(
                          fontSize: 12,
                          fontWeight: FontWeight.w700,
                          color: Colors.white,
                        ),
                      ),
                    ),
                    Text(
                      item.amount,
                      style: const TextStyle(
                        fontSize: 32,
                        fontWeight: FontWeight.w900,
                        color: Colors.white,
                      ),
                    ),
                  ],
                ),
                Text(
                  item.threshold,
                  style: const TextStyle(
                    fontSize: 10,
                    color: Color(0xF2FFFFFF),
                  ),
                ),
              ],
            ),
          ),
          const SizedBox(width: 12),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  item.scope,
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: const TextStyle(
                    fontSize: 13.5,
                    fontWeight: FontWeight.w700,
                    color: MpColors.ink,
                  ),
                ),
                const SizedBox(height: 4),
                Text(
                  item.expire,
                  style: const TextStyle(fontSize: 11, color: MpColors.sub),
                ),
                const SizedBox(height: 8),
                Row(
                  children: [
                    MpTag(
                      text: '神券节专享',
                      bg: const Color(0xFFFFF1E6),
                      fg: const Color(0xFFFF6B00),
                    ),
                    const SizedBox(width: 6),
                    const Text(
                      '可与会员券叠加',
                      style: TextStyle(fontSize: 10, color: MpColors.sub),
                    ),
                  ],
                ),
              ],
            ),
          ),
          const SizedBox(width: 8),
          InkWell(
            onTap: () => _claim(index),
            borderRadius: BorderRadius.circular(16),
            child: Container(
              padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 8),
              decoration: BoxDecoration(
                color: on ? const Color(0xFFF2F2F2) : MpColors.yellow,
                borderRadius: BorderRadius.circular(16),
              ),
              child: Text(
                on ? '已领取' : '立即领取',
                style: TextStyle(
                  fontSize: 12.5,
                  fontWeight: FontWeight.w800,
                  color: on ? const Color(0xFF999999) : const Color(0xFF3D2F00),
                ),
              ),
            ),
          ),
        ],
      ),
    );
  }

  Widget _dealRow(_CouponDeal deal) {
    return MpSection(
      margin: const EdgeInsets.only(bottom: 8),
      padding: const EdgeInsets.all(10),
      child: InkWell(
        onTap: () => GoodsStore.vm.open(
          deal.title,
          deal.image,
          '神券节',
          '用券再减 · 到店核销',
          '神券节会场',
          deal.price,
        ),
        child: Row(
          children: [
            Stack(
              children: [
                MpThumb(image: deal.image, width: 86, height: 86, radius: 10),
                Positioned(
                  left: 0,
                  top: 0,
                  child: Container(
                    padding: const EdgeInsets.symmetric(
                      horizontal: 5,
                      vertical: 2,
                    ),
                    decoration: const BoxDecoration(
                      color: Color(0xFFFF3B2F),
                      borderRadius: BorderRadius.only(
                        topLeft: Radius.circular(10),
                        bottomRight: Radius.circular(8),
                      ),
                    ),
                    child: Text(
                      deal.tag,
                      style: const TextStyle(
                        fontSize: 10,
                        fontWeight: FontWeight.w700,
                        color: Colors.white,
                      ),
                    ),
                  ),
                ),
              ],
            ),
            const SizedBox(width: 10),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    deal.title,
                    maxLines: 2,
                    overflow: TextOverflow.ellipsis,
                    style: const TextStyle(
                      fontSize: 14,
                      fontWeight: FontWeight.w700,
                      color: MpColors.ink,
                    ),
                  ),
                  const SizedBox(height: 8),
                  Row(
                    children: [
                      Text(
                        '¥${deal.price}',
                        style: const TextStyle(
                          fontSize: 17,
                          fontWeight: FontWeight.w800,
                          color: MpColors.red,
                        ),
                      ),
                      const SizedBox(width: 5),
                      Text(
                        '¥${deal.oldPrice}',
                        style: const TextStyle(
                          fontSize: 11,
                          color: MpColors.sub,
                          decoration: TextDecoration.lineThrough,
                        ),
                      ),
                      const Spacer(),
                      Container(
                        padding: const EdgeInsets.symmetric(
                          horizontal: 12,
                          vertical: 6,
                        ),
                        decoration: BoxDecoration(
                          color: const Color(0xFFFFF1E6),
                          borderRadius: BorderRadius.circular(14),
                        ),
                        child: const Text(
                          '立即抢',
                          style: TextStyle(
                            fontSize: 12,
                            fontWeight: FontWeight.w800,
                            color: Color(0xFFFF6B00),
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
            '活动说明',
            style: TextStyle(
              fontSize: 14,
              fontWeight: FontWeight.w800,
              color: MpColors.ink,
            ),
          ),
          SizedBox(height: 8),
          Text(
            '1. 神券节券包每天 10:00 限量发放，先到先得；\n'
            '2. 每张券每人限领 1 张，领取后自动进入「我的-优惠券」；\n'
            '3. 券可与商家会员折扣叠加，不与其他平台补贴券同享；\n'
            '4. 未使用的券到期自动失效，不支持延期。',
            style: TextStyle(fontSize: 12, height: 1.7, color: MpColors.sub),
          ),
        ],
      ),
    );
  }
}
