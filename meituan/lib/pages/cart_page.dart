import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';

import '../base/api_client.dart';
import '../base/app_navigator.dart';

/// 购物车 tab：按店铺分组的商品列表 + 勾选 / 加减 / 合计 / 结算。
///
/// 数据来自 mock 接口 `/api/cart`（宿主代发请求，原生 / JS 共用同一条通道）；
/// 勾选、全选、数量增减都在页面内实时计算，结算走宿主轻提示。
@PatchEntry()
class CartPage extends StatefulWidget {
  const CartPage({super.key});

  @override
  State<CartPage> createState() => _CartPageState();
}

class _CartPageState extends State<CartPage> {
  dynamic _data;
  bool _failed = false;
  int _chip = 0;

  @override
  void initState() {
    super.initState();
    _load();
  }

  Future<void> _load() async {
    final data = await MpApi.get('assets/api/cart.json');
    if (!mounted) return;
    setState(() {
      _data = data;
      _failed = data == null;
      _chip = 0;
    });
  }

  int _lineCount() {
    int n = 0;
    final stores = _data['stores'];
    for (var i = 0; i < stores.length; i++) {
      final lines = stores[i]['lines'];
      for (var j = 0; j < lines.length; j++) {
        n = n + 1;
      }
    }
    return n;
  }

  void _toggleLine(dynamic line) {
    setState(() {
      line['checked'] = line['checked'] != true;
    });
  }

  void _toggleStore(dynamic store) {
    setState(() {
      final lines = store['lines'];
      bool all = true;
      for (var i = 0; i < lines.length; i++) {
        if (lines[i]['checked'] != true) all = false;
      }
      for (var i = 0; i < lines.length; i++) {
        lines[i]['checked'] = !all;
      }
    });
  }

  void _changeCount(dynamic line, int delta) {
    final next = line['count'] + delta;
    if (next < 1) return;
    setState(() {
      line['count'] = next;
    });
  }

  bool _allChecked() {
    bool all = true;
    final stores = _data['stores'];
    for (var i = 0; i < stores.length; i++) {
      final lines = stores[i]['lines'];
      for (var j = 0; j < lines.length; j++) {
        if (lines[j]['checked'] != true) all = false;
      }
    }
    return all;
  }

  void _toggleAll() {
    final bool target = !_allChecked();
    setState(() {
      final stores = _data['stores'];
      for (var i = 0; i < stores.length; i++) {
        final lines = stores[i]['lines'];
        for (var j = 0; j < lines.length; j++) {
          lines[j]['checked'] = target;
        }
      }
    });
  }

  int _checkedCount() {
    int n = 0;
    final stores = _data['stores'];
    for (var i = 0; i < stores.length; i++) {
      final lines = stores[i]['lines'];
      for (var j = 0; j < lines.length; j++) {
        if (lines[j]['checked'] == true) n = n + 1;
      }
    }
    return n;
  }

  double _total() {
    double sum = 0;
    final stores = _data['stores'];
    for (var i = 0; i < stores.length; i++) {
      final lines = stores[i]['lines'];
      for (var j = 0; j < lines.length; j++) {
        if (lines[j]['checked'] == true) {
          sum = sum + lines[j]['price'] * lines[j]['count'];
        }
      }
    }
    return sum;
  }

  void _settle() {
    final n = _checkedCount();
    if (n == 0) {
      AppNavigator.toast('请先选择要结算的商品');
      return;
    }
    AppNavigator.toast('已选 $n 件，合计 ¥${_total().toStringAsFixed(2)}');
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
    final stores = _data['stores'];
    return Scaffold(
      backgroundColor: const Color(0xFFF5F5F5),
      body: Column(
        children: [
          const _CartHeader(),
          _CartChips(
            total: _lineCount(),
            active: _chip,
            onTap: (i) => setState(() => _chip = i),
          ),
          Expanded(
            child: _chip == 0
                ? ListView(
                    padding: const EdgeInsets.only(top: 2, bottom: 10),
                    children: [
                      for (var i = 0; i < stores.length; i++)
                        _StoreShell(
                          store: stores[i],
                          onToggleStore: _toggleStore,
                          onToggleLine: _toggleLine,
                          onMinus: (line) => _changeCount(line, -1),
                          onPlus: (line) => _changeCount(line, 1),
                        ),
                    ],
                  )
                : Center(
                    child: Text(
                      _chip == 1 ? '暂无收藏商品' : '暂无常购商品',
                      style: const TextStyle(fontSize: 13, color: Color(0xFF999999)),
                    ),
                  ),
          ),
          _SettleBar(
            total: _total().toStringAsFixed(2),
            count: _checkedCount(),
            allChecked: _allChecked(),
            onToggleAll: _toggleAll,
            onSettle: _settle,
          ),
        ],
      ),
    );
  }
}

