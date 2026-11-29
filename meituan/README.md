# meituan_app

美团风格高保真 App：原生 Flutter 页面 + dynamic_flutter JS 版本，路由走哪一版由服务端接口控制。

## 结构

- `lib/pages/`：主壳 `MainShell`（5 个主 Tab 的原生 / JS 共用实现）+ 5 个主 Tab 页面（首页 / 视频 / 消息 / 购物车 / 我的）+ 8 个场景页（外卖 / 团购 / 酒店旅行 / 跑腿 / 电影 / 休闲 / 闪购 / 超市），全部带 `@PatchEntry`，各自产出 JS 版本。外卖与团购都拆成独立页面（`waimai_*_page.dart` / `tuangou_*_page.dart`，各自一条路由、共享一个 VM）：团购为列表 `/tuangou` → 详情 `/tuangou/detail` → 确认订单 `/tuangou/order` → 收银台 `/tuangou/pay` → 支付成功 `/tuangou/done`，入口在首页宫格、「美食 / 火锅 / 日料 / 奶茶」等分类与外卖金刚区。
- `lib/viewmodels/`：每个页面一个 ViewModel（`ChangeNotifier`），持有页面数据与交互状态；页面通过 `ChangeNotifierProvider` 注入、`context.watch` 订阅，页面本身只负责渲染（MVVM）。
- `lib/base/`：命名路由表、导航入口、路由模式服务、模式面板；`shell_host.dart` 是主壳宿主（决定整壳原生 / JS），`mp_tab_host(.dart/_impl.dart)` 负责按路由模式分发每个 Tab 的内容。
- `lib/widgets/`：底部导航与通用 UI。
- `server_main.dart` + `server/`：仿照仓库 `tool/` 的本地服务（patch 静态资源，端口 8766）。
- `assets/api/`：所有 mock 数据与路由模式配置（直接读 asset，不需要启服务）；团购链路数据在 `assets/api/tuangou/`（`feed.json` 列表 + `detail.json` 商品详情）。
- `patch/`：`build_runner` 产物（不要手改）。

## 运行

```bash
# 1. 生成 JS 补丁 / manifest / 宿主方法清单
cd meituan
fvm dart run build_runner build --delete-conflicting-outputs

# 2. 启动服务（两种位置都可以，端口 8766）
#    服务会自动识别 meituan 工程根
cd meituan
dart server_main.dart

# 或者在仓库根：
# dart run meituan/server_main.dart

# 重复启动会自动关闭占用 8766 的旧 meituan 服务（只杀 server_main.dart 进程）

# 3. 运行 App（另开终端）
cd meituan
fvm flutter run -d macos
```

> macOS 若提示 `You have not agreed to the Xcode license agreements`，需要先执行
> `sudo xcodebuild -license accept`（或 `sudo xcodebuild -license` 阅读并同意）。

## 路由模式

首页筛选行右侧「路由模式」打开面板，每个路由（含「主壳」`/`）可切换原生 / JS。

- 配置来源：`assets/api/route_mode.json`，默认全部 JS。
- 面板切换只改本次运行的内存（不写文件、不请求服务），重启回到 asset 的默认值。
- `jsCapable` 之外的路由永远原生；`jsCapable` 内按 `routes` 里的 `js` / `native` 决定。
- 主壳与主 Tab 切换后立即按新模式重建；场景页在下一次进入该路由时生效。

主壳是受控的：当前 Tab 由宿主 `ShellHost` 持有并下发（JS 侧为 `params.active`），
底部 Tab 点击统一走 `AppNavigator.openTab` 回到宿主切换，因此整壳在原生 / JS 之间切换时
Tab 状态不丢；已打开过的 Tab 用 `Visibility(maintainState)` 保活。

## 打包与签名

- `bash tool/package_apps.sh android|macos|all` 构建前会把 `pubspec.yaml` 的
  `version: x.y.z+N` 里的 build number 自动 +1（`zips` 和 `--skip-build` 不自增，
  一次调用只加一次）。
- release 使用固定证书 `android/keystore/meituan-release.jks`（`android/key.properties`
  提供别名与密码），本地和 CI 打出的 APK 签名一致，可以互相覆盖安装。
  这是 demo 仓库的刻意做法；正式项目应改为从 CI Secrets 注入签名信息，并把证书移出版本库。
- 从旧的 debug 签名切换过来时，手机上已安装的包必须先卸载一次，之后都能直接覆盖安装。

## 验证

```bash
cd meituan
fvm flutter analyze
fvm flutter test
```
