// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/pages/cart_done_page.dart 自动生成
// 重新生成：dart run build_runner build

import { CartVm } from '../viewmodels/cart_vm.js';
import { CartStore } from '../viewmodels/cart_vm.js';
import { AppNavigator } from '../base/app_navigator.js';
import { MpRoutes } from '../base/app_navigator.js';
import { DoneSummary } from '../widgets/cart_checkout/done_summary.js';
import { DoneOrderInfo } from '../widgets/cart_checkout/done_order_info.js';
import { Border, BorderRadius, BorderSide, BoxDecoration, Center, Color, Column, Container, CrossAxisAlignment, EdgeInsets, Expanded, FontWeight, Icon, Icons, InkWell, ListView, Padding, Row, SafeArea, Scaffold, SizedBox, StatelessWidget, Text, TextStyle } from '../../flutter.js';
import { ChangeNotifierProvider } from '../../packages/provider.js';

// 组件 CartDonePage
export class CartDonePage extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return new ChangeNotifierProvider({
      "create": (_) => { return CartStore.vm; },
      "child": (this.__k0 || (this.__k0 = new _DoneView({}))),
      "typeArguments": {"T": "CartVm"}
    });
  }
}

// 组件 _DoneView
export class _DoneView extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    const vm = context.watch({ typeArguments: {"T": "CartVm"} });
    return new Scaffold({
      "backgroundColor": (this.__k0 || (this.__k0 = new Color({
        "value": 0xFFF5F5F5
      }))),
      "body": new Column({
        "children": [
          new Expanded({
            "child": new ListView({
              "padding": EdgeInsets.zero,
              "children": [
                new DoneSummary({
                  "amount": vm.paidText,
                  "eta": vm.etaText,
                  "method": vm.payMethodName
                }),
                new DoneOrderInfo({
                  "orderNo": vm.orderNo,
                  "delivery": vm.deliveryText,
                  "address": vm.addressDetail,
                  "count": vm.paidQty
                }),
                (this.__k1 || (this.__k1 = new SizedBox({
                  "height": 12
                }))),
                (this.__k2 || (this.__k2 = new _DoneTips({})))
              ]
            })
          }),
          (this.__k3 || (this.__k3 = new _DoneActions({})))
        ]
      })
    });
  }
}

// 组件 _DoneActions
export class _DoneActions extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return new Container({
      "decoration": (this.__k0 || (this.__k0 = new BoxDecoration({
        "border": new Border({
          "top": new BorderSide({
            "color": new Color({
              "value": 0xFFF0F0F0
            }),
            "width": 0.6
          })
        }),
        "color": new Color({
          "value": 0xFFFFFFFF
        })
      }))),
      "child": new SafeArea({
        "top": false,
        "child": new Padding({
          "padding": (this.__k1 || (this.__k1 = EdgeInsets.fromLTRB({
            "bottom": 9,
            "left": 14,
            "right": 14,
            "top": 9
          }))),
          "child": new Row({
            "children": [
              new Expanded({
                "child": new InkWell({
                  "onTap": () => AppNavigator.openTab(MpRoutes.home),
                  "borderRadius": BorderRadius.circular({
                    "radius": 21
                  }),
                  "child": new Container({
                    "height": 42,
                    "decoration": new BoxDecoration({
                      "color": (this.__k2 || (this.__k2 = new Color({
                        "value": 0xFFFFFFFF
                      }))),
                      "borderRadius": BorderRadius.circular({
                        "radius": 21
                      }),
                      "border": Border.all({
                        "color": (this.__k3 || (this.__k3 = new Color({
                          "value": 0xFFDDDDDD
                        }))),
                        "width": 0.8
                      })
                    }),
                    "child": (this.__k4 || (this.__k4 = new Center({
                      "child": new Text({
                        "style": new TextStyle({
                          "fontSize": 14,
                          "color": new Color({
                            "value": 0xFF333333
                          })
                        }),
                        "data": "返回首页"
                      })
                    })))
                  })
                })
              }),
              (this.__k5 || (this.__k5 = new SizedBox({
                "width": 10
              }))),
              new Expanded({
                "child": new InkWell({
                  "onTap": () => AppNavigator.openTab(MpRoutes.cart),
                  "borderRadius": BorderRadius.circular({
                    "radius": 21
                  }),
                  "child": new Container({
                    "height": 42,
                    "decoration": new BoxDecoration({
                      "color": (this.__k6 || (this.__k6 = new Color({
                        "value": 0xFFFFD400
                      }))),
                      "borderRadius": BorderRadius.circular({
                        "radius": 21
                      })
                    }),
                    "child": (this.__k7 || (this.__k7 = new Center({
                      "child": new Text({
                        "style": new TextStyle({
                          "fontSize": 14,
                          "fontWeight": FontWeight.w700,
                          "color": new Color({
                            "value": 0xFF201A00
                          })
                        }),
                        "data": "继续购物"
                      })
                    })))
                  })
                })
              })
            ]
          })
        })
      })
    });
  }
}

// 组件 _DoneTips
export class _DoneTips extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return new Container({
      "margin": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 12,
        "right": 12,
        "top": 12
      }))),
      "padding": (this.__k1 || (this.__k1 = EdgeInsets.fromLTRB({
        "bottom": 12,
        "left": 13,
        "right": 13,
        "top": 12
      }))),
      "decoration": new BoxDecoration({
        "color": (this.__k2 || (this.__k2 = new Color({
          "value": 0xFFFFFFFF
        }))),
        "borderRadius": BorderRadius.circular({
          "radius": 14
        })
      }),
      "child": (this.__k3 || (this.__k3 = new Column({
        "children": [
          new Row({
            "children": [
              new Icon({
                "size": 14,
                "color": new Color({
                  "value": 0xFFFF8A00
                }),
                "icon": Icons.notifications_active_rounded
              }),
              new SizedBox({
                "width": 5
              }),
              new Text({
                "style": new TextStyle({
                  "fontSize": 14,
                  "fontWeight": FontWeight.w700,
                  "color": new Color({
                    "value": 0xFF111111
                  })
                }),
                "data": "配送进度"
              })
            ]
          }),
          new SizedBox({
            "height": 8
          }),
          new Text({
            "style": new TextStyle({
              "fontSize": 11.5,
              "color": new Color({
                "value": 0xFF666666
              }),
              "height": 1.45
            }),
            "data": "商家已接单，正在拣货打包。骑手取货后可在「我的-订单」查看实时位置。"
          })
        ],
        "crossAxisAlignment": CrossAxisAlignment.start
      })))
    });
  }
}

