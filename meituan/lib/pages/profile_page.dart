import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../base/app_navigator.dart';
import '../viewmodels/message_detail_vm.dart';
import '../viewmodels/simple_vm.dart';
import '../widgets/mp_ui.dart';

/// 个人中心（`/profile`）：头像资料 / 资产 / 常用服务 / 会员权益。
///
/// 「我的」页点头像、会员中心条、设置按钮都进这里；各项服务入口在这里二次分流。
@PatchEntry()
class ProfilePage extends StatelessWidget {
  const ProfilePage({super.key});

  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider<SimpleVm>(
      create: (_) => SimpleVm(),
      child: const _ProfileView(),
    );
  }
}

/// 分流的统一入口：没有独立页面的项落到 `/simple`，客服落到消息详情。
void _open(String title, String subtitle, String body, String cta) {
  if (cta == '联系客服') {
    MessageDetailStore.vm.open(title, subtitle, '刚刚', 'chat');
  } else {
    SimpleStore.vm.open(title, subtitle, body, cta);
  }
}

/// 常用服务格子的入口：设置进独立的设置页，其余仍走说明页 / 客服会话。
void _tapService(
  String label,
  String title,
  String subtitle,
  String body,
  String cta,
) {
  if (label == '设置') {
    AppNavigator.openSettings();
    return;
  }
  _open(title, subtitle, body == '' ? '客服会话可直接进入消息详情。' : body, cta);
}

class _ProfileView extends StatelessWidget {
  const _ProfileView();

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: MpColors.bg,
      body: Column(
        children: [
          const MpSubHeader(title: '个人中心', background: Color(0xFFFFFFFF)),
          Expanded(
            child: ListView(
              padding: EdgeInsets.zero,
              children: [
                const _ProfileHeader(),
                const _AssetRow(),
                _ServiceGrid(),
                const _MemberRights(),
                const SizedBox(height: 10),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

class _ProfileHeader extends StatelessWidget {
  const _ProfileHeader();

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: const BoxDecoration(
        gradient: LinearGradient(
          begin: Alignment.topCenter,
          end: Alignment.bottomCenter,
          colors: [Color(0xFFFFE05A), Color(0xFFFFF6DA)],
        ),
      ),
      padding: const EdgeInsets.fromLTRB(14, 12, 14, 16),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Container(
                width: 62,
                height: 62,
                decoration: BoxDecoration(
                  color: const Color(0xFFFFFFFF),
                  shape: BoxShape.circle,
                  border: Border.all(color: const Color(0xFFFFD400), width: 2),
                ),
                alignment: Alignment.center,
                child: const Text('🐨', style: TextStyle(fontSize: 32)),
              ),
              const SizedBox(width: 12),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    const Row(
                      children: [
                        Text(
                          'MNM7745825',
                          style: TextStyle(fontSize: 17, fontWeight: FontWeight.w700),
                        ),
                        SizedBox(width: 6),
                        MpTag(text: '黄金会员', bg: Color(0xFFC69A4F), fg: Color(0xFFFFF2CF)),
                      ],
                    ),
                    const SizedBox(height: 6),
                    const Text(
                      '成长值 2090 / 5000 · 距黑金还差 2910',
                      style: TextStyle(fontSize: 10.5, color: Color(0xFF7A5C00)),
                    ),
                  ],
                ),
              ),
              InkWell(
                onTap: () => _open('账号资料', '昵称 / 头像 / 手机号', '账号资料页用于修改昵称、头像、绑定手机号与收货偏好，目前演示版本仅开放展示。', '返回首页'),
                child: Container(
                  padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 5),
                  decoration: BoxDecoration(
                    color: const Color(0x33FFFFFF),
                    borderRadius: BorderRadius.circular(13),
                  ),
                  child: const Text('编辑资料', style: TextStyle(fontSize: 11, color: Color(0xFF5C4400))),
                ),
              ),
            ],
          ),
          const SizedBox(height: 12),
          Container(
            height: 8,
            decoration: BoxDecoration(
              color: const Color(0x33FFFFFF),
              borderRadius: BorderRadius.circular(4),
            ),
            alignment: Alignment.centerLeft,
            child: FractionallySizedBox(
              widthFactor: 0.42,
              child: Container(
                decoration: BoxDecoration(
                  color: const Color(0xFFC69A4F),
                  borderRadius: BorderRadius.circular(4),
                ),
              ),
            ),
          ),
        ],
      ),
    );
  }
}

class _AssetRow extends StatelessWidget {
  const _AssetRow();

  @override
  Widget build(BuildContext context) {
    return MpSection(
      margin: const EdgeInsets.fromLTRB(8, 8, 8, 0),
      padding: const EdgeInsets.fromLTRB(6, 14, 6, 14),
      child: Row(
        children: [
          _cell('12', '红包', '红包', '红包 / 抵用券', '您有 3 个红包将在 7 天内过期，下单时勾选即可抵扣。'),
          _cell('8', '优惠券', '优惠券', '优惠券包', '共 8 张可用券，其中 2 张为本单专享，下单页会自动选最优。'),
          _cell('25', '美团币', '美团币', '美团币明细', '美团币可在下单时抵扣现金，100 币 = 1 元，评价订单还能继续赚。'),
        ],
      ),
    );
  }

