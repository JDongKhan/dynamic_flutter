/// 路由清单：路由名 / 展示名 / 是否有 JS 产物。
///
/// 这里是宿主侧的元数据（不参与翻译）：供路由模式面板与 App 路由表使用。
library;

import 'app_navigator.dart';

class MpRouteInfo {
  const MpRouteInfo({
    required this.route,
    required this.label,
    required this.group,
    this.hasJs = false,
    this.component = '',
    this.entry = '',
  });

  final String route;
  final String label;
  final String group;

  /// 是否有对应的 JS 产物（可被接口切换为 JS 版本）。
  final bool hasJs;

  /// JS 入口组件名与产物相对路径（hasJs 时有效）。
  final String component;
  final String entry;
}

/// 全部路由：5 个主 tab（均有 JS 版本）+ 8 个场景页（仅原生）。
const List<MpRouteInfo> mpRouteInfos = <MpRouteInfo>[
  MpRouteInfo(
    route: MpRoutes.home,
    label: '首页',
    group: '主 Tab',
    hasJs: true,
    component: 'HomePage',
    entry: 'pages/home_page.js',
  ),
  MpRouteInfo(
    route: MpRoutes.video,
    label: '视频',
    group: '主 Tab',
    hasJs: true,
    component: 'VideoPage',
    entry: 'pages/video_page.js',
  ),
  MpRouteInfo(
    route: MpRoutes.message,
    label: '消息',
    group: '主 Tab',
    hasJs: true,
    component: 'MessagePage',
    entry: 'pages/message_page.js',
  ),
  MpRouteInfo(
    route: MpRoutes.cart,
    label: '购物车',
    group: '主 Tab',
    hasJs: true,
    component: 'CartPage',
    entry: 'pages/cart_page.js',
  ),
  MpRouteInfo(
    route: MpRoutes.mine,
    label: '我的',
    group: '主 Tab',
    hasJs: true,
    component: 'MinePage',
    entry: 'pages/mine_page.js',
  ),
  MpRouteInfo(route: MpRoutes.waimai, label: '外卖', group: '场景页'),
  MpRouteInfo(route: MpRoutes.tuangou, label: '团购', group: '场景页'),
  MpRouteInfo(route: MpRoutes.travel, label: '酒店旅行', group: '场景页'),
  MpRouteInfo(route: MpRoutes.paotui, label: '跑腿', group: '场景页'),
  MpRouteInfo(route: MpRoutes.movie, label: '电影演出', group: '场景页'),
  MpRouteInfo(route: MpRoutes.leisure, label: '休闲玩乐', group: '场景页'),
  MpRouteInfo(route: MpRoutes.flash, label: '闪购', group: '场景页'),
  MpRouteInfo(route: MpRoutes.market, label: '小象超市', group: '场景页'),
];

MpRouteInfo? mpRouteInfoOf(String route) {
  for (final info in mpRouteInfos) {
    if (info.route == route) return info;
  }
  return null;
}
