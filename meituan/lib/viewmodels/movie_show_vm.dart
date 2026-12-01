import 'package:flutter/foundation.dart';

import '../base/app_navigator.dart';

/// 一部影片。
class MovieFilm {
  MovieFilm({required this.title, required this.en, required this.tags, required this.release, required this.score, required this.poster, required this.stars});

  final String title;
  final String en;
  final List<String> tags;
  final String release;
  final String score;
  final String poster;
  final String stars;
}

/// 一家影院的排期卡。
class MovieCinema {
  MovieCinema({required this.name, required this.address, required this.distance, required this.price, required this.tags, required this.shows});

  final String name;
  final String address;
  final String distance;
  final num price;
  final List<String> tags;
  final List<String> shows;
}

/// 影院详情里的一个场次。
class ShowTime {
  ShowTime({required this.time, required this.end, required this.lang, required this.hall, required this.price});

  final String time;
  final String end;
  final String lang;
  final String hall;
  final num price;
}

/// 电影演出（`/movie/detail` 影片+影院排期 → `/movie/cinema` 影院场次 → `/movie/done`）。
class MovieShowVm extends ChangeNotifier {
  /// 当前影片（原型 5.jpg）。
  final MovieFilm film = MovieFilm(
    title: '神探之痕迹',
    en: 'TRACES OF JUSTICE',
    tags: const ['犯罪', 'CGS中国巨幕', 'CINITY 2D'],
    release: '2026-10-01 09:00 中国大陆上映 140分钟',
    score: '9.6',
    poster: 'assets/poster_traces.jpg',
    stars: '张译,马丽,陈明昊',
  );

  /// 即将上映的其它影片（影院页横滑条）。
  final List<MovieFilm> films = [
    MovieFilm(title: '泥面人', en: 'MUD MAN', tags: const ['恐怖'], release: '11月27日上映', score: '8.2', poster: 'assets/poster_mud.jpg', stars: '未知'),
    MovieFilm(title: '超感官刺激', en: 'SENSORY', tags: const ['动作', '战争'], release: '11月27日上映', score: '8.9', poster: 'assets/poster_war.jpg', stars: '未知'),
    MovieFilm(title: '神探之痕迹', en: 'TRACES OF JUSTICE', tags: const ['犯罪'], release: '10月1日上映', score: '9.6', poster: 'assets/poster_traces.jpg', stars: '张译,马丽,陈明昊'),
    MovieFilm(title: '魔法秘境', en: 'MAGIC REALM', tags: const ['奇幻', '冒险'], release: '11月27日上映', score: '8.6', poster: 'assets/poster_magic.jpg', stars: '未知'),
    MovieFilm(title: '吓人又好笑', en: 'SCARY FUN', tags: const ['喜剧', '惊悚'], release: '11月27日上映', score: '7.8', poster: 'assets/poster_scary.jpg', stars: '未知'),
    MovieFilm(title: '饥饿游戏：鸣鸟与蛇', en: 'SONGBIRDS', tags: const ['科幻', '冒险'], release: '11月22日上映', score: '8.0', poster: 'assets/poster1.jpg', stars: '瑞秋·泽格勒'),
    MovieFilm(title: '生化危机：终章', en: 'RESIDENT EVIL', tags: const ['动作', '惊悚'], release: '11月20日上映', score: '8.4', poster: 'assets/poster3.jpg', stars: '米拉·乔沃维奇'),
    MovieFilm(title: '什么夫妇', en: 'MR. AND MRS.', tags: const ['喜剧', '爱情'], release: '11月25日上映', score: '9.1', poster: 'assets/poster4.jpg', stars: '未知'),
  ];

  /// 影院页横滑选中下标。
  int filmIndex = 2;

  /// 日期页签。
  final List<String> dates = const ['今天11月28日', '周日11月29日', '后天11月30日', '周一12月1日'];

  /// 选中日期。
  int dateIndex = 0;

