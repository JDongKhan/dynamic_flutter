// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/pages/travel_hotel_done_page.dart 自动生成
// 重新生成：dart run build_runner build

import { TravelVm } from '../viewmodels/travel_vm.js';
import { TravelStore } from '../viewmodels/travel_vm.js';
import { MpColors } from '../widgets/mp_ui.js';
import { AppNavigator } from '../base/app_navigator.js';
import { MpRoutes } from '../base/app_navigator.js';
import { MpSubHeader } from '../widgets/mp_ui.js';
import { MpSection } from '../widgets/mp_ui.js';
import { Alignment, Border, BorderRadius, BoxDecoration, BoxShape, Color, Column, Container, CrossAxisAlignment, EdgeInsets, Expanded, FontWeight, Icon, Icons, InkWell, ListView, MainAxisAlignment, Padding, Row, Scaffold, SizedBox, StatelessWidget, Text, TextStyle } from '../../flutter.js';
import { ChangeNotifierProvider } from '../../packages/provider.js';

// 组件 TravelHotelDonePage
export class TravelHotelDonePage extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return ChangeNotifierProvider.value({
      "value": TravelStore.vm,
      "child": (this.__k0 || (this.__k0 = new _DoneView({}))),
      "typeArguments": {"T": "TravelVm"}
    });
  }
}

// 组件 _DoneView
export class _DoneView extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  _line(label, value) {
    return new Padding({
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.symmetric({
        "vertical": 4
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
    const vm = context.watch({ typeArguments: {"T": "TravelVm"} });
    const doc = vm.hotelDoc;
    const room = vm.room;
    const hotelName = vm.detailName;
    const roomName = ((__nn(room) == null) ? "" : "" + room["name"]);
    const guestName = ((__nn(doc) == null) ? "" : "" + doc["guest"]["name"]);
    return new Scaffold({
      "backgroundColor": MpColors.bg,
      "body": new Column({
        "children": [
          new MpSubHeader({
            "title": "支付结果",
            "background": (this.__k3 || (this.__k3 = new Color({
              "value": 0xFFFFFFFF
            })))
          }),
          new Expanded({
            "child": new ListView({
              "padding": (this.__k4 || (this.__k4 = EdgeInsets.only({
                "bottom": 16
              }))),
              "children": [
                new Container({
                  "color": (this.__k3 || (this.__k3 = new Color({
                    "value": 0xFFFFFFFF
                  }))),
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
                          "color": new Color({
                            "value": 0xFFFFFFFF
                          }),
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
                        "height": 4
                      }))),
                      new Row({
                        "mainAxisAlignment": MainAxisAlignment.center,
                        "crossAxisAlignment": CrossAxisAlignment.end,
                        "children": [
                          (this.__k11 || (this.__k11 = new Text({
                            "data": "￥",
                            "style": new TextStyle({
                              "fontSize": 11,
                              "color": new Color({
                                "value": 0xFFE23A1E
                              }),
                              "fontWeight": FontWeight.w600
                            })
                          }))),
                          new Text({
                            "style": (this.__k12 || (this.__k12 = new TextStyle({
                              "color": new Color({
                                "value": 0xFFE23A1E
                              }),
                              "fontSize": 22,
                              "fontWeight": FontWeight.w700
                            }))),
                            "data": vm.orderTotalText
                          })
                        ]
                      }),
                      (this.__k10 || (this.__k10 = new SizedBox({
                        "height": 4
                      }))),
                      (this.__k13 || (this.__k13 = new Text({
                        "data": "酒店已确认，请凭身份证办理入住",
                        "style": new TextStyle({
                          "fontSize": 10.5,
                          "color": new Color({
                            "value": 0xFF999999
                          })
                        })
                      })))
                    ]
                  })
                }),
                new MpSection({
                  "child": new Column({
                    "crossAxisAlignment": CrossAxisAlignment.start,
                    "children": [
                      (this.__k14 || (this.__k14 = new Text({
                        "data": "订单信息",
                        "style": new TextStyle({
                          "fontSize": 13,
                          "fontWeight": FontWeight.w700
                        })
                      }))),
                      (this.__k15 || (this.__k15 = new SizedBox({
                        "height": 6
                      }))),
                      this._line("订单号", vm.orderNo),
                      this._line("酒店", hotelName),
                      this._line("房型", roomName),
                      this._line("入住人", guestName),
                      this._line("入住", "11月27日 至 11月28日（1晚）")
                    ]
                  })
                }),
                new Padding({
                  "padding": (this.__k16 || (this.__k16 = EdgeInsets.fromLTRB({
                    "bottom": 0,
                    "left": 8,
                    "right": 8,
                    "top": 14
                  }))),
                  "child": new Row({
                    "children": [
                      new Expanded({
                        "child": new InkWell({
                          "onTap": () => AppNavigator.toast("订单详情页尚未实现，订单号：" + vm.orderNo),
                          "child": new Container({
                            "padding": (this.__k17 || (this.__k17 = EdgeInsets.symmetric({
                              "vertical": 11
                            }))),
                            "decoration": new BoxDecoration({
                              "color": (this.__k3 || (this.__k3 = new Color({
                                "value": 0xFFFFFFFF
                              }))),
                              "borderRadius": BorderRadius.circular({
                                "radius": 20
                              }),
                              "border": Border.all({
                                "color": (this.__k18 || (this.__k18 = new Color({
                                  "value": 0xFFDDDDDD
                                }))),
                                "width": 0.8
                              })
                            }),
                            "alignment": Alignment.center,
                            "child": (this.__k19 || (this.__k19 = new Text({
                              "data": "查看订单",
                              "style": new TextStyle({
                                "fontSize": 13,
                                "color": new Color({
                                  "value": 0xFF444444
                                })
                              })
                            })))
                          })
                        })
                      }),
                      (this.__k20 || (this.__k20 = new SizedBox({
                        "width": 10
                      }))),
                      new Expanded({
                        "child": new InkWell({
                          "onTap": () => AppNavigator.backTo(MpRoutes.travel),
                          "child": new Container({
                            "padding": (this.__k17 || (this.__k17 = EdgeInsets.symmetric({
                              "vertical": 11
                            }))),
                            "decoration": new BoxDecoration({
                              "color": MpColors.yellow,
                              "borderRadius": BorderRadius.circular({
                                "radius": 20
                              })
                            }),
                            "alignment": Alignment.center,
                            "child": (this.__k21 || (this.__k21 = new Text({
                              "data": "继续订酒店",
                              "style": new TextStyle({
                                "fontSize": 13,
                                "color": new Color({
                                  "value": 0xFF111111
                                }),
                                "fontWeight": FontWeight.w600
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

