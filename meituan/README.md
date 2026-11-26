# meituan_app

美团风格高保真 App：原生 Flutter 页面 + dynamic_flutter JS 版本，路由走哪一版由服务端接口控制。

## 结构

- `lib/pages/`：5 个主 Tab（首页 / 视频 / 消息 / 购物车 / 我的）+ 8 个场景页（外卖 / 团购 / 酒店旅行 / 跑腿 / 电影 / 休闲 / 闪购 / 超市），全部带 `@PatchEntry`，各自产出 JS 版本。
- `lib/base/`：命名路由表、导航入口、路由模式服务、模式面板。
- `lib/widgets/`：底部导航与通用 UI。
- `server_main.dart` + `server/`：仿照仓库 `tool/` 的本地服务（patch 静态资源 / mock 接口 / 路由模式 API）。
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

首页右上角「路由模式」打开面板（原生 / JS 都可打开），切换后写回服务端：

- `GET  /api/route-mode`：当前配置 + 可切换路由。
- `POST /api/route-mode`，body `{"route":"/video","mode":"js"}`：切换并持久化到 `mock/api/route_mode.json`。

配置含义：`jsCapable` 之外的路由永远原生；`jsCapable` 内按 `routes` 里的 `js` / `native` 决定。
主 Tab 会立即按新模式重建；场景页在下一次进入该路由时生效。

## 验证

```bash
cd meituan
fvm flutter analyze
fvm flutter test
```
