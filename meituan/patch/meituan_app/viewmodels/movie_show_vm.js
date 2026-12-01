// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/viewmodels/movie_show_vm.dart 自动生成
// 重新生成：dart run build_runner build

import { AppNavigator } from '../base/app_navigator.js';
import { MpRoutes } from '../base/app_navigator.js';
import { ChangeNotifier } from '../../flutter.js';

// 模型 MovieFilm
export class MovieFilm {
  constructor(args) {
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.title = (args && args.title !== undefined) ? args.title : '';
    this.en = (args && args.en !== undefined) ? args.en : '';
    this.tags = (args && args.tags !== undefined) ? args.tags : [];
    this.release = (args && args.release !== undefined) ? args.release : '';
    this.score = (args && args.score !== undefined) ? args.score : '';
    this.poster = (args && args.poster !== undefined) ? args.poster : '';
    this.stars = (args && args.stars !== undefined) ? args.stars : '';
  }
}

// 模型 MovieCinema
export class MovieCinema {
  constructor(args) {
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.name = (args && args.name !== undefined) ? args.name : '';
    this.address = (args && args.address !== undefined) ? args.address : '';
    this.distance = (args && args.distance !== undefined) ? args.distance : '';
    this.price = (args && args.price !== undefined) ? args.price : 0;
    this.tags = (args && args.tags !== undefined) ? args.tags : [];
    this.shows = (args && args.shows !== undefined) ? args.shows : [];
  }
}

// 模型 ShowTime
export class ShowTime {
  constructor(args) {
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.time = (args && args.time !== undefined) ? args.time : '';
    this.end = (args && args.end !== undefined) ? args.end : '';
    this.lang = (args && args.lang !== undefined) ? args.lang : '';
    this.hall = (args && args.hall !== undefined) ? args.hall : '';
    this.price = (args && args.price !== undefined) ? args.price : 0;
  }
}

