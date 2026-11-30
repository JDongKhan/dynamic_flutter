/// 本地补丁缓存的公开入口（清理 / 统计），给宿主做「清除缓存资源」这类
/// 调试能力用。
///
/// 缓存位置由 `RemoteAssetLoader` 决定（`<document>/dynamic_flutter/<urlHash>/`），
/// 本文件只暴露两个宿主函数，业务侧不必知道目录细节。
library;

import 'remote_asset_loader.dart';

/// 本地补丁缓存占用的字节数（无缓存返回 0）。
Future<int> jsPatchCacheBytes() => RemoteAssetLoader.cacheBytes();

/// 清除本地**全部**补丁缓存：各 URL 的解压产物与协商缓存记录，并重置
/// 进程内的「已拒绝版本 / 冷却时间」等去重状态。
///
/// 清完后本地无缓存 → 下次加载不带 `If-Modified-Since`，直接重新下载最新
/// zip；已在内存里跑着的页面不受影响，重新进入页面才走新包。
Future<void> jsClearPatchCache() => RemoteAssetLoader.clearCache();
