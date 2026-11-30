// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/pages/settings_page.dart 自动生成
// 重新生成：dart run build_runner build

import { MpColors } from '../widgets/mp_ui.js';
import { MpSubHeader } from '../widgets/mp_ui.js';
import { MpSection } from '../widgets/mp_ui.js';
import { AppNavigator, MpRoutes } from '../base/app_navigator.js';
import { Alignment, BorderRadius, BoxDecoration, Color, Column, Container, CrossAxisAlignment, EdgeInsets, Expanded, FontWeight, Icon, Icons, InkWell, ListView, Padding, Row, Scaffold, SizedBox, StatelessWidget, Text, TextStyle } from '../../flutter.js';

const _tapSetting = (title) => { if ((title === "账号资料")) {
    AppNavigator.openPage(MpRoutes.profile);
    return;
  }
  if ((title === "收货地址")) {
    AppNavigator.toast("收货地址管理已接入，演示版本暂不支持编辑");
    return;
  }
  if ((title === "通知设置")) {
    AppNavigator.toast("通知设置已保存到本地");
    return;
  }
  if ((title === "权限设置")) {
    AppNavigator.openPermissionSettings();
    return;
  }
  if ((title === "清除缓存资源")) {
    _clearPatchCache();
    return;
  }
  if ((title === "关于我们")) {
    AppNavigator.openAbout();
    return;
  }
  if ((title === "隐私政策")) {
    AppNavigator.toast("隐私政策：我们仅在本地保存演示所需的最小数据");
    return;
  }
  if ((title === "用户协议")) {
    AppNavigator.toast("用户协议：本 App 仅用于 dynamic_flutter 演示");
  } };
const _formatBytes = (bytes) => { if ((bytes <= 0)) {
    return "0 B";
  }
  if ((bytes < 1024)) {
    return bytes + " B";
  }
  if ((bytes < (1024 * 1024))) {
    return ((bytes / 1024)).toStringAsFixed(0) + " KB";
  }
  return ((bytes / ((1024 * 1024)))).toStringAsFixed(1) + " MB"; };
const _clearPatchCache = async () => { const bytes = await AppNavigator.patchCacheBytes();
  const pick = await AppNavigator.showOptionSheet("当前补丁缓存 " + _formatBytes(bytes) + "，清除后重新进入页面将重新下载最新补丁与资源", ["取消", "清除"]);
  if ((pick !== 1)) {
    return;
  }
  await AppNavigator.clearPatchCache();
  await AppNavigator.toast("补丁缓存已清除，重新进入页面即可拉取最新资源"); };
const _confirmLogout = async () => { const pick = await AppNavigator.showOptionSheet("确定要退出当前账号吗？", ["取消", "退出登录"]);
  if ((pick === 1)) {
    await AppNavigator.toast("已退出登录");
  } };

// 组件 SettingsPage
export class SettingsPage extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return new Scaffold({
      "backgroundColor": MpColors.bg,
      "body": new Column({
        "children": [
          (this.__k0 || (this.__k0 = new MpSubHeader({
            "background": new Color({
              "value": 0xFFFFFFFF
            }),
            "title": "设置"
          }))),
          new Expanded({
            "child": new ListView({
              "padding": (this.__k1 || (this.__k1 = EdgeInsets.only({
                "bottom": 20
              }))),
              "children": [
                (this.__k2 || (this.__k2 = new _SectionTitle({
                  "text": "账号与安全"
                }))),
                (this.__k3 || (this.__k3 = new MpSection({
                  "child": new Column({
                    "children": [
                      new _SettingRow({
                        "emoji": "👤",
                        "title": "账号资料",
                        "subtitle": "昵称 / 头像 / 手机号"
                      }),
                      new _SettingDivider({}),
                      new _SettingRow({
                        "emoji": "📍",
                        "title": "收货地址",
                        "subtitle": "管理常用地址与配送偏好"
                      })
                    ]
                  }),
                  "padding": EdgeInsets.fromLTRB({
                    "left": 14,
                    "top": 2,
                    "right": 14,
                    "bottom": 2
                  })
                }))),
                (this.__k4 || (this.__k4 = new _SectionTitle({
                  "text": "通用"
                }))),
                (this.__k5 || (this.__k5 = new MpSection({
                  "child": new Column({
                    "children": [
                      new _SettingRow({
                        "emoji": "🔔",
                        "title": "通知设置",
                        "subtitle": "订单状态、优惠提醒"
                      }),
                      new _SettingDivider({}),
                      new _SettingRow({
                        "emoji": "🛡️",
                        "title": "权限设置",
                        "subtitle": "相机、位置、通知、麦克风"
                      }),
                      new _SettingDivider({}),
                      new _SettingRow({
                        "emoji": "🧹",
                        "title": "清除缓存资源",
                        "subtitle": "补丁包与页面资源，重新下载最新版"
                      })
                    ]
                  }),
                  "padding": EdgeInsets.fromLTRB({
                    "left": 14,
                    "top": 2,
                    "right": 14,
                    "bottom": 2
                  })
                }))),
                (this.__k6 || (this.__k6 = new _SectionTitle({
                  "text": "关于"
                }))),
                (this.__k7 || (this.__k7 = new MpSection({
                  "child": new Column({
                    "children": [
                      new _SettingRow({
                        "emoji": "ℹ️",
                        "title": "关于我们",
                        "subtitle": "版本信息与产品介绍"
                      }),
                      new _SettingDivider({}),
                      new _SettingRow({
                        "emoji": "🔒",
                        "title": "隐私政策",
                        "subtitle": "了解我们如何保护你的信息"
                      }),
                      new _SettingDivider({}),
                      new _SettingRow({
                        "emoji": "📄",
                        "title": "用户协议",
                        "subtitle": "使用本 App 前请阅读"
                      })
                    ]
                  }),
                  "padding": EdgeInsets.fromLTRB({
                    "left": 14,
                    "top": 2,
                    "right": 14,
                    "bottom": 2
                  })
                }))),
                new MpSection({
                  "padding": (this.__k8 || (this.__k8 = EdgeInsets.symmetric({
                    "vertical": 2
                  }))),
                  "child": new InkWell({
                    "onTap": () => { return _confirmLogout(); },
                    "child": new Container({
                      "padding": (this.__k9 || (this.__k9 = EdgeInsets.symmetric({
                        "vertical": 14
                      }))),
                      "alignment": Alignment.center,
                      "child": (this.__k10 || (this.__k10 = new Text({
                        "data": "退出登录",
                        "style": new TextStyle({
                          "fontSize": 13.5,
                          "fontWeight": FontWeight.w600,
                          "color": MpColors.red
                        })
                      })))
                    })
                  })
                }),
                (this.__k11 || (this.__k11 = new Padding({
                  "child": new Text({
                    "style": new TextStyle({
                      "fontSize": 10.5,
                      "color": new Color({
                        "value": 0xFF999999
                      })
                    }),
                    "data": "演示版本：以上设置仅保存在本地，不会修改系统配置。"
                  }),
                  "padding": EdgeInsets.fromLTRB({
                    "left": 16,
                    "top": 14,
                    "right": 16,
                    "bottom": 0
                  })
                })))
              ]
            })
          })
        ]
      })
    });
  }
}

