// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/pages/order_detail_page.dart 自动生成
// 重新生成：dart run build_runner build

import { OrdersVm } from '../viewmodels/orders_vm.js';
import { OrderStore } from '../viewmodels/orders_vm.js';
import { MpColors } from '../widgets/mp_ui.js';
import { AppNavigator } from '../base/app_navigator.js';
import { MessageDetailStore } from '../viewmodels/message_detail_vm.js';
import { MpSubHeader } from '../widgets/mp_ui.js';
import { MpSection } from '../widgets/mp_ui.js';
import { MpThumb } from '../widgets/mp_ui.js';
import { Alignment, Border, BorderRadius, BoxDecoration, Center, Color, Column, Container, CrossAxisAlignment, EdgeInsets, Expanded, FontWeight, Icon, Icons, InkWell, ListView, Row, SafeArea, Scaffold, SizedBox, Spacer, StatelessWidget, Text, TextOverflow, TextStyle } from '../../flutter.js';
import { ChangeNotifierProvider } from '../../packages/provider.js';

// 组件 OrderDetailPage
export class OrderDetailPage extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return ChangeNotifierProvider.value({
      "value": OrderStore.vm,
      "child": (this.__k0 || (this.__k0 = new _OrderDetailView({}))),
      "typeArguments": {"T": "OrdersVm"}
    });
  }
}

