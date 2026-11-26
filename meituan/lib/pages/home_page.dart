import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';

import '../base/api_client.dart';
import '../base/app_navigator.dart';

/// 首页（主 Tab）：黄色搜索头 + 定位选择 + 15 宫格 + 筛选 + 双列信息流。
///
/// 数据来自 mock 接口 `/api/home`（宿主代发请求，原生 / JS 共用同一条通道）；
/// 交互：定位切换、筛选切换（推荐 / 附近 / 销量）、分类宫格跳转。
/// 标 `@PatchEntry` 后同一份代码会产出 JS 版本（`pages/home_page.js`）。
@PatchEntry()
class HomePage extends StatefulWidget {
  const HomePage({super.key});

  @override
  State<HomePage> createState() => _HomePageState();
}

class _HomePageState extends State<HomePage> {
  dynamic _data;
  bool _failed = false;
  int _address = 0;
  int _filter = 0;

  @override
  void initState() {
    super.initState();
    _load();
  }

  Future<void> _load() async {
    final data = await MpApi.get('/api/home');
    if (!mounted) return;
    setState(() {
      _data = data;
      _failed = data == null;
      _address = 0;
      _filter = 0;
    });
  }

  Future<void> _pickAddress() async {
    final addresses = _data['addresses'];
    final List<dynamic> labels = [];
    for (var i = 0; i < addresses.length; i++) {
      labels.add('${addresses[i]['name']} · ${addresses[i]['detail']}');
    }
    final picked = await AppNavigator.showOptionSheet('选择收货地址', labels);
    if (picked == null || !mounted) return;
    setState(() {
      _address = picked;
    });
  }

