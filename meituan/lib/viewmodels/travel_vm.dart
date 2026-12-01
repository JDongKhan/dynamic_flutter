/// 酒店旅行 VM：酒店民宿 / 机票火车票两条购买链路 + 景点、度假面板数据。
///
/// 页面只负责渲染，状态集中在这里（[TravelStore] 暴露共享实例，跨路由保留）：
///
/// - `/travel`             酒店民宿列表 / 火车方案列表（两个 tab）
/// - `/travel/hotel`       酒店详情
/// - `/travel/hotel/order` 酒店确认订单
/// - `/travel/hotel/done`  酒店支付成功
/// - `/travel/train`       车次预订
/// - `/travel/train/done`  车票订单提交成功
///
/// 数据来自 asset（经 `MpApi` 通道，原生 / JS 共用），是普通对象，View 侧直接取。
library;

import 'package:flutter/foundation.dart';

import '../base/api_client.dart';
import '../base/app_navigator.dart';

class TravelVm extends ChangeNotifier {
  /// [initialTab] 由入口路由决定（`/travel?tab=`），页面内切换只改内存。
  TravelVm({int initialTab = 0}) {
    tab = initialTab;
  }

  // =========================================================================
  // 数据加载
  // =========================================================================

  dynamic hotelsDoc; // assets/api/travel/hotels.json
  dynamic hotelDoc; // assets/api/travel/hotel.json
  dynamic trainsDoc; // assets/api/travel/trains.json
  dynamic trainDoc; // assets/api/travel/train.json

  bool loading = false;
  bool failed = false;

  bool get ready => hotelsDoc != null && trainsDoc != null;

  Future<void> load() async {
    if (loading) return;
    loading = true;
    final dynamic h = await MpApi.get('assets/api/travel/hotels.json');
    final dynamic d = await MpApi.get('assets/api/travel/hotel.json');
    final dynamic t = await MpApi.get('assets/api/travel/trains.json');
    final dynamic td = await MpApi.get('assets/api/travel/train.json');
    hotelsDoc = h;
    hotelDoc = d;
    trainsDoc = t;
    trainDoc = td;
    failed = h == null || t == null;
    loading = false;
    notifyListeners();
  }

  // =========================================================================
  // 酒店民宿列表（img/1.jpg）
  // =========================================================================

  String get hotelCity => hotelsDoc == null ? '' : '${hotelsDoc['city']}';

  String get checkInText => hotelsDoc == null ? '' : '${hotelsDoc['checkIn']}';

  String get checkOutText => hotelsDoc == null ? '' : '${hotelsDoc['checkOut']}';

  String get hotelKeyword => hotelsDoc == null ? '' : '${hotelsDoc['keyword']}';

  dynamic get sortLabels => hotelsDoc == null ? null : hotelsDoc['sorts'];

  dynamic get hotelChips => hotelsDoc == null ? null : hotelsDoc['chips'];

  dynamic get hotels => hotelsDoc == null ? null : hotelsDoc['items'];

  /// 当前排序 / 筛选标签（点击只换选中态，数据不重排）。
  int sortIndex = 0;
  int chipIndex = 0;

  void pickSort(int index) {
    sortIndex = index;
    notifyListeners();
  }

  void pickChip(int index) {
    chipIndex = index;
    notifyListeners();
  }

  // =========================================================================
  // 酒店详情（img/2.jpg）+ 房型
  // =========================================================================

  /// 列表里被点开的酒店下标。
  int hotelPos = 0;

  /// 相册当前 tab / 详情信息 tab。
  int galleryTab = 0;
  int detailTab = 0;

  /// 选中的房型下标（-1 表示未选）。
  int roomIndex = -1;

  dynamic get hotel =>
      hotels == null ? null : hotels[hotelPos < 0 ? 0 : hotelPos];

  String get detailName => hotelDoc == null ? '' : '${hotelDoc['name']}';

  dynamic get gallery => hotelDoc == null ? null : hotelDoc['gallery'];

  dynamic get roomList => hotelDoc == null ? null : hotelDoc['rooms'];

  dynamic get detailCoupons => hotelDoc == null ? null : hotelDoc['coupons'];

  dynamic get member => hotelDoc == null ? null : hotelDoc['member'];

  dynamic get room =>
      roomList == null ? null : roomList[roomIndex < 0 ? 0 : roomIndex];

