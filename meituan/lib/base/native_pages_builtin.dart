/// 内置原生页面的注册（宿主专用，不参与翻译）。
///
/// 这里的键与 `assets/api/route_mode.json` 里每条路由的 `native` 字段一一对应；
/// 配置把一个路由指向新键、而这里没注册，运行时才会给出「未注册」错误页。
library;

import '../pages/cart_confirm_page.dart';
import '../pages/cart_done_page.dart';
import '../pages/cart_page.dart';
import '../pages/cart_pay_page.dart';
import '../pages/flash_cart_page.dart';
import '../pages/flash_category_page.dart';
import '../pages/flash_done_page.dart';
import '../pages/collection_page.dart';
import '../pages/coupon_page.dart';
import '../pages/flash_page.dart';
import '../pages/flash_store_page.dart';
import '../pages/fruit_page.dart';
import '../pages/goods_detail_page.dart';
import '../pages/home_page.dart';
import '../pages/leisure_page.dart';
import '../pages/market_page.dart';
import '../pages/massage_done_page.dart';
import '../pages/massage_store_page.dart';
import '../pages/medicine_detail_page.dart';
import '../pages/medicine_done_page.dart';
import '../pages/medicine_list_page.dart';
import '../pages/medicine_page.dart';
import '../pages/message_page.dart';
import '../pages/message_detail_page.dart';
import '../pages/mine_page.dart';
import '../pages/order_detail_page.dart';
import '../pages/orders_page.dart';
import '../pages/about_page.dart';
import '../pages/permission_settings_page.dart';
import '../pages/profile_page.dart';
import '../pages/settings_page.dart';
import '../pages/shop_page.dart';
import '../pages/simple_page.dart';
import '../pages/movie_cinema_page.dart';
import '../pages/movie_detail_page.dart';
import '../pages/movie_done_page.dart';
import '../pages/movie_page.dart';
import '../pages/paotui_page.dart';
import '../pages/travel_hotel_done_page.dart';
import '../pages/travel_hotel_list_page.dart';
import '../pages/travel_hotel_order_page.dart';
import '../pages/travel_hotel_page.dart';
import '../pages/travel_page.dart';
import '../pages/travel_train_done_page.dart';
import '../pages/travel_train_list_page.dart';
import '../pages/travel_train_page.dart';
import '../pages/tuangou_detail_page.dart';
import '../pages/tuangou_done_page.dart';
import '../pages/tuangou_order_page.dart';
import '../pages/tuangou_page.dart';
import '../pages/tuangou_pay_page.dart';
import '../pages/video_page.dart';
import '../pages/waimai_done_page.dart';
import '../pages/waimai_order_page.dart';
import '../pages/waimai_page.dart';
import '../pages/waimai_pay_page.dart';
import '../pages/waimai_shop_page.dart';
import 'native_pages.dart';

/// 注册全部内置原生实现（`main()` 里调用一次）。
void registerBuiltinNativePages() {
  // 主 Tab（在主壳内原位切换，不是独立路由页）
  registerNativePage('home', (_) => const HomePage());
  registerNativePage('video', (_) => const VideoPage());
  registerNativePage('message', (_) => const MessagePage());
  registerNativePage('cart', (_) => const CartPage());
  registerNativePage('mine', (_) => const MinePage());

  // 购物车流程
  registerNativePage('cartConfirm', (_) => const CartConfirmPage());
  registerNativePage('cartPay', (_) => const CartPayPage());
  registerNativePage('cartDone', (_) => const CartDonePage());

  // 外卖
  registerNativePage('waimai', (_) => const WaimaiPage());
  registerNativePage('waimaiShop', (_) => const WaimaiShopPage());
  registerNativePage('waimaiOrder', (_) => const WaimaiOrderPage());
  registerNativePage('waimaiPay', (_) => const WaimaiPayPage());
  registerNativePage('waimaiDone', (_) => const WaimaiDonePage());

  // 团购
  registerNativePage('tuangou', (_) => const TuangouPage());
  registerNativePage('tuangouDetail', (_) => const TuangouDetailPage());
  registerNativePage('tuangouOrder', (_) => const TuangouOrderPage());
  registerNativePage('tuangouPay', (_) => const TuangouPayPage());
  registerNativePage('tuangouDone', (_) => const TuangouDonePage());

  // 酒店旅行（同一页面按 tab 参数切内容）
  registerNativePage('travel', (q) => TravelPage(tab: intQuery(q, 'tab', 0)));
  registerNativePage('travelHotelList', (_) => const TravelHotelListPage());
  registerNativePage('travelTrainList', (_) => const TravelTrainListPage());
  registerNativePage('travelHotel', (_) => const TravelHotelPage());
  registerNativePage('travelHotelOrder', (_) => const TravelHotelOrderPage());
  registerNativePage('travelHotelDone', (_) => const TravelHotelDonePage());
  registerNativePage('travelTrain', (_) => const TravelTrainPage());
  registerNativePage('travelTrainDone', (_) => const TravelTrainDonePage());

  // 跑腿 / 休闲玩乐 / 闪购 / 小象超市
  registerNativePage('paotui', (_) => const PaotuiPage());
  registerNativePage('leisure', (_) => const LeisurePage());
  registerNativePage('flash', (_) => const FlashPage());
  registerNativePage('flashStore', (_) => const FlashStorePage());
  registerNativePage('flashDone', (_) => const FlashDonePage());
  registerNativePage('market', (_) => const MarketPage());
  registerNativePage('flashCategory', (_) => const FlashCategoryPage());
  registerNativePage('flashCart', (_) => const FlashCartPage());

  // 看病买药
  registerNativePage('medicine', (_) => const MedicinePage());
  registerNativePage('medicineList', (_) => const MedicineListPage());
  registerNativePage('medicineDetail', (_) => const MedicineDetailPage());
  registerNativePage('medicineDone', (_) => const MedicineDonePage());

  // 按摩足疗
  registerNativePage('massageStore', (_) => const MassageStorePage());
  registerNativePage('massageDone', (_) => const MassageDonePage());

  // 商品详情 / 消息详情 / 订单 / 个人中心 / 通用说明页
  registerNativePage('goodsDetail', (_) => const GoodsDetailPage());
  registerNativePage('messageDetail', (_) => const MessageDetailPage());
  registerNativePage('orders', (_) => const OrdersPage());
  registerNativePage('orderDetail', (_) => const OrderDetailPage());
  registerNativePage('profile', (_) => const ProfilePage());
  registerNativePage('settings', (_) => const SettingsPage());
  registerNativePage(
    'permissionSettings',
    (_) => const PermissionSettingsPage(),
  );
  registerNativePage('about', (_) => const AboutPage());
  registerNativePage('simplePage', (_) => const SimplePage());

  // 首页活动落地页
  registerNativePage('fruitPage', (_) => const FruitPage());
  registerNativePage('shopPage', (_) => const ShopPage());
  registerNativePage('couponPage', (_) => const CouponPage());

  // 电影演出
  registerNativePage('movie', (_) => const MoviePage());
  registerNativePage('movieDetail', (_) => const MovieDetailPage());
  registerNativePage('movieCinema', (_) => const MovieCinemaPage());
  registerNativePage('movieDone', (_) => const MovieDonePage());

  // 二级页底栏的分类（共用一屏，内容按 query 的 `cat` 取）
  registerNativePage('collectionPage', (q) => CollectionPage(cat: q['cat'] ?? ''));
}
