import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../base/app_navigator.dart';
import '../viewmodels/goods_vm.dart';
import '../widgets/mp_ui.dart';

/// 商品 / 团购套餐详情页（`/goods`）：首页任意推荐卡点进来都落到这里。
///
/// 底部「加入购物车」写进 `CartStore.vm`（与购物车 tab 是同一个实例），
/// 「立即购买」直接切到购物车 tab；右上角客服进消息详情。
@PatchEntry()
class GoodsDetailPage extends StatelessWidget {
  const GoodsDetailPage({super.key});

  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider<GoodsVm>.value(
      value: GoodsStore.vm,
      child: const _GoodsView(),
    );
  }
}

class _GoodsView extends StatelessWidget {
  const _GoodsView();

  @override
  Widget build(BuildContext context) {
    final vm = context.watch<GoodsVm>();
    if (!vm.ready) {
      return Scaffold(
        backgroundColor: MpColors.bg,
        body: Column(
          children: [
            const MpSubHeader(title: '商品详情', background: Color(0xFFFFFFFF)),
            const Expanded(
              child: Center(
                child: Text(
                  '没有选中商品，请返回首页重新选择',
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
                _GoodsHero(vm: vm),
                _GoodsPrice(vm: vm),
                _GoodsStore(vm: vm),
                _GoodsSpec(vm: vm),
                _GoodsPromise(),
                _GoodsDesc(vm: vm),
                const SizedBox(height: 10),
              ],
            ),
          ),
          _GoodsBar(vm: vm),
        ],
      ),
    );
  }
}

class _GoodsHero extends StatelessWidget {
  const _GoodsHero({required this.vm});

  final GoodsVm vm;

  @override
  Widget build(BuildContext context) {
    return SizedBox(
      height: 230,
      child: Stack(
        children: [
          Positioned.fill(child: Image.asset(vm.image, fit: BoxFit.cover)),
          Positioned(
            left: 10,
            top: 8,
            child: SafeArea(
              bottom: false,
              child: InkWell(
                onTap: () => AppNavigator.back(),
                borderRadius: BorderRadius.circular(18),
                child: Container(
                  width: 34,
                  height: 34,
                  decoration: const BoxDecoration(
                    color: Color(0x99000000),
                    shape: BoxShape.circle,
                  ),
                  alignment: Alignment.center,
                  child: const Icon(Icons.chevron_left_rounded, size: 22, color: Colors.white),
                ),
              ),
            ),
          ),
        ],
      ),
    );
  }
}

class _GoodsPrice extends StatelessWidget {
  const _GoodsPrice({required this.vm});

  final GoodsVm vm;

  @override
  Widget build(BuildContext context) {
    return MpSection(
      margin: const EdgeInsets.fromLTRB(8, 8, 8, 0),
      padding: const EdgeInsets.fromLTRB(12, 12, 12, 14),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            crossAxisAlignment: CrossAxisAlignment.end,
            children: [
              Text(
                vm.priceText,
                style: const TextStyle(
                  fontSize: 24,
                  fontWeight: FontWeight.w800,
                  color: Color(0xFFE23A1E),
                ),
              ),
              const SizedBox(width: 6),
              Padding(
                padding: const EdgeInsets.only(bottom: 3),
                child: MpTag(text: vm.tag),
              ),
            ],
          ),
          const SizedBox(height: 8),
          Text(
            vm.title,
            style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, height: 1.35),
          ),
          if (vm.desc != '')
            Padding(
              padding: const EdgeInsets.only(top: 5),
              child: Text(
                vm.desc,
                style: const TextStyle(fontSize: 11.5, color: Color(0xFF888888)),
              ),
            ),
          const SizedBox(height: 10),
          Row(
            children: [
              const MpTag(
                text: '券后价',
                bg: Color(0xFFFFEFEF),
                fg: Color(0xFFE23A1E),
              ),
              const SizedBox(width: 5),
              Text(
                vm.price <= 0 ? '已售 120+' : '已售 1200+ · 好评 98%',
                style: const TextStyle(fontSize: 10.5, color: Color(0xFF999999)),
              ),
            ],
          ),
        ],
      ),
    );
  }
}

