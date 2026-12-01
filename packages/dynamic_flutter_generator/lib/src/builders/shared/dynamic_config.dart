/// 项目级动态配置：项目根可选的 `dynamic.yaml`。
///
/// 承载与「项目」而非「某个 builder」相关的配置：
///   - `assets`：需要随补丁包下发的资源（相对项目根，支持 `*` / `**` / `?` glob）；
///   - `jsDir`：宿主维护的三方库 JS 源码目录（默认 `js`）；
///   - `strictSyntax`：语法翻译降级是否让构建失败（默认 `false`）。
///
/// 文件不存在 / 字段为空时一律取默认值：**不打包任何资源、三方 JS 目录为 `js`、
/// 语法降级只告警不失败**，与引入本配置前的行为逐字一致。
///
/// 解析口径（严格）：
///   - 所有路径必须是项目内相对路径，拒绝绝对路径与 `..`；
///   - `assets` 每一项必须以 `assets/` 开头（`patch/assets/` 为资源 builder
///     独占目录，便于每次构建自愈清理）；
///   - `assets` 里每一项都按 glob 解析，命中文件按项目相对路径去重、按路径排序；
///   - glob 命中目录时**跳过**（目录不入包，需要目录内文件请用 `**` 或逐个声明）；
///   - 未命中的 pattern 不静默：收集为构建期告警，由 builder 在 build() 里输出
///     （`buildExtensions` getter 不在 build step 的 logger zone 内，直接 log 会丢）。
///
/// 结果按项目根缓存：build_runner 进程内项目根唯一，避免多次读盘。
library;

import 'dart:io';

import 'package:glob/glob.dart';
import 'package:glob/list_local_fs.dart';
import 'package:yaml/yaml.dart';

import 'package_sources.dart';

/// 项目根 `dynamic.yaml` 的解析结果。
class DynamicConfig {
  DynamicConfig._(
    this.root,
    this.assets,
    this.jsDir,
    this.strictSyntax,
    this._warnings,
  );

  /// 项目根（绝对路径）；定位不到包根时为空串。
  final String root;

  /// 原始（已校验的）资源 glob 列表，顺序即配置书写顺序。
  final List<String> assets;

  /// 三方库 JS 源码目录（相对项目根）。
  final String jsDir;

  /// 语法翻译降级是否让构建失败：`true` = 任何「无法翻译 / 已丢弃」都抛错，
  /// `false`（默认）= 只输出构建期告警并继续。
  final bool strictSyntax;

  /// 解析得到的告警（未命中 pattern / 非法配置），等待 builder 输出。
  final List<String> _warnings;

  bool _reported = false;

  /// 配置文件相对项目根的路径。
  static const String fileName = 'dynamic.yaml';

  /// 三方库 JS 源码目录默认值。
  static const String defaultJsDir = 'js';

  /// 语法降级严格模式默认值：关闭（外部项目行为不变）。
  static const bool defaultStrictSyntax = false;

  /// 资源根目录（相对项目根）：`patch/assets/` 是资源 builder 的独占目录，
  /// `assets` 配置项必须落在它下面。
  static const String assetsRoot = 'assets';

  static final Map<String, DynamicConfig> _cache = {};

  /// 当前构建项目根对应的配置。
  static DynamicConfig get instance {
    final root = PackageSources.instance?.projectRoot;
    if (root == null) {
      return DynamicConfig._(
        '',
        const [],
        defaultJsDir,
        defaultStrictSyntax,
        const [],
      );
    }
    return _cache.putIfAbsent(root, () => DynamicConfig._load(root));
  }

  List<String>? _assetFiles;

  /// 资源 glob 命中的全部文件（相对项目根、POSIX 分隔符、去重后按路径排序）。
  List<String> get assetFiles => _assetFiles ??= _resolveAssetFiles();

  /// 输出配置告警（幂等）。
  ///
  /// 调用点在建图阶段（`buildExtensions` getter）：那里不在 build step 的
  /// logger zone 内，`log.warning` 会被丢弃，因此直接写 stderr；否则「配置非法
  /// 且零命中」时不会有任何 build step 被调度，告警就永远发不出来。
  void reportWarnings() {
    assetFiles; // 确保 glob 已解析、告警已收集。
    if (_reported || _warnings.isEmpty) return;
    _reported = true;
    for (final message in _warnings) {
      stderr.writeln('[WARNING] [dynamic_flutter_generator] $message');
    }
  }

