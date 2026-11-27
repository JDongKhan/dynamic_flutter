// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/viewmodels/travel_vm.dart 自动生成
// 重新生成：dart run build_runner build

import { ChangeNotifier } from '../../flutter.js';

// 模型 TravelVm
export class TravelVm extends ChangeNotifier {
  constructor(args) {
    super(args);
    this.tab = 0;
    this.hotelSegs = ["国内", "民宿", "钟点房"];
    this.hotelTiles = [new Map([["icon", "🏷️"], ["title", "特价酒店"], ["sub", "好酒店 真便宜"]]), new Map([["icon", "🎟️"], ["title", "酒店团购"], ["sub", "全国通兑百元起"]]), new Map([["icon", "🧭"], ["title", "旅行攻略"], ["sub", "美团官方精选"]])];
    this.hotelImages = [new Map([["image", "assets/hotel_room.jpg"], ["cap", "🏨 酒店 · 仓桥直街"]]), new Map([["image", "assets/guesthouse.jpg"], ["cap", "🏠 民宿 · 鲁迅故居"]])];
    this.flightSegs = ["机票", "火车票", "汽车票"];
    this.flightModes = ["单程", "往返"];
    this.flightPrices = [new Map([["label", "南京 → 大连"], ["price", "150"]]), new Map([["label", "南京 → 揭阳"], ["price", "184"]])];
    this.scenicDeals = [new Map([["image", "assets/lake.jpg"], ["title", "南京欢乐谷【秋假专享】"], ["price", "97"]]), new Map([["image", "assets/museum.jpg"], ["title", "大报恩寺遗址景区"], ["price", "163"]])];
    this.scenicRanks = [new Map([["image", "assets/lake.jpg"], ["title", "南京欢乐谷大摆锤"], ["sub", "必玩乐园 TOP1"]]), new Map([["image", "assets/guesthouse.jpg"], ["title", "红山森林动物园"], ["sub", "周末遛娃 TOP1"]])];
    this.scenicImages = [new Map([["image", "assets/lake.jpg"], ["cap", "金秋出发看世界"]]), new Map([["image", "assets/museum.jpg"], ["cap", "科举博物馆 · ¥49起"]])];
    this.tourTiles = [new Map([["icon", "👥"], ["title", "跟团游"], ["sub", "小团更省心"]]), new Map([["icon", "🚌"], ["title", "一日游"], ["sub", "周边说走就走"]]), new Map([["icon", "🚗"], ["title", "租车自驾"], ["sub", "自由安排"]]), new Map([["icon", "🎫"], ["title", "亲子"], ["sub", "乐园套餐"]])];
    this.tourNearby = [new Map([["image", "assets/lake.jpg"], ["title", "太湖龙之梦大马戏套餐"], ["sub", "2天1晚"], ["price", "693"], ["corner", "杭州"]]), new Map([["image", "assets/museum.jpg"], ["title", "游园林拙政园·寒山寺"], ["sub", "11.26 周四"], ["price", "63"], ["corner", "苏州"]])];
    this.tourRoutes = [new Map([["image", "assets/poster1.jpg"], ["title", "故宫博物院·逛胡同听京剧"], ["sub", "5天4晚"], ["price", "1035"], ["corner", "北京"]]), new Map([["image", "assets/lake.jpg"], ["title", "奔赴帕米尔·邂逅白沙湖"], ["sub", "3天2晚"], ["price", "1001"], ["corner", "喀什"]])];
    this.tourImages = [new Map([["image", "assets/lake.jpg"], ["cap", "小团游 · 美团好品"]]), new Map([["image", "assets/poster2.jpg"], ["cap", "经典大团 · 故宫深度游"]])];
  }
  selectTab(index) {
    this.tab = index;
    this.notifyListeners();
  }
}

