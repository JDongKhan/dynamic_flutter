import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../base/app_navigator.dart';
import '../base/mp_video.dart';
import '../viewmodels/video_vm.dart';

/// 视频 tab：数据来自 `assets/api/video/feed.json`，竖向 [PageView] 上下滑动。
/// 每一页的视频由宿主组件 [MpVideo] 播放（自定义组件注册，JS 侧同名类可用）。
///
/// **MVVM**：数据与频道状态在 [VideoVm]，页面只是 View。
@PatchEntry()
class VideoPage extends StatelessWidget {
  const VideoPage({super.key});

  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider<VideoVm>(
      create: (_) => VideoVm()..load(),
      child: const _VideoView(),
    );
  }
}

class _VideoView extends StatelessWidget {
  const _VideoView();

  @override
  Widget build(BuildContext context) {
    final vm = context.watch<VideoVm>();
    if (!vm.ready) {
      return Scaffold(
        backgroundColor: const Color(0xFF000000),
        body: Center(
          child: vm.failed
              ? InkWell(
                  onTap: () => vm.load(),
                  child: const Padding(
                    padding: EdgeInsets.all(16),
                    child: Text(
                      '数据加载失败，点此重试',
                      style: TextStyle(fontSize: 13, color: Color(0xB3FFFFFF)),
                    ),
                  ),
                )
              : const Text('加载中…', style: TextStyle(fontSize: 13, color: Color(0xB3FFFFFF))),
        ),
      );
    }
    final items = vm.items;
    return Scaffold(
      backgroundColor: const Color(0xFF000000),
      body: Stack(
        children: [
          PageView(
            scrollDirection: Axis.vertical,
            children: [
              for (var i = 0; i < items.length; i++)
                _VideoItem(data: items[i]),
            ],
          ),
          _VideoTop(
            tabs: vm.tabs,
            active: vm.tab,
            onTap: (i) => vm.selectTab(i),
          ),
        ],
      ),
    );
  }
}

class _VideoItem extends StatelessWidget {
  const _VideoItem({required this.data});

  final dynamic data;

  @override
  Widget build(BuildContext context) {
    return Stack(
      fit: StackFit.expand,
      children: [
        MpVideo(
          url: '${data['url']}',
          cover: '${data['cover']}',
          autoPlay: true,
          loop: true,
        ),
        Positioned(
          left: 14,
          right: 14,
          bottom: 26,
          child: _VideoBottom(data: data),
        ),
      ],
    );
  }
}

class _VideoTop extends StatelessWidget {
  const _VideoTop({
    required this.tabs,
    required this.active,
    required this.onTap,
  });

  final dynamic tabs;
  final int active;
  final ValueChanged<int> onTap;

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
                  child: const Icon(Icons.chevron_left_rounded, size: 28, color: Color(0xFFFFFFFF)),
                ),
                const SizedBox(width: 10),
                for (var i = 0; i < tabs.length; i++)
                  InkWell(
                    onTap: () => onTap(i),
                    child: Padding(
                      padding: const EdgeInsets.symmetric(horizontal: 8),
                      child: Column(
                        children: [
                          Text(
                            '${tabs[i]}',
                            style: TextStyle(
                              fontSize: i == active ? 16 : 14,
                              fontWeight: i == active ? FontWeight.w700 : FontWeight.w400,
                              color: i == active ? const Color(0xFFFFFFFF) : const Color(0xBFFFFFFF),
                            ),
                          ),
                          const SizedBox(height: 2),
                          SizedBox(
                            width: 18,
                            height: 3,
                            child: DecoratedBox(
                              decoration: BoxDecoration(
                                color: i == active ? const Color(0xFFFFFFFF) : const Color(0x00000000),
                              ),
                            ),
                          ),
                        ],
                      ),
                    ),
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
  const _VideoBottom({required this.data});

  final dynamic data;

  @override
  Widget build(BuildContext context) {
    final tags = data['tags'];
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
            Expanded(
              child: Text(
                '${data['title']}',
                maxLines: 1,
                overflow: TextOverflow.ellipsis,
                style: const TextStyle(fontSize: 15, fontWeight: FontWeight.w700, color: Color(0xFFFFFFFF)),
              ),
            ),
            const SizedBox(width: 6),
            for (var i = 0; i < tags.length; i++)
              Padding(
                padding: const EdgeInsets.only(left: 4),
                child: _VideoTag(text: '${tags[i]}'),
              ),
          ],
        ),
        const SizedBox(height: 8),
        Row(
          children: [
            Text(
              '${data['subtitle']}',
              style: const TextStyle(fontSize: 12, color: Color(0xD9FFFFFF)),
            ),
            const SizedBox(width: 8),
            Text(
              '${data['author']}',
              style: const TextStyle(fontSize: 11, color: Color(0x99FFFFFF)),
            ),
            const Spacer(),
            Text(
              '♥ ${data['likes']}',
              style: const TextStyle(fontSize: 11, color: Color(0xE6FFFFFF)),
            ),
          ],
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