class _CartHeader extends StatelessWidget {
  const _CartHeader();

  @override
  Widget build(BuildContext context) {
    return Container(
      color: const Color(0xFFFFFFFF),
      child: SafeArea(
        bottom: false,
        child: Padding(
          padding: const EdgeInsets.fromLTRB(14, 8, 14, 10),
          child: Row(
            crossAxisAlignment: CrossAxisAlignment.end,
            children: [
              const Text('购物车', style: TextStyle(fontSize: 26, fontWeight: FontWeight.w700)),
              const SizedBox(width: 8),
              const Icon(Icons.location_on, size: 12, color: Color(0xFF777777)),
              const Text('跃新园小区', style: TextStyle(fontSize: 11, color: Color(0xFF777777))),
              const Icon(Icons.chevron_right, size: 15, color: Color(0xFF777777)),
              const Spacer(),
              const Text('管理', style: TextStyle(fontSize: 13, color: Color(0xFF333333))),
            ],
          ),
        ),
      ),
    );
  }
}

class _CartChips extends StatelessWidget {
  const _CartChips({
    required this.total,
    required this.active,
    required this.onTap,
  });

  final int total;
  final int active;
  final ValueChanged<int> onTap;

  @override
  Widget build(BuildContext context) {
    return Container(
      color: const Color(0xFFF7F7F7),
      padding: const EdgeInsets.fromLTRB(8, 8, 8, 8),
      child: Row(
        children: [
          _CartChip(
            text: '全部 ($total)',
            active: active == 0,
            onTap: () => onTap(0),
          ),
          const SizedBox(width: 8),
          _CartChip(
            text: '⭐ 收藏',
            active: active == 1,
            onTap: () => onTap(1),
          ),
          const SizedBox(width: 8),
          _CartChip(
            text: '常购',
            active: active == 2,
            onTap: () => onTap(2),
          ),
        ],
      ),
    );
  }
}

class _CartChip extends StatelessWidget {
  const _CartChip({
    required this.text,
    this.active = false,
    required this.onTap,
  });

  final String text;
  final bool active;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    return InkWell(
      onTap: onTap,
      borderRadius: BorderRadius.circular(15),
      child: Container(
        padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 7),
        decoration: BoxDecoration(
          color: active ? const Color(0xFFFFF6D6) : const Color(0xFFFFFFFF),
          borderRadius: BorderRadius.circular(15),
          border: Border.all(
            color: active ? const Color(0xFFFFE07A) : const Color(0xFFE9E9E9),
            width: 0.6,
          ),
        ),
        child: Text(
          text,
          style: TextStyle(
            fontSize: 12,
            color: active ? const Color(0xFF7A5B00) : const Color(0xFF444444),
            fontWeight: active ? FontWeight.w600 : FontWeight.w400,
          ),
        ),
      ),
    );
  }
}

class _StoreShell extends StatelessWidget {
  const _StoreShell({
    required this.store,
    required this.onToggleStore,
    required this.onToggleLine,
    required this.onMinus,
    required this.onPlus,
  });

  final dynamic store;
  final void Function(dynamic store) onToggleStore;
  final void Function(dynamic line) onToggleLine;
  final void Function(dynamic line) onMinus;
  final void Function(dynamic line) onPlus;

  bool _allChecked() {
    final lines = store['lines'];
    bool all = true;
    for (var i = 0; i < lines.length; i++) {
      if (lines[i]['checked'] != true) all = false;
    }
    return all;
  }