  void pickGallery(int index) {
    galleryTab = index;
    notifyListeners();
  }

  void pickDetailTab(int index) {
    detailTab = index;
    notifyListeners();
  }

  /// 首页入口 → 酒店查询列表页（img/1）。
  void openHotelList() {
    AppNavigator.openPage(MpRoutes.travelHotelList);
  }

  /// 列表卡片 → 详情页。
  void openHotel(int index) {
    hotelPos = index;
    galleryTab = 0;
    detailTab = 0;
    roomIndex = -1;
    notifyListeners();
    AppNavigator.openPage(MpRoutes.travelHotel);
  }

  /// 房型「抢」→ 确认订单页。
  void bookRoom(int index) {
    roomIndex = index;
    notifyListeners();
    AppNavigator.openPage(MpRoutes.travelHotelOrder);
  }

  // =========================================================================
  // 酒店确认订单（img/3.jpg）
  // =========================================================================

  int guestRooms = 1;

  void changeRooms(int delta) {
    final int next = guestRooms + delta;
    if (next < 1) return;
    guestRooms = next;
    notifyListeners();
  }

  String orderNo = '';

  num get roomPrice {
    if (room == null) return 0;
    return room['price'];
  }

  String get roomPriceText => '$roomPrice';

  String get orderTotalText => '$roomPrice';

  /// 极速支付：生成单号并进支付成功页。
  void payHotel() {
    final int n = roomIndex < 0 ? 0 : roomIndex;
    orderNo = 'HT261127000${n + 1}';
    notifyListeners();
    AppNavigator.openPage(MpRoutes.travelHotelDone);
  }

  // =========================================================================
  // 机票火车票 · 火车方案列表（img/21.jpg）
  // =========================================================================

  String get fromCity => trainsDoc == null ? '' : '${trainsDoc['from']}';

  String get toCity => trainsDoc == null ? '' : '${trainsDoc['to']}';

  String get swapTip => trainsDoc == null ? '' : '${trainsDoc['swapTip']}';

  String get trainHeadline => trainsDoc == null ? '' : '${trainsDoc['headline']}';

  String get trainSection => trainsDoc == null ? '' : '${trainsDoc['sectionTitle']}';

  String get trainAiTip => trainsDoc == null ? '' : '${trainsDoc['aiTip']}';

  dynamic get trainDates => trainsDoc == null ? null : trainsDoc['dates'];

  dynamic get trainOptions => trainsDoc == null ? null : trainsDoc['options'];

  /// 日期条选中项。
  int dateIndex = 0;

  void pickDate(int index) {
    dateIndex = index;
    notifyListeners();
  }

  /// 「南京 ⇄ 绍兴」的换城市气泡。
  bool swapTipOpen = false;

  void toggleSwapTip() {
    swapTipOpen = !swapTipOpen;
    notifyListeners();
  }

  /// 列表里被点开的方案下标。
  int trainPos = 0;

  dynamic get chosenTrain => trainOptions == null ? null : trainOptions[trainPos];

  /// 首页入口 → 火车查询列表页（img/21）。
  void openTrainList() {
    AppNavigator.openPage(MpRoutes.travelTrainList);
  }

  /// 方案卡片 → 车次预订页。
  void openTrain(int index) {
    trainPos = index;
    leg1Seat = 0;
    leg2Seat = 0;
    passengerIndex = -1;
    login = false;
    notifyListeners();
    AppNavigator.openPage(MpRoutes.travelTrain);
  }

  // =========================================================================
  // 火车预订（img/22.jpg）
  // =========================================================================

  /// 每程选中的座位下标。
  int leg1Seat = 0;
  int leg2Seat = 0;

  /// 乘车人下标（-1 表示未选）。
  int passengerIndex = -1;

  /// 是否已登录 12306（原型里只切展示态）。
  bool login = false;

  /// 乘车人选择弹层开关。
  bool passengerSheet = false;

  dynamic get legList => trainDoc == null ? null : trainDoc['legs'];

  dynamic get passengerChoices =>
      trainDoc == null ? null : trainDoc['passengerChoices'];

  dynamic get firstLeg => legList == null ? null : legList[0];

  dynamic get secondLeg => legList == null ? null : legList[1];

  dynamic get firstSeat => firstLeg == null ? null : firstLeg['seats'][leg1Seat];

  dynamic get secondSeat =>
      secondLeg == null ? null : secondLeg['seats'][leg2Seat];