  /// 影院列表（原型 5.jpg 的四家）。
  final List<MovieCinema> cinemas = [
    MovieCinema(
      name: '幸福蓝海国际影城（玄武花园城店）',
      address: '玄武区大壮观路69号招商花园城5楼（商场5号门）',
      distance: '1.5km',
      price: 34.9,
      tags: const ['可退票', '可改签', '可领2元券', '小吃', '3D眼镜免费', '杜比全景声厅'],
      shows: const ['10:06', '14:10', '16:30', '19:45'],
    ),
    MovieCinema(
      name: '幸福蓝海IMAX影城（常发广场店）',
      address: '玄武区红山路88号常发广场5-6层',
      distance: '2.1km',
      price: 34.9,
      tags: const ['可退票', '可改签', '小吃', '3D眼镜免费', 'IMAX厅', '杜比全景声厅'],
      shows: const ['17:25'],
    ),
    MovieCinema(
      name: '中影东方影城（苏映玄武店）',
      address: '玄武区徐庄高新技术产业开发区玄武大道6号六角楼',
      distance: '2.1km',
      price: 29.9,
      tags: const ['可退票', '可改签', '券包2折起', '小吃', '3D眼镜免费'],
      shows: const ['14:25', '19:05', '21:30'],
    ),
    MovieCinema(
      name: '横店电影城（万谷慧店）',
      address: '玄武区红山路1号万谷慧生活广场4层',
      distance: '3.4km',
      price: 30.9,
      tags: const ['可退票', '小吃', '3D眼镜免费'],
      shows: const ['11:20', '18:30'],
    ),
  ];

  /// 影院列表选中下标（点哪家进哪家）。
  int cinemaIndex = 0;

  /// 影院详情场次（原型 6.jpg）。
  final List<ShowTime> showTimes = [
    ShowTime(time: '10:06', end: '12:26散场', lang: '国语2D', hall: '7号激光厅', price: 34.9),
    ShowTime(time: '14:10', end: '16:30散场', lang: '国语2D', hall: '7号激光厅', price: 34.9),
    ShowTime(time: '16:30', end: '18:50散场', lang: '国语2D', hall: '4号激光厅', price: 34.9),
    ShowTime(time: '19:45', end: '22:05散场', lang: '国语2D', hall: '1号激光厅', price: 34.9),
  ];

  /// 当前选中场次。
  int showIndex = 0;

  /// 红包文案（原型 5.jpg）。
  final String redPacketTitle = '红包暂时已派完';
  final String redPacketSub = '一会再来试试手气吧';

  /// 订单号 / 取票码。
  String orderNo = '';
  final String ticketNo = '8823 4417 9056';
  final String hallSeat = '7号激光厅 5排6座';

  /// 影院详情权益卡。
  final String packageTitle = '观影套餐';
  final String packageSub = '小吃、周边35.2元起';
  final String couponTitle = '领券';
  final String couponSub = '手快有,手慢无';
  final String activityText = '(6/6)次消费达标申卡奖励待领取';
  final String activityMore = '4个活动';
  final String couponRowText = '限时领券，即领即用，买票更优惠';
  final String couponCount = '2张优惠券';

  /// 当前影院。
  MovieCinema get cinema => cinemas[cinemaIndex];

  String get cinemaPriceText => '¥${cinema.price.toStringAsFixed(1)}起';

  ShowTime get currentShow => showTimes[showIndex];

  String get showPriceText => '¥${currentShow.price.toStringAsFixed(1)}';

  /// 从电影首页点海报 → 影片详情。
  void openDetail(int i) {
    filmIndex = i;
    dateIndex = 0;
    AppNavigator.openPage(MpRoutes.movieDetail);
  }

  void pickDate(int i) {
    dateIndex = i;
    notifyListeners();
  }

  /// 影片详情点某家影院 → 影院场次页。
  void openCinema(int i) {
    cinemaIndex = i;
    showIndex = 0;
    AppNavigator.openPage(MpRoutes.movieCinema);
  }

  void pickFilm(int i) {
    filmIndex = i;
    notifyListeners();
  }

  /// 点「购票」→ 选当前场次并出票。
  void buyShow(int i) {
    showIndex = i;
    orderNo = 'DY2611280001';
    notifyListeners();
    AppNavigator.openPage(MpRoutes.movieDone);
  }

  void wantSee() {
    AppNavigator.toast('已加入想看');
  }
}

/// 单例（影片详情 / 影院详情 / 购票成功共享）。
class MovieShowStore {
  const MovieShowStore._();

  static final MovieShowVm vm = MovieShowVm();
}
