/// 「发现补丁更新」询问框的**唯一入口**。
///
/// 调用方只表达意图（`ask`），「能不能弹」由这里判断，避免每个调用点各写一遍
/// 去重逻辑：
///   1. 同一版本已经有框在显示 → 返回 [JsPatchUpdateChoice.suppressed]，不叠框；
///   2. 同一版本刚问过（[JsPatchUpdatePrompt.repeatWindow] 内）→ 同样 suppressed，
///      不反复打扰；
///   3. 其余情况才真弹框，并把用户的选择返回给调用方。
///
/// 为什么需要：`autoRefresh` 下后台下载是「同 URL 一次、多页面共用」，慢网时
/// 主壳与首页会先后挂到同一次下载上，各自触发一次更新处理。不做闸门就会叠出
/// 两个一模一样的框——第一个「立即刷新」换包并重载，第二个还留在最上层，再点
/// 一次才消失（此时版本已一致，只剩关框动作）。
library;

import 'package:flutter/material.dart';

import '../utils/dynamic_flutter_log.dart';

/// 用户在「发现补丁更新」框里的选择。
enum JsPatchUpdateChoice {
  /// 立即换上新补丁并重载当前页面。
  refreshNow,

  /// 稍后 / 关闭（暂存包留到下次启动生效）。
  later,

  /// 这次不弹：同版本正在显示，或刚问过（冷却窗口内）。
  suppressed,
}

/// 补丁更新询问框：全局单例，进程内共享「在显示 / 刚问过」这两个状态。
class JsPatchUpdatePrompt {
  JsPatchUpdatePrompt._();

  static final JsPatchUpdatePrompt instance = JsPatchUpdatePrompt._();

  /// 同一版本的询问冷却：窗口内的重复请求直接抑制。
  ///
  /// 窗口只兜「一次后台校验结束后多个页面陆续回调」这一两秒的窗口，与
  /// `RemoteAssetLoader` 的后台校验冷却（5 分钟）无关，不必跟着改大。
  static const Duration repeatWindow = Duration(seconds: 30);

  /// 正在显示的版本 → 开始时间。带时间是为了兜住「弹框所在页面被销毁、
  /// Future 永远不返回」的极端情况：超过 [_staleShowingAfter] 视为陈旧并清掉，
  /// 否则该版本会被永久抑制。
  final Map<String, DateTime> _showing = <String, DateTime>{};
  final Map<String, DateTime> _lastAskedAt = <String, DateTime>{};

  static const Duration _staleShowingAfter = Duration(minutes: 5);

  /// 当前是否有框在显示（多页面共享）。
  bool get isShowing => _showing.isNotEmpty;

  /// 是否在冷却窗口内（调试 / 测试用）。
  bool isInCooldown(String version, {DateTime? now}) {
    final last = _lastAskedAt[version];
    if (last == null) return false;
    return (now ?? DateTime.now()).difference(last) < repeatWindow;
  }

  void _purgeStaleShowing() {
    if (_showing.isEmpty) return;
    final now = DateTime.now();
    _showing.removeWhere((_, startedAt) {
      final stale = now.difference(startedAt) > _staleShowingAfter;
      if (stale) JsLog.debug('清理陈旧的补丁更新框状态');
      return stale;
    });
  }

  /// 清空「在显示 / 刚问过」状态（清缓存、测试用）。
  void reset() {
    _showing.clear();
    _lastAskedAt.clear();
  }

  /// 询问是否应用新补丁。是否真的弹框由本方法统一判断，调用方无需做去重。
  ///
  /// [version] 是去重键（补丁的版本串，含 buildTime 与协议版本）；
  /// [currentBuildTime] / [nextBuildTime] 是 manifest 里的 ISO 时间，展示时统一
  /// 格式化成 `YYYY-MM-DD HH:mm:ss`。
  Future<JsPatchUpdateChoice> ask(
    BuildContext context, {
    required String version,
    String? currentBuildTime,
    String? nextBuildTime,
    String? updateContent,
  }) async {
    _purgeStaleShowing();
    if (_showing.containsKey(version)) {
      JsLog.debug('补丁更新框已在显示，跳过重复弹出：$version');
      return JsPatchUpdateChoice.suppressed;
    }
    if (isInCooldown(version)) {
      JsLog.debug('补丁更新框刚问过（${repeatWindow.inSeconds}s 内），跳过：$version');
      return JsPatchUpdateChoice.suppressed;
    }
    _showing[version] = DateTime.now();
    try {
      final bool? ok = await showDialog<bool>(
        context: context,
        builder: (ctx) => AlertDialog(
          title: const Text('发现补丁更新'),
          content: Text(
            '已下载新版本补丁：\n'
            '当前运行 ${formatPatchBuildTime(currentBuildTime)}\n'
            '新版本 ${formatPatchBuildTime(nextBuildTime)}\n'
            '${updateContent == null || updateContent.isEmpty ? '' : '\n更新内容：$updateContent\n'}'
            '\n「立即刷新」会重建当前页面；「稍后」会在下次启动时自动生效。',
          ),
          actions: [
            TextButton(
              onPressed: () => Navigator.of(ctx).pop(false),
              child: const Text('稍后'),
            ),
            FilledButton(
              onPressed: () => Navigator.of(ctx).pop(true),
              child: const Text('立即刷新'),
            ),
          ],
        ),
      );
      return ok == true ? JsPatchUpdateChoice.refreshNow : JsPatchUpdateChoice.later;
    } finally {
      _showing.remove(version);
      _lastAskedAt[version] = DateTime.now();
    }
  }
}

/// manifest 的 ISO-8601 打包时间 → `YYYY-MM-DD HH:mm:ss`（角标与弹框共用）。
///
/// 给用户看的文案里不该出现 `T` 与微秒；解析失败原样返回（保留线索），`null`
/// 显示「未知」。
String formatPatchBuildTime(String? raw) {
  if (raw == null) return '未知';
  final t = DateTime.tryParse(raw);
  if (t == null) return raw;
  String p(int n) => n.toString().padLeft(2, '0');
  return '${t.year}-${p(t.month)}-${p(t.day)} '
      '${p(t.hour)}:${p(t.minute)}:${p(t.second)}';
}
