/// 小象超市页 VM：会员卡 / 分类宫格 / 横幅 / 三栏入口 / 底部导航的页面数据。
///
/// 页面只负责渲染，数据集中在这里（`ChangeNotifier` + Provider）。
/// 数据项用 map 描述：
/// - 颜色写 `0xAARRGGBB` 整数，View 侧 `Color(...)` 还原；
/// - 可选字段缺省即不渲染。
library;

import 'package:flutter/foundation.dart';

class MarketVm extends ChangeNotifier {
  /// 底部二级导航项，形如「👍|推荐」。
  final List<String> navItems = const [
    '👍|推荐',
    '▦|分类',
    '🛡️|不回本包退',
    '🛒|购物车',
    '🙂|我的',
  ];

  /// 当前选中项。
  final int navActive = 0;

  /// 顶部标题 / 定位 / 搜索框提示 / 搜索按钮文案。
  final Map<String, dynamic> header = const {
    'title': '小象超市',
    'location': '📍 跃新园小区-4栋',
    'hint': '车厘子礼盒139.9元',
    'search': '搜索',
  };

  /// 会员卡文案。
  final Map<String, dynamic> member = const {
    'title': '小象会员专享权益',
    'sub': '预计年省1025元，不回本包退',
    'cta': '去开卡',
  };

  /// 会员卡内的四个权益入口。
  final List<Map<String, dynamic>> memberTiles = const [
    {'emoji': '🏷️', 'label': '会员折上折'},
    {'emoji': '🚚', 'label': '周周免运费'},
    {'emoji': '🛡️', 'label': '不回本包退'},
    {'emoji': '🎧', 'label': '专属客服'},
  ];

  /// 分类宫格：15 个分类，按 5 个一行排 3 行，图标底色循环四种。
  final List<Map<String, dynamic>> cats = const [
    {'emoji': '🍒', 'label': '水果鲜花', 'color': 0xFFFFF4E6},
    {'emoji': '🥦', 'label': '蔬菜豆制品', 'color': 0xFFEFF8E9},
    {'emoji': '🥩', 'label': '肉禽蛋', 'color': 0xFFEAF4FF},
    {'emoji': '🐟', 'label': '海鲜水产', 'color': 0xFFFFEFEF},
    {'emoji': '🥛', 'label': '乳品烘焙', 'color': 0xFFFFF4E6},
    {'emoji': '🍱', 'label': '熟食快手菜', 'color': 0xFFEFF8E9},
    {'emoji': '🥟', 'label': '冻品面点', 'color': 0xFFEAF4FF},
    {'emoji': '🍺', 'label': '酒水饮料', 'color': 0xFFFFEFEF},
    {'emoji': '🍪', 'label': '休闲零食', 'color': 0xFFFFF4E6},
    {'emoji': '🍚', 'label': '粮油调味', 'color': 0xFFEFF8E9},
    {'emoji': '🍲', 'label': '火锅到家', 'color': 0xFFEAF4FF},
    {'emoji': '🐘', 'label': '小象独家', 'color': 0xFFFFEFEF},
    {'emoji': '🧴', 'label': '日用清洁', 'color': 0xFFFFF4E6},
    {'emoji': '💄', 'label': '个护美妆', 'color': 0xFFEFF8E9},
    {'emoji': '🥗', 'label': '轻食沙拉', 'color': 0xFFEAF4FF},
  ];

  /// 车厘子横幅。
  final Map<String, dynamic> banner = const {
    'image': 'assets/cherries.jpg',
    'label': 'GO ›',
  };

  /// 两个好物栏（各带两张缩略图）。
  final List<Map<String, dynamic>> columns = const [
    {
      'title': '🌙 夜场秒杀',
      'sub': '每晚6点 准时开抢',
      'images': ['assets/tomato_mix.jpg', 'assets/veg.jpg'],
    },
    {
      'title': '✅ 严选好物',
      'sub': '品质保障 · 假一赔十',
      'images': ['assets/latte.jpg', 'assets/tomato_plain.jpg'],
    },
  ];

  /// 第三栏领券入口。
  final Map<String, dynamic> coupon = const {
    'title': '🎫 领券',
    'sub': '福利中心 · 每天领',
    'emoji': '🧧',
  };
}
