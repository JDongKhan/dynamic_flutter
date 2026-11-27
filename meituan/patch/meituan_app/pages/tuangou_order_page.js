// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/pages/tuangou_order_page.dart 自动生成
// 重新生成：dart run build_runner build

import { TuangouStore } from '../viewmodels/tuangou_vm.js';
import { TuangouVm } from '../viewmodels/tuangou_vm.js';
import { MpColors } from '../widgets/mp_ui.js';
import { MpSection } from '../widgets/mp_ui.js';
import { MpThumb } from '../widgets/mp_ui.js';
import { AppNavigator } from '../base/app_navigator.js';
import { Align, Alignment, Border, BorderRadius, BoxDecoration, Center, Color, Colors, Column, Container, CrossAxisAlignment, EdgeInsets, Expanded, FontWeight, Icon, IconButton, Icons, InkWell, LinearGradient, ListView, MainAxisSize, Padding, Row, SafeArea, Scaffold, SizedBox, Spacer, Stack, StatelessWidget, Text, TextDecoration, TextOverflow, TextSpan, TextStyle } from '../../flutter.js';
import { ChangeNotifierProvider } from '../../packages/provider.js';

const _subHeader = (title) => { return new Container({color: new Color({value: 0xFFFFFFFF}), child: new SafeArea({bottom: false, child: new SizedBox({height: 48, child: new Stack({children: [new Align({alignment: Alignment.centerLeft, child: new IconButton({onPressed: () => { return AppNavigator.back(); }, icon: new Icon({icon: Icons.chevron_left_rounded, size: 28, color: new Color({value: 0xFF1A1A1A})})})}), new Align({alignment: Alignment.center, child: new Text({data: title, style: new TextStyle({fontSize: 16.5, fontWeight: FontWeight.w700})})})]})})})}); };

// 组件 TuangouOrderPage
export class TuangouOrderPage extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return ChangeNotifierProvider.value({
      "value": TuangouStore.vm,
      "child": (this.__k0 || (this.__k0 = new _OrderView({}))),
      "typeArguments": {"T": "TuangouVm"}
    });
  }
}

