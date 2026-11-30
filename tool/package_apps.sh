#!/usr/bin/env bash
# meituan 示例 App 的发布打包：
#   docs/downloads/meituan-android.apk   Android（release，debug 签名，arm64）
#   docs/downloads/meituan-macos.zip     macOS（ad-hoc 重签，未公证；按本机架构）
#   docs/blog/meituan_example.zip        示例源码（剔除 .git / build / patch / 文档）
#   docs/blog/meituan_app.zip            热更补丁包（就是运行时请求的那个 zip）
#
# 为什么构建前要改路由配置：
#   meituan 的页面默认走 JS，补丁地址分两套（见 lib/base/dev_server.dart）：
#   debug 只拉本地 127.0.0.1:8766，release 拉 GitHub Pages 的
#   https://jdongkhan.github.io/dynamic_flutter/blog/meituan_app.zip。
#   路由表（assets/api/route_mode.json）只读包内那一份，打包不做任何改写；
#   补丁 zip 拉不到时页面自己显示加载 / 错误态（不做原生降级）。
#
# macOS 为什么必须重签：
#   `flutter build macos` 产物是 ad-hoc 签名，构建过程会改写 Frameworks 里的
#   嵌套产物，`spctl -a` 报 "nested code is modified or invalid"。zip 经浏览器
#   下载会带 com.apple.quarantine，不重签就会提示「已损坏」。深度重签后提示
#   变为「无法验证开发者」，右键打开或点「打开.command」即可。
#
# 用法：
#   bash tool/package_apps.sh                  # 一键：build_runner + apk + macos + 两个 zip
#   bash tool/package_apps.sh android          # 只打 apk
#   bash tool/package_apps.sh macos            # 只打 macos
#   bash tool/package_apps.sh zips             # 只产出 blog 的两个 zip
#   bash tool/package_apps.sh --skip-build     # 复用已有 release 产物，只签名/拷贝
#   bash tool/package_apps.sh all --no-publish # 本地验证：产物写到 meituan/build/dist/，
#                                              # 不改 docs/（站点产物只由 CI 提交）
#   bash tool/package_apps.sh --release v0.15.0
#       打包并把 docs/blog/index.html 的下载地址切到
#       https://github.com/JDongKhan/dynamic_flutter/releases/download/<tag>/
#
# 版本号：每次真正构建 apk / macos（含默认 all）时，会把 meituan/pubspec.yaml 的
#   buildNumber 自动 +1（如 1.0.0+12 → 1.0.0+13）；`--skip-build` 与 `zips` 不改版本。
#   一次调用只加一次（android / macos / all 共用同一个 buildNumber）。
set -euo pipefail

cd "$(dirname "$0")/.."
ROOT="$(pwd)"
MT="$ROOT/meituan"
DL="$ROOT/docs/downloads"
BLOG="$ROOT/docs/blog"

APK_OUT="$DL/meituan-android.apk"
MAC_OUT="$DL/meituan-macos.zip"
SRC_OUT="$BLOG/meituan_example.zip"
PATCH_OUT="$BLOG/meituan_app.zip"

APK_SRC="$MT/build/app/outputs/flutter-apk/app-release.apk"
MAC_SRC="$MT/build/macos/Build/Products/Release/meituan_app.app"
PATCH_SRC="$MT/patch/meituan_app.zip"

# 随补丁下发的 assets（相对 meituan/ 的目录，空格分隔）：运行时这些资源
# 「补丁内同名文件优先，缺失回退包内 assets」（见 JsAssets）。只放数据类资源，
# 图片仍随 APK，避免每次热更都拖十几 M。
PATCH_ASSET_DIRS="assets/api"

STAGE="$(mktemp -d)"

restore() {
  rm -rf "$STAGE"
  return 0
}
trap restore EXIT

TARGET="all"
SKIP_BUILD="no"
PUBLISH="yes"
RELEASE_TAG=""
while [ $# -gt 0 ]; do
  case "$1" in
    android | macos | zips | all) TARGET="$1" ;;
    --skip-build) SKIP_BUILD="yes" ;;
    --no-publish) PUBLISH="no" ;;
    --release)
      shift
      RELEASE_TAG="${1:-}"
      if [ -z "$RELEASE_TAG" ]; then
        echo "[package] --release 需要 tag，例如 --release v0.15.0"
        exit 1
      fi
      ;;
    *)
      echo "[package] 未知参数：$1"
      exit 1
      ;;
  esac
  shift
