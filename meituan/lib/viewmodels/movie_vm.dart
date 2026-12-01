/// 电影演出页 VM：分类入口 / 双卡 / 热门海报 / 待映海报的页面数据。
///
/// 页面只负责渲染，数据集中在这里（`ChangeNotifier` + Provider）。
/// 数据项用 map 描述（与消息页 / 购物车的数据形态一致）：
/// 颜色写 `0xAARRGGBB` 整数，View 侧 `Color(...)` 还原。
library;

import 'package:flutter/foundation.dart';

class MovieVm extends ChangeNotifier {
  /// 六个分类入口（渐变圆形底 + emoji）。
  final List<Map<String, dynamic>> cats = const [
    {'emoji': '🎬', 'label': '电影/影院', 'c1': 0xFFFFD9A8, 'c2': 0xFFFFB560},
    {'emoji': '🎤', 'label': '演唱会', 'c1': 0xFFFFC2D2, 'c2': 0xFFFF8FAE},
    {'emoji': '🎭', 'label': '演出', 'c1': 0xFFD6C6FF, 'c2': 0xFFB096FF},
    {'emoji': '🎙️', 'label': '喜剧脱口秀', 'c1': 0xFFFFB9C9, 'c2': 0xFFFF7C9C},
    {'emoji': '🖼️', 'label': '休闲展览', 'c1': 0xFFC9C0FF, 'c2': 0xFF8E7DFF},
    {'emoji': '🎪', 'label': '爆款', 'c1': 0xFFFFC8B0, 'c2': 0xFFFF8F66},
  ];

  /// 并排的两张推广卡。
  final List<Map<String, dynamic>> duos = const [
    {
      'title': '🎫 抢票播报站',
      'more': '薛之谦杭州',
      'image': 'assets/poster3.jpg',
      'name': '2026 欧阳娜娜「Playli…',
      'tip': '正在热抢 ⚡',
    },
    {
      'title': '🛍️ 爆款周边',
      'more': 'MmmGoods',
      'image': 'assets/poster1.jpg',
      'name': '复仇者联盟 5 新品热卖',
      'tip': '官方正版 🎁',
    },
  ];

  /// 热门电影演出的海报。
  final List<Map<String, dynamic>> posters = const [
    {'image': 'assets/poster1.jpg', 'tag': 'IMAX 2D', 'title': '饥饿游戏: 鸣…', 'rating': '暂无评分'},
    {'image': 'assets/poster2.jpg', 'tag': '中国巨幕', 'title': '神探之痕迹', 'rating': '猫眼评分 9.6'},
    {'image': 'assets/poster3.jpg', 'tag': 'IMAX 2D', 'title': '生化危机：终…', 'rating': '暂无评分'},
    {'image': 'assets/poster4.jpg', 'tag': 'CINITY', 'title': '什么夫妇', 'rating': '猫眼评分 9.1'},
    {'image': 'assets/poster_mud.jpg', 'tag': '2D', 'title': '泥面人', 'rating': '猫眼评分 8.2'},
    {'image': 'assets/poster_war.jpg', 'tag': 'CGS', 'title': '超感官刺激', 'rating': '猫眼评分 8.9'},
    {'image': 'assets/poster_magic.jpg', 'tag': '3D', 'title': '魔法秘境', 'rating': '猫眼评分 8.6'},
    {'image': 'assets/poster_scary.jpg', 'tag': '2D', 'title': '吓人又好笑', 'rating': '猫眼评分 7.8'},
  ];

  /// 待映电影的海报（角标为想看人数）。
  final List<Map<String, dynamic>> waiting = const [
    {'image': 'assets/poster3.jpg', 'count': '86.1万想看'},
    {'image': 'assets/poster1.jpg', 'count': '1.2万想看'},
    {'image': 'assets/poster4.jpg', 'count': '3.5万想看'},
    {'image': 'assets/poster2.jpg', 'count': '613想看'},
    {'image': 'assets/poster_traces.jpg', 'count': '12.6万想看'},
    {'image': 'assets/poster_mud.jpg', 'count': '4.8万想看'},
    {'image': 'assets/poster_magic.jpg', 'count': '2.3万想看'},
    {'image': 'assets/poster_war.jpg', 'count': '6.4万想看'},
  ];
}
