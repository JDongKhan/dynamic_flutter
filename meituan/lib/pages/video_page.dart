import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';

import '../base/app_navigator.dart';
import '../widgets/mp_tab_bar.dart';

/// 视频 tab：全屏短剧封面 + 顶部频道 + 底部信息条。
@PatchEntry()
class VideoPage extends StatelessWidget {
  const VideoPage({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFF000000),
      body: Stack(
        children: [
          Positioned.fill(
            child: Image.asset('assets/cabin.jpg', fit: BoxFit.cover),
          ),
          Positioned.fill(
            child: DecoratedBox(
              decoration: BoxDecoration(
                gradient: LinearGradient(
                  begin: Alignment.topCenter,
                  end: Alignment.bottomCenter,
                  colors: const [
                    Color(0xB3000000),
                    Color(0x00000000),
                    Color(0x00000000),
                    Color(0xD9000000),
                  ],
                  stops: const [0.0, 0.24, 0.56, 1.0],
                ),
              ),
            ),
          ),
          const _VideoTop(),
          const Align(
            alignment: Alignment(0.0, 0.06),
            child: Text(
              '先生你干嘛请自重',
              style: TextStyle(
                fontSize: 25,
                fontWeight: FontWeight.w800,
                letterSpacing: 1,
                color: Color(0xFFFFFFFF),
              ),
            ),
          ),
          const Positioned(
            left: 14,
            right: 14,
            bottom: 84,
            child: _VideoBottom(),
          ),
          const Positioned(
            left: 0,
            right: 0,
            bottom: 0,
            child: MpTabBar(active: MpRoutes.video, dark: true),
          ),
        ],
      ),
    );
  }
}

class _VideoTop extends StatelessWidget {
  const _VideoTop();

  @override
  Widget build(BuildContext context) {
    return SafeArea(
      bottom: false,
      child: Column(
        children: [
          Padding(
            padding: const EdgeInsets.fromLTRB(12, 4, 14, 0),
            child: Row(
              children: [
                InkWell(
                  onTap: () => AppNavigator.openTab(MpRoutes.home),
                  child: Stack(
                    clipBehavior: Clip.none,
                    children: [
                      const Icon(Icons.chevron_left_rounded, size: 28, color: Color(0xFFFFFFFF)),
                      Positioned(
                        top: -4,
                        right: -6,
                        child: Container(
                          padding: const EdgeInsets.symmetric(horizontal: 4),
                          height: 14,
                          decoration: BoxDecoration(
                            color: const Color(0xFFFF3B2F),
                            borderRadius: BorderRadius.circular(7),
                          ),
                          alignment: Alignment.center,
                          child: const Text(
                            '1',
                            style: TextStyle(fontSize: 9, color: Color(0xFFFFFFFF), height: 1),
                          ),
                        ),
                      ),
                    ],
                  ),
                ),
                const SizedBox(width: 14),
                const Text('畅听', style: TextStyle(fontSize: 14, color: Color(0xBFFFFFFF))),
                const SizedBox(width: 16),
                const Text('小说', style: TextStyle(fontSize: 14, color: Color(0xBFFFFFFF))),
                const SizedBox(width: 16),
                const Text('游戏', style: TextStyle(fontSize: 14, color: Color(0xBFFFFFFF))),
                const SizedBox(width: 16),
                const Text('短剧', style: TextStyle(fontSize: 14, color: Color(0xBFFFFFFF))),
                const SizedBox(width: 16),
                const Column(
                  children: [
                    Text(
                      '推荐',
                      style: TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: Color(0xFFFFFFFF)),
                    ),
                    SizedBox(height: 2),
                    SizedBox(
                      width: 18,
                      height: 3,
                      child: DecoratedBox(
                        decoration: BoxDecoration(color: Color(0xFFFFFFFF)),
                      ),
                    ),
                  ],
                ),
                const Spacer(),
                const Icon(Icons.search_rounded, size: 23, color: Color(0xFFFFFFFF)),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

class _VideoBottom extends StatelessWidget {
  const _VideoBottom();

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Row(
          children: [
            Container(
              width: 20,
              height: 20,
              decoration: BoxDecoration(
                color: const Color(0x38FFFFFF),
                borderRadius: BorderRadius.circular(5),
              ),
              alignment: Alignment.center,
              child: const Icon(Icons.play_arrow_rounded, size: 14, color: Color(0xFFFFFFFF)),
            ),
            const SizedBox(width: 6),
            const Text(
              '误把神药当成登徒子',
              style: TextStyle(fontSize: 15, fontWeight: FontWeight.w700, color: Color(0xFFFFFFFF)),
            ),
            const SizedBox(width: 6),
            const _VideoTag(text: '现代'),
            const SizedBox(width: 4),
            const _VideoTag(text: '爱情'),
            const SizedBox(width: 4),
            const _VideoTag(text: '神医'),
          ],
        ),
        const SizedBox(height: 8),
        const Text(
          '第1集 | 误把神药当成登徒子-第1集',
          style: TextStyle(fontSize: 12, color: Color(0xD9FFFFFF)),
        ),
        const SizedBox(height: 10),
        Container(
          padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 10),
          decoration: BoxDecoration(
            color: const Color(0x22FFFFFF),
            borderRadius: BorderRadius.circular(10),
          ),
          child: Row(
            children: [
              const Expanded(
                child: Text(
                  '点击观看完整短剧',
                  style: TextStyle(fontSize: 13, color: Color(0xFFFFFFFF)),
                ),
              ),
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 5),
                decoration: BoxDecoration(
                  color: const Color(0x38FFFFFF),
                  borderRadius: BorderRadius.circular(14),
                ),
                child: const Text(
                  '看全集',
                  style: TextStyle(fontSize: 12, color: Color(0xFFFFFFFF)),
                ),
              ),
            ],
          ),
        ),
      ],
    );
  }
}

class _VideoTag extends StatelessWidget {
  const _VideoTag({required this.text});

  final String text;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 7, vertical: 2),
      decoration: BoxDecoration(
        color: const Color(0x28FFFFFF),
        borderRadius: BorderRadius.circular(10),
      ),
      child: Text(text, style: const TextStyle(fontSize: 10, color: Color(0xE6FFFFFF))),
    );
  }
}
