import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';
import 'package:video_player/video_player.dart';

/// 视频组件（**业务自定义宿主组件**，实现留在本工程）。
///
/// `@PatchIgnore(isComponent: true)`：不参与翻译（产物里由生成器在本文件的
/// JS 产物中给出同名包装类），运行时由 [MediaLibrary] 注册的宿主实现渲染。
@PatchIgnore(isComponent: true)
class MpVideo extends StatefulWidget {
  const MpVideo({
    super.key,
    required this.url,
    this.cover,
    this.autoPlay = true,
    this.loop = true,
  });

  final String url;
  final String? cover;
  final bool autoPlay;
  final bool loop;

  @override
  State<MpVideo> createState() => _MpVideoState();
}

class _MpVideoState extends State<MpVideo> {
  VideoPlayerController? _controller;
  bool _ready = false;

  @override
  void initState() {
    super.initState();
    _init();
  }

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    // tab 切走 / 路由被覆盖时 `TickerMode` 会关闭：同步暂停，回来再继续。
    _syncPlayback();
  }

  /// 按所在页面的可见性同步播放状态。
  void _syncPlayback() {
    final controller = _controller;
    if (controller == null || !_ready) return;
    final active = TickerMode.valuesOf(context).enabled;
    if (active) {
      if (widget.autoPlay && !controller.value.isPlaying) {
        controller.play();
      }
    } else if (controller.value.isPlaying) {
      controller.pause();
    }
  }

  Future<void> _init() async {
    if (widget.url.isEmpty) return;
    final controller = VideoPlayerController.networkUrl(Uri.parse(widget.url));
    _controller = controller;
    try {
      await controller.initialize();
      if (!mounted) return;
      await controller.setLooping(widget.loop);
      setState(() {
        _ready = true;
      });
      // 初始化完成时页面可能已经不可见（切走 / 被路由覆盖），交给可见性同步。
      _syncPlayback();
    } catch (e) {
      debugPrint('[MpVideo] 初始化失败 ${widget.url}: $e');
    }
  }

  @override
  void dispose() {
    _controller?.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    // 没有播放地址：只显示封面（不转圈，避免无意义动画）。
    if (widget.url.isEmpty) {
      if (widget.cover == null) return const SizedBox.expand();
      return Image.asset(widget.cover!, fit: BoxFit.cover);
    }
    final controller = _controller;
    if (!_ready || controller == null) {
      return Stack(
        fit: StackFit.expand,
        children: [
          if (widget.cover != null)
            Image.asset(widget.cover!, fit: BoxFit.cover),
          const Center(
            child: CircularProgressIndicator(color: Color(0xFFFFFFFF)),
          ),
        ],
      );
    }
    return SizedBox.expand(
      child: FittedBox(
        fit: BoxFit.cover,
        child: SizedBox(
          width: controller.value.size.width,
          height: controller.value.size.height,
          child: VideoPlayer(controller),
        ),
      ),
    );
  }
}
