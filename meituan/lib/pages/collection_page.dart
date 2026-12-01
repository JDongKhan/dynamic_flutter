import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../base/app_navigator.dart';
import '../viewmodels/collection_vm.dart';
import '../widgets/mp_ui.dart';

/// 通用分类页（`/xxx?cat=xxx`）：演出、收藏浏览、旅行助手、附近活动、
/// 小象超市分类、不回本包退、奥雪生日会、宅家 共用这一屏渲染。
///
/// 内容全部来自 `assets/api/<场景>/<key>.json`（见 [collectionSources]），
/// 加分类只加一行映射 + 一份 JSON，本页不动。
///
/// 写法约束：列表一律 `for (var i = 0; i < list.length; i++) _X(data: list[i])`
/// 下标遍历 + 构造调用，元素组件用 `dynamic data` 承接，避免翻译器丢弃集合元素。
@PatchEntry()
class CollectionPage extends StatefulWidget {
  const CollectionPage({super.key, this.cat = ''});

  /// 路由 query 里的 `cat`（`?cat=shows`），原生 / JS 两侧同名同义。
  final String cat;

  @override
  State<CollectionPage> createState() => _CollectionPageState();
}

class _CollectionPageState extends State<CollectionPage> {
  @override
  void initState() {
    super.initState();
    CollectionStore.vm.load(widget.cat);
  }

  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider<CollectionVm>.value(
      value: CollectionStore.vm,
      child: _CollectionView(cat: widget.cat),
    );
  }
}

class _CollectionView extends StatelessWidget {
  const _CollectionView({required this.cat});

  final String cat;

  @override
  Widget build(BuildContext context) {
    final vm = context.watch<CollectionVm>();
    final title = vm.title.isEmpty ? '分类' : vm.title;

    return Scaffold(
      backgroundColor: MpColors.bg,
      body: Column(
        children: [
          MpSubHeader(
            title: title,
            subtitle: vm.subtitle.isEmpty ? null : vm.subtitle,
            background: Colors.white,
          ),
          Expanded(child: _body(vm)),
        ],
      ),
    );
  }

  Widget _body(CollectionVm vm) {
    if (vm.loading) {
      return const Center(
        child: Text(
          '加载中…',
          style: TextStyle(fontSize: 12, color: MpColors.sub),
        ),
      );
    }
    if (vm.failed) {
      return Center(
        child: Padding(
          padding: const EdgeInsets.all(24),
          child: Text(
            '「$cat」的数据没读到（assets/api/…json），演示版本请检查补丁包资源。',
            textAlign: TextAlign.center,
            style: const TextStyle(fontSize: 12, color: MpColors.sub),
          ),
        ),
      );
    }

    return ListView(
      padding: const EdgeInsets.only(bottom: 24),
      children: [
        if (vm.hero.isNotEmpty) _Hero(image: vm.hero),
        _SectionList(data: vm.sections),
        _NoteCard(data: vm.notes),
      ],
    );
  }
}

class _Hero extends StatelessWidget {
  const _Hero({required this.image});

  final String image;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.fromLTRB(10, 10, 10, 0),
      child: MpThumb(
        image: image,
        width: double.infinity,
        height: 132,
        radius: 12,
      ),
    );
  }
}

/// 所有分组卡片（`sections`）。
class _SectionList extends StatelessWidget {
  const _SectionList({required this.data});

  final dynamic data;

  @override
  Widget build(BuildContext context) {
    if (data == null) return const SizedBox.shrink();
    return Column(
      children: [
        for (var i = 0; i < data.length; i++) _SectionCard(data: data[i]),
      ],
    );
  }
}

/// 一张分组卡片：标题 + 若干条目。
class _SectionCard extends StatelessWidget {
  const _SectionCard({required this.data});

  final dynamic data;

  @override
  Widget build(BuildContext context) {
    return Container(
      margin: const EdgeInsets.fromLTRB(10, 10, 10, 0),
      padding: const EdgeInsets.only(bottom: 6),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(12),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Padding(
            padding: const EdgeInsets.fromLTRB(12, 12, 12, 2),
            child: Text(
              '${data['title']}',
              style: const TextStyle(
                fontSize: 14,
                fontWeight: FontWeight.w700,
                color: MpColors.ink,
              ),
            ),
          ),
          _ItemList(data: data['items']),
        ],
      ),
    );
  }
}

class _ItemList extends StatelessWidget {
  const _ItemList({required this.data});

  final dynamic data;

  @override
  Widget build(BuildContext context) {
    // `as List?`：生成器翻成运行时恒等入口 `__as(items, "List?")`（原值返回），
    // `?? const []` 补空列表，两者都是普通表达式，JS 侧同形。
    final List<dynamic> items = (data as List?) ?? const <dynamic>[];
    if (items.isEmpty) return const SizedBox.shrink();
    return Column(
      children: [
        for (var i = 0; i < items.length; i++) _ItemRow(data: items[i]),
      ],
    );
  }
}