done

# 本地模式（--no-publish）：产物落 meituan/build/dist/，docs/ 一个字都不动。
# 站点上的 apk / zip 一律由 GitHub Actions 构建后提交，本地不需要也**不应该**
# 再提交这些二进制（否则每次本地打包都产生 diff）。
if [ "$PUBLISH" = "no" ]; then
  DL="$MT/build/dist/downloads"
  BLOG="$MT/build/dist/blog"
  APK_OUT="$DL/meituan-android.apk"
  MAC_OUT="$DL/meituan-macos.zip"
  SRC_OUT="$BLOG/meituan_example.zip"
  PATCH_OUT="$BLOG/meituan_app.zip"
  echo "[package] 本地模式：产物写到 meituan/build/dist/（docs/ 不动，站点由 CI 发布）"
fi

mkdir -p "$DL" "$BLOG"

# 真正构建 apk / macos 前把 meituan/pubspec.yaml 的 buildNumber +1。
# 一次调用只执行一次：android / macos / all 共用同一个版本号。
bump_build_number() {
  python3 - "$MT/pubspec.yaml" <<'PY'
import re
import sys

path = sys.argv[1]
with open(path, encoding='utf-8') as fh:
    text = fh.read()
pattern = re.compile(r'^version:[ \t]*(\d+)\.(\d+)\.(\d+)\+(\d+)[ \t]*$', re.MULTILINE)
match = pattern.search(text)
if match is None:
    raise SystemExit('[version] %s 中找不到形如 version: x.y.z+N 的单行版本号' % path)
major, minor, patch, build = match.groups()
old = '%s.%s.%s+%s' % (major, minor, patch, build)
new = '%s.%s.%s+%d' % (major, minor, patch, int(build) + 1)
with open(path, 'w', encoding='utf-8') as fh:
    fh.write(text[:match.start()] + 'version: ' + new + text[match.end():])
print('[version] %s → %s' % (old, new))
PY
}

# 补丁产物（patch/<name>.zip）由 build_runner 产出；blog 里那份直接从 patch/ 拷，
# 所以每次打包先跑一次增量构建，保证 zip 与当前源码一致。
package_patch() {
  if [ "$SKIP_BUILD" = "yes" ]; then
    return 0
  fi
  echo "[package] 同步随补丁下发的 assets（${PATCH_ASSET_DIRS}）..."
  # 归档 builder 会把 patch/ 下的静态文件一起打进 zip：先把数据资源镜像进来，
  # 这样改首页入口 / 路由表只发补丁就能生效，不用重装 APK。
  for dir in $PATCH_ASSET_DIRS; do
    mkdir -p "$MT/patch/$dir"
    rsync -a --delete "$MT/$dir/" "$MT/patch/$dir/"
  done
  echo "[package] 生成补丁产物（build_runner，增量）..."
  # 补丁产物属于 meituan 这个独立包（不在根 workspace 里），必须在它下面跑。
  ( cd "$MT" && fvm dart run build_runner build --delete-conflicting-outputs )
}