// 模型 MovieShowVm
export class MovieShowVm extends ChangeNotifier {
  constructor(args) {
    super(args);
    this.film = new MovieFilm({title: "神探之痕迹", en: "TRACES OF JUSTICE", tags: ["犯罪", "CGS中国巨幕", "CINITY 2D"], release: "2026-10-01 09:00 中国大陆上映 140分钟", score: "9.6", poster: "assets/poster_traces.jpg", stars: "张译,马丽,陈明昊"});
    this.films = [new MovieFilm({title: "泥面人", en: "MUD MAN", tags: ["恐怖"], release: "11月27日上映", score: "8.2", poster: "assets/poster_mud.jpg", stars: "未知"}), new MovieFilm({title: "超感官刺激", en: "SENSORY", tags: ["动作", "战争"], release: "11月27日上映", score: "8.9", poster: "assets/poster_war.jpg", stars: "未知"}), new MovieFilm({title: "神探之痕迹", en: "TRACES OF JUSTICE", tags: ["犯罪"], release: "10月1日上映", score: "9.6", poster: "assets/poster_traces.jpg", stars: "张译,马丽,陈明昊"}), new MovieFilm({title: "魔法秘境", en: "MAGIC REALM", tags: ["奇幻", "冒险"], release: "11月27日上映", score: "8.6", poster: "assets/poster_magic.jpg", stars: "未知"}), new MovieFilm({title: "吓人又好笑", en: "SCARY FUN", tags: ["喜剧", "惊悚"], release: "11月27日上映", score: "7.8", poster: "assets/poster_scary.jpg", stars: "未知"}), new MovieFilm({title: "饥饿游戏：鸣鸟与蛇", en: "SONGBIRDS", tags: ["科幻", "冒险"], release: "11月22日上映", score: "8.0", poster: "assets/poster1.jpg", stars: "瑞秋·泽格勒"}), new MovieFilm({title: "生化危机：终章", en: "RESIDENT EVIL", tags: ["动作", "惊悚"], release: "11月20日上映", score: "8.4", poster: "assets/poster3.jpg", stars: "米拉·乔沃维奇"}), new MovieFilm({title: "什么夫妇", en: "MR. AND MRS.", tags: ["喜剧", "爱情"], release: "11月25日上映", score: "9.1", poster: "assets/poster4.jpg", stars: "未知"})];
    this.filmIndex = 2;
    this.dates = ["今天11月28日", "周日11月29日", "后天11月30日", "周一12月1日"];
    this.dateIndex = 0;
    this.cinemas = [new MovieCinema({name: "幸福蓝海国际影城（玄武花园城店）", address: "玄武区大壮观路69号招商花园城5楼（商场5号门）", distance: "1.5km", price: 34.9, tags: ["可退票", "可改签", "可领2元券", "小吃", "3D眼镜免费", "杜比全景声厅"], shows: ["10:06", "14:10", "16:30", "19:45"]}), new MovieCinema({name: "幸福蓝海IMAX影城（常发广场店）", address: "玄武区红山路88号常发广场5-6层", distance: "2.1km", price: 34.9, tags: ["可退票", "可改签", "小吃", "3D眼镜免费", "IMAX厅", "杜比全景声厅"], shows: ["17:25"]}), new MovieCinema({name: "中影东方影城（苏映玄武店）", address: "玄武区徐庄高新技术产业开发区玄武大道6号六角楼", distance: "2.1km", price: 29.9, tags: ["可退票", "可改签", "券包2折起", "小吃", "3D眼镜免费"], shows: ["14:25", "19:05", "21:30"]}), new MovieCinema({name: "横店电影城（万谷慧店）", address: "玄武区红山路1号万谷慧生活广场4层", distance: "3.4km", price: 30.9, tags: ["可退票", "小吃", "3D眼镜免费"], shows: ["11:20", "18:30"]})];
    this.cinemaIndex = 0;
    this.showTimes = [new ShowTime({time: "10:06", end: "12:26散场", lang: "国语2D", hall: "7号激光厅", price: 34.9}), new ShowTime({time: "14:10", end: "16:30散场", lang: "国语2D", hall: "7号激光厅", price: 34.9}), new ShowTime({time: "16:30", end: "18:50散场", lang: "国语2D", hall: "4号激光厅", price: 34.9}), new ShowTime({time: "19:45", end: "22:05散场", lang: "国语2D", hall: "1号激光厅", price: 34.9})];
    this.showIndex = 0;
    this.redPacketTitle = "红包暂时已派完";
    this.redPacketSub = "一会再来试试手气吧";
    this.orderNo = "";
    this.ticketNo = "8823 4417 9056";
    this.hallSeat = "7号激光厅 5排6座";
    this.packageTitle = "观影套餐";
    this.packageSub = "小吃、周边35.2元起";
    this.couponTitle = "领券";
    this.couponSub = "手快有,手慢无";
    this.activityText = "(6/6)次消费达标申卡奖励待领取";
    this.activityMore = "4个活动";
    this.couponRowText = "限时领券，即领即用，买票更优惠";
    this.couponCount = "2张优惠券";
  }
  get cinema() {
    return this.cinemas[this.cinemaIndex];
  }
  get cinemaPriceText() {
    return "¥" + this.cinema.price.toStringAsFixed(1) + "起";
  }
  get currentShow() {
    return this.showTimes[this.showIndex];
  }
  get showPriceText() {
    return "¥" + this.currentShow.price.toStringAsFixed(1);
  }
  openDetail(i) {
    this.filmIndex = i;
    this.dateIndex = 0;
    AppNavigator.openPage(MpRoutes.movieDetail);
  }
  pickDate(i) {
    this.dateIndex = i;
    this.notifyListeners();
  }
  openCinema(i) {
    this.cinemaIndex = i;
    this.showIndex = 0;
    AppNavigator.openPage(MpRoutes.movieCinema);
  }
  pickFilm(i) {
    this.filmIndex = i;
    this.notifyListeners();
  }
  buyShow(i) {
    this.showIndex = i;
    this.orderNo = "DY2611280001";
    this.notifyListeners();
    AppNavigator.openPage(MpRoutes.movieDone);
  }
  wantSee() {
    AppNavigator.toast("已加入想看");
  }
}

// 模型 MovieShowStore
export class MovieShowStore {
  constructor() {
  }
  // 命名构造 MovieShowStore._
  static _(args) {
    const __o = new MovieShowStore(args);
    return __o;
  }
}
MovieShowStore.vm = new MovieShowVm();