  static DynamicConfig _load(String root) {
    final warnings = <String>[];
    final file = File('$root${Platform.pathSeparator}$fileName');
    if (!file.existsSync()) {
      return DynamicConfig._(
        root,
        const [],
        defaultJsDir,
        defaultStrictSyntax,
        warnings,
      );
    }
    final Object? doc;
    try {
      doc = loadYaml(file.readAsStringSync());
    } catch (e) {
      warnings.add(
        '$fileName 解析失败，按默认值处理（不打包资源、'
        'jsDir=$defaultJsDir、strictSyntax=$defaultStrictSyntax）：$e',
      );
      return DynamicConfig._(
        root,
        const [],
        defaultJsDir,
        defaultStrictSyntax,
        warnings,
      );
    }
    if (doc == null) {
      return DynamicConfig._(
        root,
        const [],
        defaultJsDir,
        defaultStrictSyntax,
        warnings,
      );
    }
    if (doc is! Map) {
      warnings.add(
        '$fileName 顶层必须是映射，按默认值处理（不打包资源、'
        'jsDir=$defaultJsDir、strictSyntax=$defaultStrictSyntax）',
      );
      return DynamicConfig._(
        root,
        const [],
        defaultJsDir,
        defaultStrictSyntax,
        warnings,
      );
    }

    final assets = <String>[];
    final rawAssets = doc['assets'];
    if (rawAssets == null) {
      // 空配置：默认不打包资源。
    } else if (rawAssets is! List) {
      warnings.add('$fileName 的 assets 必须是列表，已忽略');
    } else {
      for (final entry in rawAssets) {
        if (entry is! String) {
          warnings.add('$fileName 的 assets 项必须是字符串，已忽略：$entry');
          continue;
        }
        final pattern = _normalizePattern(entry);
        if (pattern == null) {
          warnings.add(
            '$fileName 的 assets 路径必须是项目内相对路径'
            '（不能以 / 开头、不能含 ..），已忽略：$entry',
          );
          continue;
        }
        // `patch/assets/` 是资源 builder 独占目录：只允许 `assets/` 下的资源，
        // 清理时才能安全地把它当作自愈边界。
        if (!pattern.startsWith('$assetsRoot/')) {
          warnings.add(
            '$fileName 的 assets 路径必须以 $assetsRoot/ 开头（相对项目根），'
            '已忽略：$entry',
          );
          continue;
        }
        if (!assets.contains(pattern)) assets.add(pattern);
      }
    }

    var jsDir = defaultJsDir;
    final rawJsDir = doc['jsDir'];
    if (rawJsDir != null) {
      if (rawJsDir is! String) {
        warnings.add('$fileName 的 jsDir 必须是字符串，按默认值 $defaultJsDir 处理');
      } else {
        final normalized = _normalizePattern(rawJsDir);
        if (normalized == null) {
          warnings.add(
            '$fileName 的 jsDir 必须是项目内相对路径'
            '（不能以 / 开头、不能含 ..），按默认值 $defaultJsDir 处理',
          );
        } else {
          jsDir = normalized;
        }
      }
    }

    var strictSyntax = defaultStrictSyntax;
    final rawStrict = doc['strictSyntax'];
    if (rawStrict != null) {
      if (rawStrict is bool) {
        strictSyntax = rawStrict;
      } else {
        warnings.add(
          '$fileName 的 strictSyntax 必须是布尔值，'
          '按默认值 $defaultStrictSyntax 处理',
        );
      }
    }

    return DynamicConfig._(
      root,
      List.unmodifiable(assets),
      jsDir,
      strictSyntax,
      warnings,
    );
  }

  List<String> _resolveAssetFiles() {
    if (assets.isEmpty || root.isEmpty) return const [];
    final hit = <String>{};
    for (final pattern in assets) {
      var matched = false;
      try {
        for (final entity in Glob(
          pattern,
        ).listSync(root: root, followLinks: false)) {
          // 目录不入包：需要目录内文件时用 `**` 或逐个声明。
          if (entity is! File) continue;
          final rel = _relativeTo(root, entity.path);
          if (rel == null) continue;
          // 隐藏文件/目录（.DS_Store、.git 等）不进补丁：归档同样会忽略它们，
          // 收进来只会造成「patch 目录有、zip 里没有」的假不一致。
          if (rel.split('/').any((s) => s.startsWith('.'))) continue;
          matched = true;
          hit.add(rel);
        }
      } catch (e) {
        _warnings.add('$fileName 的 assets 解析失败，已跳过：$pattern（$e）');
        continue;
      }
      if (!matched) {
        _warnings.add('$fileName 的 assets 未命中任何文件：$pattern');
      }
    }
    final out = hit.toList()..sort();
    return List.unmodifiable(out);
  }
}

/// 归一化路径 / glob：`\` → `/`；拒绝绝对路径与 `..`；返回 null 表示非法。
String? _normalizePattern(String raw) {
  final value = raw.trim().replaceAll('\\', '/');
  if (value.isEmpty) return null;
  if (value.startsWith('/')) return null;
  if (RegExp(r'^[A-Za-z]:').hasMatch(value)) return null;
  for (final segment in value.split('/')) {
    if (segment == '..') return null;
  }
  return value;
}

/// 绝对路径 → 项目根相对 POSIX 路径；不在根内或非法时返回 null。
String? _relativeTo(String root, String path) {
  final sep = Platform.pathSeparator;
  final prefix = root.endsWith(sep) ? root : '$root$sep';
  if (!path.startsWith(prefix)) return null;
  final rel = path.substring(prefix.length).replaceAll(sep, '/');
  return _normalizePattern(rel);
}