class _GoodsStore extends StatelessWidget {
  const _GoodsStore({required this.vm});

  final GoodsVm vm;

  @override
  Widget build(BuildContext context) {
    return MpSection(
      padding: const EdgeInsets.fromLTRB(12, 12, 12, 12),
      child: Row(
        children: [
          Container(
            width: 42,
            height: 42,
            decoration: BoxDecoration(
              color: const Color(0xFFFFF3D6),
              borderRadius: BorderRadius.circular(8),
            ),
            alignment: Alignment.center,
            child: const Text('🏪', style: TextStyle(fontSize: 20)),
          ),
          const SizedBox(width: 10),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  vm.store,
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: const TextStyle(fontSize: 13.5, fontWeight: FontWeight.w600),
                ),
                const SizedBox(height: 3),
                const Text(
                  '营业中 · 距您 1.2km · 月售 2100+',
                  style: TextStyle(fontSize: 10.5, color: Color(0xFF999999)),
                ),
              ],
            ),
          ),
          InkWell(
            onTap: () => AppNavigator.toast('进店功能开发中'),
            child: const Padding(
              padding: EdgeInsets.symmetric(horizontal: 6, vertical: 4),
              child: Row(
                children: [
                  Text('进店', style: TextStyle(fontSize: 11, color: Color(0xFF666666))),
                  Icon(Icons.chevron_right, size: 14, color: Color(0xFF999999)),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }
}

class _GoodsSpec extends StatelessWidget {
  const _GoodsSpec({required this.vm});

  final GoodsVm vm;

  @override
  Widget build(BuildContext context) {
    return MpSection(
      padding: const EdgeInsets.fromLTRB(12, 12, 12, 12),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const Text('套餐规格', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w700)),
          const SizedBox(height: 9),
          Row(
            children: [
              _specChip(context, 0, '单人餐 · 1 份'),
              const SizedBox(width: 8),
              _specChip(context, 1, '双人餐 · 2 份'),
            ],
          ),
          const SizedBox(height: 8),
          Text(
            vm.spec == 0 ? '含招牌菜 1 份 + 饮料 1 杯，免预约随时退' : '含招牌菜 2 份 + 饮料 2 杯，赠送小食 1 份',
            style: const TextStyle(fontSize: 10.5, color: Color(0xFF999999)),
          ),
        ],
      ),
    );
  }

  Widget _specChip(BuildContext context, int index, String label) {
    final bool on = vm.spec == index;
    return InkWell(
      onTap: () => vm.selectSpec(index),
      borderRadius: BorderRadius.circular(6),
      child: Container(
        padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 7),
        decoration: BoxDecoration(
          color: on ? const Color(0xFFFFF7E0) : const Color(0xFFF7F7F7),
          borderRadius: BorderRadius.circular(6),
          border: Border.all(
            color: on ? const Color(0xFFFFD400) : const Color(0xFFEEEEEE),
            width: on ? 1 : 0.6,
          ),
        ),
        child: Text(
          label,
          style: TextStyle(
            fontSize: 11.5,
            fontWeight: on ? FontWeight.w700 : FontWeight.w400,
            color: on ? const Color(0xFF8A5B00) : const Color(0xFF555555),
          ),
        ),
      ),
    );
  }
}

class _GoodsPromise extends StatelessWidget {
  const _GoodsPromise();