# 产物版本信息：pubspec 的 version 是 `<name>+<build>`；BUILD_NUMBER 非空时用它覆盖
# build 段（CI 传 run_number，见 workflow 的 apk job）。产物旁边落两份文件：
#   <name>.version.json  机器可读（站点页面 / 脚本核对）
#   <name>.version.md    人读（CI 直接 cat 进 $GITHUB_STEP_SUMMARY）
# 版本一律取自「本次产物对应的值」，不做任何推导，看不清就回 pubspec 和 BUILD_NUMBER。
write_version_meta() {
  local artifact="$1" label="$2"
  local base="${artifact%.*}"
  local ver name code mb source size commit built
  ver="$(awk '/^version:/{print $2; exit}' "$MT/pubspec.yaml")"
  name="${ver%%+*}"
  code="${ver##*+}"
  source="pubspec"
  if [ -n "${BUILD_NUMBER:-}" ]; then
    code="$BUILD_NUMBER"
    source="BUILD_NUMBER"
  fi
  size="$(wc -c < "$artifact" | tr -d ' ')"
  commit="$(git -C "$ROOT" rev-parse --short HEAD 2>/dev/null || echo unknown)"
  built="$(date -u +%Y-%m-%dT%H:%M:%SZ)"
  mb="$(awk -v b="$size" 'BEGIN{printf "%.1f", b/1048576}')"

  cat > "${base}.version.json" <<JSON
{
  "versionName": "${name}",
  "versionCode": "${code}",
  "fileName": "$(basename "$artifact")",
  "sizeBytes": ${size},
  "builtAt": "${built}",
  "commit": "${commit}",
  "versionCodeFrom": "${source}"
}
JSON

  cat > "${base}.version.md" <<MD
### ${label}

- versionName：${name}
- versionCode：${code}（来源：${source}）
- 大小：${mb} MB
- 构建时间（UTC）：${built}
- 提交：${commit}
MD

  echo "[version] ${label}：${name}+${code}（versionCode=${code}，来源 ${source}）"
}

package_android() {
  if [ "$SKIP_BUILD" = "no" ]; then
    # BUILD_NUMBER（CI 传 run_number）→ versionCode；不传则用 pubspec 里的 +N。
    local build_arg=""
    if [ -n "${BUILD_NUMBER:-}" ]; then
      build_arg="--build-number=$BUILD_NUMBER"
      echo "[android] versionCode 取 BUILD_NUMBER=${BUILD_NUMBER}（不改 pubspec）"
    fi
    echo "[android] 构建 release APK ..."
    ( cd "$MT" && ONLY_ARM64=true fvm flutter build apk --release --no-tree-shake-icons --target-platform android-arm64 $build_arg )
  fi
  if [ ! -f "$APK_SRC" ]; then
    echo "[android] 未找到 ${APK_SRC#$ROOT/}，先去掉 --skip-build 构建"
    return 1
  fi
  cp "$APK_SRC" "$APK_OUT"
  write_version_meta "$APK_OUT" "Android APK"
  echo "[android] 已产出：${APK_OUT#$ROOT/}（$(du -h "$APK_OUT" | cut -f1)）"
}

package_macos() {
  if [ "$SKIP_BUILD" = "no" ]; then
    echo "[mac] 构建 release ..."
    # 新版 Xcode 的 lipo 不接受一次 -verify_arch 传多个架构，Flutter 3.41 的
    # release unpack 仍按多架构调用 → 用 FLUTTER_XCODE_ARCHS 锁定本机架构。
    # 和 apk 一样：BUILD_NUMBER 非空时当 CFBundleVersion 用，不改 pubspec。
    local build_arg=""
    if [ -n "${BUILD_NUMBER:-}" ]; then
      build_arg="--build-number=$BUILD_NUMBER"
      echo "[mac] buildNumber 取 BUILD_NUMBER=${BUILD_NUMBER}（不改 pubspec）"
    fi
    ( cd "$MT" && FLUTTER_XCODE_ARCHS="$(uname -m)" fvm flutter build macos --release --no-tree-shake-icons $build_arg )
  fi
  if [ ! -d "$MAC_SRC" ]; then
    echo "[mac] 未找到 ${MAC_SRC#$ROOT/}，先去掉 --skip-build 构建"
    return 1
  fi

  echo "[mac] ad-hoc 深度重签（修嵌套签名）..."
  codesign --force --deep --sign - "$MAC_SRC"
  codesign --verify --deep --strict "$MAC_SRC"
  echo "[mac] 签名校验通过；spctl（未公证时必为 rejected，属预期）："
  spctl -a -vv "$MAC_SRC" 2>&1 | head -3 || true

  mkdir -p "$STAGE/meituan"
  cp -R "$MAC_SRC" "$STAGE/meituan/"

  cat > "$STAGE/meituan/打开.command" <<'SH'
#!/bin/bash
# 去掉网页下载附加的 quarantine 属性后启动（App 为 ad-hoc 签名，未做 Apple 公证）。
cd "$(dirname "$0")" || exit 1
xattr -dr com.apple.quarantine meituan_app.app 2>/dev/null
open meituan_app.app
SH
  chmod +x "$STAGE/meituan/打开.command"

  cat > "$STAGE/meituan/说明.txt" <<'TXT'
meituan_app（macOS demo）
====================================

这是一个本地构建的 ad-hoc 签名包，没有 Apple Developer ID 签名与公证。
网页下载的压缩包会被 macOS 打上 com.apple.quarantine 标记，第一次双击可能
提示「无法验证开发者」或「已损坏，无法打开」——不是文件损坏。

推荐方式（二选一）：
1) 双击同目录下的「打开.command」，它去掉 quarantine 标记并启动 App。
2) 终端进入本目录后执行：
     xattr -dr com.apple.quarantine meituan_app.app
     open meituan_app.app

