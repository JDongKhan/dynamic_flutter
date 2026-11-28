// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/pages/massage_done_page.dart 自动生成
// 重新生成：dart run build_runner build

import { MassageVm } from '../viewmodels/massage_vm.js';
import { MassageStore } from '../viewmodels/massage_vm.js';
import { MpColors } from '../widgets/mp_ui.js';
import { AppNavigator } from '../base/app_navigator.js';
import { MpRoutes } from '../base/app_navigator.js';
import { MpSubHeader } from '../widgets/mp_ui.js';
import { Alignment, Border, BorderRadius, BoxDecoration, BoxShape, Color, Colors, Column, Container, CrossAxisAlignment, EdgeInsets, Expanded, FontWeight, GestureDetector, Icon, Icons, ListView, Padding, Row, Scaffold, SizedBox, StatelessWidget, Text, TextStyle } from '../../flutter.js';
import { ChangeNotifierProvider } from '../../packages/provider.js';

// 组件 MassageDonePage
export class MassageDonePage extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return ChangeNotifierProvider.value({
      "value": MassageStore.vm,
      "child": (this.__k0 || (this.__k0 = new MassageDoneView({}))),
      "typeArguments": {"T": "MassageVm"}
    });
  }
}

// 组件 MassageDoneView
export class MassageDoneView extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  _line(label, value) {
    return new Padding({
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.symmetric({
        "vertical": 5
      }))),
      "child": new Row({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          new SizedBox({
            "width": 62,
            "child": new Text({
              "style": (this.__k1 || (this.__k1 = new TextStyle({
                "color": new Color({
                  "value": 0xFF888888
                }),
                "fontSize": 11.5
              }))),
              "data": label
            })
          }),
          new Expanded({
            "child": new Text({
              "style": (this.__k2 || (this.__k2 = new TextStyle({
                "color": new Color({
                  "value": 0xFF333333
                }),
                "fontSize": 12
              }))),
              "data": value
            })
          })
        ]
      })
    });
  }
  build(context) {
    const vm = context.watch({ typeArguments: {"T": "MassageVm"} });
    const amountText = vm.dealPriceText;
    return new Scaffold({
      "backgroundColor": MpColors.bg,
      "body": new Column({
        "children": [
          (this.__k3 || (this.__k3 = new MpSubHeader({
            "background": new Color({
              "value": 0xFFFFFFFF
            }),
            "title": "购买结果"
          }))),
          new Expanded({
            "child": new ListView({
              "padding": (this.__k4 || (this.__k4 = EdgeInsets.only({
                "bottom": 16
              }))),
              "children": [
                new Container({
                  "color": Colors.white,
                  "padding": (this.__k5 || (this.__k5 = EdgeInsets.fromLTRB({
                    "bottom": 18,
                    "left": 16,
                    "right": 16,
                    "top": 26
                  }))),
                  "child": new Column({
                    "children": [
                      new Container({
                        "width": 46,
                        "height": 46,
                        "decoration": (this.__k6 || (this.__k6 = new BoxDecoration({
                          "color": new Color({
                            "value": 0xFF00B96B
                          }),
                          "shape": BoxShape.circle
                        }))),
                        "alignment": Alignment.center,
                        "child": (this.__k7 || (this.__k7 = new Icon({
                          "color": Colors.white,
                          "icon": Icons.check_rounded,
                          "size": 28
                        })))
                      }),
                      (this.__k8 || (this.__k8 = new SizedBox({
                        "height": 10
                      }))),
                      (this.__k9 || (this.__k9 = new Text({
                        "data": "购买成功",
                        "style": new TextStyle({
                          "fontSize": 18,
                          "fontWeight": FontWeight.w700
                        })
                      }))),
                      (this.__k10 || (this.__k10 = new SizedBox({
                        "height": 6
                      }))),
                      new Text({
                        "style": (this.__k11 || (this.__k11 = new TextStyle({
                          "color": new Color({
                            "value": 0xFFE8542F
                          }),
                          "fontSize": 22,
                          "fontWeight": FontWeight.w800
                        }))),
                        "data": amountText
                      }),
                      (this.__k12 || (this.__k12 = new SizedBox({
                        "height": 12
                      }))),
                      new Container({
                        "padding": (this.__k13 || (this.__k13 = EdgeInsets.symmetric({
                          "horizontal": 18,
                          "vertical": 10
                        }))),
                        "decoration": new BoxDecoration({
                          "color": (this.__k14 || (this.__k14 = new Color({
                            "value": 0xFFFFF6EC
                          }))),
                          "borderRadius": BorderRadius.circular({
                            "radius": 10
                          })
                        }),
                        "child": (this.__k15 || (this.__k15 = new Column({
                          "children": [
                            new Text({
                              "style": new TextStyle({
                                "fontSize": 10,
                                "color": new Color({
                                  "value": 0xFFB08A5A
                                })
                              }),
                              "data": "券码"
                            }),
                            new SizedBox({
                              "height": 4
                            }),
                            new Text({
                              "style": new TextStyle({
                                "fontSize": 16,
                                "fontWeight": FontWeight.w800,
                                "letterSpacing": 2,
                                "color": new Color({
                                  "value": 0xFF8A5A2B
                                })
                              }),
                              "data": "8823 4417 9056"
                            })
                          ]
                        })))
                      }),
                      (this.__k16 || (this.__k16 = new SizedBox({
                        "height": 8
                      }))),
                      (this.__k17 || (this.__k17 = new Text({
                        "data": "到店出示券码核销，无需预约",
                        "style": new TextStyle({
                          "fontSize": 11,
                          "color": new Color({
                            "value": 0xFF999999
                          })
                        })
                      })))
                    ]
                  })
                }),
                (this.__k16 || (this.__k16 = new SizedBox({
                  "height": 8
                }))),
                new Container({
                  "margin": (this.__k18 || (this.__k18 = EdgeInsets.symmetric({
                    "horizontal": 10
                  }))),
                  "padding": (this.__k19 || (this.__k19 = EdgeInsets.fromLTRB({
                    "bottom": 12,
                    "left": 14,
                    "right": 14,
                    "top": 12
                  }))),
                  "decoration": new BoxDecoration({
                    "color": Colors.white,
                    "borderRadius": BorderRadius.circular({
                      "radius": 12
                    })
                  }),
                  "child": new Column({
                    "crossAxisAlignment": CrossAxisAlignment.start,
                    "children": [
                      (this.__k20 || (this.__k20 = new Text({
                        "data": "订单信息",
                        "style": new TextStyle({
                          "fontSize": 14,
                          "fontWeight": FontWeight.w700
                        })
                      }))),
                      (this.__k16 || (this.__k16 = new SizedBox({
                        "height": 8
                      }))),
                      this._line("订单号", vm.orderNo),
                      this._line("门店", vm.shop.name),
                      this._line("套餐", vm.deals[0].title),
                      this._line("时长", vm.deals[0].duration),
                      this._line("地址", vm.address),
                      this._line("有效期", "购买后 30 天内有效")
                    ]
                  })
                }),
                (this.__k12 || (this.__k12 = new SizedBox({
                  "height": 12
                }))),
                new Padding({
                  "padding": (this.__k18 || (this.__k18 = EdgeInsets.symmetric({
                    "horizontal": 10
                  }))),
                  "child": new Row({
                    "children": [
                      new Expanded({
                        "child": new GestureDetector({
                          "onTap": () => AppNavigator.toast("订单详情待接入"),
                          "child": new Container({
                            "height": 42,
                            "alignment": Alignment.center,
                            "decoration": new BoxDecoration({
                              "color": Colors.white,
                              "borderRadius": BorderRadius.circular({
                                "radius": 21
                              }),
                              "border": Border.all({
                                "color": (this.__k21 || (this.__k21 = new Color({
                                  "value": 0xFFE3E3E3
                                })))
                              })
                            }),
                            "child": (this.__k22 || (this.__k22 = new Text({
                              "data": "查看订单",
                              "style": new TextStyle({
                                "fontSize": 13,
                                "fontWeight": FontWeight.w600
                              })
                            })))
                          })
                        })
                      }),
                      (this.__k23 || (this.__k23 = new SizedBox({
                        "width": 10
                      }))),
                      new Expanded({
                        "child": new GestureDetector({
                          "onTap": () => AppNavigator.backTo(MpRoutes.leisure),
                          "child": new Container({
                            "height": 42,
                            "alignment": Alignment.center,
                            "decoration": new BoxDecoration({
                              "color": (this.__k24 || (this.__k24 = new Color({
                                "value": 0xFF3A2318
                              }))),
                              "borderRadius": BorderRadius.circular({
                                "radius": 21
                              })
                            }),
                            "child": (this.__k25 || (this.__k25 = new Text({
                              "data": "再逛逛",
                              "style": new TextStyle({
                                "fontSize": 13,
                                "fontWeight": FontWeight.w700,
                                "color": Colors.white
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
        ]
      })
    });
  }
}