// 组件 _SettingDivider
export class _SettingDivider extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return new Container({
      "height": 0.5,
      "color": (this.__k0 || (this.__k0 = new Color({
        "value": 0xFFF2F2F2
      })))
    });
  }
}

// 组件 _SettingRow
export class _SettingRow extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.emoji = (args && args.emoji !== undefined) ? args.emoji : '';
    this.title = (args && args.title !== undefined) ? args.title : '';
    this.subtitle = (args && args.subtitle !== undefined) ? args.subtitle : '';
  }
  build(context) {
    return new InkWell({
      "onTap": () => { return _tapSetting(this.title); },
      "child": new Padding({
        "padding": (this.__k0 || (this.__k0 = EdgeInsets.symmetric({
          "vertical": 11
        }))),
        "child": new Row({
          "children": [
            new Container({
              "width": 30,
              "height": 30,
              "decoration": new BoxDecoration({
                "color": (this.__k1 || (this.__k1 = new Color({
                  "value": 0xFFF7F7F7
                }))),
                "borderRadius": BorderRadius.circular({
                  "radius": 8
                })
              }),
              "alignment": Alignment.center,
              "child": new Text({
                "style": (this.__k2 || (this.__k2 = new TextStyle({
                  "fontSize": 16
                }))),
                "data": this.emoji
              })
            }),
            (this.__k3 || (this.__k3 = new SizedBox({
              "width": 10
            }))),
            new Expanded({
              "child": new Column({
                "crossAxisAlignment": CrossAxisAlignment.start,
                "children": [
                  new Text({
                    "style": (this.__k4 || (this.__k4 = new TextStyle({
                      "color": new Color({
                        "value": 0xFF222222
                      }),
                      "fontSize": 13,
                      "fontWeight": FontWeight.w600
                    }))),
                    "data": this.title
                  }),
                  (this.__k5 || (this.__k5 = new SizedBox({
                    "height": 2
                  }))),
                  new Text({
                    "style": (this.__k6 || (this.__k6 = new TextStyle({
                      "color": new Color({
                        "value": 0xFF999999
                      }),
                      "fontSize": 10.5
                    }))),
                    "data": this.subtitle
                  })
                ]
              })
            }),
            (this.__k7 || (this.__k7 = new Icon({
              "color": new Color({
                "value": 0xFFCCCCCC
              }),
              "icon": Icons.chevron_right,
              "size": 16
            })))
          ]
        })
      })
    });
  }
}

// 组件 _SectionTitle
export class _SectionTitle extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.text = (args && args.text !== undefined) ? args.text : '';
  }
  build(context) {
    return new Padding({
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
        "bottom": 2,
        "left": 16,
        "right": 16,
        "top": 14
      }))),
      "child": new Text({
        "style": (this.__k1 || (this.__k1 = new TextStyle({
          "color": new Color({
            "value": 0xFF8B8B8B
          }),
          "fontSize": 12,
          "fontWeight": FontWeight.w600
        }))),
        "data": this.text
      })
    });
  }
}

