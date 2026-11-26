/// 首页 VM：四个楼层接口的数据 + 地址选择 / 信息流筛选 / 扫码 / 地址弹层。
///
/// 页面（View）只负责把这里的状态画出来，交互全部调本类的方法；
/// 数据来源是 `assets/api/home/*.json`（经 `MpApi` 通道，原生 / JS 共用）。
library;

import 'package:flutter/foundation.dart';

import '../base/api_client.dart';
import '../base/app_navigator.dart';

class HomeVm extends ChangeNotifier {
  dynamic address;
  dynamic cats;
  dynamic floors;
  dynamic feed;

  /// 接口失败标记（四个楼层都拿到才认为就绪）。
  bool failed = false;

  /// 当前收货地址下标（地址弹层回传）。
  int addressIndex = 0;

  /// 信息流筛选：0 推荐 / 1 附近 / 2 销量。
  int filter = 0;

  bool get ready =>
      address != null && cats != null && floors != null && feed != null;

  dynamic get addresses => address['addresses'];
  dynamic get catItems => cats['items'];
  dynamic get catPageSize => cats['pageSize'];
  dynamic get floorItems => floors['floors'];
  dynamic get filterLabels => feed['filters'];

  String get addressName => '${addresses[addressIndex]['name']}';

  Future<void> load() async {
    final a = await MpApi.get('assets/api/home/address.json');
    final c = await MpApi.get('assets/api/home/cats.json');
    final f = await MpApi.get('assets/api/home/floors.json');
    final fd = await MpApi.get('assets/api/home/feed.json');
    address = a;
    cats = c;
    floors = f;
    feed = fd;
    failed = a == null || c == null || f == null || fd == null;
    addressIndex = 0;
    filter = 0;
    notifyListeners();
  }

  void selectFilter(int index) {
    filter = index;
    notifyListeners();
  }

  /// 按筛选重排信息流：0 推荐（接口顺序）/ 1 附近（距离升序）/ 2 销量（降序）。
  List<dynamic> get feedItems {
    final List<dynamic> out = [];
    final items = feed['items'];
    for (var i = 0; i < items.length; i++) {
      out.add(items[i]);
    }
    if (filter == 1) {
      for (var i = 0; i < out.length; i++) {
        for (var j = i + 1; j < out.length; j++) {
          if (out[j]['distanceKm'] < out[i]['distanceKm']) {
            final tmp = out[i];
            out[i] = out[j];
            out[j] = tmp;
          }
        }
      }
    } else if (filter == 2) {
      for (var i = 0; i < out.length; i++) {
        for (var j = i + 1; j < out.length; j++) {
          if (out[j]['sales'] > out[i]['sales']) {
            final tmp = out[i];
            out[i] = out[j];
            out[j] = tmp;
          }
        }
      }
    }
    return out;
  }

  /// 打开地址弹层（独立 JS 页），回传选中下标。
  Future<void> openAddressSheet() async {
    final picked = await AppNavigator.openAddressSheet(addresses, addressIndex);
    if (picked == null) return;
    addressIndex = picked;
    notifyListeners();
  }

  Future<void> scan() async {
    final code = await AppNavigator.scanQrCode();
    if (code == null) return;
    await AppNavigator.toast('扫码结果：$code');
  }
}
