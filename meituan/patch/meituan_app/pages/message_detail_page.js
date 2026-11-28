// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/pages/message_detail_page.dart 自动生成
// 重新生成：dart run build_runner build

import { MessageDetailVm } from '../viewmodels/message_detail_vm.js';
import { MessageDetailStore } from '../viewmodels/message_detail_vm.js';
import { MpColors } from '../widgets/mp_ui.js';
import { AppNavigator } from '../base/app_navigator.js';
import { MpSubHeader } from '../widgets/mp_ui.js';
import { Alignment, Border, BorderRadius, BoxDecoration, Color, Column, Container, CrossAxisAlignment, EdgeInsets, Expanded, Flexible, FontWeight, Icon, Icons, InkWell, ListView, MainAxisAlignment, MainAxisSize, Padding, Row, SafeArea, Scaffold, SizedBox, StatelessWidget, Text, TextOverflow, TextStyle } from '../../flutter.js';
import { ChangeNotifierProvider } from '../../packages/provider.js';

// 组件 MessageDetailPage
export class MessageDetailPage extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return ChangeNotifierProvider.value({
      "value": MessageDetailStore.vm,
      "child": (this.__k0 || (this.__k0 = new _DetailView({}))),
      "typeArguments": {"T": "MessageDetailVm"}
    });
  }
}

// 组件 _DetailView
export class _DetailView extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    const vm = context.watch({ typeArguments: {"T": "MessageDetailVm"} });
    return new Scaffold({
      "backgroundColor": MpColors.bg,
      "body": new Column({
        "children": [
          new MpSubHeader({
            "title": "消息详情",
            "background": (this.__k0 || (this.__k0 = new Color({
              "value": 0xFFFFFFFF
            }))),
            "trailing": new InkWell({
              "onTap": () => AppNavigator.toast("已设为免打扰"),
              "child": (this.__k1 || (this.__k1 = new Padding({
                "child": new Text({
                  "style": new TextStyle({
                    "fontSize": 11,
                    "color": new Color({
                      "value": 0xFF666666
                    })
                  }),
                  "data": "免打扰"
                }),
                "padding": EdgeInsets.symmetric({
                  "horizontal": 6,
                  "vertical": 4
                })
              })))
            })
          }),
          new Container({
            "color": (this.__k0 || (this.__k0 = new Color({
              "value": 0xFFFFFFFF
            }))),
            "padding": (this.__k2 || (this.__k2 = EdgeInsets.fromLTRB({
              "bottom": 10,
              "left": 14,
              "right": 14,
              "top": 10
            }))),
            "child": new Row({
              "children": [
                new Container({
                  "width": 40,
                  "height": 40,
                  "decoration": new BoxDecoration({
                    "color": (this.__k3 || (this.__k3 = new Color({
                      "value": 0xFFFFF3D6
                    }))),
                    "borderRadius": BorderRadius.circular({
                      "radius": 20
                    })
                  }),
                  "alignment": Alignment.center,
                  "child": (this.__k4 || (this.__k4 = new Text({
                    "data": "🏪",
                    "style": new TextStyle({
                      "fontSize": 18
                    })
                  })))
                }),
                (this.__k5 || (this.__k5 = new SizedBox({
                  "width": 10
                }))),
                new Expanded({
                  "child": new Column({
                    "crossAxisAlignment": CrossAxisAlignment.start,
                    "children": [
                      new Text({
                        "maxLines": 1,
                        "overflow": TextOverflow.ellipsis,
                        "style": (this.__k6 || (this.__k6 = new TextStyle({
                          "fontSize": 13.5,
                          "fontWeight": FontWeight.w700
                        }))),
                        "data": vm.title
                      }),
                      (this.__k7 || (this.__k7 = new SizedBox({
                        "height": 3
                      }))),
                      new Text({
                        "style": (this.__k8 || (this.__k8 = new TextStyle({
                          "color": new Color({
                            "value": 0xFF999999
                          }),
                          "fontSize": 10.5
                        }))),
                        "data": vm.date
                      })
                    ]
                  })
                })
              ]
            })
          }),
          new Expanded({
            "child": new ListView({
              "padding": (this.__k9 || (this.__k9 = EdgeInsets.fromLTRB({
                "bottom": 10,
                "left": 10,
                "right": 10,
                "top": 12
              }))),
              "children": [
                ...(() => { var out = []; for (let i = 0; (i < vm.left.length); (i++)) { out.push.apply(out, [this._bubbleLeft(vm.left[i])]); } return out; })(),
                ...(() => { var out = []; for (let i = 0; (i < vm.right.length); (i++)) { out.push.apply(out, [this._bubbleRight(vm.right[i])]); } return out; })(),
                ...((vm.kind === "order") ? [new Padding({
                    "padding": (this.__k10 || (this.__k10 = EdgeInsets.only({
                      "top": 10
                    }))),
                    "child": new InkWell({
                      "onTap": () => AppNavigator.openPage("/orders"),
                      "child": new Container({
                        "padding": (this.__k11 || (this.__k11 = EdgeInsets.symmetric({
                          "horizontal": 12,
                          "vertical": 8
                        }))),
                        "decoration": new BoxDecoration({
                          "color": (this.__k0 || (this.__k0 = new Color({
                            "value": 0xFFFFFFFF
                          }))),
                          "borderRadius": BorderRadius.circular({
                            "radius": 8
                          }),
                          "border": Border.all({
                            "color": (this.__k12 || (this.__k12 = new Color({
                              "value": 0xFFEEEEEE
                            }))),
                            "width": 0.6
                          })
                        }),
                        "child": (this.__k13 || (this.__k13 = new Row({
                          "children": [
                            new Text({
                              "style": new TextStyle({
                                "fontSize": 12,
                                "color": new Color({
                                  "value": 0xFF333333
                                })
                              }),
                              "data": "查看订单"
                            }),
                            new Icon({
                              "size": 14,
                              "color": new Color({
                                "value": 0xFF999999
                              }),
                              "icon": Icons.chevron_right
                            })
                          ],
                          "mainAxisSize": MainAxisSize.min
                        })))
                      })
                    })
                  })] : [])
              ]
            })
          }),
          new _ReplyBar({
            "vm": vm
          })
        ]
      })
    });
  }
  _bubbleLeft(text) {
    return new Padding({
      "padding": (this.__k14 || (this.__k14 = EdgeInsets.only({
        "bottom": 10,
        "right": 50
      }))),
      "child": new Row({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          new Container({
            "width": 30,
            "height": 30,
            "decoration": new BoxDecoration({
              "color": (this.__k3 || (this.__k3 = new Color({
                "value": 0xFFFFF3D6
              }))),
              "borderRadius": BorderRadius.circular({
                "radius": 15
              })
            }),
            "alignment": Alignment.center,
            "child": (this.__k15 || (this.__k15 = new Text({
              "data": "🏪",
              "style": new TextStyle({
                "fontSize": 14
              })
            })))
          }),
          (this.__k16 || (this.__k16 = new SizedBox({
            "width": 7
          }))),
          new Flexible({
            "child": new Container({
              "padding": (this.__k17 || (this.__k17 = EdgeInsets.fromLTRB({
                "bottom": 8,
                "left": 10,
                "right": 10,
                "top": 8
              }))),
              "decoration": new BoxDecoration({
                "color": (this.__k0 || (this.__k0 = new Color({
                  "value": 0xFFFFFFFF
                }))),
                "borderRadius": BorderRadius.circular({
                  "radius": 9
                })
              }),
              "child": new Text({
                "style": (this.__k18 || (this.__k18 = new TextStyle({
                  "color": new Color({
                    "value": 0xFF333333
                  }),
                  "fontSize": 12,
                  "height": 1.55
                }))),
                "data": text
              })
            })
          })
        ]
      })
    });
  }
  _bubbleRight(text) {
    return new Padding({
      "padding": (this.__k19 || (this.__k19 = EdgeInsets.only({
        "bottom": 10,
        "left": 50
      }))),
      "child": new Row({
        "mainAxisAlignment": MainAxisAlignment.end,
        "children": [
          new Flexible({
            "child": new Container({
              "padding": (this.__k17 || (this.__k17 = EdgeInsets.fromLTRB({
                "bottom": 8,
                "left": 10,
                "right": 10,
                "top": 8
              }))),
              "decoration": new BoxDecoration({
                "color": (this.__k20 || (this.__k20 = new Color({
                  "value": 0xFFFFF3C9
                }))),
                "borderRadius": BorderRadius.circular({
                  "radius": 9
                })
              }),
              "child": new Text({
                "style": (this.__k21 || (this.__k21 = new TextStyle({
                  "color": new Color({
                    "value": 0xFF4A3700
                  }),
                  "fontSize": 12,
                  "height": 1.55
                }))),
                "data": text
              })
            })
          })
        ]
      })
    });
  }
}

