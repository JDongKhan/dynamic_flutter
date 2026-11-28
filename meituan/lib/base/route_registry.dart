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

/// 全部路由：5 个主 Tab + 8 个场景页，均有 JS 版本。
const List<MpRouteInfo> mpRouteInfos = <MpRouteInfo>[
  MpRouteInfo(
    route: '/',
    label: '主壳',
    group: '主壳',
    hasJs: true,
    component: 'MainShell',
    entry: 'pages/main_shell.js',
  ),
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
  MpRouteInfo(
    route: MpRoutes.waimai,
    label: '外卖',
    group: '场景页',
    hasJs: true,
    component: 'WaimaiPage',
    entry: 'pages/waimai_page.js',
  ),
  MpRouteInfo(
    route: MpRoutes.waimaiShop,
    label: '外卖·点菜',
    group: '外卖流程',
    hasJs: true,
    component: 'WaimaiShopPage',
    entry: 'pages/waimai_shop_page.js',
  ),
  MpRouteInfo(
    route: MpRoutes.waimaiOrder,
    label: '外卖·确认订单',
    group: '外卖流程',
    hasJs: true,
    component: 'WaimaiOrderPage',
    entry: 'pages/waimai_order_page.js',
  ),
  MpRouteInfo(
    route: MpRoutes.waimaiPay,
    label: '外卖·收银台',
    group: '外卖流程',
    hasJs: true,
    component: 'WaimaiPayPage',
    entry: 'pages/waimai_pay_page.js',
  ),
  MpRouteInfo(
    route: MpRoutes.waimaiDone,
    label: '外卖·支付成功',
    group: '外卖流程',
    hasJs: true,
    component: 'WaimaiDonePage',
    entry: 'pages/waimai_done_page.js',
  ),
  MpRouteInfo(
    route: MpRoutes.tuangou,
    label: '团购',
    group: '场景页',
    hasJs: true,
    component: 'TuangouPage',
    entry: 'pages/tuangou_page.js',
  ),
  MpRouteInfo(
    route: MpRoutes.tuangouDetail,
    label: '团购·详情',
    group: '团购流程',
    hasJs: true,
    component: 'TuangouDetailPage',
    entry: 'pages/tuangou_detail_page.js',
  ),
  MpRouteInfo(
    route: MpRoutes.tuangouOrder,
    label: '团购·确认订单',
    group: '团购流程',
    hasJs: true,
    component: 'TuangouOrderPage',
    entry: 'pages/tuangou_order_page.js',
  ),
  MpRouteInfo(
    route: MpRoutes.tuangouPay,
    label: '团购·收银台',
    group: '团购流程',
    hasJs: true,
    component: 'TuangouPayPage',
    entry: 'pages/tuangou_pay_page.js',
  ),
  MpRouteInfo(
    route: MpRoutes.tuangouDone,
    label: '团购·支付成功',
    group: '团购流程',
    hasJs: true,
    component: 'TuangouDonePage',
    entry: 'pages/tuangou_done_page.js',
  ),
  MpRouteInfo(
    route: MpRoutes.travel,
    label: '酒店旅行',
    group: '场景页',
    hasJs: true,
    component: 'TravelPage',
    entry: 'pages/travel_page.js',
  ),
  MpRouteInfo(
    route: MpRoutes.travelHotelList,
    label: '酒店·查询列表',
    group: '酒店旅行流程',
    hasJs: true,
    component: 'TravelHotelListPage',
    entry: 'pages/travel_hotel_list_page.js',
  ),
  MpRouteInfo(
    route: MpRoutes.travelTrainList,
    label: '火车·查询列表',
    group: '酒店旅行流程',
    hasJs: true,
    component: 'TravelTrainListPage',
    entry: 'pages/travel_train_list_page.js',
  ),
  MpRouteInfo(
    route: MpRoutes.travelHotel,
    label: '酒店·详情',
    group: '酒店旅行流程',
    hasJs: true,
    component: 'TravelHotelPage',
    entry: 'pages/travel_hotel_page.js',
  ),
  MpRouteInfo(
    route: MpRoutes.travelHotelOrder,
    label: '酒店·确认订单',
    group: '酒店旅行流程',
    hasJs: true,
    component: 'TravelHotelOrderPage',
    entry: 'pages/travel_hotel_order_page.js',
  ),
  MpRouteInfo(
    route: MpRoutes.travelHotelDone,
    label: '酒店·支付成功',
    group: '酒店旅行流程',
    hasJs: true,
    component: 'TravelHotelDonePage',
    entry: 'pages/travel_hotel_done_page.js',
  ),
  MpRouteInfo(
    route: MpRoutes.travelTrain,
    label: '火车·车次预订',
    group: '酒店旅行流程',
    hasJs: true,
    component: 'TravelTrainPage',
    entry: 'pages/travel_train_page.js',
  ),
  MpRouteInfo(
    route: MpRoutes.travelTrainDone,
    label: '火车·订单提交',
    group: '酒店旅行流程',
    hasJs: true,
    component: 'TravelTrainDonePage',
    entry: 'pages/travel_train_done_page.js',
  ),
  MpRouteInfo(
    route: MpRoutes.paotui,
    label: '跑腿',
    group: '场景页',
    hasJs: true,
    component: 'PaotuiPage',
    entry: 'pages/paotui_page.js',
  ),
  MpRouteInfo(
    route: MpRoutes.movie,
    label: '电影演出',
    group: '场景页',
    hasJs: true,
    component: 'MoviePage',
    entry: 'pages/movie_page.js',
  ),
  MpRouteInfo(
    route: MpRoutes.leisure,
    label: '休闲玩乐',
    group: '场景页',
    hasJs: true,
    component: 'LeisurePage',
    entry: 'pages/leisure_page.js',
  ),
  MpRouteInfo(
    route: MpRoutes.flash,
    label: '闪购',
    group: '场景页',
    hasJs: true,
    component: 'FlashPage',
    entry: 'pages/flash_page.js',
  ),
  MpRouteInfo(
    route: MpRoutes.flashStore,
    label: '闪购店铺',
    group: '闪购流程',
    hasJs: true,
    component: 'FlashStorePage',
    entry: 'pages/flash_store_page.js',
  ),
  MpRouteInfo(
    route: MpRoutes.flashDone,
    label: '闪购支付成功',
    group: '闪购流程',
    hasJs: true,
    component: 'FlashDonePage',
    entry: 'pages/flash_done_page.js',
  ),
  MpRouteInfo(
    route: MpRoutes.market,
    label: '小象超市',
    group: '场景页',
    hasJs: true,
    component: 'MarketPage',
    entry: 'pages/market_page.js',
  ),
  MpRouteInfo(
    route: MpRoutes.flashCategory,
    label: '小象超市分类',
    group: '闪购流程',
    hasJs: true,
    component: 'FlashCategoryPage',
    entry: 'pages/flash_category_page.js',
  ),
  MpRouteInfo(
    route: MpRoutes.flashCart,
    label: '小象超市购物车',
    group: '闪购流程',
    hasJs: true,
    component: 'FlashCartPage',
    entry: 'pages/flash_cart_page.js',
  ),
  MpRouteInfo(
    route: MpRoutes.medicine,
    label: '看病买药',
    group: '看病买药流程',
    hasJs: true,
    component: 'MedicinePage',
    entry: 'pages/medicine_page.js',
  ),
  MpRouteInfo(
    route: MpRoutes.medicineList,
    label: '药品列表',
    group: '看病买药流程',
    hasJs: true,
    component: 'MedicineListPage',
    entry: 'pages/medicine_list_page.js',
  ),
  MpRouteInfo(
    route: MpRoutes.medicineDetail,
    label: '药品详情',
    group: '看病买药流程',
    hasJs: true,
    component: 'MedicineDetailPage',
    entry: 'pages/medicine_detail_page.js',
  ),
  MpRouteInfo(
    route: MpRoutes.medicineDone,
    label: '买药支付成功',
    group: '看病买药流程',
    hasJs: true,
    component: 'MedicineDonePage',
    entry: 'pages/medicine_done_page.js',
  ),
  MpRouteInfo(
    route: MpRoutes.massageStore,
    label: '按摩店铺详情',
    group: '按摩足疗流程',
    hasJs: true,
    component: 'MassageStorePage',
    entry: 'pages/massage_store_page.js',
  ),
  MpRouteInfo(
    route: MpRoutes.massageDone,
    label: '团购券码',
    group: '按摩足疗流程',
    hasJs: true,
    component: 'MassageDonePage',
    entry: 'pages/massage_done_page.js',
  ),
  MpRouteInfo(
    route: MpRoutes.movieDetail,
    label: '影片详情',
    group: '电影演出流程',
    hasJs: true,
    component: 'MovieDetailPage',
    entry: 'pages/movie_detail_page.js',
  ),
  MpRouteInfo(
    route: MpRoutes.movieCinema,
    label: '影院场次',
    group: '电影演出流程',
    hasJs: true,
    component: 'MovieCinemaPage',
    entry: 'pages/movie_cinema_page.js',
  ),
  MpRouteInfo(
    route: MpRoutes.movieDone,
    label: '购票成功',
    group: '电影演出流程',
    hasJs: true,
    component: 'MovieDonePage',
    entry: 'pages/movie_done_page.js',
  ),
];

MpRouteInfo? mpRouteInfoOf(String route) {
  for (final info in mpRouteInfos) {
    if (info.route == route) return info;
  }
  return null;
}
