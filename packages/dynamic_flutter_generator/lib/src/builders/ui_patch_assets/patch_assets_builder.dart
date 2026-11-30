/// 项目资源打包 builder：把 `dynamic.yaml` 里 `assets` 命中的文件按**项目相对
/// 路径**原样拷贝到 `patch/` 下。
///
/// 落盘路径与运行时 `JsAssets` 的查找规则严格一致：运行时按
/// `<补丁解压根>/<资源 key>` 取文件，而 zip 条目以 `patch/` 为根，因此
/// `assets/img/a.png` 必须落在 `patch/assets/img/a.png`（zip 条目
/// `assets/img/a.png`），补丁启用后 `JsAssets` 按原 key 直接命中。
///
/// 输入是包根伪资产 `$package$`、输出清单由 `dynamic.yaml` 的 glob 命中结果
/// 静态推导：不要求宿主动 `build.yaml` 的 `sources`。`assets` 为空（或没有
/// `dynamic.yaml`）时零产物，行为与引入本配置前一致。
///
/// 自愈清理：`patch/assets/` 是本 builder 的独占目录。`buildExtensions` 在每次
/// 构建的建图阶段都会执行，因此在这里按当前命中集合同步目录（见
/// [syncPatchAssets]），不依赖历史清单；有删除时同时删掉归档 zip，迫使
/// `ui_patch_archive` 按新资源集合重建（否则 build_runner 会认为 zip 仍有效）。
library;

import 'dart:io';

import 'package:build/build.dart';

import '../shared/dynamic_config.dart';
import '../shared/package_sources.dart';
import '../shared/patch_assets_sync.dart';
import '../ui_patch_archive/patch_archive_builder.dart';

/// 补丁资源拷贝 builder。
class PatchAssetsBuilder implements Builder {
  const PatchAssetsBuilder();

  /// `patch/` 根前缀（产物路径 = `patch/<项目相对路径>`）。
  static const String _patchPrefix = 'patch/';

  @override
  Map<String, List<String>> get buildExtensions {
    DynamicConfig.instance.reportWarnings();
    final files = DynamicConfig.instance.assetFiles;
    final root = PackageSources.instance?.projectRoot;
    if (root != null) {
      final keep = files.toSet();
      // 建图阶段就清理（此时 zip 尚未重建），保证「配置为空」也能清掉残留。
      final removed = syncPatchAssets(root, keep);
      // zip 与当前资源集合不一致（包括刚删过文件 / 目录被外部改动）时，删掉
      // 归档产物迫使 ui_patch_archive 重建，避免「patch 已删、zip 里还在」。
      if (removed ||
          !zipAssetsMatch(root, PatchArchiveBuilder.outputPath, keep)) {
        final archive = File(
          '$root${Platform.pathSeparator}${PatchArchiveBuilder.outputPath}',
        );
        if (archive.existsSync()) archive.deleteSync();
      }
    }
    return {
      r'$package$': [for (final rel in files) '$_patchPrefix$rel'],
    };
  }

  @override
  Future<void> build(BuildStep buildStep) async {
    DynamicConfig.instance.reportWarnings();
    final root = PackageSources.instance?.projectRoot;
    if (root == null) {
      log.warning(
        '[dynamic_flutter_generator] 无法定位宿主工程根，'
        'dynamic.yaml 的资源未拷贝',
      );
      return;
    }
    for (final out in buildStep.allowedOutputs) {
      final path = out.path;
      if (!path.startsWith(_patchPrefix)) continue;
      final rel = path.substring(_patchPrefix.length);
      final source = File('$root${Platform.pathSeparator}$rel');
      // 资源在构建源（如 `assets/**`）内时经 BuildStep 读取：登记输入依赖，
      // 文件内容变化会让本步骤重跑；不在源集合内（自定义目录）才退回磁盘读。
      final id = AssetId(buildStep.inputId.package, rel);
      final List<int> bytes;
      if (await buildStep.canRead(id)) {
        bytes = await buildStep.readAsBytes(id);
      } else if (source.existsSync()) {
        bytes = source.readAsBytesSync();
      } else {
        // 输出清单来自构建期扫描，正常不会缺；文件在构建中被删就出声。
        log.warning(
          '[dynamic_flutter_generator] dynamic.yaml 命中的资源不存在，'
          '已跳过：${source.path}',
        );
        continue;
      }
      await buildStep.writeAsBytes(out, bytes);
    }
  }
}
