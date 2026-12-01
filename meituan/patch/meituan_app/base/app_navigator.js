// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/base/app_navigator.dart 自动生成
// 重新生成：dart run build_runner build

import '../../flutter.js';

// 模型 MpRoutes
export class MpRoutes {
  constructor() {
  }
  // 命名构造 MpRoutes._
  static _(args) {
    const __o = new MpRoutes(args);
    return __o;
  }
}
MpRoutes.home = "/home";
MpRoutes.video = "/video";
MpRoutes.message = "/message";
MpRoutes.cart = "/cart";
MpRoutes.mine = "/mine";
MpRoutes.waimai = "/waimai";
MpRoutes.waimaiShop = "/waimai/shop";
MpRoutes.waimaiOrder = "/waimai/order";
MpRoutes.waimaiPay = "/waimai/pay";
MpRoutes.waimaiDone = "/waimai/done";
MpRoutes.tuangou = "/tuangou";
MpRoutes.tuangouDetail = "/tuangou/detail";
MpRoutes.tuangouOrder = "/tuangou/order";
MpRoutes.tuangouPay = "/tuangou/pay";
MpRoutes.tuangouDone = "/tuangou/done";
MpRoutes.travel = "/travel";
MpRoutes.travelHotelList = "/travel/hotel/list";
MpRoutes.travelTrainList = "/travel/train/list";
MpRoutes.travelHotel = "/travel/hotel";
MpRoutes.travelHotelOrder = "/travel/hotel/order";
MpRoutes.travelHotelDone = "/travel/hotel/done";
MpRoutes.travelTrain = "/travel/train";
MpRoutes.travelTrainDone = "/travel/train/done";
MpRoutes.paotui = "/paotui";
MpRoutes.movie = "/movie";
MpRoutes.movieDetail = "/movie/detail";
MpRoutes.movieCinema = "/movie/cinema";
MpRoutes.movieDone = "/movie/done";
MpRoutes.leisure = "/leisure";
MpRoutes.flash = "/flash";
MpRoutes.flashStore = "/flash/store";
MpRoutes.flashDone = "/flash/done";
MpRoutes.flashCategory = "/flash/category";
MpRoutes.flashCart = "/flash/cart";
MpRoutes.market = "/market";
MpRoutes.cartConfirm = "/cart/confirm";
MpRoutes.cartPay = "/cart/pay";
MpRoutes.cartDone = "/cart/done";
MpRoutes.medicine = "/medicine";
MpRoutes.medicineList = "/medicine/list";
MpRoutes.medicineDetail = "/medicine/detail";
MpRoutes.medicineDone = "/medicine/done";
MpRoutes.fruit = "/fruit";
MpRoutes.shop = "/shop";
MpRoutes.coupon = "/coupon";
MpRoutes.massageStore = "/massage/store";
MpRoutes.massageDone = "/massage/done";
MpRoutes.movieShows = "/movie/shows";
MpRoutes.travelFavorites = "/travel/favorites";
MpRoutes.travelAssistant = "/travel/assistant";
MpRoutes.leisureNearby = "/leisure/nearby";
MpRoutes.marketCategory = "/market/category";
MpRoutes.marketGuarantee = "/market/guarantee";
MpRoutes.flashBirthday = "/flash/birthday";
MpRoutes.flashHome = "/flash/home";
MpRoutes.profile = "/profile";
MpRoutes.settings = "/settings";
MpRoutes.settingsPermissions = "/settings/permissions";
MpRoutes.settingsAbout = "/settings/about";

// 模型 AppNavigator
export class AppNavigator {
  constructor() {
  }
  static openTab(route) {
    return _app_host_.invoke("openTab", Array.prototype.slice.call(arguments));
  }
  static openPage(route) {
    return _app_host_.invoke("openPage", Array.prototype.slice.call(arguments));
  }
  static back() {
    return _app_host_.invoke("back", Array.prototype.slice.call(arguments));
  }
  static openSettings() {
    return _app_host_.invoke("openSettings", Array.prototype.slice.call(arguments));
  }
  static openPermissionSettings() {
    return _app_host_.invoke("openPermissionSettings", Array.prototype.slice.call(arguments));
  }
  static openAbout() {
    return _app_host_.invoke("openAbout", Array.prototype.slice.call(arguments));
  }
  static async appVersion() {
    return _app_host_.invoke("appVersion", Array.prototype.slice.call(arguments));
  }
  static async patchCacheBytes() {
    return _app_host_.invoke("patchCacheBytes", Array.prototype.slice.call(arguments));
  }
  static async clearPatchCache() {
    return _app_host_.invoke("clearPatchCache", Array.prototype.slice.call(arguments));
  }
  static backTo(route) {
    return _app_host_.invoke("backTo", Array.prototype.slice.call(arguments));
  }
  static async openRouteModePanel() {
    return _app_host_.invoke("openRouteModePanel", Array.prototype.slice.call(arguments));
  }
  static async scanQrCode() {
    return _app_host_.invoke("scanQrCode", Array.prototype.slice.call(arguments));
  }
  static async openAddressSheet(addresses, selected) {
    return _app_host_.invoke("openAddressSheet", Array.prototype.slice.call(arguments));
  }
  static async closeAddressSheet(index) {
    return _app_host_.invoke("closeAddressSheet", Array.prototype.slice.call(arguments));
  }
  static async showOptionSheet(title, options) {
    return _app_host_.invoke("showOptionSheet", Array.prototype.slice.call(arguments));
  }
  static async toast(message) {
    return _app_host_.invoke("toast", Array.prototype.slice.call(arguments));
  }
}

