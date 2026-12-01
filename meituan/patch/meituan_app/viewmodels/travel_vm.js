// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/viewmodels/travel_vm.dart 自动生成
// 重新生成：dart run build_runner build

import { MpApi } from '../base/api_client.js';
import { AppNavigator } from '../base/app_navigator.js';
import { MpRoutes } from '../base/app_navigator.js';
import { ChangeNotifier } from '../../flutter.js';

// 模型 TravelVm
export class TravelVm extends ChangeNotifier {
  constructor(args) {
    super(args);
    const initialTab = args.initialTab !== undefined ? args.initialTab : 0;
    this.hotelsDoc = null;
    this.hotelDoc = null;
    this.trainsDoc = null;
    this.trainDoc = null;
    this.loading = false;
    this.failed = false;
    this.sortIndex = 0;
    this.chipIndex = 0;
    this.hotelPos = 0;
    this.galleryTab = 0;
    this.detailTab = 0;
    this.roomIndex = (-1);
    this.guestRooms = 1;
    this.orderNo = "";
    this.dateIndex = 0;
    this.swapTipOpen = false;
    this.trainPos = 0;
    this.leg1Seat = 0;
    this.leg2Seat = 0;
    this.passengerIndex = (-1);
    this.login = false;
    this.passengerSheet = false;
    this.trainOrderNo = "";
    this.tab = 0;
    this.hotelSegs = ["国内", "民宿", "钟点房", "短租", "海外"];
    this.hotelTiles = [new Map([["icon", "🏷️"], ["title", "特价酒店"], ["sub", "好酒店 真便宜"]]), new Map([["icon", "🎟️"], ["title", "酒店团购"], ["sub", "全国通兑百元起"]]), new Map([["icon", "🧭"], ["title", "旅行攻略"], ["sub", "美团官方精选"]])];
    this.hotelImages = [new Map([["image", "assets/hotel_room.jpg"], ["cap", "🏨 酒店 · 仓桥直街"]]), new Map([["image", "assets/guesthouse.jpg"], ["cap", "🏠 民宿 · 鲁迅故居"]])];
    this.flightSegs = ["机票", "火车票", "汽车票"];
    this.flightModes = ["单程", "往返"];
    this.flightPrices = [new Map([["label", "南京 → 大连"], ["price", "150"]]), new Map([["label", "南京 → 揭阳"], ["price", "184"]]), new Map([["label", "南京 → 昆明"], ["price", "299"]]), new Map([["label", "南京 → 成都"], ["price", "328"]]), new Map([["label", "南京 → 西安"], ["price", "260"]]), new Map([["label", "南京 → 厦门"], ["price", "345"]]), new Map([["label", "南京 → 三亚"], ["price", "480"]]), new Map([["label", "南京 → 哈尔滨"], ["price", "398"]])];
    this.scenicDeals = [new Map([["image", "assets/lake.jpg"], ["title", "南京欢乐谷【秋假专享】"], ["price", "97"]]), new Map([["image", "assets/museum.jpg"], ["title", "大报恩寺遗址景区"], ["price", "163"]]), new Map([["image", "assets/poster1.jpg"], ["title", "牛首山文化旅游区"], ["price", "88"]]), new Map([["image", "assets/escape.jpg"], ["title", "南京海底世界"], ["price", "128"]]), new Map([["image", "assets/lake.jpg"], ["title", "玄武湖游船双人票"], ["price", "60"]]), new Map([["image", "assets/guesthouse.jpg"], ["title", "老门东·芥子园"], ["price", "45"]]), new Map([["image", "assets/museum.jpg"], ["title", "六朝博物馆特展"], ["price", "30"]]), new Map([["image", "assets/cabin.jpg"], ["title", "汤山矿坑公园"], ["price", "75"]])];
    this.scenicRanks = [new Map([["image", "assets/lake.jpg"], ["title", "南京欢乐谷大摆锤"], ["sub", "必玩乐园 TOP1"]]), new Map([["image", "assets/guesthouse.jpg"], ["title", "红山森林动物园"], ["sub", "周末遛娃 TOP1"]]), new Map([["image", "assets/spa.jpg"], ["title", "汤山温泉度假区"], ["sub", "温泉打卡 TOP1"]]), new Map([["image", "assets/museum.jpg"], ["title", "南京博物院"], ["sub", "人文场馆 TOP1"]]), new Map([["image", "assets/poster1.jpg"], ["title", "牛首山佛顶宫"], ["sub", "建筑美学 TOP1"]]), new Map([["image", "assets/escape.jpg"], ["title", "南京海底世界"], ["sub", "亲子互动 TOP1"]]), new Map([["image", "assets/lake.jpg"], ["title", "玄武湖环湖绿道"], ["sub", "城市漫步 TOP1"]]), new Map([["image", "assets/guesthouse.jpg"], ["title", "老门东历史街区"], ["sub", "夜游打卡 TOP1"]])];
    this.scenicImages = [new Map([["image", "assets/lake.jpg"], ["cap", "金秋出发看世界"]]), new Map([["image", "assets/museum.jpg"], ["cap", "博物馆里过大年"]])];
    this.tourTiles = [new Map([["icon", "👥"], ["title", "跟团游"], ["sub", "小团更省心"]]), new Map([["icon", "🚌"], ["title", "一日游"], ["sub", "周边说走就走"]]), new Map([["icon", "🚗"], ["title", "租车自驾"], ["sub", "自由安排"]]), new Map([["icon", "🎫"], ["title", "亲子"], ["sub", "乐园套餐"]])];
    this.tourNearby = [new Map([["image", "assets/lake.jpg"], ["title", "太湖龙之梦大马戏套餐"], ["sub", "2天1晚"], ["price", "693"], ["corner", "杭州"]]), new Map([["image", "assets/museum.jpg"], ["title", "游园林拙政园·寒山寺"], ["sub", "11.26 周四"], ["price", "63"], ["corner", "苏州"]]), new Map([["image", "assets/lake.jpg"], ["title", "千岛湖环湖骑行 2 日"], ["sub", "2天1晚"], ["price", "588"], ["corner", "淳安"]]), new Map([["image", "assets/guesthouse.jpg"], ["title", "乌镇西栅夜景一日游"], ["sub", "11.28 周六"], ["price", "199"], ["corner", "嘉兴"]]), new Map([["image", "assets/cabin.jpg"], ["title", "汤山温泉私汤 2 日"], ["sub", "2天1晚"], ["price", "760"], ["corner", "南京"]]), new Map([["image", "assets/poster1.jpg"], ["title", "黄山日出 2 日小团"], ["sub", "2天1晚"], ["price", "899"], ["corner", "黄山"]]), new Map([["image", "assets/lake.jpg"], ["title", "扬州早茶·瘦西湖 1 日"], ["sub", "11.29 周日"], ["price", "158"], ["corner", "扬州"]]), new Map([["image", "assets/museum.jpg"], ["title", "无锡灵山大佛 1 日"], ["sub", "11.30 周一"], ["price", "238"], ["corner", "无锡"]])];
    this.tourRoutes = [new Map([["image", "assets/poster1.jpg"], ["title", "故宫博物院·逛胡同听京剧"], ["sub", "5天4晚"], ["price", "1035"], ["corner", "北京"]]), new Map([["image", "assets/lake.jpg"], ["title", "奔赴帕米尔·邂逅白沙湖"], ["sub", "3天2晚"], ["price", "1001"], ["corner", "喀什"]]), new Map([["image", "assets/lake.jpg"], ["title", "云南大理丽江 6 日游"], ["sub", "6天5晚"], ["price", "1680"], ["corner", "云南"]]), new Map([["image", "assets/museum.jpg"], ["title", "西安兵马俑·华清宫"], ["sub", "4天3晚"], ["price", "899"], ["corner", "西安"]]), new Map([["image", "assets/guesthouse.jpg"], ["title", "厦门鼓浪屿慢生活"], ["sub", "4天3晚"], ["price", "1280"], ["corner", "厦门"]]), new Map([["image", "assets/lake.jpg"], ["title", "桂林阳朔山水 5 日"], ["sub", "5天4晚"], ["price", "1450"], ["corner", "桂林"]]), new Map([["image", "assets/cabin.jpg"], ["title", "哈尔滨雪乡 5 日"], ["sub", "5天4晚"], ["price", "2180"], ["corner", "哈尔滨"]]), new Map([["image", "assets/poster2.jpg"], ["title", "成都熊猫基地·都江堰"], ["sub", "4天3晚"], ["price", "980"], ["corner", "成都"]])];
    this.tourImages = [new Map([["image", "assets/lake.jpg"], ["cap", "小团游 · 美团好品"]]), new Map([["image", "assets/poster2.jpg"], ["cap", "经典大团 · 故宫深度游"]])];
    this.tourLines = [new Map([["image", "assets/lake.jpg"], ["title", "绍兴·鲁迅故里+东湖 2日1晚跟团游"], ["sub", "纯玩0购物 精选酒店"], ["price", "468"]]), new Map([["image", "assets/guesthouse.jpg"], ["title", "绍兴·安昌古镇+柯岩 1日游"], ["sub", "含门票 当地向导"], ["price", "199"]]), new Map([["image", "assets/museum.jpg"], ["title", "绍兴·兰亭+沈园文化 1日游"], ["sub", "书法圣地 讲解服务"], ["price", "238"]]), new Map([["image", "assets/lake.jpg"], ["title", "杭州·西湖+灵隐寺 2日游"], ["sub", "含船票 精品小团"], ["price", "528"]]), new Map([["image", "assets/cabin.jpg"], ["title", "莫干山·民宿度假 2日1晚"], ["sub", "山景民宿 含双早"], ["price", "699"]]), new Map([["image", "assets/poster1.jpg"], ["title", "苏州·拙政园+周庄 2日游"], ["sub", "水乡古镇 纯玩无购物"], ["price", "458"]]), new Map([["image", "assets/guesthouse.jpg"], ["title", "乌镇·西栅夜景 1日游"], ["sub", "含夜游票 往返接送"], ["price", "268"]]), new Map([["image", "assets/lake.jpg"], ["title", "千岛湖·环湖骑行 2日游"], ["sub", "含骑行装备 湖景酒店"], ["price", "588"]])];
    this.tab = initialTab;
  }
  get ready() {
    return ((__nn(this.hotelsDoc) != null) && (__nn(this.trainsDoc) != null));
  }
  async load() {
    if (this.loading) {
      return;
    }
    this.loading = true;
    const h = await MpApi.get("assets/api/travel/hotels.json");
    const d = await MpApi.get("assets/api/travel/hotel.json");
    const t = await MpApi.get("assets/api/travel/trains.json");
    const td = await MpApi.get("assets/api/travel/train.json");
    this.hotelsDoc = h;
    this.hotelDoc = d;
    this.trainsDoc = t;
    this.trainDoc = td;
    this.failed = ((__nn(h) == null) || (__nn(t) == null));
    this.loading = false;
    this.notifyListeners();
  }
  get hotelCity() {
    return ((__nn(this.hotelsDoc) == null) ? "" : "" + this.hotelsDoc["city"]);
  }
  get checkInText() {
    return ((__nn(this.hotelsDoc) == null) ? "" : "" + this.hotelsDoc["checkIn"]);
  }
  get checkOutText() {
    return ((__nn(this.hotelsDoc) == null) ? "" : "" + this.hotelsDoc["checkOut"]);
  }
  get hotelKeyword() {
    return ((__nn(this.hotelsDoc) == null) ? "" : "" + this.hotelsDoc["keyword"]);
  }
  get sortLabels() {
    return ((__nn(this.hotelsDoc) == null) ? null : this.hotelsDoc["sorts"]);
  }
  get hotelChips() {
    return ((__nn(this.hotelsDoc) == null) ? null : this.hotelsDoc["chips"]);
  }
  get hotels() {
    return ((__nn(this.hotelsDoc) == null) ? null : this.hotelsDoc["items"]);
  }
  pickSort(index) {
    this.sortIndex = index;
    this.notifyListeners();
  }
  pickChip(index) {
    this.chipIndex = index;
    this.notifyListeners();
  }
  get hotel() {
    return ((__nn(this.hotels) == null) ? null : this.hotels[((this.hotelPos < 0) ? 0 : this.hotelPos)]);
  }
  get detailName() {
    return ((__nn(this.hotelDoc) == null) ? "" : "" + this.hotelDoc["name"]);
  }
  get gallery() {
    return ((__nn(this.hotelDoc) == null) ? null : this.hotelDoc["gallery"]);
  }
  get roomList() {
    return ((__nn(this.hotelDoc) == null) ? null : this.hotelDoc["rooms"]);
  }
  get detailCoupons() {
    return ((__nn(this.hotelDoc) == null) ? null : this.hotelDoc["coupons"]);
  }
  get member() {
    return ((__nn(this.hotelDoc) == null) ? null : this.hotelDoc["member"]);
  }
  get room() {
    return ((__nn(this.roomList) == null) ? null : this.roomList[((this.roomIndex < 0) ? 0 : this.roomIndex)]);
  }
  pickGallery(index) {
    this.galleryTab = index;
    this.notifyListeners();
  }
  pickDetailTab(index) {
    this.detailTab = index;
    this.notifyListeners();
  }
  openHotelList() {
    AppNavigator.openPage(MpRoutes.travelHotelList);
  }
  openHotel(index) {
    this.hotelPos = index;
    this.galleryTab = 0;
    this.detailTab = 0;
    this.roomIndex = (-1);
    this.notifyListeners();
    AppNavigator.openPage(MpRoutes.travelHotel);
  }
  bookRoom(index) {
    this.roomIndex = index;
    this.notifyListeners();
    AppNavigator.openPage(MpRoutes.travelHotelOrder);
  }
  changeRooms(delta) {
    const next = (this.guestRooms + delta);
    if ((next < 1)) {
      return;
    }
    this.guestRooms = next;
    this.notifyListeners();
  }
  get roomPrice() {
    if ((__nn(this.room) == null)) {
      return 0;
    }
    return this.room["price"];
  }
  get roomPriceText() {
    return "" + this.roomPrice;
  }
  get orderTotalText() {
    return "" + this.roomPrice;
  }
  payHotel() {
    const n = ((this.roomIndex < 0) ? 0 : this.roomIndex);
    this.orderNo = "HT261127000" + (n + 1);
    this.notifyListeners();
    AppNavigator.openPage(MpRoutes.travelHotelDone);
  }
  get fromCity() {
    return ((__nn(this.trainsDoc) == null) ? "" : "" + this.trainsDoc["from"]);
  }
  get toCity() {
    return ((__nn(this.trainsDoc) == null) ? "" : "" + this.trainsDoc["to"]);
  }
  get swapTip() {
    return ((__nn(this.trainsDoc) == null) ? "" : "" + this.trainsDoc["swapTip"]);
  }
  get trainHeadline() {
    return ((__nn(this.trainsDoc) == null) ? "" : "" + this.trainsDoc["headline"]);
  }
  get trainSection() {
    return ((__nn(this.trainsDoc) == null) ? "" : "" + this.trainsDoc["sectionTitle"]);
  }
  get trainAiTip() {
    return ((__nn(this.trainsDoc) == null) ? "" : "" + this.trainsDoc["aiTip"]);
  }
  get trainDates() {
    return ((__nn(this.trainsDoc) == null) ? null : this.trainsDoc["dates"]);
  }
  get trainOptions() {
    return ((__nn(this.trainsDoc) == null) ? null : this.trainsDoc["options"]);
  }
  pickDate(index) {
    this.dateIndex = index;
    this.notifyListeners();
  }
  toggleSwapTip() {
    this.swapTipOpen = (!this.swapTipOpen);
    this.notifyListeners();
  }
  get chosenTrain() {
    return ((__nn(this.trainOptions) == null) ? null : this.trainOptions[this.trainPos]);
  }
  openTrainList() {
    AppNavigator.openPage(MpRoutes.travelTrainList);
  }
  openTrain(index) {
    this.trainPos = index;
    this.leg1Seat = 0;
    this.leg2Seat = 0;
    this.passengerIndex = (-1);
    this.login = false;
    this.notifyListeners();
    AppNavigator.openPage(MpRoutes.travelTrain);
  }
  get legList() {
    return ((__nn(this.trainDoc) == null) ? null : this.trainDoc["legs"]);
  }
  get passengerChoices() {
    return ((__nn(this.trainDoc) == null) ? null : this.trainDoc["passengerChoices"]);
  }
  get firstLeg() {
    return ((__nn(this.legList) == null) ? null : this.legList[0]);
  }
  get secondLeg() {
    return ((__nn(this.legList) == null) ? null : this.legList[1]);
  }
  get firstSeat() {
    return ((__nn(this.firstLeg) == null) ? null : this.firstLeg["seats"][this.leg1Seat]);
  }
  get secondSeat() {
    return ((__nn(this.secondLeg) == null) ? null : this.secondLeg["seats"][this.leg2Seat]);
  }
  pickSeat(leg, index) {
    if ((leg === 0)) {
      this.leg1Seat = index;
    } else {
      this.leg2Seat = index;
    }
    this.notifyListeners();
  }
  openPassengerSheet() {
    this.passengerSheet = true;
    this.notifyListeners();
  }
  closePassengerSheet() {
    this.passengerSheet = false;
    this.notifyListeners();
  }
  pickPassenger(index) {
    this.passengerIndex = index;
    this.passengerSheet = false;
    this.notifyListeners();
  }
  toggleLogin() {
    this.login = (!this.login);
    this.notifyListeners();
  }
  get passengerText() {
    if (((__nn(this.passengerChoices) == null) || (this.passengerIndex < 0))) {
      return "";
    }
    return "" + this.passengerChoices[this.passengerIndex];
  }
  get canSubmit() {
    return (this.passengerIndex >= 0);
  }
  get trainPrice() {
    let sum = 0;
    const a = this.firstSeat;
    const b = this.secondSeat;
    if ((__nn(a) != null)) {
      sum = (sum + a["priceNum"]);
    }
    if ((__nn(b) != null)) {
      sum = (sum + b["priceNum"]);
    }
    return sum;
  }
  get trainPriceText() {
    return "¥" + this.trainPrice;
  }
  submitTrain() {
    if ((!this.canSubmit)) {
      return;
    }
    this.trainOrderNo = "TR2611270" + (this.passengerIndex + 1);
    this.notifyListeners();
    AppNavigator.openPage(MpRoutes.travelTrainDone);
  }
  selectTab(index) {
    this.tab = index;
    this.notifyListeners();
  }
  get scenicSub() {
    if (this.scenicDeals.isEmpty) {
      return "南京欢乐谷 秋假特惠";
    }
    const first = this.scenicDeals[0];
    const title = (__idx(first, "title") ?? "");
    return title;
  }
  get tourSub() {
    if (this.tourLines.isEmpty) {
      return "绍兴古城 2 日跟团";
    }
    const first = this.tourLines[0];
    const title = (__idx(first, "title") ?? "");
    return title;
  }
}

// 模型 TravelStore
export class TravelStore {
  constructor() {
  }
  // 命名构造 TravelStore._
  static _(args) {
    const __o = new TravelStore(args);
    return __o;
  }
}
TravelStore.vm = (() => { const _t = new TravelVm({initialTab: 0}); _t.load(); return _t; })();