  Widget _cell(String amount, String unit, String title, String subtitle, String body) {
    return Expanded(
      child: InkWell(
        onTap: () => _open(title, subtitle, body, '返回首页'),
        child: Column(
          children: [
            Text(amount, style: const TextStyle(fontSize: 19, fontWeight: FontWeight.w800)),
            const SizedBox(height: 2),
            Text(unit, style: const TextStyle(fontSize: 10.5, color: Color(0xFF888888))),
          ],
        ),
      ),
    );
  }
}

class _ServiceGrid extends StatelessWidget {
  const _ServiceGrid();

  @override
  Widget build(BuildContext context) {
    return MpSection(
      padding: const EdgeInsets.fromLTRB(12, 12, 12, 6),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              const Text('常用服务', style: TextStyle(fontSize: 13.5, fontWeight: FontWeight.w700)),
              const Spacer(),
              InkWell(
                onTap: () => _open('全部服务', '18 项常用服务', '演示版本开放了常用的 8 项，其余服务整理中。', '返回首页'),
                child: const Row(
                  children: [
                    Text('全部服务', style: TextStyle(fontSize: 10.5, color: Color(0xFF999999))),
                    Icon(Icons.chevron_right, size: 14, color: Color(0xFF999999)),
                  ],
                ),
              ),
            ],
          ),
          const SizedBox(height: 12),
          Row(
            children: [
              _item('📍', '地址管理', '收货地址', '地址管理', '管理常用收货地址与配送偏好，配送范围内的地址下单更快。', ''),
              _item('⭐', '我的收藏', '收藏', '收藏夹', '收藏的店铺与套餐会同步到这里，方便下次直接下单。', ''),
              _item('🕘', '浏览记录', '浏览记录', '浏览记录', '近期浏览过的店铺、套餐与商品都在这里，最多保留 90 天。', ''),
              _item('🧾', '发票助手', '发票', '发票助手', '可开票订单会显示在发票助手里，支持抬头管理与批量开票。', ''),
            ],
          ),
          const SizedBox(height: 14),
          Row(
            children: [
              _item('🎧', '客服中心', '客服', '客服中心', '', '联系客服'),
              _item('⚙️', '设置', '设置', '设置', '消息通知、隐私、清除缓存资源与版本信息都在设置里。', ''),
              _item('👥', '邀请好友', '邀请好友', '邀请好友', '邀请好友下单，双方各得 15 元券包，邀请记录可在此查看。', ''),
              _item('ℹ️', '关于美团', '关于', '关于美团', '本 App 是 dynamic_flutter 的示例工程，用于演示热更新与原生混合渲染。', ''),
            ],
          ),
          const SizedBox(height: 8),
        ],
      ),
    );
  }

  Widget _item(String emoji, String label, String title, String subtitle, String body, String cta) {
    return Expanded(
      child: InkWell(
        onTap: () => _tapService(label, title, subtitle, body, cta),
        child: Padding(
          padding: const EdgeInsets.symmetric(vertical: 8),
          child: Column(
            children: [
              Text(emoji, style: const TextStyle(fontSize: 22)),
              const SizedBox(height: 5),
              Text(label, style: const TextStyle(fontSize: 11, color: Color(0xFF333333))),
            ],
          ),
        ),
      ),
    );
  }
}

class _MemberRights extends StatelessWidget {
  const _MemberRights();

  @override
  Widget build(BuildContext context) {
    return MpSection(
      padding: const EdgeInsets.fromLTRB(12, 12, 12, 12),
      child: Column(
        children: [
          Row(
            children: [
              const Text('会员权益', style: TextStyle(fontSize: 13.5, fontWeight: FontWeight.w700)),
              const Spacer(),
              Text('查看 11 项', style: const TextStyle(fontSize: 10.5, color: Color(0xFF999999))),
            ],
          ),
          const SizedBox(height: 6),
          _right('🎁', '惊喜多选 1', '每月 1 次，可选 3 选 1 的会员礼包'),
          _right('💰', '会员神券包', '每月 6 张神券，外卖 / 到店都能用'),
          _right('🕒', '延迟退房', '酒店订单可延迟至 14:00 退房'),
        ],
      ),
    );
  }

  Widget _right(String emoji, String title, String desc) {
    return InkWell(
      onTap: () => _open('会员权益', title, '$desc。开通会员后自动生效，可在权益详情里查看使用规则。', '返回首页'),
      child: Padding(
        padding: const EdgeInsets.symmetric(vertical: 9),
        child: Row(
          children: [
            Text(emoji, style: const TextStyle(fontSize: 18)),
            const SizedBox(width: 10),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(title, style: const TextStyle(fontSize: 12.5, fontWeight: FontWeight.w600)),
                  const SizedBox(height: 2),
                  Text(desc, style: const TextStyle(fontSize: 10.5, color: Color(0xFF999999))),
                ],
              ),
            ),
            const Icon(Icons.chevron_right, size: 16, color: Color(0xFFCCCCCC)),
          ],
        ),
      ),
    );
  }
}
