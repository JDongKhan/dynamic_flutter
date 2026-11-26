/// 本地开发服务地址（只服务补丁分发，页面数据已走 assets）。
///
/// 只允许宿主侧文件引用；页面（会参与翻译）不要 import 本文件。
library;

const String devServerBaseUrl = 'http://127.0.0.1:8766';
