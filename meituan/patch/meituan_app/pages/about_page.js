// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/pages/about_page.dart 自动生成
// 重新生成：dart run build_runner build

import { AboutVm } from '../viewmodels/about_vm.js';
import { MpColors } from '../widgets/mp_ui.js';
import { MpSubHeader } from '../widgets/mp_ui.js';
import { MpSection } from '../widgets/mp_ui.js';
import { Alignment, BoxDecoration, BoxShape, Color, Column, Container, EdgeInsets, Expanded, FontWeight, ListView, Padding, Scaffold, SizedBox, StatelessWidget, Text, TextAlign, TextStyle } from '../../flutter.js';
import { ChangeNotifierProvider } from '../../packages/provider.js';

// 组件 AboutPage
export class AboutPage extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return new ChangeNotifierProvider({
      "create": (_) => { return (() => { const _t = new AboutVm(); _t.load(); return _t; })(); },
      "child": (this.__k0 || (this.__k0 = new _AboutView({}))),
      "typeArguments": {"T": "AboutVm"}
    });
  }
}

// 组件 _AboutView
export class _AboutView extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    const vm = context.watch({ typeArguments: {"T": "AboutVm"} });
    return new Scaffold({
      "backgroundColor": MpColors.bg,
      "body": new Column({
        "children": [
          (this.__k0 || (this.__k0 = new MpSubHeader({
            "background": new Color({
              "value": 0xFFFFFFFF
            }),
            "title": "关于我们"
          }))),
          new Expanded({
            "child": new ListView({
              "padding": (this.__k1 || (this.__k1 = EdgeInsets.fromLTRB({
                "bottom": 20,
                "left": 12,
                "right": 12,
                "top": 16
              }))),
              "children": [
                new MpSection({
                  "padding": (this.__k2 || (this.__k2 = EdgeInsets.fromLTRB({
                    "bottom": 26,
                    "left": 16,
                    "right": 16,
                    "top": 26
                  }))),
                  "child": new Column({
                    "children": [
                      new Container({
                        "width": 84,
                        "height": 84,
                        "decoration": (this.__k3 || (this.__k3 = new BoxDecoration({
                          "color": MpColors.yellow,
                          "shape": BoxShape.circle
                        }))),
                        "alignment": Alignment.center,
                        "child": (this.__k4 || (this.__k4 = new Text({
                          "data": "🦘",
                          "style": new TextStyle({
                            "fontSize": 44
                          })
                        })))
                      }),
                      (this.__k5 || (this.__k5 = new SizedBox({
                        "height": 14
                      }))),
                      (this.__k6 || (this.__k6 = new Text({
                        "data": "乐享生活",
                        "style": new TextStyle({
                          "fontSize": 20,
                          "fontWeight": FontWeight.w800,
                          "color": new Color({
                            "value": 0xFF222222
                          })
                        })
                      }))),
                      (this.__k7 || (this.__k7 = new SizedBox({
                        "height": 8
                      }))),
                      new Text({
                        "style": (this.__k8 || (this.__k8 = new TextStyle({
                          "color": new Color({
                            "value": 0xFF8B8B8B
                          }),
                          "fontSize": 12.5
                        }))),
                        "data": "版本 " + vm.version
                      }),
                      ...(vm.failed ? [(this.__k9 || (this.__k9 = new Padding({
                          "child": new Text({
                            "style": new TextStyle({
                              "fontSize": 10.5,
                              "color": MpColors.red
                            }),
                            "data": "版本信息获取失败，已显示为「未知」"
                          }),
                          "padding": EdgeInsets.only({
                            "top": 4
                          })
                        })))] : []),
                      (this.__k5 || (this.__k5 = new SizedBox({
                        "height": 14
                      }))),
                      (this.__k10 || (this.__k10 = new Text({
                        "data": "美团风格的高保真演示 App：原生页面与 JS 热更页面混合渲染。",
                        "style": new TextStyle({
                          "fontSize": 11.5,
                          "height": 1.6,
                          "color": new Color({
                            "value": 0xFF888888
                          })
                        }),
                        "textAlign": TextAlign.center
                      })))
                    ]
                  })
                }),
                (this.__k11 || (this.__k11 = new SizedBox({
                  "height": 12
                }))),
                (this.__k12 || (this.__k12 = new Text({
                  "data": "© 2026 乐享生活 · dynamic_flutter 演示工程",
                  "style": new TextStyle({
                    "fontSize": 10,
                    "color": new Color({
                      "value": 0xFFAAAAAA
                    })
                  }),
                  "textAlign": TextAlign.center
                })))
              ]
            })
          })
        ]
      })
    });
  }
}

