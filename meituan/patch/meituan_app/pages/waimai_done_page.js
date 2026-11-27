// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/pages/waimai_done_page.dart 自动生成
// 重新生成：dart run build_runner build

import { WaimaiVm } from '../viewmodels/waimai_vm.js';
import { WaimaiStore } from '../viewmodels/waimai_vm.js';
import { MpSection } from '../widgets/mp_ui.js';
import { Alignment, Border, BorderRadius, BoxDecoration, BoxShape, Color, Column, Container, CrossAxisAlignment, Divider, EdgeInsets, Expanded, FontWeight, Icon, Icons, InkWell, Padding, Row, SafeArea, Scaffold, SizedBox, Spacer, StatelessWidget, Text, TextStyle } from '../../flutter.js';
import { ChangeNotifierProvider } from '../../packages/provider.js';

// 组件 WaimaiDonePage
export class WaimaiDonePage extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return ChangeNotifierProvider.value({
      "value": WaimaiStore.vm,
      "child": (this.__k0 || (this.__k0 = new _DoneView({}))),
      "typeArguments": {"T": "WaimaiVm"}
    });
  }
}

// 组件 _DoneView
export class _DoneView extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    const vm = context.watch({ typeArguments: {"T": "WaimaiVm"} });
    return this._done(vm);
  }
  _done(vm) {
    return new Scaffold({
      "backgroundColor": (this.__k0 || (this.__k0 = new Color({
        "value": 0xFFFFFFFF
      }))),
      "body": new SafeArea({
        "child": new Column({
          "children": [
            (this.__k1 || (this.__k1 = new SizedBox({
              "height": 48
            }))),
            new Container({
              "width": 66,
              "height": 66,
              "decoration": (this.__k2 || (this.__k2 = new BoxDecoration({
                "color": new Color({
                  "value": 0xFFFFD400
                }),
                "shape": BoxShape.circle
              }))),
              "alignment": Alignment.center,
              "child": (this.__k3 || (this.__k3 = new Icon({
                "color": new Color({
                  "value": 0xFF1A1A1A
                }),
                "icon": Icons.check_rounded,
                "size": 38
              })))
            }),
            (this.__k4 || (this.__k4 = new SizedBox({
              "height": 16
            }))),
            (this.__k5 || (this.__k5 = new Text({
              "data": "支付成功",
              "style": new TextStyle({
                "fontSize": 22,
                "fontWeight": FontWeight.w700
              })
            }))),
            (this.__k6 || (this.__k6 = new SizedBox({
              "height": 6
            }))),
            new Text({
              "style": (this.__k7 || (this.__k7 = new TextStyle({
                "color": new Color({
                  "value": 0xFF888888
                }),
                "fontSize": 13
              }))),
              "data": "实付 ¥" + vm.paidAmount + "，已减 ¥" + vm.paidSaved
            }),
            (this.__k8 || (this.__k8 = new SizedBox({
              "height": 22
            }))),
            new MpSection({
              "padding": (this.__k9 || (this.__k9 = EdgeInsets.fromLTRB({
                "bottom": 12,
                "left": 14,
                "right": 14,
                "top": 12
              }))),
              "child": new Column({
                "crossAxisAlignment": CrossAxisAlignment.start,
                "children": [
                  new Row({
                    "children": [
                      (this.__k10 || (this.__k10 = new Text({
                        "data": "配送信息",
                        "style": new TextStyle({
                          "fontSize": 11.5,
                          "color": new Color({
                            "value": 0xFF888888
                          })
                        })
                      }))),
                      (this.__k11 || (this.__k11 = new Spacer({}))),
                      new Text({
                        "style": (this.__k12 || (this.__k12 = new TextStyle({
                          "color": new Color({
                            "value": 0xFFFF6B00
                          }),
                          "fontSize": 11.5
                        }))),
                        "data": "预计 " + vm.eta + " 送达"
                      })
                    ]
                  }),
                  (this.__k13 || (this.__k13 = new SizedBox({
                    "height": 10
                  }))),
                  new Text({
                    "style": (this.__k14 || (this.__k14 = new TextStyle({
                      "fontSize": 15,
                      "fontWeight": FontWeight.w600
                    }))),
                    "data": vm.addressName
                  }),
                  (this.__k15 || (this.__k15 = new SizedBox({
                    "height": 4
                  }))),
                  new Text({
                    "style": (this.__k16 || (this.__k16 = new TextStyle({
                      "color": new Color({
                        "value": 0xFF888888
                      }),
                      "fontSize": 11.5
                    }))),
                    "data": vm.addressContact + "  " + vm.addressPhone
                  }),
                  (this.__k17 || (this.__k17 = new Divider({
                    "color": new Color({
                      "value": 0xFFF0F0F0
                    }),
                    "height": 20,
                    "thickness": 0.5
                  }))),
                  this._doneRow("商家", vm.storeName),
                  this._doneRow("订单号", vm.orderNo)
                ]
              })
            }),
            (this.__k11 || (this.__k11 = new Spacer({}))),
            new Padding({
              "padding": (this.__k18 || (this.__k18 = EdgeInsets.fromLTRB({
                "bottom": 16,
                "left": 16,
                "right": 16,
                "top": 0
              }))),
              "child": new Row({
                "children": [
                  new Expanded({
                    "child": new InkWell({
                      "onTap": () => { return vm.viewOrder(); },
                      "borderRadius": BorderRadius.circular({
                        "radius": 22
                      }),
                      "child": new Container({
                        "height": 44,
                        "alignment": Alignment.center,
                        "decoration": new BoxDecoration({
                          "borderRadius": BorderRadius.circular({
                            "radius": 22
                          }),
                          "border": Border.all({
                            "color": (this.__k19 || (this.__k19 = new Color({
                              "value": 0xFFDDDDDD
                            }))),
                            "width": 0.8
                          })
                        }),
                        "child": (this.__k20 || (this.__k20 = new Text({
                          "data": "查看订单",
                          "style": new TextStyle({
                            "fontSize": 14,
                            "color": new Color({
                              "value": 0xFF333333
                            })
                          })
                        })))
                      })
                    })
                  }),
                  (this.__k21 || (this.__k21 = new SizedBox({
                    "width": 10
                  }))),
                  new Expanded({
                    "child": new InkWell({
                      "onTap": () => { return vm.backHome(); },
                      "borderRadius": BorderRadius.circular({
                        "radius": 22
                      }),
                      "child": new Container({
                        "height": 44,
                        "alignment": Alignment.center,
                        "decoration": new BoxDecoration({
                          "color": (this.__k22 || (this.__k22 = new Color({
                            "value": 0xFFFFD400
                          }))),
                          "borderRadius": BorderRadius.circular({
                            "radius": 22
                          })
                        }),
                        "child": (this.__k23 || (this.__k23 = new Text({
                          "data": "返回首页",
                          "style": new TextStyle({
                            "fontSize": 14,
                            "fontWeight": FontWeight.w700,
                            "color": new Color({
                              "value": 0xFF3A2B00
                            })
                          })
                        })))
                      })
                    })
                  })
                ]
              })
            })
          ]
        })
      })
    });
  }
  _doneRow(label, value) {
    return new Padding({
      "padding": (this.__k24 || (this.__k24 = EdgeInsets.only({
        "bottom": 6
      }))),
      "child": new Row({
        "children": [
          new Text({
            "style": (this.__k16 || (this.__k16 = new TextStyle({
              "color": new Color({
                "value": 0xFF888888
              }),
              "fontSize": 11.5
            }))),
            "data": label
          }),
          (this.__k11 || (this.__k11 = new Spacer({}))),
          new Text({
            "style": (this.__k25 || (this.__k25 = new TextStyle({
              "color": new Color({
                "value": 0xFF333333
              }),
              "fontSize": 11.5
            }))),
            "data": value
          })
        ]
      })
    });
  }
}