  void pickSeat(int leg, int index) {
    if (leg == 0) {
      leg1Seat = index;
    } else {
      leg2Seat = index;
    }
    notifyListeners();
  }

  void openPassengerSheet() {
    passengerSheet = true;
    notifyListeners();
  }

  void closePassengerSheet() {
    passengerSheet = false;
    notifyListeners();
  }

  void pickPassenger(int index) {
    passengerIndex = index;
    passengerSheet = false;
    notifyListeners();
  }

  void toggleLogin() {
    login = !login;
    notifyListeners();
  }

  String get passengerText {
    if (passengerChoices == null || passengerIndex < 0) return '';
    return '${passengerChoices[passengerIndex]}';
  }

  bool get canSubmit => passengerIndex >= 0;

  /// 两程票价合计（读 `priceNum`，避免 JSON 里的字符串票价被当成字符串拼接）。
  num get trainPrice {
    num sum = 0;
    final dynamic a = firstSeat;
    final dynamic b = secondSeat;
    if (a != null) sum = sum + a['priceNum'];
    if (b != null) sum = sum + b['priceNum'];
    return sum;
  }

  String get trainPriceText => '¥$trainPrice';

  String trainOrderNo = '';

  /// 提交订单：生成车票单号并进成功页。
  void submitTrain() {
    if (!canSubmit) return;
    trainOrderNo = 'TR2611270${passengerIndex + 1}';
    notifyListeners();
    AppNavigator.openPage(MpRoutes.travelTrainDone);
  }

  // =========================================================================
  // 频道首页（`/travel` 查询页）四页签模块数据
  int tab = 0;

  void selectTab(int index) {
    tab = index;
    notifyListeners();
  }

  /// 酒店面板顶部分段。
  final List<String> hotelSegs = const ['国内', '民宿', '钟点房', '短租', '海外'];

  /// 酒店面板的服务入口（三列等宽）。
  final List<Map<String, dynamic>> hotelTiles = const [
    {'icon': '🏷️', 'title': '特价酒店', 'sub': '好酒店 真便宜'},
    {'icon': '🎟️', 'title': '酒店团购', 'sub': '全国通兑百元起'},
    {'icon': '🧭', 'title': '旅行攻略', 'sub': '美团官方精选'},
  ];

  /// 酒店面板底部的两张图卡。
  final List<Map<String, dynamic>> hotelImages = const [
    {'image': 'assets/hotel_room.jpg', 'cap': '🏨 酒店 · 仓桥直街'},
    {'image': 'assets/guesthouse.jpg', 'cap': '🏠 民宿 · 鲁迅故居'},
  ];

  /// 机票面板顶部的两排分段。
  final List<String> flightSegs = const ['机票', '火车票', '汽车票'];
  final List<String> flightModes = const ['单程', '往返'];

  /// 「特价机票」列表。
  final List<Map<String, dynamic>> flightPrices = const [
    {'label': '南京 → 大连', 'price': '150'},
    {'label': '南京 → 揭阳', 'price': '184'},
    {'label': '南京 → 昆明', 'price': '299'},
    {'label': '南京 → 成都', 'price': '328'},
    {'label': '南京 → 西安', 'price': '260'},
    {'label': '南京 → 厦门', 'price': '345'},
    {'label': '南京 → 三亚', 'price': '480'},
    {'label': '南京 → 哈尔滨', 'price': '398'},
  ];

  /// 景点面板：「天天特价」列表。
  // 景点游玩 / 旅游度假（原有面板数据）
  // =========================================================================

  /// 景点面板：「天天特价」列表。
  final List<Map<String, dynamic>> scenicDeals = const [
    {'image': 'assets/lake.jpg', 'title': '南京欢乐谷【秋假专享】', 'price': '97'},
    {'image': 'assets/museum.jpg', 'title': '大报恩寺遗址景区', 'price': '163'},
    {'image': 'assets/poster1.jpg', 'title': '牛首山文化旅游区', 'price': '88'},
    {'image': 'assets/escape.jpg', 'title': '南京海底世界', 'price': '128'},
    {'image': 'assets/lake.jpg', 'title': '玄武湖游船双人票', 'price': '60'},
    {'image': 'assets/guesthouse.jpg', 'title': '老门东·芥子园', 'price': '45'},
    {'image': 'assets/museum.jpg', 'title': '六朝博物馆特展', 'price': '30'},
    {'image': 'assets/cabin.jpg', 'title': '汤山矿坑公园', 'price': '75'},
  ];

