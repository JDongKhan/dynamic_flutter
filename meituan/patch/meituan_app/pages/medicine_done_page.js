// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/pages/medicine_done_page.dart 自动生成
// 重新生成：dart run build_runner build

import { MedicineVm } from '../viewmodels/medicine_vm.js';
import { MedicineStore } from '../viewmodels/medicine_vm.js';
import { MpColors } from '../widgets/mp_ui.js';
import { AppNavigator } from '../base/app_navigator.js';
import { MpRoutes } from '../base/app_navigator.js';
import { MpSubHeader } from '../widgets/mp_ui.js';
import { Alignment, Border, BorderRadius, BoxDecoration, BoxShape, Color, Colors, Column, Container, CrossAxisAlignment, EdgeInsets, Expanded, FontWeight, GestureDetector, Icon, Icons, ListView, Padding, Row, Scaffold, SizedBox, StatelessWidget, Text, TextStyle } from '../../flutter.js';
import { ChangeNotifierProvider } from '../../packages/provider.js';

// 组件 MedicineDonePage
export class MedicineDonePage extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return ChangeNotifierProvider.value({
      "value": MedicineStore.vm,
      "child": (this.__k0 || (this.__k0 = new MedicineDoneView({}))),
      "typeArguments": {"T": "MedicineVm"}
    });
  }
}

// 组件 MedicineDoneView
export class MedicineDoneView extends StatelessWidget {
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
    const vm = context.watch({ typeArguments: {"T": "MedicineVm"} });
    const amountText = vm.qtyTotalText;
    return new Scaffold({
      "backgroundColor": MpColors.bg,
      "body": new Column({
        "children": [
          (this.__k3 || (this.__k3 = new MpSubHeader({
            "background": new Color({
              "value": 0xFFFFFFFF
            }),
            "title": "支付结果"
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
                        "data": "支付成功",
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
                            "value": 0xFFFF3B2F
                          }),
                          "fontSize": 22,
                          "fontWeight": FontWeight.w800
                        }))),
                        "data": amountText
                      }),
                      (this.__k12 || (this.__k12 = new SizedBox({
                        "height": 4
                      }))),
                      (this.__k13 || (this.__k13 = new Text({
                        "data": "药师正在审核，预计 30 分钟内送达",
                        "style": new TextStyle({
                          "fontSize": 11.5,
                          "color": new Color({
                            "value": 0xFF999999
                          })
                        })
                      })))
                    ]
                  })
                }),
                (this.__k14 || (this.__k14 = new SizedBox({
                  "height": 8
                }))),
                new Container({
                  "margin": (this.__k15 || (this.__k15 = EdgeInsets.fromLTRB({
                    "bottom": 0,
                    "left": 10,
                    "right": 10,
                    "top": 0
                  }))),
                  "padding": (this.__k16 || (this.__k16 = EdgeInsets.fromLTRB({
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
                      (this.__k17 || (this.__k17 = new Text({
                        "data": "订单信息",
                        "style": new TextStyle({
                          "fontSize": 14,
                          "fontWeight": FontWeight.w700
                        })
                      }))),
                      (this.__k14 || (this.__k14 = new SizedBox({
                        "height": 8
                      }))),
                      this._line("订单号", vm.orderNo),
                      this._line("药品", vm.current.name),
                      this._line("规格", vm.current.spec),
                      this._line("数量", vm.qty + " 件"),
                      this._line("门店", "小象大药房（玄武红山店）"),
                      this._line("收货地址", "跃新园小区-4栋 3单元306")
                    ]
                  })
                }),
                (this.__k18 || (this.__k18 = new SizedBox({
                  "height": 12
                }))),
                new Padding({
                  "padding": (this.__k19 || (this.__k19 = EdgeInsets.symmetric({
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
                                "color": (this.__k20 || (this.__k20 = new Color({
                                  "value": 0xFFE3E3E3
                                })))
                              })
                            }),
                            "child": (this.__k21 || (this.__k21 = new Text({
                              "data": "查看订单",
                              "style": new TextStyle({
                                "fontSize": 13,
                                "fontWeight": FontWeight.w600
                              })
                            })))
                          })
                        })
                      }),
                      (this.__k22 || (this.__k22 = new SizedBox({
                        "width": 10
                      }))),
                      new Expanded({
                        "child": new GestureDetector({
                          "onTap": () => AppNavigator.backTo(MpRoutes.medicine),
                          "child": new Container({
                            "height": 42,
                            "alignment": Alignment.center,
                            "decoration": new BoxDecoration({
                              "color": (this.__k23 || (this.__k23 = new Color({
                                "value": 0xFFFFD400
                              }))),
                              "borderRadius": BorderRadius.circular({
                                "radius": 21
                              })
                            }),
                            "child": (this.__k24 || (this.__k24 = new Text({
                              "data": "继续买药",
                              "style": new TextStyle({
                                "fontSize": 13,
                                "fontWeight": FontWeight.w700,
                                "color": new Color({
                                  "value": 0xFF3A2D00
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
        ]
      })
    });
  }
}