仍然提示无法打开时，去「系统设置 → 隐私与安全性」点「仍要打开」。

说明：发布包默认走 JS 页面，补丁从 GitHub Pages
（jdongkhan.github.io/dynamic_flutter/blog/meituan_app.zip）拉取，
不依赖本地 127.0.0.1 服务；拉不到时自动降级为原生页面，不会黑屏。
TXT

  rm -f "$MAC_OUT"
  ( cd "$STAGE" && ditto -c -k --sequesterRsrc --keepParent meituan "$MAC_OUT" )
  write_version_meta "$MAC_OUT" "macOS 包"
  echo "[mac] 已产出：${MAC_OUT#$ROOT/}（$(du -h "$MAC_OUT" | cut -f1)）"
}

package_zips() {
  echo "[zip] 示例源码 ..."
  rm -f "$SRC_OUT"
  rsync -a \
    --exclude '.git' \
    --exclude '.dart_tool' \
    --exclude '.fvm' \
    --exclude '.fvmrc' \
    --exclude '.idea' \
    --exclude '.DS_Store' \
    --exclude 'build' \
    --exclude 'patch' \
    --exclude '*.iml' \
    --exclude 'Pods' \
    --exclude '.symlinks' \
    --exclude '.gradle' \
    --exclude 'local.properties' \
    "$MT/" "$STAGE/meituan_app/"
  ( cd "$STAGE" && zip -qry "$SRC_OUT" meituan_app )
  echo "[zip] 已产出：${SRC_OUT#$ROOT/}（$(du -h "$SRC_OUT" | cut -f1)）"

  if [ -f "$PATCH_SRC" ]; then
    cp "$PATCH_SRC" "$PATCH_OUT"
    echo "[zip] 已产出：${PATCH_OUT#$ROOT/}（$(du -h "$PATCH_OUT" | cut -f1)）"
  else
    echo "[zip] 缺少 meituan/patch/meituan_app.zip：先在 meituan 里跑 build_runner"
  fi

}

# 发布时把 blog 首页的下载基址指到 GitHub Releases（本地 file:// 打开不受影响）。
apply_release_tag() {
  [ -z "$RELEASE_TAG" ] && return 0
  python3 - "$BLOG/index.html" "$RELEASE_TAG" <<'PY'
import re, sys
path, tag = sys.argv[1], sys.argv[2]
html = open(path).read()
new, n = re.subn(r"var RELEASE_TAG = '[^']*';", "var RELEASE_TAG = '%s';" % tag, html, count=1)
if n != 1:
    raise SystemExit('[release] index.html 里没找到 RELEASE_TAG 占位')
open(path, 'w').write(new)
print('[release] blog 下载基址 → releases/download/%s/' % tag)
PY
}

# --skip-build 复用已有产物、zips 只打包源码/补丁，都不构建 → 不动版本号。
if [ "$SKIP_BUILD" = "no" ] && [ "$TARGET" != "zips" ] && [ -z "${BUILD_NUMBER:-}" ]; then
  bump_build_number
fi

package_patch

case "$TARGET" in
  android)
    package_android
    ;;
  macos)
    package_macos
    ;;
  zips)
    package_zips
    ;;
  all)
    package_android
    package_macos
    package_zips
    ;;
esac

apply_release_tag
echo "[package] 完成。"