  @override
  Widget build(BuildContext context) {
    return MpSection(
      padding: const EdgeInsets.fromLTRB(12, 12, 12, 12),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const Text('服务保障', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w700)),
          const SizedBox(height: 9),
          Row(
            children: [
              _promise('✅', '随时退'),
              _promise('🕒', '过期自动退'),
              _promise('🔔', '免预约'),
              _promise('🛡️', '不满意包退'),
            ],
          ),
        ],
      ),
    );
  }

  Widget _promise(String emoji, String label) {
    return Expanded(
      child: Column(
        children: [
          Text(emoji, style: const TextStyle(fontSize: 16)),
          const SizedBox(height: 3),
          Text(label, style: const TextStyle(fontSize: 10.5, color: Color(0xFF666666))),
        ],
      ),
    );
  }
}

class _GoodsDesc extends StatelessWidget {
  const _GoodsDesc({required this.vm});

  final GoodsVm vm;

  @override
  Widget build(BuildContext context) {
    return MpSection(
      padding: const EdgeInsets.fromLTRB(12, 12, 12, 12),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const Text('商品详情', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w700)),
          const SizedBox(height: 9),
          ClipRRect(
            borderRadius: BorderRadius.circular(8),
            child: Image.asset(vm.image, width: double.infinity, height: 150, fit: BoxFit.cover),
          ),
          const SizedBox(height: 9),
          const Text(
            '门店现做，堂食 / 外带均可使用；套餐内容以门店当日供应为准，'
            '如需调整口味请到店与店员沟通。支持开票，发票可在「我的 - 开发票」申请。',
            style: TextStyle(fontSize: 11.5, color: Color(0xFF666666), height: 1.6),
          ),
          const SizedBox(height: 8),
          Row(
            children: [
              const MpTag(text: '到店核销', bg: Color(0xFFEDF7F1), fg: Color(0xFF12A05C)),
              const SizedBox(width: 5),
              const MpTag(text: '可开票', bg: Color(0xFFEDF2FF), fg: Color(0xFF2F6BFF)),
              const SizedBox(width: 5),
              MpTag(text: vm.specLabel, bg: Color(0xFFFFF7E6), fg: Color(0xFF9A6A00)),
            ],
          ),
        ],
      ),
    );
  }
}

class _GoodsBar extends StatelessWidget {
  const _GoodsBar({required this.vm});

  final GoodsVm vm;

  @override
  Widget build(BuildContext context) {
    return Container(
      color: const Color(0xFFFFFFFF),
      padding: const EdgeInsets.fromLTRB(10, 8, 10, 8),
      child: SafeArea(
        top: false,
        child: Row(
          children: [
            InkWell(
              onTap: () => AppNavigator.openPage('/message/detail'),
              child: const Padding(
                padding: EdgeInsets.symmetric(horizontal: 6, vertical: 6),
                child: Column(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    Text('🎧', style: TextStyle(fontSize: 16)),
                    SizedBox(height: 1),
                    Text('客服', style: TextStyle(fontSize: 9.5, color: Color(0xFF666666))),
                  ],
                ),
              ),
            ),
            const SizedBox(width: 8),
            Expanded(
              child: InkWell(
                onTap: () => vm.addToCart(),
                child: Container(
                  height: 42,
                  decoration: BoxDecoration(
                    color: const Color(0xFFFFF3D6),
                    borderRadius: BorderRadius.circular(21),
                  ),
                  alignment: Alignment.center,
                  child: Text(
                    vm.added ? '已加入购物车 · 再加一份' : '加入购物车',
                    style: const TextStyle(
                      fontSize: 14,
                      fontWeight: FontWeight.w700,
                      color: Color(0xFF9A6A00),
                    ),
                  ),
                ),
              ),
            ),
            const SizedBox(width: 8),
            Expanded(
              child: InkWell(
                onTap: () => AppNavigator.openTab('/cart'),
                child: Container(
                  height: 42,
                  decoration: BoxDecoration(
                    color: const Color(0xFFFFD400),
                    borderRadius: BorderRadius.circular(21),
                  ),
                  alignment: Alignment.center,
                  child: const Text(
                    '去购物车',
                    style: TextStyle(
                      fontSize: 14,
                      fontWeight: FontWeight.w700,
                      color: Color(0xFF3D2F00),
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
