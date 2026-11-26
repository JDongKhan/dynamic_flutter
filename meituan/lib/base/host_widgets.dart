import 'package:dynamic_flutter/dynamic_flutter.dart';

import 'mp_video.dart';

/// 业务能力库：把工程自己的宿主组件注册进 JS 运行时。
///
/// `MpVideo` 标了 `@PatchIgnore(isComponent: true)`：不参与翻译，JS 侧是其
/// 声明文件产物里的同名包装类，运行时按类型名命中这里的 renderer。
class MediaLibrary extends JsUiLibrary {
  const MediaLibrary();

  @override
  String get id => 'media';

  @override
  void registerWidgets(JsWidgetRegistry r) {
    r.register(
      'MpVideo',
      (c) => MpVideo(
        url: '${c.props['url'] ?? ''}',
        cover: c.props['cover'] == null ? null : '${c.props['cover']}',
        autoPlay: c.props['autoPlay'] != false,
        loop: c.props['loop'] != false,
      ),
    );
  }
}
