/// `patch/assets/` 的自愈同步：该目录由 `ui_patch_assets` 独占，每次构建都按
/// 当前 `dynamic.yaml` 的命中集合重算，删除集合外的文件与空目录。
///
/// 不依赖任何历史清单：无论上次配置是什么、是否被外部工具（如打包脚本）写入过，
/// 本次未命中的文件都会被清掉；`assets` 为空时整棵目录清空。
library;

import 'dart:io';

import 'package:archive/archive.dart';

import 'dynamic_config.dart';

/// 把 `<projectRoot>/patch/assets` 同步为 [keep]（项目相对路径，如
/// `assets/img/a.png`），返回是否删除了文件。
///
/// 只遍历该目录内部，绝不触碰 `patch/` 下其它产物。
bool syncPatchAssets(String projectRoot, Set<String> keep) {
  final sep = Platform.pathSeparator;
  final dir = Directory(
    '$projectRoot${sep}patch$sep${DynamicConfig.assetsRoot}',
  );
  if (!dir.existsSync()) return false;
  final rootPrefix = '${DynamicConfig.assetsRoot}/';
  var removed = false;
  for (final entity in dir.listSync(recursive: true, followLinks: false)) {
    if (entity is! File) continue;
    final rel = entity.path.substring(dir.path.length + 1).replaceAll(sep, '/');
    if (keep.contains('$rootPrefix$rel')) continue;
    entity.deleteSync();
    removed = true;
  }
  _pruneEmptyDirs(dir);
  return removed;
}

/// 自底向上删除空目录（含 `patch/assets` 本身）。
void _pruneEmptyDirs(Directory dir) {
  if (!dir.existsSync()) return;
  for (final child in dir.listSync(followLinks: false)) {
    if (child is Directory) _pruneEmptyDirs(child);
  }
  if (dir.listSync(followLinks: false).isEmpty) dir.deleteSync();
}

/// 归档 zip 的 `assets/` 条目是否与 [keep] 完全一致。
///
/// 用于兜底「目录已删 / 已被外部改动、但 zip 还是旧的」：不一致则由调用方
/// 删除 zip，让 `ui_patch_archive` 按当前资源重建。zip 不存在时返回 true
/// （归档本来就会重建）。
bool zipAssetsMatch(String projectRoot, String zipRelPath, Set<String> keep) {
  final zip = File('$projectRoot${Platform.pathSeparator}$zipRelPath');
  if (!zip.existsSync()) return true;
  final prefix = '${DynamicConfig.assetsRoot}/';
  try {
    final archive = ZipDecoder().decodeBytes(zip.readAsBytesSync());
    final entries = <String>{
      for (final file in archive.files)
        if (file.isFile && file.name.startsWith(prefix)) file.name,
    };
    if (entries.length != keep.length) return false;
    return keep.every(entries.contains);
  } catch (_) {
    // 损坏 / 读不了：当作不匹配，触发归档重建。
    return false;
  }
}