  /// 首页入口卡副标题：景点特价（取第一条，取不到给默认文案）。
  String get scenicSub {
    if (scenicDeals.isEmpty) return '南京欢乐谷 秋假特惠';
    final Map<String, dynamic> first = scenicDeals[0];
    final String title = first['title'] ?? '';
    return title;
  }

  /// 首页入口卡副标题：度假线路（取第一条）。
  String get tourSub {
    if (tourLines.isEmpty) return '绍兴古城 2 日跟团';
    final Map<String, dynamic> first = tourLines[0];
    final String title = first['title'] ?? '';
    return title;
  }

  /// 景点面板：「游玩榜单」列表。
  final List<Map<String, dynamic>> scenicRanks = const [
    {'image': 'assets/lake.jpg', 'title': '南京欢乐谷大摆锤', 'sub': '必玩乐园 TOP1'},
    {'image': 'assets/guesthouse.jpg', 'title': '红山森林动物园', 'sub': '周末遛娃 TOP1'},
    {'image': 'assets/spa.jpg', 'title': '汤山温泉度假区', 'sub': '温泉打卡 TOP1'},
    {'image': 'assets/museum.jpg', 'title': '南京博物院', 'sub': '人文场馆 TOP1'},
    {'image': 'assets/poster1.jpg', 'title': '牛首山佛顶宫', 'sub': '建筑美学 TOP1'},
    {'image': 'assets/escape.jpg', 'title': '南京海底世界', 'sub': '亲子互动 TOP1'},
    {'image': 'assets/lake.jpg', 'title': '玄武湖环湖绿道', 'sub': '城市漫步 TOP1'},
    {'image': 'assets/guesthouse.jpg', 'title': '老门东历史街区', 'sub': '夜游打卡 TOP1'},
  ];

  /// 景点面板底部的两张图卡。
  final List<Map<String, dynamic>> scenicImages = const [
    {'image': 'assets/lake.jpg', 'cap': '金秋出发看世界'},
    {'image': 'assets/museum.jpg', 'cap': '博物馆里过大年'},
  ];

  // 度假面板：宫格 / 周边 / 路线 / 图卡（频道首页四页签用）
  final List<Map<String, dynamic>> tourTiles = const [
    {'icon': '👥', 'title': '跟团游', 'sub': '小团更省心'},
    {'icon': '🚌', 'title': '一日游', 'sub': '周边说走就走'},
    {'icon': '🚗', 'title': '租车自驾', 'sub': '自由安排'},
    {'icon': '🎫', 'title': '亲子', 'sub': '乐园套餐'},
  ];

  /// 旅游面板：「周边游」列表。
  final List<Map<String, dynamic>> tourNearby = const [
    {
      'image': 'assets/lake.jpg',
      'title': '太湖龙之梦大马戏套餐',
      'sub': '2天1晚',
      'price': '693',
      'corner': '杭州',
    },
    {
      'image': 'assets/museum.jpg',
      'title': '游园林拙政园·寒山寺',
      'sub': '11.26 周四',
      'price': '63',
      'corner': '苏州',
    },
    {
      'image': 'assets/lake.jpg',
      'title': '千岛湖环湖骑行 2 日',
      'sub': '2天1晚',
      'price': '588',
      'corner': '淳安',
    },
    {
      'image': 'assets/guesthouse.jpg',
      'title': '乌镇西栅夜景一日游',
      'sub': '11.28 周六',
      'price': '199',
      'corner': '嘉兴',
    },
    {
      'image': 'assets/cabin.jpg',
      'title': '汤山温泉私汤 2 日',
      'sub': '2天1晚',
      'price': '760',
      'corner': '南京',
    },
    {
      'image': 'assets/poster1.jpg',
      'title': '黄山日出 2 日小团',
      'sub': '2天1晚',
      'price': '899',
      'corner': '黄山',
    },
    {
      'image': 'assets/lake.jpg',
      'title': '扬州早茶·瘦西湖 1 日',
      'sub': '11.29 周日',
      'price': '158',
      'corner': '扬州',
    },
    {
      'image': 'assets/museum.jpg',
      'title': '无锡灵山大佛 1 日',
      'sub': '11.30 周一',
      'price': '238',
      'corner': '无锡',
    },
  ];