// 组件 _ReplyBar
export class _ReplyBar extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
  }
  build(context) {
    return new Container({
      "color": (this.__k0 || (this.__k0 = new Color({
        "value": 0xFFFFFFFF
      }))),
      "padding": (this.__k1 || (this.__k1 = EdgeInsets.fromLTRB({
        "bottom": 7,
        "left": 10,
        "right": 10,
        "top": 7
      }))),
      "child": new SafeArea({
        "top": false,
        "child": new Row({
          "children": [
            new Expanded({
              "child": new Container({
                "padding": (this.__k2 || (this.__k2 = EdgeInsets.symmetric({
                  "horizontal": 12,
                  "vertical": 9
                }))),
                "decoration": new BoxDecoration({
                  "color": (this.__k3 || (this.__k3 = new Color({
                    "value": 0xFFF5F5F5
                  }))),
                  "borderRadius": BorderRadius.circular({
                    "radius": 18
                  })
                }),
                "child": (this.__k4 || (this.__k4 = new Text({
                  "data": "回复商家…",
                  "style": new TextStyle({
                    "fontSize": 12,
                    "color": new Color({
                      "value": 0xFFAAAAAA
                    })
                  })
                })))
              })
            }),
            (this.__k5 || (this.__k5 = new SizedBox({
              "width": 8
            }))),
            new InkWell({
              "onTap": () => { return this.vm.send("请问我的订单什么时候送到？"); },
              "child": new Container({
                "padding": (this.__k6 || (this.__k6 = EdgeInsets.symmetric({
                  "horizontal": 14,
                  "vertical": 9
                }))),
                "decoration": new BoxDecoration({
                  "color": MpColors.yellow,
                  "borderRadius": BorderRadius.circular({
                    "radius": 18
                  })
                }),
                "child": (this.__k7 || (this.__k7 = new Text({
                  "data": "发送",
                  "style": new TextStyle({
                    "fontSize": 12,
                    "fontWeight": FontWeight.w700,
                    "color": new Color({
                      "value": 0xFF3D2F00
                    })
                  })
                })))
              })
            })
          ]
        })
      })
    });
  }
}

