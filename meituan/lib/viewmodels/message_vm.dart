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
    {
      'image': 'assets/duck.jpg',
      'title': '京兆刘福记(新街口店)',
      'desc': '[订单动态] 您的烤鸭套餐已出餐，骑手正在取餐',
      'date': '26/11/07',
      'orange': true,
    },
    {
      'image': 'assets/burger.jpg',
      'title': '麦当劳(墨香路店)',
      'desc': '[优惠券] 您有一张 5 元早餐券即将过期',
      'date': '26/11/05',
      'orange': false,
    },
    {
      'image': 'assets/cherries.jpg',
      'title': '小象超市(玄武红山店)',
      'desc': '[订单动态] 车厘子已送达，坏果包赔随时可用',
      'date': '26/11/03',
      'orange': false,
    },
    {
      'image': 'assets/spa.jpg',
      'title': '洛尘轩轻奢SPA养生',
      'desc': '[预约提醒] 您预约的 90 分钟 SPA 明天 14:00 到店',
      'date': '26/10/28',
      'orange': true,
    },
    {
      'image': 'assets/hotel_room.jpg',
      'title': '金鹰国际酒店',
      'desc': '[订单动态] 入住成功，退房时间为明日 12:00',
      'date': '26/10/21',
      'orange': false,
    },
    {
      'image': 'assets/skewers.jpg',
      'title': '木屋烧烤(1912街区店)',
      'desc': '[邀您点评] 深夜撸串还满意吗？写评价得 10 积分',
      'date': '26/10/15',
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
    {
      'emoji': '⚡',
      'avatarBg': 0xFFEEF4FF,
      'title': '美团闪购',
      'desc': '[配送提醒] 您的闪购订单预计 15 分钟后送达',
      'date': '26/09/28',
      'orange': false,
    },
    {
      'emoji': '🎫',
      'avatarBg': 0xFFFFF2CC,
      'title': '美团神券',
      'desc': '[神券到账] 您有一张满 50 减 10 的神券待使用',
      'date': '26/09/20',
      'orange': true,
    },
    {
      'emoji': '🏨',
      'avatarBg': 0xFFE8F1FF,
      'title': '美团酒店',
      'desc': '[价格提醒] 您收藏的酒店降价了，直降 120 元',
      'date': '26/09/12',
      'orange': false,
    },
    {
      'emoji': '🎬',
      'avatarBg': 0xFFFFEDF3,
      'title': '猫眼电影',
      'desc': '[观影提醒] 《神探之痕迹》明天 19:30 开场',
      'date': '26/09/05',
      'orange': false,
    },
    {
      'emoji': '🧾',
      'avatarBg': 0xFFEAF8E7,
      'title': '美团客服',
      'desc': '[服务进度] 您的退款申请已处理完成',
      'date': '26/08/29',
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