  /// 按筛选重排信息流：0 推荐（接口顺序）/ 1 附近（距离升序）/ 2 销量（降序）。
  List<dynamic> _sortedFeed(dynamic feed) {
    final List<dynamic> out = [];
    for (var i = 0; i < feed.length; i++) {
      out.add(feed[i]);
    }
    if (_filter == 1) {
      for (var i = 0; i < out.length; i++) {
        for (var j = i + 1; j < out.length; j++) {
          if (out[j]['distanceKm'] < out[i]['distanceKm']) {
            final tmp = out[i];
            out[i] = out[j];
            out[j] = tmp;
          }
        }
      }
    } else if (_filter == 2) {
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

  Widget _feedCard(dynamic item) {
    final type = item['type'];
    if (type == 'elephant') return const _ElephantCard();
    if (type == 'live') return _LiveCard(data: item);
    if (type == 'food') return _FoodCard(data: item);
    return _CutCard(data: item);
  }

  @override
  Widget build(BuildContext context) {
    if (_data == null) {
      return Scaffold(
        backgroundColor: const Color(0xFFF5F5F5),
        body: Center(
          child: _failed
              ? InkWell(
                  onTap: _load,
                  child: const Padding(
                    padding: EdgeInsets.all(16),
                    child: Text(
                      '接口加载失败，点此重试',
                      style: TextStyle(fontSize: 13, color: Color(0xFF888888)),
                    ),
                  ),
                )
              : const Text(
                  '加载中…',
                  style: TextStyle(fontSize: 13, color: Color(0xFF888888)),
                ),
        ),
      );
    }
    final addresses = _data['addresses'];
    final feed = _sortedFeed(_data['feed']);
    final List<Widget> left = [];
    final List<Widget> right = [];
    for (var i = 0; i < feed.length; i++) {
      final card = _feedCard(feed[i]);
      if (i % 2 == 0) {
        left.add(card);
      } else {
        right.add(card);
      }
    }
    return Scaffold(
      backgroundColor: const Color(0xFFF5F5F5),
      body: Column(
        children: [
          _HomeHeader(
            addressName: '${addresses[_address]['name']}',
            onTapAddress: _pickAddress,
            cats: _data['cats'],
          ),
          Expanded(
            child: ListView(
              padding: const EdgeInsets.only(bottom: 10),
              children: [
                _HomeFilters(
                  labels: _data['filters'],
                  active: _filter,
                  onTap: (i) => setState(() => _filter = i),
                ),
                Padding(
                  padding: const EdgeInsets.fromLTRB(8, 4, 8, 0),
                  child: Row(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Expanded(child: Column(children: left)),
                      const SizedBox(width: 8),
                      Expanded(child: Column(children: right)),
                    ],
                  ),
                ),
                const SizedBox(height: 12),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

class _HomeHeader extends StatelessWidget {
  const _HomeHeader({
    required this.addressName,
    required this.onTapAddress,
    required this.cats,
  });

  final String addressName;
  final VoidCallback onTapAddress;
  final dynamic cats;

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: const BoxDecoration(
        gradient: LinearGradient(
          begin: Alignment.topCenter,
          end: Alignment.bottomCenter,
          colors: [
            Color(0xFFFFE45C),
            Color(0xFFFFDD45),
            Color(0xFFFFF7D9),
            Color(0xFFF5F5F5),
          ],
          stops: [0.0, 0.58, 0.88, 1.0],
        ),
      ),
      child: SafeArea(
        bottom: false,
        child: Column(
          children: [
            Padding(
              padding: const EdgeInsets.fromLTRB(16, 8, 12, 10),
              child: Row(
                children: [
                  InkWell(
                    onTap: onTapAddress,
                    borderRadius: BorderRadius.circular(8),
                    child: Padding(
                      padding: const EdgeInsets.symmetric(vertical: 2),
                      child: Row(
                        mainAxisSize: MainAxisSize.min,
                        children: [
                          const Icon(Icons.location_on, size: 16, color: Color(0xFF333333)),
                          const SizedBox(width: 3),
                          Text(
                            addressName,
                            style: const TextStyle(fontSize: 15, fontWeight: FontWeight.w600),
                          ),
                          const Icon(Icons.chevron_right, size: 18, color: Color(0xFF333333)),
                        ],
                      ),
                    ),
                  ),
                  const Spacer(),
                  InkWell(
                    onTap: () => AppNavigator.openRouteModePanel(),
                    borderRadius: BorderRadius.circular(14),
                    child: Container(
                      padding: const EdgeInsets.symmetric(horizontal: 9, vertical: 5),
                      decoration: BoxDecoration(
                        color: const Color(0x66FFFFFF),
                        borderRadius: BorderRadius.circular(14),
                      ),
                      child: const Row(
                        children: [
                          Icon(Icons.tune_rounded, size: 13, color: Color(0xFF4A3B00)),
                          SizedBox(width: 3),
                          Text(
                            '路由模式',
                            style: TextStyle(fontSize: 10.5, color: Color(0xFF4A3B00)),
                          ),
                        ],
                      ),
                    ),
                  ),
                ],
              ),
            ),
            Padding(
              padding: const EdgeInsets.fromLTRB(12, 0, 12, 12),
              child: Row(
                children: [
                  Expanded(
                    child: Container(
                      height: 40,
                      padding: const EdgeInsets.only(left: 14, right: 4),
                      decoration: BoxDecoration(
                        color: const Color(0xFFFFFFFF),
                        borderRadius: BorderRadius.circular(20),
                      ),
                      child: Row(
                        children: [
                          const Expanded(
                            child: Text(
                              '欢乐牧场自助餐厅',
                              style: TextStyle(fontSize: 13.5, color: Color(0xFF9A9A9A)),
                            ),
                          ),
                          Container(
                            height: 32,
                            padding: const EdgeInsets.symmetric(horizontal: 15),
                            decoration: BoxDecoration(
                              color: const Color(0xFFFFD400),
                              borderRadius: BorderRadius.circular(16),
                            ),
                            alignment: Alignment.center,
                            child: const Text(
                              '搜索',
                              style: TextStyle(
                                fontSize: 12.5,
                                fontWeight: FontWeight.w600,
                                color: Color(0xFF3D2F00),
                              ),
                            ),
                          ),
                        ],
                      ),
                    ),
                  ),
                  const SizedBox(width: 6),
                  const Icon(Icons.qr_code_scanner_rounded, size: 24, color: Color(0xFF222222)),
                ],
              ),
            ),
            _HomeCats(cats: cats),
            const SizedBox(height: 4),
            Row(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                Container(
                  width: 12,
                  height: 3,
                  decoration: BoxDecoration(
                    color: const Color(0xFF8A7A2E),
                    borderRadius: BorderRadius.circular(2),
                  ),
                ),
                const SizedBox(width: 4),
                Container(
                  width: 12,
                  height: 3,
                  decoration: BoxDecoration(
                    color: const Color(0xFFE3D8A8),
                    borderRadius: BorderRadius.circular(2),
                  ),
                ),
              ],
            ),
            const SizedBox(height: 6),
          ],
        ),
      ),
    );
  }
}

class _HomeCats extends StatelessWidget {
  const _HomeCats({required this.cats});

  final dynamic cats;

  /// 宫格底色（与原型一致；数据只驱动文案 / 路由 / 角标）。
  static const List<int> _bgs = [
    0xFFFFF3B0, 0xFFFFF6CC, 0xFFE8F1FF, 0xFFFFF1D6, 0xFFFFF0E6,
    0xFFEAFBF1, 0xFFFFECEC, 0xFFF3E9FF, 0xFFE8F4FF, 0xFFFFEDF3,
    0xFFFDE9F2, 0xFFE7F2FF, 0xFFFFF6DC, 0xFFEAF8E7, 0xFFE6F7FA,
  ];

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        for (var r = 0; r < 3; r++)
          Padding(
            padding: EdgeInsets.only(bottom: r == 2 ? 0 : 8),
            child: Padding(
              padding: const EdgeInsets.symmetric(horizontal: 6),
              child: Row(
                children: [
                  for (var c = 0; c < 5; c++)
                    Expanded(
                      child: _HomeCat(
                        data: cats[r * 5 + c],
                        bg: _bgs[r * 5 + c],
                      ),
                    ),
                ],
              ),
            ),
          ),
      ],
    );
  }
}

class _HomeCat extends StatelessWidget {
  const _HomeCat({required this.data, required this.bg});

  final dynamic data;
  final int bg;

  void _open() {
    final route = data['route'];
    if (route != '') {
      AppNavigator.openPage(route);
    }
  }

  @override
  Widget build(BuildContext context) {
    final String badge = '${data['badge'] ?? ''}';
    return InkWell(
      onTap: _open,
      child: Padding(
        padding: const EdgeInsets.symmetric(vertical: 4),
        child: Column(
          children: [
            Stack(
              clipBehavior: Clip.none,
              children: [
                Container(
                  width: 46,
                  height: 46,
                  decoration: BoxDecoration(
                    color: Color(bg),
                    borderRadius: BorderRadius.circular(14),
                  ),
                  alignment: Alignment.center,
                  child: Text(
                    '${data['emoji']}',
                    style: const TextStyle(fontSize: 25),
                  ),
                ),
                if (badge != '')
                  Positioned(
                    top: -7,
                    right: -8,
                    child: Container(
                      padding: const EdgeInsets.symmetric(horizontal: 3, vertical: 1),
                      decoration: BoxDecoration(
                        color: const Color(0xFFFF4B2B),
                        borderRadius: BorderRadius.circular(4),
                      ),
                      child: Text(
                        badge,
                        style: const TextStyle(fontSize: 8, color: Color(0xFFFFFFFF)),
                      ),
                    ),
                  ),
              ],
            ),
            const SizedBox(height: 5),
            Text(
              '${data['label']}',
              style: const TextStyle(fontSize: 11, color: Color(0xFF2A2A2A)),
            ),
          ],
        ),
      ),
    );
  }
}

/// 信息流筛选条：推荐 / 附近 / 销量。
class _HomeFilters extends StatelessWidget {
  const _HomeFilters({
    required this.labels,
    required this.active,
    required this.onTap,
  });

  final dynamic labels;
  final int active;
  final ValueChanged<int> onTap;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.fromLTRB(8, 4, 8, 2),
      child: Row(
        children: [
          for (var i = 0; i < labels.length; i++)
            Padding(
              padding: const EdgeInsets.only(right: 8),
              child: InkWell(
                onTap: () => onTap(i),
                borderRadius: BorderRadius.circular(14),
                child: Container(
                  padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
                  decoration: BoxDecoration(
                    color: i == active ? const Color(0xFFFFD400) : const Color(0xFFFFFFFF),
                    borderRadius: BorderRadius.circular(14),
                  ),
                  child: Text(
                    '${labels[i]}',
                    style: TextStyle(
                      fontSize: 12,
                      fontWeight: i == active ? FontWeight.w700 : FontWeight.w400,
                      color: i == active ? const Color(0xFF3D2F00) : const Color(0xFF666666),
                    ),
                  ),
                ),
              ),
            ),
        ],
      ),
    );
  }
}

class _ElephantCard extends StatelessWidget {
  const _ElephantCard();

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.fromLTRB(12, 16, 12, 0),
      decoration: BoxDecoration(
        gradient: const LinearGradient(
          begin: Alignment.topCenter,
          end: Alignment.bottomCenter,
          colors: [Color(0xFF12C074), Color(0xFF0EA65F), Color(0xFF0A8E51)],
        ),
        borderRadius: BorderRadius.circular(12),
      ),
      child: Column(
        children: [
          const Text('🐘', style: TextStyle(fontSize: 48)),
          const SizedBox(height: 4),
          const Text(
            '小象超市',
            style: TextStyle(
              fontSize: 22,
              letterSpacing: 2,
              fontWeight: FontWeight.w800,
              color: Color(0xFFFFFFFF),
            ),
          ),
          const SizedBox(height: 3),
          const Text(
            '美 团 自 营',
            style: TextStyle(fontSize: 10, letterSpacing: 4, color: Color(0xE6FFFFFF)),
          ),
          const SizedBox(height: 14),
          Container(
            width: double.infinity,
            padding: const EdgeInsets.symmetric(vertical: 8),
            decoration: const BoxDecoration(
              color: Color(0xFFFFFFFF),
              borderRadius: BorderRadius.vertical(top: Radius.circular(8)),
            ),
            alignment: Alignment.center,
            child: const Text(
              '生鲜零食百货一站购',
              style: TextStyle(fontSize: 12, fontWeight: FontWeight.w700, color: Color(0xFF0B9A58)),
            ),
          ),
          Container(
            width: double.infinity,
            padding: const EdgeInsets.fromLTRB(8, 0, 8, 10),
            decoration: const BoxDecoration(
              color: Color(0xFFFFFFFF),
              borderRadius: BorderRadius.vertical(bottom: Radius.circular(8)),
            ),
            child: const Row(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                _MiniTag(text: '小象超市'),
                SizedBox(width: 4),
                _MiniTag(text: '最快30分钟'),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

class _MiniTag extends StatelessWidget {
  const _MiniTag({required this.text});

  final String text;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
      decoration: BoxDecoration(
        color: const Color(0xFFE8F8EF),
        borderRadius: BorderRadius.circular(7),
        border: Border.all(color: const Color(0xFFBFEAD3), width: 0.5),
      ),
      child: Text(text, style: const TextStyle(fontSize: 9, color: Color(0xFF0B9A58))),
    );
  }
}

class _LiveCard extends StatelessWidget {
  const _LiveCard({required this.data});

  final dynamic data;

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: BoxDecoration(
        color: const Color(0xFFFFFFFF),
        borderRadius: BorderRadius.circular(12),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Padding(
            padding: const EdgeInsets.fromLTRB(9, 9, 9, 4),
            child: Row(
              children: [
                const Text('美团直播', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w700)),
                const SizedBox(width: 4),
                Container(
                  padding: const EdgeInsets.symmetric(horizontal: 4, vertical: 1),
                  decoration: BoxDecoration(
                    color: const Color(0xFFFF2D55),
                    borderRadius: BorderRadius.circular(4),
                  ),
                  child: const Text('LIVE', style: TextStyle(fontSize: 8, color: Color(0xFFFFFFFF))),
                ),
                const Spacer(),
                Text(
                  '${data['audience']}',
                  style: const TextStyle(fontSize: 9.5, color: Color(0xFF999999)),
                ),
                const Icon(Icons.chevron_right, size: 13, color: Color(0xFF999999)),
              ],
            ),
          ),
          ClipRRect(
            borderRadius: BorderRadius.circular(8),
            child: Image.asset(data['image'], width: double.infinity, height: 128, fit: BoxFit.cover),
          ),
          Padding(
            padding: const EdgeInsets.fromLTRB(9, 6, 9, 10),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                _HomeTag(text: '${data['tag']}'),
                const SizedBox(height: 4),
                Text(
                  '${data['title']}',
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w600),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

class _HomeTag extends StatelessWidget {
  const _HomeTag({required this.text});

  final String text;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 5, vertical: 1),
      decoration: BoxDecoration(
        color: const Color(0xFFFFF1E6),
        borderRadius: BorderRadius.circular(4),
      ),
      child: Text(
        text,
        style: const TextStyle(fontSize: 10, color: Color(0xFFFF6B00)),
      ),
    );
  }
}

class _FoodCard extends StatelessWidget {
  const _FoodCard({required this.data});

  final dynamic data;

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: BoxDecoration(
        color: const Color(0xFFFFFFFF),
        borderRadius: BorderRadius.circular(12),
      ),
      clipBehavior: Clip.antiAlias,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Image.asset(data['image'], width: double.infinity, height: 128, fit: BoxFit.cover),
          Padding(
            padding: const EdgeInsets.fromLTRB(9, 8, 9, 10),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    _HomeTag(text: '${data['tag']}'),
                    const SizedBox(width: 4),
                    Text(
                      '${data['distance']}',
                      style: const TextStyle(fontSize: 10, color: Color(0xFF888888)),
                    ),
                  ],
                ),
                const SizedBox(height: 4),
                Text(
                  '${data['title']}',
                  maxLines: 2,
                  overflow: TextOverflow.ellipsis,
                  style: const TextStyle(fontSize: 13.5, fontWeight: FontWeight.w600, height: 1.3),
                ),
                const SizedBox(height: 3),
                Text(
                  '${data['desc']}',
                  style: const TextStyle(fontSize: 10, color: Color(0xFF999999)),
                ),
                const SizedBox(height: 5),
                Row(
                  crossAxisAlignment: CrossAxisAlignment.end,
                  children: [
                    const Text(
                      '¥',
                      style: TextStyle(fontSize: 11, color: Color(0xFFFF3B2F), fontWeight: FontWeight.w700),
                    ),
                    Text(
                      '${data['price']}',
                      style: const TextStyle(fontSize: 18, color: Color(0xFFFF3B2F), fontWeight: FontWeight.w700),
                    ),
                    const SizedBox(width: 4),
                    Text(
                      '${data['cut']}',
                      style: const TextStyle(fontSize: 10, color: Color(0xFFFF8A00)),
                    ),
                  ],
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

class _CutCard extends StatelessWidget {
  const _CutCard({required this.data});

  final dynamic data;

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: BoxDecoration(
        color: const Color(0xFFFFFFFF),
        borderRadius: BorderRadius.circular(12),
      ),
      clipBehavior: Clip.antiAlias,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Image.asset(data['image'], width: double.infinity, height: 120, fit: BoxFit.cover),
          Padding(
            padding: const EdgeInsets.fromLTRB(9, 8, 9, 10),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  '${data['title']}',
                  style: const TextStyle(
                    fontSize: 13.5,
                    fontWeight: FontWeight.w600,
                    color: Color(0xFF0B9A58),
                    height: 1.35,
                  ),
                ),
                const SizedBox(height: 5),
                Text(
                  '${data['subtitle']}',
                  style: const TextStyle(fontSize: 10, color: Color(0xFFFF8A00)),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}