// 组件 _OrderView
export class _OrderView extends StatelessWidget {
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
    if ((vm.detail == null)) {
      return new Scaffold({
        "backgroundColor": MpColors.bg,
        "body": new Column({
          "children": [
            _subHeader("确认订单"),
            (this.__k2 || (this.__k2 = new Expanded({
              "child": new Center({
                "child": new Text({
                  "style": new TextStyle({
                    "fontSize": 13,
                    "color": new Color({
                      "value": 0xFF888888
                    })
                  }),
                  "data": "订单信息已失效，请返回团购重新选择"
                })
              })
            })))
          ]
        })
      });
    }
    const children = [];
    children.add(this._saveBanner(vm));
    children.add(this._goods(vm));
    children.add(this._expireNote(vm));
    children.add(this._fees(vm));
    children.add(this._recommend(vm));
    children.add(this._rights(vm));
    return new Scaffold({
      "backgroundColor": MpColors.bg,
      "body": new Column({
        "children": [
          _subHeader("确认订单"),
          new Expanded({
            "child": new ListView({
              "padding": (this.__k3 || (this.__k3 = EdgeInsets.only({
                "bottom": 10
              }))),
              "children": children
            })
          }),
          this._orderBar(vm)
        ]
      })
    });
  }
  _saveBanner(vm) {
    return new Container({
      "margin": (this.__k4 || (this.__k4 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 8,
        "right": 8,
        "top": 8
      }))),
      "padding": (this.__k5 || (this.__k5 = EdgeInsets.symmetric({
        "horizontal": 10,
        "vertical": 8
      }))),
      "decoration": new BoxDecoration({
        "gradient": (this.__k6 || (this.__k6 = new LinearGradient({
          "colors": [
            new Color({
              "value": 0xFFFFE3EA
            }),
            new Color({
              "value": 0xFFFFF2F5
            })
          ]
        }))),
        "borderRadius": BorderRadius.circular({
          "radius": 10
        })
      }),
      "child": new Row({
        "children": [
          new Container({
            "padding": (this.__k7 || (this.__k7 = EdgeInsets.symmetric({
              "horizontal": 5,
              "vertical": 1
            }))),
            "decoration": new BoxDecoration({
              "color": (this.__k8 || (this.__k8 = new Color({
                "value": 0xFFE23E5C
              }))),
              "borderRadius": BorderRadius.circular({
                "radius": 4
              })
            }),
            "child": (this.__k9 || (this.__k9 = new Text({
              "data": "特价团",
              "style": new TextStyle({
                "fontSize": 9,
                "color": Colors.white
              })
            })))
          }),
          (this.__k10 || (this.__k10 = new SizedBox({
            "width": 6
          }))),
          new Text({
            "style": (this.__k11 || (this.__k11 = new TextStyle({
              "color": new Color({
                "value": 0xFFB4233C
              }),
              "fontSize": 11.5
            }))),
            "data": "本单为你额外节省 ¥" + vm.saveText
          })
        ]
      })
    });
  }
  _goods(vm) {
    const image = vm.hero;
    const title = vm.title;
    const origin = vm.originText;
    return new MpSection({
      "margin": (this.__k4 || (this.__k4 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 8,
        "right": 8,
        "top": 8
      }))),
      "padding": (this.__k12 || (this.__k12 = EdgeInsets.fromLTRB({
        "bottom": 12,
        "left": 10,
        "right": 10,
        "top": 12
      }))),
      "child": new Column({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          new Row({
            "crossAxisAlignment": CrossAxisAlignment.start,
            "children": [
              new MpThumb({
                "image": image,
                "width": 62,
                "height": 62,
                "radius": 8
              }),
              (this.__k13 || (this.__k13 = new SizedBox({
                "width": 9
              }))),
              new Expanded({
                "child": new Column({
                  "crossAxisAlignment": CrossAxisAlignment.start,
                  "children": [
                    new Text({
                      "maxLines": 2,
                      "overflow": TextOverflow.ellipsis,
                      "style": (this.__k14 || (this.__k14 = new TextStyle({
                        "fontSize": 13,
                        "fontWeight": FontWeight.w600,
                        "height": 1.3
                      }))),
                      "data": title
                    }),
                    (this.__k15 || (this.__k15 = new SizedBox({
                      "height": 4
                    }))),
                    new InkWell({
                      "onTap": () => { return vm.tapValidity(); },
                      "child": (this.__k16 || (this.__k16 = new Padding({
                        "child": new Row({
                          "mainAxisSize": MainAxisSize.min,
                          "children": [
                            new Text({
                              "style": new TextStyle({
                                "fontSize": 10,
                                "color": new Color({
                                  "value": 0xFF999999
                                })
                              }),
                              "data": "周一至周日"
                            }),
                            new Icon({
                              "size": 12,
                              "color": new Color({
                                "value": 0xFFBBBBBB
                              }),
                              "icon": Icons.help_outline
                            })
                          ]
                        }),
                        "padding": EdgeInsets.symmetric({
                          "vertical": 1
                        })
                      })))
                    })
                  ]
                })
              })
            ]
          }),
          (this.__k17 || (this.__k17 = new SizedBox({
            "height": 8
          }))),
          new Row({
            "children": [
              new Text({
                "style": (this.__k18 || (this.__k18 = new TextStyle({
                  "color": new Color({
                    "value": 0xFF333333
                  }),
                  "fontSize": 15
                }))),
                "data": "¥" + origin
              }),
              (this.__k19 || (this.__k19 = new Spacer({}))),
              new _Step({
                "count": "" + vm.qty,
                "onMinus": () => { return vm.changeQty((-1)); },
                "onPlus": () => { return vm.changeQty(1); }
              })
            ]
          })
        ]
      })
    });
  }
  _expireNote(vm) {
    return new Container({
      "margin": (this.__k20 || (this.__k20 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 8,
        "right": 8,
        "top": 6
      }))),
      "padding": (this.__k21 || (this.__k21 = EdgeInsets.symmetric({
        "horizontal": 10,
        "vertical": 7
      }))),
      "decoration": new BoxDecoration({
        "color": (this.__k22 || (this.__k22 = new Color({
          "value": 0xFFFFF7F9
        }))),
        "borderRadius": BorderRadius.circular({
          "radius": 8
        })
      }),
      "child": new Row({
        "children": [
          (this.__k23 || (this.__k23 = new Icon({
            "color": new Color({
              "value": 0xFFE23E5C
            }),
            "icon": Icons.notifications_none,
            "size": 13
          }))),
          (this.__k24 || (this.__k24 = new SizedBox({
            "width": 5
          }))),
          new Expanded({
            "child": new Text({
              "style": (this.__k25 || (this.__k25 = new TextStyle({
                "color": new Color({
                  "value": 0xFFB4233C
                }),
                "fontSize": 10.5
              }))),
              "data": vm.expireTip
            })
          })
        ]
      })
    });
  }
  _fees(vm) {
    const origin = vm.goodsOriginText;
    const saved = vm.savedText;
    const payable = vm.payableText;
    return new MpSection({
      "margin": (this.__k4 || (this.__k4 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 8,
        "right": 8,
        "top": 8
      }))),
      "padding": (this.__k26 || (this.__k26 = EdgeInsets.fromLTRB({
        "bottom": 4,
        "left": 12,
        "right": 12,
        "top": 4
      }))),
      "child": new Column({
        "children": [
          this._feeRow("商品总价", "¥" + origin, new Color({value: 0xFF333333}), false),
          this._feeRow("优惠共减", "-¥" + saved, new Color({value: 0xFFE23E5C}), false),
          this._feeRow("实付", "¥" + payable, new Color({value: 0xFFFF3B2F}), true)
        ]
      })
    });
  }
  _feeRow(label, value, color, bold) {
    return new Padding({
      "padding": (this.__k27 || (this.__k27 = EdgeInsets.symmetric({
        "vertical": 8
      }))),
      "child": new Row({
        "children": [
          new Text({
            "style": (this.__k28 || (this.__k28 = new TextStyle({
              "color": new Color({
                "value": 0xFF333333
              }),
              "fontSize": 12.5
            }))),
            "data": label
          }),
          (this.__k19 || (this.__k19 = new Spacer({}))),
          new Text({
            "style": new TextStyle({
              "fontSize": bold ? 15 : 12.5,
              "fontWeight": bold ? FontWeight.w700 : FontWeight.w400,
              "color": color
            }),
            "data": value
          })
        ]
      })
    });
  }
  _recommend(vm) {
    const rec = vm.recommend;
    if ((__nn(rec) == null)) {
      return (this.__k29 || (this.__k29 = SizedBox.shrink({})));
    }
    const image = "" + rec["image"];
    const title = "" + rec["title"];
    const shop = "" + rec["shop"];
    const sales = "" + rec["sales"];
    const price = vm.comboPriceText;
    const oldPrice = vm.comboOriginText;
    const discount = "" + rec["discount"];
    const added = vm.comboAdded;
    const plusBg = (added ? new Color({value: 0xFFE23E5C}) : new Color({value: 0xFFF6F6F6}));
    const plusFg = (added ? Colors.white : new Color({value: 0xFF666666}));
    const plusIcon = (added ? Icons.check : Icons.add);
    return new MpSection({
      "margin": (this.__k4 || (this.__k4 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 8,
        "right": 8,
        "top": 8
      }))),
      "padding": (this.__k30 || (this.__k30 = EdgeInsets.fromLTRB({
        "bottom": 12,
        "left": 10,
        "right": 10,
        "top": 10
      }))),
      "child": new Column({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          new Row({
            "children": [
              (this.__k31 || (this.__k31 = new Text({
                "data": "顺路买更便宜",
                "style": new TextStyle({
                  "fontSize": 13,
                  "fontWeight": FontWeight.w700
                })
              }))),
              (this.__k10 || (this.__k10 = new SizedBox({
                "width": 6
              }))),
              new Container({
                "padding": (this.__k7 || (this.__k7 = EdgeInsets.symmetric({
                  "horizontal": 5,
                  "vertical": 1
                }))),
                "decoration": new BoxDecoration({
                  "color": (this.__k32 || (this.__k32 = new Color({
                    "value": 0xFFFFF0F2
                  }))),
                  "borderRadius": BorderRadius.circular({
                    "radius": 4
                  })
                }),
                "child": (this.__k33 || (this.__k33 = new Text({
                  "data": "热销搭配 一次购齐",
                  "style": new TextStyle({
                    "fontSize": 8.5,
                    "color": new Color({
                      "value": 0xFFE23E5C
                    })
                  })
                })))
              }),
              (this.__k19 || (this.__k19 = new Spacer({}))),
              new InkWell({
                "onTap": () => { return vm.tapMoreCombo(); },
                "child": (this.__k34 || (this.__k34 = new Padding({
                  "child": new Row({
                    "mainAxisSize": MainAxisSize.min,
                    "children": [
                      new Text({
                        "style": new TextStyle({
                          "fontSize": 10,
                          "color": new Color({
                            "value": 0xFF999999
                          })
                        }),
                        "data": "更多"
                      }),
                      new Icon({
                        "size": 13,
                        "color": new Color({
                          "value": 0xFF999999
                        }),
                        "icon": Icons.chevron_right
                      })
                    ]
                  }),
                  "padding": EdgeInsets.symmetric({
                    "horizontal": 2,
                    "vertical": 2
                  })
                })))
              })
            ]
          }),
          (this.__k35 || (this.__k35 = new SizedBox({
            "height": 10
          }))),
          new Row({
            "crossAxisAlignment": CrossAxisAlignment.start,
            "children": [
              new MpThumb({
                "image": image,
                "width": 56,
                "height": 56,
                "radius": 8
              }),
              (this.__k13 || (this.__k13 = new SizedBox({
                "width": 9
              }))),
              new Expanded({
                "child": new Column({
                  "crossAxisAlignment": CrossAxisAlignment.start,
                  "children": [
                    new Text({
                      "maxLines": 2,
                      "overflow": TextOverflow.ellipsis,
                      "style": (this.__k36 || (this.__k36 = new TextStyle({
                        "fontSize": 11.5,
                        "height": 1.3
                      }))),
                      "data": title
                    }),
                    (this.__k37 || (this.__k37 = new SizedBox({
                      "height": 3
                    }))),
                    new Text({
                      "maxLines": 1,
                      "overflow": TextOverflow.ellipsis,
                      "style": (this.__k38 || (this.__k38 = new TextStyle({
                        "color": new Color({
                          "value": 0xFF999999
                        }),
                        "fontSize": 9.5
                      }))),
                      "data": shop + " · " + sales
                    }),
                    (this.__k15 || (this.__k15 = new SizedBox({
                      "height": 4
                    }))),
                    new Row({
                      "crossAxisAlignment": CrossAxisAlignment.end,
                      "children": [
                        new Text({
                          "style": (this.__k39 || (this.__k39 = new TextStyle({
                            "color": new Color({
                              "value": 0xFFFF3B2F
                            }),
                            "fontSize": 14,
                            "fontWeight": FontWeight.w700
                          }))),
                          "data": "¥" + price
                        }),
                        (this.__k40 || (this.__k40 = new SizedBox({
                          "width": 4
                        }))),
                        new Container({
                          "padding": (this.__k41 || (this.__k41 = EdgeInsets.symmetric({
                            "horizontal": 3,
                            "vertical": 1
                          }))),
                          "decoration": new BoxDecoration({
                            "border": Border.all({
                              "color": (this.__k42 || (this.__k42 = new Color({
                                "value": 0xFFFFC7C2
                              }))),
                              "width": 0.6
                            }),
                            "borderRadius": BorderRadius.circular({
                              "radius": 2
                            })
                          }),
                          "child": new Text({
                            "style": (this.__k43 || (this.__k43 = new TextStyle({
                              "color": new Color({
                                "value": 0xFFE23E5C
                              }),
                              "fontSize": 8.5
                            }))),
                            "data": discount
                          })
                        }),
                        (this.__k40 || (this.__k40 = new SizedBox({
                          "width": 4
                        }))),
                        new Text({
                          "style": (this.__k44 || (this.__k44 = new TextStyle({
                            "color": new Color({
                              "value": 0xFFA6A6A6
                            }),
                            "decoration": TextDecoration.lineThrough,
                            "fontSize": 9
                          }))),
                          "data": oldPrice
                        })
                      ]
                    })
                  ]
                })
              }),
              (this.__k10 || (this.__k10 = new SizedBox({
                "width": 6
              }))),
              new InkWell({
                "onTap": () => { return vm.toggleCombo(); },
                "child": new Container({
                  "width": 24,
                  "height": 24,
                  "decoration": new BoxDecoration({
                    "color": plusBg,
                    "borderRadius": BorderRadius.circular({
                      "radius": 12
                    })
                  }),
                  "alignment": Alignment.center,
                  "child": new Icon({
                    "size": 15,
                    "color": plusFg,
                    "icon": plusIcon
                  })
                })
              })
            ]
          })
        ]
      })
    });
  }
  _rights(vm) {
    return new InkWell({
      "onTap": () => { return vm.tapRights(); },
      "borderRadius": BorderRadius.circular({
        "radius": 12
      }),
      "child": new MpSection({
        "margin": (this.__k4 || (this.__k4 = EdgeInsets.fromLTRB({
          "bottom": 0,
          "left": 8,
          "right": 8,
          "top": 8
        }))),
        "padding": (this.__k45 || (this.__k45 = EdgeInsets.fromLTRB({
          "bottom": 10,
          "left": 12,
          "right": 12,
          "top": 10
        }))),
        "child": new Column({
          "children": [
            new Row({
              "children": [
                (this.__k46 || (this.__k46 = new Text({
                  "data": "评价后享",
                  "style": new TextStyle({
                    "fontSize": 12,
                    "color": new Color({
                      "value": 0xFF333333
                    })
                  })
                }))),
                (this.__k19 || (this.__k19 = new Spacer({}))),
                (this.__k47 || (this.__k47 = new Text({
                  "data": "评价可得最高100积分",
                  "style": new TextStyle({
                    "fontSize": 11,
                    "color": new Color({
                      "value": 0xFFE23E5C
                    })
                  })
                })))
              ]
            }),
            (this.__k17 || (this.__k17 = new SizedBox({
              "height": 8
            }))),
            new Row({
              "children": [
                (this.__k48 || (this.__k48 = new Text({
                  "data": "安心吃",
                  "style": new TextStyle({
                    "fontSize": 12,
                    "color": new Color({
                      "value": 0xFF333333
                    })
                  })
                }))),
                (this.__k49 || (this.__k49 = new Icon({
                  "color": new Color({
                    "value": 0xFFBBBBBB
                  }),
                  "icon": Icons.help_outline,
                  "size": 12
                }))),
                (this.__k19 || (this.__k19 = new Spacer({}))),
                (this.__k50 || (this.__k50 = new Text({
                  "data": "投保结果以核销门店为准",
                  "style": new TextStyle({
                    "fontSize": 11,
                    "color": new Color({
                      "value": 0xFF999999
                    })
                  })
                })))
              ]
            })
          ]
        })
      })
    });
  }
  _orderBar(vm) {
    const payable = vm.payableText;
    return new Container({
      "color": (this.__k51 || (this.__k51 = new Color({
        "value": 0xFFFFFFFF
      }))),
      "padding": (this.__k52 || (this.__k52 = EdgeInsets.fromLTRB({
        "bottom": 8,
        "left": 14,
        "right": 12,
        "top": 8
      }))),
      "child": new SafeArea({
        "top": false,
        "child": new Row({
          "children": [
            new Column({
              "crossAxisAlignment": CrossAxisAlignment.start,
              "children": [
                Text.rich({
                  "style": (this.__k54 || (this.__k54 = new TextStyle({
                    "color": new Color({
                      "value": 0xFFFF3B2F
                    }),
                    "fontSize": 20,
                    "fontWeight": FontWeight.w800
                  }))),
                  "textSpan": new TextSpan({
                    "children": [
                      (this.__k53 || (this.__k53 = new TextSpan({
                        "style": new TextStyle({
                          "fontSize": 12
                        }),
                        "text": "实付 "
                      }))),
                      new TextSpan({
                        "text": "¥" + payable
                      })
                    ]
                  })
                }),
                new Text({
                  "style": (this.__k55 || (this.__k55 = new TextStyle({
                    "color": new Color({
                      "value": 0xFF999999
                    }),
                    "fontSize": 10
                  }))),
                  "data": "共" + vm.qty + "件"
                })
              ]
            }),
            (this.__k19 || (this.__k19 = new Spacer({}))),
            new InkWell({
              "onTap": () => { return vm.submitOrder(); },
              "borderRadius": BorderRadius.circular({
                "radius": 22
              }),
              "child": new Container({
                "padding": (this.__k56 || (this.__k56 = EdgeInsets.symmetric({
                  "horizontal": 34,
                  "vertical": 12
                }))),
                "decoration": new BoxDecoration({
                  "color": (this.__k8 || (this.__k8 = new Color({
                    "value": 0xFFE23E5C
                  }))),
                  "borderRadius": BorderRadius.circular({
                    "radius": 22
                  })
                }),
                "child": (this.__k57 || (this.__k57 = new Text({
                  "data": "提交订单",
                  "style": new TextStyle({
                    "fontSize": 15,
                    "fontWeight": FontWeight.w700,
                    "color": Colors.white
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

// 组件 _Step
export class _Step extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.count = (args && args.count !== undefined) ? args.count : '';
    this.onMinus = (args && args.onMinus !== undefined) ? args.onMinus : null;
    this.onPlus = (args && args.onPlus !== undefined) ? args.onPlus : null;
  }
  build(context) {
    return new Row({
      "mainAxisSize": MainAxisSize.min,
      "children": [
        new InkWell({
          "onTap": () => this.onMinus(),
          "child": new Container({
            "width": 25,
            "height": 25,
            "decoration": new BoxDecoration({
              "color": (this.__k0 || (this.__k0 = new Color({
                "value": 0xFFF6F6F6
              }))),
              "borderRadius": BorderRadius.circular({
                "radius": 4
              })
            }),
            "alignment": Alignment.center,
            "child": (this.__k1 || (this.__k1 = new Text({
              "data": "－",
              "style": new TextStyle({
                "fontSize": 12,
                "color": new Color({
                  "value": 0xFF666666
                })
              })
            })))
          })
        }),
        new Container({
          "width": 34,
          "alignment": Alignment.center,
          "child": new Text({
            "style": (this.__k2 || (this.__k2 = new TextStyle({
              "fontSize": 13
            }))),
            "data": this.count
          })
        }),
        new InkWell({
          "onTap": () => this.onPlus(),
          "child": new Container({
            "width": 25,
            "height": 25,
            "decoration": new BoxDecoration({
              "color": (this.__k3 || (this.__k3 = new Color({
                "value": 0xFFFFF1F5
              }))),
              "borderRadius": BorderRadius.circular({
                "radius": 4
              })
            }),
            "alignment": Alignment.center,
            "child": (this.__k4 || (this.__k4 = new Text({
              "data": "＋",
              "style": new TextStyle({
                "fontSize": 12,
                "color": new Color({
                  "value": 0xFFE23E5C
                })
              })
            })))
          })
        })
      ]
    });
  }
}