  /// 旅游面板：「热门路线」列表。
  final List<Map<String, dynamic>> tourRoutes = const [
    {
      'image': 'assets/poster1.jpg',
      'title': '故宫博物院·逛胡同听京剧',
      'sub': '5天4晚',
      'price': '1035',
      'corner': '北京',
    },
    {
      'image': 'assets/lake.jpg',
      'title': '奔赴帕米尔·邂逅白沙湖',
      'sub': '3天2晚',
      'price': '1001',
      'corner': '喀什',
    },
    {
      'image': 'assets/lake.jpg',
      'title': '云南大理丽江 6 日游',
      'sub': '6天5晚',
      'price': '1680',
      'corner': '云南',
    },
    {
      'image': 'assets/museum.jpg',
      'title': '西安兵马俑·华清宫',
      'sub': '4天3晚',
      'price': '899',
      'corner': '西安',
    },
    {
      'image': 'assets/guesthouse.jpg',
      'title': '厦门鼓浪屿慢生活',
      'sub': '4天3晚',
      'price': '1280',
      'corner': '厦门',
    },
    {
      'image': 'assets/lake.jpg',
      'title': '桂林阳朔山水 5 日',
      'sub': '5天4晚',
      'price': '1450',
      'corner': '桂林',
    },
    {
      'image': 'assets/cabin.jpg',
      'title': '哈尔滨雪乡 5 日',
      'sub': '5天4晚',
      'price': '2180',
      'corner': '哈尔滨',
    },
    {
      'image': 'assets/poster2.jpg',
      'title': '成都熊猫基地·都江堰',
      'sub': '4天3晚',
      'price': '980',
      'corner': '成都',
    },
  ];

  /// 旅游面板底部的两张图卡。
  final List<Map<String, dynamic>> tourImages = const [
    {'image': 'assets/lake.jpg', 'cap': '小团游 · 美团好品'},
    {'image': 'assets/poster2.jpg', 'cap': '经典大团 · 故宫深度游'},
  ];

  /// 度假面板：线路列表。
  final List<Map<String, dynamic>> tourLines = const [
    {
      'image': 'assets/lake.jpg',
      'title': '绍兴·鲁迅故里+东湖 2日1晚跟团游',
      'sub': '纯玩0购物 精选酒店',
      'price': '468',
    },
    {
      'image': 'assets/guesthouse.jpg',
      'title': '绍兴·安昌古镇+柯岩 1日游',
      'sub': '含门票 当地向导',
      'price': '199',
    },
    {
      'image': 'assets/museum.jpg',
      'title': '绍兴·兰亭+沈园文化 1日游',
      'sub': '书法圣地 讲解服务',
      'price': '238',
    },
    {
      'image': 'assets/lake.jpg',
      'title': '杭州·西湖+灵隐寺 2日游',
      'sub': '含船票 精品小团',
      'price': '528',
    },
    {
      'image': 'assets/cabin.jpg',
      'title': '莫干山·民宿度假 2日1晚',
      'sub': '山景民宿 含双早',
      'price': '699',
    },
    {
      'image': 'assets/poster1.jpg',
      'title': '苏州·拙政园+周庄 2日游',
      'sub': '水乡古镇 纯玩无购物',
      'price': '458',
    },
    {
      'image': 'assets/guesthouse.jpg',
      'title': '乌镇·西栅夜景 1日游',
      'sub': '含夜游票 往返接送',
      'price': '268',
    },
    {
      'image': 'assets/lake.jpg',
      'title': '千岛湖·环湖骑行 2日游',
      'sub': '含骑行装备 湖景酒店',
      'price': '588',
    },
  ];
}

/// 酒店旅行全流程（列表 / 详情 / 订单 / 支付 / 车次预订）共用的状态。
///
/// 六个页面是六个独立路由、独立 JS 产物，但拿到的是**同一个 [TravelVm]**：
/// JS 侧同一模块只求值一次（`G.__modules` 全局表），所以选中的酒店、房型、
/// 车次、座位、乘车人都天然跨页面保留；路由只是换一屏渲染。
class TravelStore {
  const TravelStore._();

  /// 首次被任一酒店旅行页面访问时（模块只求值一次）就拉取数据。
  static final TravelVm vm = TravelVm(initialTab: 0)..load();
}