  @override
  Widget build(BuildContext context) {
    final lines = store['lines'];
    final String exchange = '${store['exchange'] ?? ''}';
    return Container(
      margin: const EdgeInsets.fromLTRB(8, 8, 8, 0),
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(
        color: const Color(0xFFFFFFFF),
        borderRadius: BorderRadius.circular(12),
      ),
      child: Column(
        children: [
          Row(
            children: [
              _Radio(checked: _allChecked(), onTap: () => onToggleStore(store)),
              const SizedBox(width: 8),
              Text(
                '${store['name']}',
                style: const TextStyle(fontSize: 15, fontWeight: FontWeight.w600),
              ),
              const SizedBox(width: 6),
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 4, vertical: 1),
                decoration: BoxDecoration(
                  color: const Color(0xFFFFF6EE),
                  borderRadius: BorderRadius.circular(4),
                  border: Border.all(color: const Color(0xFFFFC89B), width: 0.5),
                ),
                child: Text(
                  '${store['tag']}',
                  style: const TextStyle(fontSize: 9, color: Color(0xFFFF6B00)),
                ),
              ),
              const Icon(Icons.chevron_right, size: 16, color: Color(0xFF666666)),
            ],
          ),
          if (exchange != '')
            Container(
              margin: const EdgeInsets.only(top: 8, bottom: 2),
              padding: const EdgeInsets.symmetric(horizontal: 9, vertical: 7),
              decoration: BoxDecoration(
                color: const Color(0xFFFFF7F5),
                borderRadius: BorderRadius.circular(8),
              ),
              child: Row(
                children: [
                  const _CartTag(text: '全场换购', bg: Color(0xFFFFEBE5), fg: Color(0xFFFF4B2B)),
                  const SizedBox(width: 6),
                  Expanded(
                    child: Text(
                      exchange,
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                      style: const TextStyle(fontSize: 10.5),
                    ),
                  ),
                ],
              ),
            ),
          for (var i = 0; i < lines.length; i++)
            _CartLine(
              line: lines[i],
              onToggle: () => onToggleLine(lines[i]),
              onMinus: () => onMinus(lines[i]),
              onPlus: () => onPlus(lines[i]),
            ),
        ],
      ),
    );
  }
}

class _CartLine extends StatelessWidget {
  const _CartLine({
    required this.line,
    required this.onToggle,
    required this.onMinus,
    required this.onPlus,
  });

  final dynamic line;
  final VoidCallback onToggle;
  final VoidCallback onMinus;
  final VoidCallback onPlus;

