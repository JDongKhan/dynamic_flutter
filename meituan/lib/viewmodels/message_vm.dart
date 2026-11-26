/// 消息页 VM：快捷卡片 / 消息列表 / 满意度问卷的页面数据。
///
/// 页面只负责渲染，数据集中在这里（`ChangeNotifier` + Provider）。
/// 数据项用 map 描述（与首页 / 购物车的数据形态一致）：
/// - 颜色写 `0xAARRGGBB` 整数，View 侧 `Color(...)` 还原；
/// - 可选项缺省即不渲染（如头像图片 / 表情）。
library;

import 'package:flutter/foundation.dart';

class MessageVm extends ChangeNotifier {
  /// 快捷卡片：前两张并排，第三张整宽（`wide: true`）。
  final List<Map<String, dynamic>> quickCards = const [
    {
      'title': '订单动态',
      'color': 0xFF2F7BFF,
      'bg1': 0xFFEEF4FF,
      'bg2': 0xFFE3EDFF,
      'icon': '⚡',
      'name': '美团闪购',
      'desc': '商品已送达',
      'wide': false,
    },
    {
      'title': '服务提醒',
      'color': 0xFFFF4D6D,
      'bg1': 0xFFFFF0F3,
      'bg2': 0xFFFFE7EC,
      'icon': '💳',
      'name': '美团钱包',
      'desc': '您月付11月账单…',
      'wide': false,
    },
    {
      'title': '粉丝福利',
      'color': 0xFFE09A00,
      'bg1': 0xFFFFF8E3,
      'bg2': 0xFFFFF2CC,
      'icon': '🎁',
      'name': '曼玲粥（墨香路…',
      'desc': '您收到一张满35…',
      'wide': true,
    },
  ];

  /// 「2周前的消息」列表（带订单图片）。
  final List<Map<String, dynamic>> recent = const [
    {
      'image': 'assets/food_table.jpg',
      'title': '李真彪盆盆水煮鱼(月苑店)',
      'desc': '[优惠券] 您收到一张满25减2的李真彪…',
      'date': '26/11/10',
      'orange': false,
    },
    {
      'image': 'assets/buffet.jpg',
      'title': '锅圈食汇火锅烧烤超市(板仓…',
      'desc': '[邀您点评] 订单已送达，来评价一下吧～',
      'date': '26/11/08',
      'orange': false,
    },
  ];

  /// 更早的消息列表（emoji 头像）。
  final List<Map<String, dynamic>> earlier = const [
    {
      'emoji': '💬',
      'avatarBg': 0xFFDDF7E3,
      'title': '已结束聊天',
      'desc': '您的订单已送达，如有配送问题，可先联…',
      'date': '26/11/08',
      'orange': false,
    },
    {
      'emoji': '🏪',
      'avatarBg': 0xFFFFE2CE,
      'title': '美团官方补贴店',
      'desc': '[请您核对订单信息]',
      'date': '26/10/08',
      'orange': true,
    },
    {
      'emoji': '🛒',
      'avatarBg': 0xFFE3F3E6,
      'title': '邻里生活万人药房旗舰店(快…',
      'desc': '[请您核对订单信息]',
      'date': '26/10/02',
      'orange': false,
    },
  ];

  /// 满意度问卷的五个档位。
  final List<Map<String, dynamic>> scale = const [
    {'score': '1', 'label': '非常困难'},
    {'score': '2', 'label': '比较困难'},
    {'score': '3', 'label': '一般'},
    {'score': '4', 'label': '比较容易'},
    {'score': '5', 'label': '非常容易'},
  ];
}