class _ItemRow extends StatelessWidget {
  const _ItemRow({required this.data});

  final dynamic data;

  @override
  Widget build(BuildContext context) {
    final title = '${data['title']}';
    final desc = '${data['desc']}';
    final price = '${data['price']}';
    final origin = '${data['origin']}';
    final tag = '${data['tag']}';
    final action = '${data['action']}';

    return InkWell(
      onTap: () => _open(title, desc),
      child: Padding(
        padding: const EdgeInsets.fromLTRB(12, 10, 12, 10),
        child: Row(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            MpThumb(
              image: '${data['image']}',
              width: 76,
              height: 76,
              radius: 10,
            ),
            const SizedBox(width: 10),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    title,
                    maxLines: 2,
                    overflow: TextOverflow.ellipsis,
                    style: const TextStyle(
                      fontSize: 13.5,
                      height: 1.25,
                      fontWeight: FontWeight.w600,
                      color: MpColors.ink,
                    ),
                  ),
                  if (desc.isNotEmpty && desc != 'null')
                    Padding(
                      padding: const EdgeInsets.only(top: 4),
                      child: Text(
                        desc,
                        maxLines: 2,
                        overflow: TextOverflow.ellipsis,
                        style: const TextStyle(
                          fontSize: 10.5,
                          height: 1.3,
                          color: MpColors.sub,
                        ),
                      ),
                    ),
                  const SizedBox(height: 8),
                  Row(
                    children: [
                      Text(
                        price,
                        style: const TextStyle(
                          fontSize: 15,
                          fontWeight: FontWeight.w700,
                          color: MpColors.red,
                        ),
                      ),
                      if (origin.isNotEmpty && origin != 'null')
                        Padding(
                          padding: const EdgeInsets.only(left: 6),
                          child: Text(
                            origin,
                            style: const TextStyle(
                              fontSize: 10.5,
                              color: MpColors.sub,
                              decoration: TextDecoration.lineThrough,
                            ),
                          ),
                        ),
                      const Spacer(),
                      _Tag(text: tag),
                      _ActionButton(label: action, onTap: () => _open(title, desc)),
                    ],
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }

  void _open(String title, String desc) {
    AppNavigator.toast('「$title」详情页接入中，演示版本先展示列表');
  }
}

class _Tag extends StatelessWidget {
  const _Tag({required this.text});

  final String text;

  @override
  Widget build(BuildContext context) {
    if (text.isEmpty || text == 'null') return const SizedBox.shrink();
    return Container(
      margin: const EdgeInsets.only(right: 6),
      padding: const EdgeInsets.symmetric(horizontal: 5, vertical: 2),
      decoration: BoxDecoration(
        color: MpColors.yellowSoft,
        borderRadius: BorderRadius.circular(4),
      ),
      child: Text(
        text,
        style: const TextStyle(
          fontSize: 9.5,
          height: 1.2,
          fontWeight: FontWeight.w600,
          color: Color(0xFFA66A00),
        ),
      ),
    );
  }
}

class _ActionButton extends StatelessWidget {
  const _ActionButton({required this.label, required this.onTap});

  final String label;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    return InkWell(
      onTap: onTap,
      borderRadius: BorderRadius.circular(20),
      child: Container(
        padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 5),
        decoration: BoxDecoration(
          color: MpColors.yellow,
          borderRadius: BorderRadius.circular(20),
        ),
        child: Text(
          label.isEmpty || label == 'null' ? '去看看' : label,
          style: const TextStyle(
            fontSize: 11,
            height: 1.2,
            fontWeight: FontWeight.w700,
            color: MpColors.ink,
          ),
        ),
      ),
    );
  }
}

/// 底部「说明」卡片（`notes` 为字符串数组）。
class _NoteCard extends StatelessWidget {
  const _NoteCard({required this.data});

  final dynamic data;

  @override
  Widget build(BuildContext context) {
    if (data == null || data.length == 0) return const SizedBox.shrink();
    return Container(
      margin: const EdgeInsets.fromLTRB(10, 10, 10, 0),
      padding: const EdgeInsets.fromLTRB(12, 10, 12, 12),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(12),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const Text(
            '说明',
            style: TextStyle(
              fontSize: 12,
              fontWeight: FontWeight.w700,
              color: MpColors.ink,
            ),
          ),
          for (var i = 0; i < data.length; i++) _NoteLine(text: '${data[i]}'),
        ],
      ),
    );
  }
}

class _NoteLine extends StatelessWidget {
  const _NoteLine({required this.text});

  final String text;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.only(top: 6),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const Text(
            '· ',
            style: TextStyle(fontSize: 10.5, color: MpColors.sub),
          ),
          Expanded(
            child: Text(
              text,
              style: const TextStyle(
                fontSize: 10.5,
                height: 1.45,
                color: MpColors.sub,
              ),
            ),
          ),
        ],
      ),
    );
  }
}