  @override
  Widget build(BuildContext context) {
    final String oldPrice = '${line['oldPrice'] ?? ''}';
    final String down = '${line['down'] ?? ''}';
    final bool service = line['service'] == true;
    return Padding(
      padding: const EdgeInsets.only(top: 12),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Padding(
            padding: const EdgeInsets.only(top: 26),
            child: _Radio(checked: line['checked'] == true, onTap: onToggle),
          ),
          const SizedBox(width: 8),
          ClipRRect(
            borderRadius: BorderRadius.circular(8),
            child: Image.asset(line['image'], width: 76, height: 76, fit: BoxFit.cover),
          ),
          const SizedBox(width: 9),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  '${line['name']}',
                  maxLines: 2,
                  overflow: TextOverflow.ellipsis,
                  style: const TextStyle(fontSize: 13.5, fontWeight: FontWeight.w600, height: 1.35),
                ),
                const SizedBox(height: 4),
                Text(
                  '${line['desc']}',
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: const TextStyle(fontSize: 10.5, color: Color(0xFF999999)),
                ),
                const SizedBox(height: 6),
                Row(
                  crossAxisAlignment: CrossAxisAlignment.end,
                  children: [
                    const Text(
                      '¥',
                      style: TextStyle(fontSize: 10, color: Color(0xFFFF3B2F), fontWeight: FontWeight.w700),
                    ),
                    Text(
                      '${line['price']}',
                      style: const TextStyle(fontSize: 18, color: Color(0xFFFF3B2F), fontWeight: FontWeight.w700),
                    ),
                    if (oldPrice != '')
                      Padding(
                        padding: const EdgeInsets.only(left: 4),
                        child: Text(
                          oldPrice,
                          style: const TextStyle(
                            fontSize: 10,
                            color: Color(0xFFA6A6A6),
                            decoration: TextDecoration.lineThrough,
                          ),
                        ),
                      ),
                    const Spacer(),
                    if (service)
                      Text(
                        '×${line['count']}',
                        style: const TextStyle(fontSize: 12, color: Color(0xFF555555)),
                      )
                    else
                      _Stepper(
                        count: '${line['count']}',
                        onMinus: onMinus,
                        onPlus: onPlus,
                      ),
                  ],
                ),
                if (down != '')
                  Padding(
                    padding: const EdgeInsets.only(top: 3),
                    child: Text(down, style: const TextStyle(fontSize: 9.5, color: Color(0xFFFF8A00))),
                  ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

class _Radio extends StatelessWidget {
  const _Radio({required this.checked, required this.onTap});

  final bool checked;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    return InkWell(
      onTap: onTap,
      borderRadius: BorderRadius.circular(12),
      child: Container(
        width: 20,
        height: 20,
        decoration: BoxDecoration(
          color: checked ? const Color(0xFFFFD400) : const Color(0xFFFFFFFF),
          shape: BoxShape.circle,
          border: Border.all(
            color: checked ? const Color(0xFFFFD400) : const Color(0xFFD6D6D6),
            width: 1.4,
          ),
        ),
        alignment: Alignment.center,
        child: checked
            ? const Icon(Icons.check_rounded, size: 13, color: Color(0xFF3A2B00))
            : null,
      ),
    );
  }
}

class _Stepper extends StatelessWidget {
  const _Stepper({
    required this.count,
    required this.onMinus,
    required this.onPlus,
  });

  final String count;
  final VoidCallback onMinus;
  final VoidCallback onPlus;

  @override
  Widget build(BuildContext context) {
    return Container(
      height: 24,
      decoration: BoxDecoration(
        border: Border.all(color: const Color(0xFFE5E5E5), width: 0.6),
        borderRadius: BorderRadius.circular(6),
      ),
      child: Row(
        children: [
          InkWell(
            onTap: onMinus,
            child: Container(
              width: 24,
              height: 23,
              color: const Color(0xFFF7F7F7),
              alignment: Alignment.center,
              child: const Text('−', style: TextStyle(fontSize: 13, color: Color(0xFF555555))),
            ),
          ),
          Container(
            width: 26,
            alignment: Alignment.center,
            decoration: const BoxDecoration(
              border: Border(
                left: BorderSide(color: Color(0xFFEEEEEE), width: 0.5),
                right: BorderSide(color: Color(0xFFEEEEEE), width: 0.5),
              ),
            ),
            child: Text(count, style: const TextStyle(fontSize: 11)),
          ),
          InkWell(
            onTap: onPlus,
            child: Container(
              width: 24,
              height: 23,
              color: const Color(0xFFF7F7F7),
              alignment: Alignment.center,
              child: const Text('+', style: TextStyle(fontSize: 13, color: Color(0xFF555555))),
            ),
          ),
        ],
      ),
    );
  }
}

class _SettleBar extends StatelessWidget {
  const _SettleBar({
    required this.total,
    required this.count,
    required this.allChecked,
    required this.onToggleAll,
    required this.onSettle,
  });

  final String total;
  final int count;
  final bool allChecked;
  final VoidCallback onToggleAll;
  final VoidCallback onSettle;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.fromLTRB(14, 9, 12, 9),
      decoration: const BoxDecoration(
        color: Color(0xFFFFFFFF),
        border: Border(top: BorderSide(color: Color(0xFFEFEFEF), width: 0.5)),
      ),
      child: Row(
        children: [
          InkWell(
            onTap: onToggleAll,
            borderRadius: BorderRadius.circular(4),
            child: Row(
              children: [
                _Radio(checked: allChecked, onTap: onToggleAll),
                const SizedBox(width: 6),
                const Text('全选', style: TextStyle(fontSize: 12.5)),
              ],
            ),
          ),
          const Spacer(),
          const Text('合计:', style: TextStyle(fontSize: 12)),
          Text(
            '¥$total',
            style: const TextStyle(fontSize: 18, fontWeight: FontWeight.w700),
          ),
          const SizedBox(width: 10),
          InkWell(
            onTap: onSettle,
            borderRadius: BorderRadius.circular(19),
            child: Container(
              padding: const EdgeInsets.symmetric(horizontal: 22, vertical: 9),
              decoration: BoxDecoration(
                color: count > 0 ? const Color(0xFFFFD400) : const Color(0xFFE9E9E9),
                borderRadius: BorderRadius.circular(19),
              ),
              child: Text(
                '结算',
                style: TextStyle(
                  fontSize: 14,
                  fontWeight: FontWeight.w700,
                  color: count > 0 ? const Color(0xFF3A2B00) : const Color(0xFFAAAAAA),
                ),
              ),
            ),
          ),
        ],
      ),
    );
  }
}

class _CartTag extends StatelessWidget {
  const _CartTag({required this.text, required this.bg, required this.fg});

  final String text;
  final Color bg;
  final Color fg;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 4, vertical: 1),
      decoration: BoxDecoration(color: bg, borderRadius: BorderRadius.circular(4)),
      child: Text(text, style: TextStyle(fontSize: 9.5, color: fg)),
    );
  }
}
