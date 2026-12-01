/// 语法翻译降级的**唯一出口**。
///
/// 生成器遇到「暂不支持的语法」时一律走 [syntaxFallback]，不再各自 `log.warning`：
///   - 普通项目（`dynamic.yaml` 未开启 `strictSyntax`，默认）：输出构建期告警并
///     继续构建，告警格式与历史日志保持一致（`[dynamic_flutter_generator] ...`）；
///   - `strictSyntax: true`（本仓库 `example` / `meituan` 等案例）：抛
///     [SyntaxFallbackException] 让 `build_runner` 直接失败，错误信息带文件 /
///     行号并保留原告警文本。
///
/// 只作用于**语法翻译降级**；`dynamic.yaml` 资源 / 配置类告警（如 assets 未命中）
/// 不经过这里。
library;

import 'package:build/build.dart' show log;

import 'dynamic_config.dart';

/// 严格模式下语法降级的构建失败异常。
class SyntaxFallbackException implements Exception {
  SyntaxFallbackException(this.message);

  /// 已带 `[dynamic_flutter_generator]` 前缀与源码定位的完整文本。
  final String message;

  @override
  String toString() => message;
}

/// 记录一次语法翻译降级。
///
/// [message] 是降级原因（与历史告警正文一致）；[location] 是
/// `sourceAt(...)` 产出的 `文件:行 | 源码行` 定位，严格模式下用于让报错可定位。
///
/// 非严格模式：输出 `[dynamic_flutter_generator] <location>: <message>` 后返回。
/// 严格模式：抛 [SyntaxFallbackException]，终止构建。
void syntaxFallback(String message, {String? location}) {
  final detail = (location == null || location.isEmpty)
      ? message
      : '$location: $message';
  if (DynamicConfig.instance.strictSyntax) {
    throw SyntaxFallbackException(
      '[dynamic_flutter_generator] strictSyntax 禁止语法降级：$detail',
    );
  }
  log.warning('[dynamic_flutter_generator] $detail');
}
