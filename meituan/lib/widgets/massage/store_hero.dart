import 'package:flutter/material.dart';

import '../../base/app_navigator.dart';
import '../../viewmodels/massage_vm.dart';

/// 店铺详情头部（img/4.jpg）：品牌大图 + 悬浮按钮 + 店名/评分/营业/地址/距离。
class StoreHero extends StatelessWidget {
  const StoreHero({super.key, required this.vm});

  final MassageVm vm;

  Widget _circle(IconData icon, String tip) {
    return GestureDetector(
      onTap: () => AppNavigator.toast(tip),
      child: Container(
        width: 32,
        height: 32,
        margin: const EdgeInsets.only(left: 8),
        decoration: BoxDecoration(color: const Color(0x55000000), shape: BoxShape.circle),
        alignment: Alignment.center,
        child: Icon(icon, size: 17, color: Colors.white),
      ),
    );
  }

  Widget _pill(String text) {
    return Container(
      margin: const EdgeInsets.only(right: 6),
      padding: const EdgeInsets.symmetric(horizontal: 5, vertical: 2),
      decoration: BoxDecoration(color: const Color(0x33FFFFFF), borderRadius: BorderRadius.circular(4)),
      child: Text(text, style: const TextStyle(fontSize: 10, color: Color(0xFFEFE2D8))),
    );
  }

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        SizedBox(
          height: 330,
          child: Stack(
            children: [
              Positioned.fill(child: Image.asset(vm.shop.cover, fit: BoxFit.cover)),
              Positioned.fill(
                child: Container(
                  decoration: const BoxDecoration(
                    gradient: LinearGradient(
                      begin: Alignment.topCenter,
                      end: Alignment.bottomCenter,
                      colors: [Color(0x99000000), Color(0x00000000), Color(0xCC1A0E08)],
                      stops: [0.0, 0.45, 1.0],
                    ),
                  ),
                ),
              ),
              Positioned(
                left: 6,
                top: 40,
                child: GestureDetector(
                  onTap: () => AppNavigator.back(),
                  child: Container(
                    width: 32,
                    height: 32,
                    margin: const EdgeInsets.only(left: 8),
                    decoration: BoxDecoration(color: const Color(0x55000000), shape: BoxShape.circle),
                    alignment: Alignment.center,
                    child: const Icon(Icons.arrow_back_ios_new_rounded, size: 17, color: Colors.white),
                  ),
                ),
              ),
              Positioned(
                right: 6,
                top: 40,
                child: Row(
                  children: [
                    _circle(Icons.star_border_rounded, '已收藏'),
                    _circle(Icons.ios_share_rounded, '分享给好友'),
                    _circle(Icons.more_horiz, '更多操作'),
                  ],
                ),
              ),
              Positioned(
                left: 12,
                bottom: 44,
                child: Container(
                  padding: const EdgeInsets.fromLTRB(8, 4, 6, 4),
                  decoration: BoxDecoration(color: const Color(0xEEFFFFFF), borderRadius: BorderRadius.circular(14)),
                  child: const Row(
                    children: [
                      Text('封面', style: TextStyle(fontSize: 11, fontWeight: FontWeight.w700, color: Color(0xFF333333))),
                      SizedBox(width: 8),
                      Text('视频', style: TextStyle(fontSize: 11, color: Color(0xFF666666))),
                      SizedBox(width: 6),
                      Text('|', style: TextStyle(fontSize: 10, color: Color(0xFFCFCFCF))),
                      SizedBox(width: 6),
                      Text('相册', style: TextStyle(fontSize: 11, color: Color(0xFF666666))),
                      Icon(Icons.chevron_right, size: 12, color: Color(0xFF666666)),
                    ],
                  ),
                ),
              ),
              Positioned(
                left: 0,
                right: 0,
                bottom: 150,
                child: Center(
                  child: Container(
                    padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                    decoration: BoxDecoration(color: const Color(0x44000000), borderRadius: BorderRadius.circular(12)),
                    child: Text(vm.servedTip, style: const TextStyle(fontSize: 10.5, color: Color(0xFFF0E4DA))),
                  ),
                ),
              ),
              Positioned(
                left: 0,
                right: 0,
                bottom: 96,
                child: Center(
                  child: Text(vm.brandLine, style: const TextStyle(fontSize: 26, fontWeight: FontWeight.w800, color: Colors.white, letterSpacing: 2)),
                ),
              ),
            ],
          ),
        ),
        Container(
          padding: const EdgeInsets.fromLTRB(14, 16, 14, 14),
          decoration: const BoxDecoration(
            gradient: LinearGradient(
              begin: Alignment.topCenter,
              end: Alignment.bottomCenter,
              colors: [Color(0xFF3A2318), Color(0xFF2A1810)],
            ),
            borderRadius: BorderRadius.vertical(top: Radius.circular(18)),
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                children: [
                  Expanded(
                    child: Text(vm.shop.name, maxLines: 1, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 17.5, fontWeight: FontWeight.w800, color: Colors.white)),
                  ),
                  GestureDetector(
                    onTap: () => AppNavigator.toast('查看全部团购'),
                    child: Row(
                      children: [
                        Text(vm.shop.cat, style: const TextStyle(fontSize: 11.5, color: Color(0xFFD9C2B0))),
                        const Icon(Icons.chevron_right, size: 13, color: Color(0xFFD9C2B0)),
                      ],
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 8),
              Row(
                children: [
                  Container(
                    padding: const EdgeInsets.fromLTRB(5, 2, 4, 2),
                    decoration: BoxDecoration(color: const Color(0x33FFFFFF), borderRadius: BorderRadius.circular(4)),
                    child: Text(vm.shop.score, style: const TextStyle(fontSize: 12, fontWeight: FontWeight.w800, color: Colors.white)),
                  ),
                  const SizedBox(width: 4),
                  const Icon(Icons.star, size: 12, color: Color(0xFFFFC24D)),
                  const Icon(Icons.star, size: 12, color: Color(0xFFFFC24D)),
                  const Icon(Icons.star, size: 12, color: Color(0xFFFFC24D)),
                  const Icon(Icons.star, size: 12, color: Color(0xFFFFC24D)),
                  const Icon(Icons.star_half, size: 12, color: Color(0x66FFC24D)),
                  const SizedBox(width: 6),
                  GestureDetector(
                    onTap: () {
                      vm.pickTab(1);
                    },
                    child: Row(
                      children: [
                        Text(vm.shop.reviews, style: const TextStyle(fontSize: 11.5, color: Color(0xFFD9C2B0))),
                        const Icon(Icons.chevron_right, size: 12, color: Color(0xFFD9C2B0)),
                      ],
                    ),
                  ),
                  const Spacer(),
                ],
              ),
              const SizedBox(height: 12),
              Row(
                children: [
                  const Text('营业中', style: TextStyle(fontSize: 12, fontWeight: FontWeight.w600, color: Color(0xFF7FD9A6))),
                  const SizedBox(width: 6),
                  const Text('08:00-24:00', style: TextStyle(fontSize: 12, color: Colors.white)),
                  const SizedBox(width: 8),
                  _pill(vm.rooms),
                  _pill(vm.park),
                  _pill(vm.shower),
                  const Spacer(),
                  const Icon(Icons.chevron_right, size: 14, color: Color(0xFFBFA595)),
                ],
              ),
              const SizedBox(height: 12),
              GestureDetector(
                onTap: () => AppNavigator.toast('已为你规划到店路线'),
                child: Row(
                  children: [
                    Expanded(child: Text(vm.address, maxLines: 1, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 13, color: Colors.white))),
                    const Icon(Icons.chevron_right, size: 14, color: Color(0xFFBFA595)),
                  ],
                ),
              ),
              const SizedBox(height: 10),
              Row(
                children: [
                  Expanded(child: Text(vm.drive, maxLines: 1, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 11, color: Color(0xFFBFA595)))),
                  Column(
                    children: [
                      Container(
                        width: 34,
                        height: 34,
                        decoration: BoxDecoration(color: const Color(0x33FFFFFF), shape: BoxShape.circle),
                        alignment: Alignment.center,
                        child: const Icon(Icons.local_taxi_outlined, size: 17, color: Colors.white),
                      ),
                      const SizedBox(height: 2),
                      const Text('打车', style: TextStyle(fontSize: 9, color: Color(0xFFD9C2B0))),
                    ],
                  ),
                  const SizedBox(width: 12),
                  Column(
                    children: [
                      Container(
                        width: 34,
                        height: 34,
                        decoration: BoxDecoration(color: const Color(0x33FFFFFF), shape: BoxShape.circle),
                        alignment: Alignment.center,
                        child: const Icon(Icons.call_outlined, size: 17, color: Colors.white),
                      ),
                      const SizedBox(height: 2),
                      const Text('电话', style: TextStyle(fontSize: 9, color: Color(0xFFD9C2B0))),
                    ],
                  ),
                ],
              ),
              const SizedBox(height: 12),
              GestureDetector(
                onTap: () => AppNavigator.toast('找店指引待接入'),
                child: Row(
                  children: [
                    const Icon(Icons.directions_walk, size: 13, color: Color(0xFFD9C2B0)),
                    const SizedBox(width: 4),
                    const Text('找店指引', style: TextStyle(fontSize: 11.5, color: Color(0xFFD9C2B0))),
                    const Icon(Icons.chevron_right, size: 12, color: Color(0xFFD9C2B0)),
                  ],
                ),
              ),
            ],
          ),
        ),
      ],
    );
  }
}
