// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/pages/flash_done_page.dart 自动生成
// 重新生成：dart run build_runner build

import { FlashStoreVm } from '../viewmodels/flash_store_vm.js';
import { FlashStore } from '../viewmodels/flash_store_vm.js';
import { FlashCartLine } from '../viewmodels/flash_store_vm.js';
import { MpColors } from '../widgets/mp_ui.js';
import { AppNavigator } from '../base/app_navigator.js';
import { MpRoutes } from '../base/app_navigator.js';
import { MpSubHeader } from '../widgets/mp_ui.js';
import { MpSection } from '../widgets/mp_ui.js';
import { Alignment, Border, BorderRadius, BoxDecoration, BoxShape, Color, Column, Container, CrossAxisAlignment, EdgeInsets, Expanded, FontWeight, Icon, Icons, InkWell, ListView, MainAxisAlignment, Padding, Row, Scaffold, SizedBox, StatelessWidget, Text, TextStyle } from '../../flutter.js';
import { ChangeNotifierProvider } from '../../packages/provider.js';

// 组件 FlashDonePage
export class FlashDonePage extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return ChangeNotifierProvider.value({
      "value": FlashStore.vm,
      "child": (this.__k0 || (this.__k0 = new _DoneView({}))),
      "typeArguments": {"T": "FlashStoreVm"}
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
  _goods(vm) {
    const out = [];
    for (let i = 0; (i < vm.cart.length); (i++)) {
      const item = vm.cart[i];
      if ((i > 0)) {
        out.add((this.__k3 || (this.__k3 = new SizedBox({
          "height": 6
        }))));
      }
      out.add(this._line("商品" + (i + 1), item.name + "  x1"));
    }
    return out;
  }
  build(context) {
    const vm = context.watch({ typeArguments: {"T": "FlashStoreVm"} });
    return new Scaffold({
      "backgroundColor": MpColors.bg,
      "body": new Column({
        "children": [
          (this.__k4 || (this.__k4 = new MpSubHeader({
            "background": new Color({
              "value": 0xFFFFFFFF
            }),
            "title": "支付结果"
          }))),
          new Expanded({
            "child": new ListView({
              "padding": (this.__k5 || (this.__k5 = EdgeInsets.only({
                "bottom": 16
              }))),
              "children": [
                new Container({
                  "color": (this.__k6 || (this.__k6 = new Color({
                    "value": 0xFFFFFFFF
                  }))),
                  "padding": (this.__k7 || (this.__k7 = EdgeInsets.fromLTRB({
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
                        "decoration": (this.__k8 || (this.__k8 = new BoxDecoration({
                          "color": new Color({
                            "value": 0xFF00B96B
                          }),
                          "shape": BoxShape.circle
                        }))),
                        "alignment": Alignment.center,
                        "child": (this.__k9 || (this.__k9 = new Icon({
                          "color": new Color({
                            "value": 0xFFFFFFFF
                          }),
                          "icon": Icons.check_rounded,
                          "size": 28
                        })))
                      }),
                      (this.__k10 || (this.__k10 = new SizedBox({
                        "height": 10
                      }))),
                      (this.__k11 || (this.__k11 = new Text({
                        "data": "支付成功",
                        "style": new TextStyle({
                          "fontSize": 18,
                          "fontWeight": FontWeight.w700
                        })
                      }))),
                      (this.__k12 || (this.__k12 = new SizedBox({
                        "height": 4
                      }))),
                      new Row({
                        "mainAxisAlignment": MainAxisAlignment.center,
                        "crossAxisAlignment": CrossAxisAlignment.end,
                        "children": [
                          (this.__k13 || (this.__k13 = new Text({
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
                            "style": (this.__k14 || (this.__k14 = new TextStyle({
                              "color": new Color({
                                "value": 0xFFE23A1E
                              }),
                              "fontSize": 22,
                              "fontWeight": FontWeight.w700
                            }))),
                            "data": vm.payAmountText
                          })
                        ]
                      }),
                      (this.__k12 || (this.__k12 = new SizedBox({
                        "height": 4
                      }))),
                      (this.__k15 || (this.__k15 = new Text({
                        "data": "商家正在备货，骑手 30 分钟内送达",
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
                      (this.__k16 || (this.__k16 = new Text({
                        "data": "订单信息",
                        "style": new TextStyle({
                          "fontSize": 13,
                          "fontWeight": FontWeight.w700
                        })
                      }))),
                      (this.__k3 || (this.__k3 = new SizedBox({
                        "height": 6
                      }))),
                      this._line("订单号", vm.orderNo),
                      this._line("店铺", vm.shopName),
                      this._line("收货地址", vm.address),
                      this._line("收货人", vm.receiver),
                      this._line("配送", "商家自配 · 约30分钟送达"),
                      this._line("商品件数", "共" + vm.qtyCount + "件"),
                      (this.__k12 || (this.__k12 = new SizedBox({
                        "height": 4
                      }))),
                      new Column({
                        "crossAxisAlignment": CrossAxisAlignment.start,
                        "children": this._goods(vm)
                      })
                    ]
                  })
                }),
                new Padding({
                  "padding": (this.__k17 || (this.__k17 = EdgeInsets.fromLTRB({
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
                            "padding": (this.__k18 || (this.__k18 = EdgeInsets.symmetric({
                              "vertical": 11
                            }))),
                            "decoration": new BoxDecoration({
                              "color": (this.__k6 || (this.__k6 = new Color({
                                "value": 0xFFFFFFFF
                              }))),
                              "borderRadius": BorderRadius.circular({
                                "radius": 20
                              }),
                              "border": Border.all({
                                "color": (this.__k19 || (this.__k19 = new Color({
                                  "value": 0xFFDDDDDD
                                }))),
                                "width": 0.8
                              })
                            }),
                            "alignment": Alignment.center,
                            "child": (this.__k20 || (this.__k20 = new Text({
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
                      (this.__k21 || (this.__k21 = new SizedBox({
                        "width": 10
                      }))),
                      new Expanded({
                        "child": new InkWell({
                          "onTap": () => AppNavigator.backTo(MpRoutes.flash),
                          "child": new Container({
                            "padding": (this.__k18 || (this.__k18 = EdgeInsets.symmetric({
                              "vertical": 11
                            }))),
                            "decoration": new BoxDecoration({
                              "color": MpColors.yellow,
                              "borderRadius": BorderRadius.circular({
                                "radius": 20
                              })
                            }),
                            "alignment": Alignment.center,
                            "child": (this.__k22 || (this.__k22 = new Text({
                              "data": "再逛逛",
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