// 组件 _OrderDetailView
export class _OrderDetailView extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    const vm = context.watch({ typeArguments: {"T": "OrdersVm"} });
    const order = vm.detail;
    if ((__nn(order) == null)) {
      return new Scaffold({
        "backgroundColor": MpColors.bg,
        "body": new Column({
          "children": [
            (this.__k0 || (this.__k0 = new MpSubHeader({
              "background": new Color({
                "value": 0xFFFFFFFF
              }),
              "title": "订单详情"
            }))),
            (this.__k1 || (this.__k1 = new Expanded({
              "child": new Center({
                "child": new Text({
                  "style": new TextStyle({
                    "fontSize": 13,
                    "color": new Color({
                      "value": 0xFF888888
                    })
                  }),
                  "data": "订单信息已失效，请返回订单列表重新进入"
                })
              })
            })))
          ]
        })
      });
    }
    const statusText = "" + __nn(__idx(order, "statusText"));
    const tip = "" + __nn(__idx(order, "tip"));
    const no = "" + __nn(__idx(order, "no"));
    const store = "" + __nn(__idx(order, "store"));
    const title = "" + __nn(__idx(order, "title"));
    const image = "" + __nn(__idx(order, "image"));
    const amount = "" + __nn(__idx(order, "amount"));
    const time = "" + __nn(__idx(order, "time"));
    return new Scaffold({
      "backgroundColor": MpColors.bg,
      "body": new Column({
        "children": [
          (this.__k0 || (this.__k0 = new MpSubHeader({
            "background": new Color({
              "value": 0xFFFFFFFF
            }),
            "title": "订单详情"
          }))),
          new Expanded({
            "child": new ListView({
              "padding": EdgeInsets.zero,
              "children": [
                this._statusCard(statusText, tip),
                this._goodsCard(store, title, image, amount),
                this._amountCard(amount),
                this._infoCard(no, time),
                (this.__k2 || (this.__k2 = new SizedBox({
                  "height": 10
                })))
              ]
            })
          }),
          this._actionBar(store, title)
        ]
      })
    });
  }
  _statusCard(statusText, tip) {
    return new Container({
      "color": (this.__k3 || (this.__k3 = new Color({
        "value": 0xFFFFFFFF
      }))),
      "padding": (this.__k4 || (this.__k4 = EdgeInsets.fromLTRB({
        "bottom": 16,
        "left": 14,
        "right": 14,
        "top": 14
      }))),
      "child": new Row({
        "children": [
          (this.__k5 || (this.__k5 = new Text({
            "data": "📦",
            "style": new TextStyle({
              "fontSize": 26
            })
          }))),
          (this.__k6 || (this.__k6 = new SizedBox({
            "width": 10
          }))),
          new Expanded({
            "child": new Column({
              "crossAxisAlignment": CrossAxisAlignment.start,
              "children": [
                new Text({
                  "style": (this.__k7 || (this.__k7 = new TextStyle({
                    "fontSize": 16,
                    "fontWeight": FontWeight.w700
                  }))),
                  "data": statusText
                }),
                (this.__k8 || (this.__k8 = new SizedBox({
                  "height": 4
                }))),
                new Text({
                  "style": (this.__k9 || (this.__k9 = new TextStyle({
                    "color": new Color({
                      "value": 0xFF888888
                    }),
                    "fontSize": 11,
                    "height": 1.5
                  }))),
                  "data": tip
                })
              ]
            })
          })
        ]
      })
    });
  }
  _goodsCard(store, title, image, amount) {
    return new MpSection({
      "padding": (this.__k10 || (this.__k10 = EdgeInsets.fromLTRB({
        "bottom": 12,
        "left": 12,
        "right": 12,
        "top": 12
      }))),
      "child": new Column({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          new Row({
            "children": [
              new Expanded({
                "child": new Text({
                  "maxLines": 1,
                  "overflow": TextOverflow.ellipsis,
                  "style": (this.__k11 || (this.__k11 = new TextStyle({
                    "fontSize": 13,
                    "fontWeight": FontWeight.w700
                  }))),
                  "data": store
                })
              }),
              (this.__k12 || (this.__k12 = new Icon({
                "color": new Color({
                  "value": 0xFFCCCCCC
                }),
                "icon": Icons.chevron_right,
                "size": 15
              })))
            ]
          }),
          (this.__k13 || (this.__k13 = new SizedBox({
            "height": 9
          }))),
          new Row({
            "crossAxisAlignment": CrossAxisAlignment.start,
            "children": [
              new MpThumb({
                "image": image,
                "width": 64,
                "height": 64,
                "radius": 8
              }),
              (this.__k14 || (this.__k14 = new SizedBox({
                "width": 9
              }))),
              new Expanded({
                "child": new Column({
                  "crossAxisAlignment": CrossAxisAlignment.start,
                  "children": [
                    new Text({
                      "maxLines": 2,
                      "overflow": TextOverflow.ellipsis,
                      "style": (this.__k15 || (this.__k15 = new TextStyle({
                        "fontSize": 12.5,
                        "height": 1.35
                      }))),
                      "data": title
                    }),
                    (this.__k16 || (this.__k16 = new SizedBox({
                      "height": 6
                    }))),
                    (this.__k17 || (this.__k17 = new Text({
                      "data": "× 1",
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
              new Text({
                "style": (this.__k18 || (this.__k18 = new TextStyle({
                  "fontSize": 13,
                  "fontWeight": FontWeight.w600
                }))),
                "data": "¥" + amount
              })
            ]
          })
        ]
      })
    });
  }
  _amountCard(amount) {
    return new MpSection({
      "padding": (this.__k10 || (this.__k10 = EdgeInsets.fromLTRB({
        "bottom": 12,
        "left": 12,
        "right": 12,
        "top": 12
      }))),
      "child": new Column({
        "children": [
          this._amountRow("商品金额", "¥" + amount),
          (this.__k19 || (this.__k19 = new SizedBox({
            "height": 8
          }))),
          this._amountRow("配送费 / 服务费", "¥0.00"),
          (this.__k19 || (this.__k19 = new SizedBox({
            "height": 8
          }))),
          this._amountRow("优惠", "-¥5.00"),
          (this.__k13 || (this.__k13 = new SizedBox({
            "height": 9
          }))),
          new Container({
            "height": 0.6,
            "color": (this.__k20 || (this.__k20 = new Color({
              "value": 0xFFF0F0F0
            })))
          }),
          (this.__k13 || (this.__k13 = new SizedBox({
            "height": 9
          }))),
          new Row({
            "children": [
              (this.__k21 || (this.__k21 = new Spacer({}))),
              (this.__k22 || (this.__k22 = new Text({
                "data": "实付 ",
                "style": new TextStyle({
                  "fontSize": 11.5,
                  "color": new Color({
                    "value": 0xFF666666
                  })
                })
              }))),
              new Text({
                "style": (this.__k23 || (this.__k23 = new TextStyle({
                  "color": new Color({
                    "value": 0xFFE23A1E
                  }),
                  "fontSize": 16,
                  "fontWeight": FontWeight.w800
                }))),
                "data": "¥" + amount
              })
            ]
          })
        ]
      })
    });
  }
  _amountRow(label, value) {
    return new Row({
      "children": [
        new Text({
          "style": (this.__k24 || (this.__k24 = new TextStyle({
            "color": new Color({
              "value": 0xFF666666
            }),
            "fontSize": 12
          }))),
          "data": label
        }),
        (this.__k21 || (this.__k21 = new Spacer({}))),
        new Text({
          "style": (this.__k25 || (this.__k25 = new TextStyle({
            "color": new Color({
              "value": 0xFF333333
            }),
            "fontSize": 12
          }))),
          "data": value
        })
      ]
    });
  }
  _infoCard(no, time) {
    return new MpSection({
      "padding": (this.__k10 || (this.__k10 = EdgeInsets.fromLTRB({
        "bottom": 12,
        "left": 12,
        "right": 12,
        "top": 12
      }))),
      "child": new Column({
        "children": [
          new Row({
            "children": [
              (this.__k26 || (this.__k26 = new Text({
                "data": "订单号",
                "style": new TextStyle({
                  "fontSize": 12,
                  "color": new Color({
                    "value": 0xFF666666
                  })
                })
              }))),
              (this.__k21 || (this.__k21 = new Spacer({}))),
              new Text({
                "style": (this.__k27 || (this.__k27 = new TextStyle({
                  "color": new Color({
                    "value": 0xFF333333
                  }),
                  "fontSize": 11.5
                }))),
                "data": no
              }),
              (this.__k28 || (this.__k28 = new SizedBox({
                "width": 6
              }))),
              new InkWell({
                "onTap": () => AppNavigator.toast("订单号已复制：" + no),
                "child": (this.__k29 || (this.__k29 = new Text({
                  "data": "复制",
                  "style": new TextStyle({
                    "fontSize": 11,
                    "color": new Color({
                      "value": 0xFF2F6BFF
                    })
                  })
                })))
              })
            ]
          }),
          (this.__k13 || (this.__k13 = new SizedBox({
            "height": 9
          }))),
          new Row({
            "children": [
              (this.__k30 || (this.__k30 = new Text({
                "data": "下单时间",
                "style": new TextStyle({
                  "fontSize": 12,
                  "color": new Color({
                    "value": 0xFF666666
                  })
                })
              }))),
              (this.__k21 || (this.__k21 = new Spacer({}))),
              new Text({
                "style": (this.__k27 || (this.__k27 = new TextStyle({
                  "color": new Color({
                    "value": 0xFF333333
                  }),
                  "fontSize": 11.5
                }))),
                "data": time
              })
            ]
          })
        ]
      })
    });
  }
  _actionBar(store, title) {
    return new Container({
      "color": (this.__k3 || (this.__k3 = new Color({
        "value": 0xFFFFFFFF
      }))),
      "padding": (this.__k31 || (this.__k31 = EdgeInsets.fromLTRB({
        "bottom": 8,
        "left": 10,
        "right": 10,
        "top": 8
      }))),
      "child": new SafeArea({
        "top": false,
        "child": new Row({
          "children": [
            new Expanded({
              "child": new InkWell({
                "onTap": () => { return MessageDetailStore.vm.open(store, "关于订单 " + title + " 的进度，我来帮您查询。", "刚刚", "order"); },
                "child": new Container({
                  "height": 40,
                  "decoration": new BoxDecoration({
                    "borderRadius": BorderRadius.circular({
                      "radius": 20
                    }),
                    "border": Border.all({
                      "color": (this.__k32 || (this.__k32 = new Color({
                        "value": 0xFFDDDDDD
                      }))),
                      "width": 0.8
                    })
                  }),
                  "alignment": Alignment.center,
                  "child": (this.__k33 || (this.__k33 = new Text({
                    "data": "联系商家",
                    "style": new TextStyle({
                      "fontSize": 12.5,
                      "color": new Color({
                        "value": 0xFF555555
                      })
                    })
                  })))
                })
              })
            }),
            (this.__k34 || (this.__k34 = new SizedBox({
              "width": 8
            }))),
            new Expanded({
              "child": new InkWell({
                "onTap": () => AppNavigator.toast("退款申请已提交，预计 1-3 个工作日处理"),
                "child": new Container({
                  "height": 40,
                  "decoration": new BoxDecoration({
                    "borderRadius": BorderRadius.circular({
                      "radius": 20
                    }),
                    "border": Border.all({
                      "color": (this.__k32 || (this.__k32 = new Color({
                        "value": 0xFFDDDDDD
                      }))),
                      "width": 0.8
                    })
                  }),
                  "alignment": Alignment.center,
                  "child": (this.__k35 || (this.__k35 = new Text({
                    "data": "申请退款",
                    "style": new TextStyle({
                      "fontSize": 12.5,
                      "color": new Color({
                        "value": 0xFF555555
                      })
                    })
                  })))
                })
              })
            }),
            (this.__k34 || (this.__k34 = new SizedBox({
              "width": 8
            }))),
            new Expanded({
              "child": new InkWell({
                "onTap": () => AppNavigator.openTab("/home"),
                "child": new Container({
                  "height": 40,
                  "decoration": new BoxDecoration({
                    "color": MpColors.yellow,
                    "borderRadius": BorderRadius.circular({
                      "radius": 20
                    })
                  }),
                  "alignment": Alignment.center,
                  "child": (this.__k36 || (this.__k36 = new Text({
                    "data": "再来一单",
                    "style": new TextStyle({
                      "fontSize": 12.5,
                      "fontWeight": FontWeight.w700,
                      "color": new Color({
                        "value": 0xFF3D2F00
                      })
                    })
                  })))
                })
              })
            })
          ]
        })
      })
    });
  }
}

