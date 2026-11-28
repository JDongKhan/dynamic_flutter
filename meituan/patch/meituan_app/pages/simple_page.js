// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/pages/simple_page.dart 自动生成
// 重新生成：dart run build_runner build

import { SimpleVm } from '../viewmodels/simple_vm.js';
import { SimpleStore } from '../viewmodels/simple_vm.js';
import { MpColors } from '../widgets/mp_ui.js';
import { MpSubHeader } from '../widgets/mp_ui.js';
import { MpSection } from '../widgets/mp_ui.js';
import { AppNavigator } from '../base/app_navigator.js';
import { BorderRadius, BoxDecoration, Color, Column, Container, EdgeInsets, Expanded, FontWeight, InkWell, ListView, Scaffold, SizedBox, StatelessWidget, Text, TextAlign, TextStyle } from '../../flutter.js';
import { ChangeNotifierProvider } from '../../packages/provider.js';

const _tapCta = (cta) => { if ((cta === "联系客服")) {
    AppNavigator.openPage("/message/detail");
  } else {
    AppNavigator.openTab("/home");
  } };

// 组件 SimplePage
export class SimplePage extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return ChangeNotifierProvider.value({
      "value": SimpleStore.vm,
      "child": (this.__k0 || (this.__k0 = new _SimpleView({}))),
      "typeArguments": {"T": "SimpleVm"}
    });
  }
}

// 组件 _SimpleView
export class _SimpleView extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    const vm = context.watch({ typeArguments: {"T": "SimpleVm"} });
    return new Scaffold({
      "backgroundColor": MpColors.bg,
      "body": new Column({
        "children": [
          new MpSubHeader({
            "title": vm.title,
            "background": (this.__k0 || (this.__k0 = new Color({
              "value": 0xFFFFFFFF
            })))
          }),
          new Expanded({
            "child": new ListView({
              "padding": (this.__k1 || (this.__k1 = EdgeInsets.fromLTRB({
                "bottom": 10,
                "left": 10,
                "right": 10,
                "top": 14
              }))),
              "children": [
                new MpSection({
                  "padding": (this.__k2 || (this.__k2 = EdgeInsets.fromLTRB({
                    "bottom": 22,
                    "left": 16,
                    "right": 16,
                    "top": 22
                  }))),
                  "child": new Column({
                    "children": [
                      (this.__k3 || (this.__k3 = new Text({
                        "data": "🛠️",
                        "style": new TextStyle({
                          "fontSize": 40
                        })
                      }))),
                      (this.__k4 || (this.__k4 = new SizedBox({
                        "height": 12
                      }))),
                      new Text({
                        "textAlign": TextAlign.center,
                        "style": (this.__k5 || (this.__k5 = new TextStyle({
                          "fontSize": 14,
                          "fontWeight": FontWeight.w700,
                          "height": 1.4
                        }))),
                        "data": vm.subtitle
                      }),
                      (this.__k6 || (this.__k6 = new SizedBox({
                        "height": 8
                      }))),
                      new Text({
                        "textAlign": TextAlign.center,
                        "style": (this.__k7 || (this.__k7 = new TextStyle({
                          "color": new Color({
                            "value": 0xFF888888
                          }),
                          "fontSize": 11.5,
                          "height": 1.6
                        }))),
                        "data": vm.body
                      }),
                      (this.__k8 || (this.__k8 = new SizedBox({
                        "height": 18
                      }))),
                      new InkWell({
                        "onTap": () => { return _tapCta(vm.cta); },
                        "child": new Container({
                          "padding": (this.__k9 || (this.__k9 = EdgeInsets.symmetric({
                            "horizontal": 22,
                            "vertical": 10
                          }))),
                          "decoration": new BoxDecoration({
                            "color": MpColors.yellow,
                            "borderRadius": BorderRadius.circular({
                              "radius": 19
                            })
                          }),
                          "child": new Text({
                            "style": (this.__k10 || (this.__k10 = new TextStyle({
                              "color": new Color({
                                "value": 0xFF3D2F00
                              }),
                              "fontSize": 13,
                              "fontWeight": FontWeight.w700
                            }))),
                            "data": vm.cta
                          })
                        })
                      })
                    ]
                  })
                })
              ]
            })
          })
        ]
      })
    });
  }
}

