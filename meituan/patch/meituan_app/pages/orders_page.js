// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/pages/orders_page.dart 自动生成
// 重新生成：dart run build_runner build

import { OrdersVm } from '../viewmodels/orders_vm.js';
import { OrderStore } from '../viewmodels/orders_vm.js';
import { MpColors } from '../widgets/mp_ui.js';
import { AppNavigator } from '../base/app_navigator.js';
import { MpSubHeader } from '../widgets/mp_ui.js';
import { MpThumb } from '../widgets/mp_ui.js';
import { Alignment, Border, BorderRadius, BoxDecoration, Center, Color, Column, Container, CrossAxisAlignment, EdgeInsets, Expanded, FontWeight, Icon, Icons, InkWell, ListView, MainAxisAlignment, MainAxisSize, Padding, Row, Scaffold, SizedBox, StatelessWidget, Text, TextOverflow, TextStyle } from '../../flutter.js';
import { ChangeNotifierProvider } from '../../packages/provider.js';

// 组件 OrdersPage
export class OrdersPage extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return ChangeNotifierProvider.value({
      "value": OrderStore.vm,
      "child": (this.__k0 || (this.__k0 = new _OrdersView({}))),
      "typeArguments": {"T": "OrdersVm"}
    });
  }
}

// 组件 _OrdersView
export class _OrdersView extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    const vm = context.watch({ typeArguments: {"T": "OrdersVm"} });
    const items = vm.visible;
    return new Scaffold({
      "backgroundColor": MpColors.bg,
      "body": new Column({
        "children": [
          new MpSubHeader({
            "title": "我的订单",
            "background": (this.__k0 || (this.__k0 = new Color({
              "value": 0xFFFFFFFF
            }))),
            "trailing": new InkWell({
              "onTap": () => AppNavigator.toast("搜索订单功能开发中"),
              "child": (this.__k1 || (this.__k1 = new Padding({
                "child": new Icon({
                  "size": 19,
                  "color": new Color({
                    "value": 0xFF666666
                  }),
                  "icon": Icons.search_rounded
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
              "left": 10,
              "right": 10,
              "top": 0
            }))),
            "child": new Row({
              "children": [
                ...(() => { var out = []; for (let i = 0; (i < vm.chips.length); (i++)) { out.push.apply(out, [this._chip(vm, i)]); } return out; })()
              ]
            })
          }),
          new Expanded({
            "child": items.isEmpty ? new Center({
              "child": new Column({
                "mainAxisSize": MainAxisSize.min,
                "children": [
                  (this.__k3 || (this.__k3 = new Text({
                    "data": "📭",
                    "style": new TextStyle({
                      "fontSize": 40
                    })
                  }))),
                  (this.__k4 || (this.__k4 = new SizedBox({
                    "height": 8
                  }))),
                  new Text({
                    "style": (this.__k5 || (this.__k5 = new TextStyle({
                      "color": new Color({
                        "value": 0xFF999999
                      }),
                      "fontSize": 12.5
                    }))),
                    "data": "暂无「" + vm.chips[vm.chip] + "」订单"
                  }),
                  (this.__k6 || (this.__k6 = new SizedBox({
                    "height": 12
                  }))),
                  new InkWell({
                    "onTap": () => AppNavigator.openTab("/home"),
                    "child": new Container({
                      "padding": (this.__k7 || (this.__k7 = EdgeInsets.symmetric({
                        "horizontal": 16,
                        "vertical": 8
                      }))),
                      "decoration": new BoxDecoration({
                        "color": MpColors.yellow,
                        "borderRadius": BorderRadius.circular({
                          "radius": 16
                        })
                      }),
                      "child": (this.__k8 || (this.__k8 = new Text({
                        "data": "去首页逛逛",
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
            }) : new ListView({
              "padding": (this.__k9 || (this.__k9 = EdgeInsets.fromLTRB({
                "bottom": 10,
                "left": 8,
                "right": 8,
                "top": 8
              }))),
              "children": [
                ...(() => { var out = []; for (let i = 0; (i < items.length); (i++)) { out.push.apply(out, [this._card(items[i])]); } return out; })()
              ]
            })
          })
        ]
      })
    });
  }
  _chip(vm, index) {
    const on = (vm.chip === index);
    return new Expanded({
      "child": new InkWell({
        "onTap": () => { return vm.selectChip(index); },
        "child": new Container({
          "padding": (this.__k10 || (this.__k10 = EdgeInsets.symmetric({
            "horizontal": 2,
            "vertical": 7
          }))),
          "alignment": Alignment.center,
          "child": new Column({
            "children": [
              new Text({
                "style": new TextStyle({
                  "fontSize": 12,
                  "fontWeight": on ? FontWeight.w700 : FontWeight.w400,
                  "color": on ? (this.__k11 || (this.__k11 = new Color({
                    "value": 0xFF222222
                  }))) : (this.__k12 || (this.__k12 = new Color({
                    "value": 0xFF777777
                  })))
                }),
                "data": vm.chips[index]
              }),
              (this.__k13 || (this.__k13 = new SizedBox({
                "height": 3
              }))),
              new Container({
                "width": on ? 18 : 0,
                "height": 2,
                "decoration": new BoxDecoration({
                  "color": MpColors.yellow,
                  "borderRadius": BorderRadius.circular({
                    "radius": 1
                  })
                })
              })
            ]
          })
        })
      })
    });
  }
  _card(order) {
    const statusText = "" + __nn(__idx(order, "statusText"));
    const no = "" + __nn(__idx(order, "no"));
    const image = "" + __nn(__idx(order, "image"));
    const store = "" + __nn(__idx(order, "store"));
    const title = "" + __nn(__idx(order, "title"));
    const amount = "" + __nn(__idx(order, "amount"));
    const time = "" + __nn(__idx(order, "time"));
    return new Padding({
      "padding": (this.__k14 || (this.__k14 = EdgeInsets.only({
        "bottom": 8
      }))),
      "child": new InkWell({
        "onTap": () => { return OrderStore.vm.openDetail(no); },
        "child": new Container({
          "padding": (this.__k15 || (this.__k15 = EdgeInsets.fromLTRB({
            "bottom": 12,
            "left": 12,
            "right": 12,
            "top": 11
          }))),
          "decoration": new BoxDecoration({
            "color": (this.__k0 || (this.__k0 = new Color({
              "value": 0xFFFFFFFF
            }))),
            "borderRadius": BorderRadius.circular({
              "radius": 12
            })
          }),
          "child": new Column({
            "crossAxisAlignment": CrossAxisAlignment.start,
            "children": [
              new Row({
                "children": [
                  new Expanded({
                    "child": new Text({
                      "maxLines": 1,
                      "overflow": TextOverflow.ellipsis,
                      "style": (this.__k16 || (this.__k16 = new TextStyle({
                        "fontSize": 13,
                        "fontWeight": FontWeight.w700
                      }))),
                      "data": store
                    })
                  }),
                  new Text({
                    "style": new TextStyle({
                      "fontSize": 12,
                      "fontWeight": FontWeight.w600,
                      "color": (order["status"] === 1) ? (this.__k17 || (this.__k17 = new Color({
                        "value": 0xFFE23A1E
                      }))) : (this.__k18 || (this.__k18 = new Color({
                        "value": 0xFF12A05C
                      })))
                    }),
                    "data": statusText
                  }),
                  (this.__k19 || (this.__k19 = new Icon({
                    "color": new Color({
                      "value": 0xFFCCCCCC
                    }),
                    "icon": Icons.chevron_right,
                    "size": 15
                  })))
                ]
              }),
              (this.__k4 || (this.__k4 = new SizedBox({
                "height": 8
              }))),
              new Row({
                "crossAxisAlignment": CrossAxisAlignment.start,
                "children": [
                  new MpThumb({
                    "image": image,
                    "width": 58,
                    "height": 58,
                    "radius": 8
                  }),
                  (this.__k20 || (this.__k20 = new SizedBox({
                    "width": 9
                  }))),
                  new Expanded({
                    "child": new Column({
                      "crossAxisAlignment": CrossAxisAlignment.start,
                      "children": [
                        new Text({
                          "maxLines": 2,
                          "overflow": TextOverflow.ellipsis,
                          "style": (this.__k21 || (this.__k21 = new TextStyle({
                            "color": new Color({
                              "value": 0xFF333333
                            }),
                            "fontSize": 12.5,
                            "height": 1.35
                          }))),
                          "data": title
                        }),
                        (this.__k22 || (this.__k22 = new SizedBox({
                          "height": 5
                        }))),
                        new Text({
                          "style": (this.__k23 || (this.__k23 = new TextStyle({
                            "color": new Color({
                              "value": 0xFF999999
                            }),
                            "fontSize": 10
                          }))),
                          "data": time
                        })
                      ]
                    })
                  }),
                  new Column({
                    "crossAxisAlignment": CrossAxisAlignment.end,
                    "children": [
                      new Text({
                        "style": (this.__k24 || (this.__k24 = new TextStyle({
                          "fontSize": 14,
                          "fontWeight": FontWeight.w700
                        }))),
                        "data": "¥" + amount
                      }),
                      (this.__k25 || (this.__k25 = new SizedBox({
                        "height": 6
                      }))),
                      (this.__k26 || (this.__k26 = new Text({
                        "data": "1 件",
                        "style": new TextStyle({
                          "fontSize": 10,
                          "color": new Color({
                            "value": 0xFF999999
                          })
                        })
                      })))
                    ]
                  })
                ]
              }),
              (this.__k27 || (this.__k27 = new SizedBox({
                "height": 10
              }))),
              new Row({
                "mainAxisAlignment": MainAxisAlignment.end,
                "children": [
                  new Container({
                    "padding": (this.__k28 || (this.__k28 = EdgeInsets.symmetric({
                      "horizontal": 11,
                      "vertical": 5
                    }))),
                    "decoration": new BoxDecoration({
                      "borderRadius": BorderRadius.circular({
                        "radius": 13
                      }),
                      "border": Border.all({
                        "color": (this.__k29 || (this.__k29 = new Color({
                          "value": 0xFFDDDDDD
                        }))),
                        "width": 0.8
                      })
                    }),
                    "child": (this.__k30 || (this.__k30 = new Text({
                      "data": "联系商家",
                      "style": new TextStyle({
                        "fontSize": 11,
                        "color": new Color({
                          "value": 0xFF555555
                        })
                      })
                    })))
                  }),
                  (this.__k31 || (this.__k31 = new SizedBox({
                    "width": 8
                  }))),
                  new Container({
                    "padding": (this.__k28 || (this.__k28 = EdgeInsets.symmetric({
                      "horizontal": 11,
                      "vertical": 5
                    }))),
                    "decoration": new BoxDecoration({
                      "color": MpColors.yellow,
                      "borderRadius": BorderRadius.circular({
                        "radius": 13
                      })
                    }),
                    "child": (this.__k32 || (this.__k32 = new Text({
                      "data": "查看详情",
                      "style": new TextStyle({
                        "fontSize": 11,
                        "fontWeight": FontWeight.w700,
                        "color": new Color({
                          "value": 0xFF3D2F00
                        })
                      })
                    })))
                  })
                ]
              })
            ]
          })
        })
      })
    });
  }
}

