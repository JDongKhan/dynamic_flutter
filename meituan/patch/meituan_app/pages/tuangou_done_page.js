// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/pages/tuangou_done_page.dart 自动生成
// 重新生成：dart run build_runner build

import { TuangouStore } from '../viewmodels/tuangou_vm.js';
import { TuangouVm } from '../viewmodels/tuangou_vm.js';
import { MpColors } from '../widgets/mp_ui.js';
import { MpSection } from '../widgets/mp_ui.js';
import { Alignment, Border, BorderRadius, BoxDecoration, BoxShape, Center, Color, Colors, Column, Container, CrossAxisAlignment, Divider, EdgeInsets, Expanded, FontWeight, Icon, Icons, InkWell, Padding, Row, SafeArea, Scaffold, SizedBox, Spacer, StatelessWidget, Text, TextOverflow, TextStyle } from '../../flutter.js';
import { ChangeNotifierProvider } from '../../packages/provider.js';

// 组件 TuangouDonePage
export class TuangouDonePage extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return ChangeNotifierProvider.value({
      "value": TuangouStore.vm,
      "child": (this.__k0 || (this.__k0 = new _DoneView({}))),
      "typeArguments": {"T": "TuangouVm"}
    });
  }
}

// 组件 _DoneView
export class _DoneView extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    const vm = context.watch({ typeArguments: {"T": "TuangouVm"} });
    if ((!vm.ready)) {
      return new Scaffold({
        "backgroundColor": MpColors.bg,
        "body": new Center({
          "child": vm.failed ? new InkWell({
            "onTap": () => { return vm.load(); },
            "child": (this.__k0 || (this.__k0 = new Padding({
              "child": new Text({
                "style": new TextStyle({
                  "fontSize": 13,
                  "color": new Color({
                    "value": 0xFF888888
                  })
                }),
                "data": "数据加载失败，点此重试"
              }),
              "padding": EdgeInsets.all({
                "value": 16
              })
            })))
          }) : (this.__k1 || (this.__k1 = new Text({
            "data": "加载中…",
            "style": new TextStyle({
              "fontSize": 13,
              "color": new Color({
                "value": 0xFF888888
              })
            })
          })))
        })
      });
    }
    const code = vm.voucherCode;
    const payable = vm.payableText;
    const saved = vm.savedText;
    const store = vm.store;
    const storeName = ((__nn(store) == null) ? "" : "" + store["name"]);
    const title = vm.title;
    return new Scaffold({
      "backgroundColor": (this.__k2 || (this.__k2 = new Color({
        "value": 0xFFFFFFFF
      }))),
      "body": new SafeArea({
        "child": new Column({
          "children": [
            (this.__k3 || (this.__k3 = new SizedBox({
              "height": 40
            }))),
            new Container({
              "width": 64,
              "height": 64,
              "decoration": (this.__k4 || (this.__k4 = new BoxDecoration({
                "color": new Color({
                  "value": 0xFFE23E5C
                }),
                "shape": BoxShape.circle
              }))),
              "alignment": Alignment.center,
              "child": (this.__k5 || (this.__k5 = new Icon({
                "color": Colors.white,
                "icon": Icons.check_rounded,
                "size": 36
              })))
            }),
            (this.__k6 || (this.__k6 = new SizedBox({
              "height": 14
            }))),
            (this.__k7 || (this.__k7 = new Text({
              "data": "支付成功",
              "style": new TextStyle({
                "fontSize": 21,
                "fontWeight": FontWeight.w700
              })
            }))),
            (this.__k8 || (this.__k8 = new SizedBox({
              "height": 6
            }))),
            new Text({
              "style": (this.__k9 || (this.__k9 = new TextStyle({
                "color": new Color({
                  "value": 0xFF888888
                }),
                "fontSize": 12.5
              }))),
              "data": "实付 ¥" + payable + "，已优惠 ¥" + saved
            }),
            (this.__k10 || (this.__k10 = new SizedBox({
              "height": 18
            }))),
            new InkWell({
              "onTap": () => { return vm.copyVoucher(); },
              "borderRadius": BorderRadius.circular({
                "radius": 12
              }),
              "child": new MpSection({
                "margin": (this.__k11 || (this.__k11 = EdgeInsets.symmetric({
                  "horizontal": 14
                }))),
                "padding": (this.__k12 || (this.__k12 = EdgeInsets.fromLTRB({
                  "bottom": 14,
                  "left": 14,
                  "right": 14,
                  "top": 14
                }))),
                "child": new Column({
                  "children": [
                    (this.__k13 || (this.__k13 = new Text({
                      "data": "券码",
                      "style": new TextStyle({
                        "fontSize": 11,
                        "color": new Color({
                          "value": 0xFF999999
                        })
                      })
                    }))),
                    (this.__k8 || (this.__k8 = new SizedBox({
                      "height": 6
                    }))),
                    new Text({
                      "style": (this.__k14 || (this.__k14 = new TextStyle({
                        "fontSize": 24,
                        "fontWeight": FontWeight.w800,
                        "letterSpacing": 2
                      }))),
                      "data": code
                    }),
                    (this.__k8 || (this.__k8 = new SizedBox({
                      "height": 6
                    }))),
                    (this.__k15 || (this.__k15 = new Text({
                      "data": "有效期 30 天 · 到店出示券码核销",
                      "style": new TextStyle({
                        "fontSize": 10.5,
                        "color": new Color({
                          "value": 0xFF999999
                        })
                      })
                    }))),
                    (this.__k16 || (this.__k16 = new Divider({
                      "color": new Color({
                        "value": 0xFFF0F0F0
                      }),
                      "height": 24,
                      "thickness": 0.5
                    }))),
                    this._doneRow("门店", storeName),
                    this._doneRow("套餐", title)
                  ]
                })
              })
            }),
            (this.__k17 || (this.__k17 = new Spacer({}))),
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
                      "onTap": () => { return vm.backToList(); },
                      "borderRadius": BorderRadius.circular({
                        "radius": 22
                      }),
                      "child": new Container({
                        "height": 44,
                        "alignment": Alignment.center,
                        "decoration": new BoxDecoration({
                          "color": (this.__k22 || (this.__k22 = new Color({
                            "value": 0xFFE23E5C
                          }))),
                          "borderRadius": BorderRadius.circular({
                            "radius": 22
                          })
                        }),
                        "child": (this.__k23 || (this.__k23 = new Text({
                          "data": "返回团购",
                          "style": new TextStyle({
                            "fontSize": 14,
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
    });
  }
  _doneRow(label, value) {
    return new Padding({
      "padding": (this.__k24 || (this.__k24 = EdgeInsets.only({
        "bottom": 6
      }))),
      "child": new Row({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          new SizedBox({
            "width": 36,
            "child": new Text({
              "style": (this.__k25 || (this.__k25 = new TextStyle({
                "color": new Color({
                  "value": 0xFF888888
                }),
                "fontSize": 11
              }))),
              "data": label
            })
          }),
          new Expanded({
            "child": new Text({
              "maxLines": 2,
              "overflow": TextOverflow.ellipsis,
              "style": (this.__k26 || (this.__k26 = new TextStyle({
                "color": new Color({
                  "value": 0xFF333333
                }),
                "fontSize": 11
              }))),
              "data": value
            })
          })
        ]
      })
    });
  }
}

