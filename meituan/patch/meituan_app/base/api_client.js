// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/base/api_client.dart 自动生成
// 重新生成：dart run build_runner build


// 模型 MpApi
export class MpApi {
  constructor() {
  }
  static async get(path) {
    return _app_host_.invoke("get", Array.prototype.slice.call(arguments));
  }
  static async buildCartLine(image, name, desc, price) {
    return _app_host_.invoke("buildCartLine", Array.prototype.slice.call(arguments));
  }
}

