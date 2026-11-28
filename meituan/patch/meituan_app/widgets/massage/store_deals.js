// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/widgets/massage/store_deals.dart 自动生成
// 重新生成：dart run build_runner build

import { MassageVm } from '../../viewmodels/massage_vm.js';
import { MassageDeal } from '../../viewmodels/massage_vm.js';
import { AppNavigator } from '../../base/app_navigator.js';
import { Alignment, Axis, Border, BorderRadius, BorderSide, BoxDecoration, BoxFit, BoxShape, ClipRRect, Color, Colors, Column, Container, CrossAxisAlignment, EdgeInsets, Expanded, FontWeight, GestureDetector, Icon, Icons, Image, LinearGradient, ListView, Padding, Row, SafeArea, SizedBox, Spacer, StatelessWidget, Text, TextDecoration, TextOverflow, TextStyle } from '../../../flutter.js';

// 组件 StoreDeals
export class StoreDeals extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
  }
  _tabs(vm) {
    const out = [];
    const labels = ["团购", "评价", "更多推荐"];
    for (let i = 0; (i < labels.length); (i++)) {
      const idx = i;
      const label = labels[i];
      const on = (vm.tab === idx);
      out.add(new GestureDetector({
        "onTap": () => { return vm.pickTab(idx); },
        "child": new Container({
          "margin": (this.__k0 || (this.__k0 = EdgeInsets.only({
            "right": 22
          }))),
          "padding": (this.__k1 || (this.__k1 = EdgeInsets.only({
            "bottom": 8
          }))),
          "decoration": on ? (this.__k2 || (this.__k2 = new BoxDecoration({
            "border": new Border({
              "bottom": new BorderSide({
                "color": new Color({
                  "value": 0xFFE8542F
                }),
                "width": 2
              })
            })
          }))) : null,
          "child": new Text({
            "style": new TextStyle({
              "fontSize": 14.5,
              "fontWeight": on ? FontWeight.w700 : FontWeight.w500,
              "color": on ? (this.__k3 || (this.__k3 = new Color({
                "value": 0xFF222222
              }))) : (this.__k4 || (this.__k4 = new Color({
                "value": 0xFF666666
              })))
            }),
            "data": label
          })
        })
      }));
    }
    return out;
  }
  _chips(vm) {
    const out = [];
    for (let i = 0; (i < vm.chips.length); (i++)) {
      const idx = i;
      const label = vm.chips[i];
      const on = (vm.chip === idx);
      out.add(new GestureDetector({
        "onTap": () => { return vm.pickChip(idx); },
        "child": new Container({
          "margin": (this.__k5 || (this.__k5 = EdgeInsets.only({
            "right": 8
          }))),
          "padding": (this.__k6 || (this.__k6 = EdgeInsets.symmetric({
            "horizontal": 12,
            "vertical": 6
          }))),
          "decoration": new BoxDecoration({
            "color": on ? (this.__k7 || (this.__k7 = new Color({
              "value": 0xFFFFF4EC
            }))) : (this.__k8 || (this.__k8 = new Color({
              "value": 0xFFF4F4F4
            }))),
            "borderRadius": BorderRadius.circular({
              "radius": 6
            }),
            "border": Border.all({
              "color": on ? (this.__k9 || (this.__k9 = new Color({
                "value": 0xFFE8542F
              }))) : (this.__k10 || (this.__k10 = new Color({
                "value": 0x00000000
              })))
            })
          }),
          "child": new Text({
            "style": new TextStyle({
              "fontSize": 12,
              "fontWeight": on ? FontWeight.w700 : FontWeight.w500,
              "color": on ? (this.__k9 || (this.__k9 = new Color({
                "value": 0xFFE8542F
              }))) : (this.__k11 || (this.__k11 = new Color({
                "value": 0xFF555555
              })))
            }),
            "data": label
          })
        })
      }));
    }
    return out;
  }
  _deals(vm) {
    const out = [];
    for (let i = 0; (i < vm.deals.length); (i++)) {
      const idx = i;
      const deal = vm.deals[i];
      const priceText = "¥" + deal.price.toStringAsFixed(1);
      const oldText = "¥" + deal.old.toStringAsFixed(0);
      out.add(new Container({
        "padding": (this.__k12 || (this.__k12 = EdgeInsets.only({
          "bottom": 12
        }))),
        "margin": (this.__k12 || (this.__k12 = EdgeInsets.only({
          "bottom": 12
        }))),
        "decoration": (this.__k13 || (this.__k13 = new BoxDecoration({
          "border": new Border({
            "bottom": new BorderSide({
              "color": new Color({
                "value": 0xFFF1F1F1
              })
            })
          })
        }))),
        "child": new Row({
          "crossAxisAlignment": CrossAxisAlignment.start,
          "children": [
            new ClipRRect({
              "borderRadius": BorderRadius.circular({
                "radius": 8
              }),
              "child": Image.asset({
                "width": 74,
                "height": 74,
                "fit": BoxFit.cover,
                "name": "assets/spa_group.jpg"
              })
            }),
            (this.__k14 || (this.__k14 = new SizedBox({
              "width": 10
            }))),
            new Expanded({
              "child": new Column({
                "crossAxisAlignment": CrossAxisAlignment.start,
                "children": [
                  new Text({
                    "maxLines": 2,
                    "overflow": TextOverflow.ellipsis,
                    "style": (this.__k15 || (this.__k15 = new TextStyle({
                      "color": new Color({
                        "value": 0xFF222222
                      }),
                      "fontSize": 13.5,
                      "fontWeight": FontWeight.w600
                    }))),
                    "data": deal.title
                  }),
                  (this.__k16 || (this.__k16 = new SizedBox({
                    "height": 5
                  }))),
                  new Row({
                    "children": [
                      new Container({
                        "padding": (this.__k17 || (this.__k17 = EdgeInsets.symmetric({
                          "horizontal": 4,
                          "vertical": 1
                        }))),
                        "decoration": new BoxDecoration({
                          "color": (this.__k18 || (this.__k18 = new Color({
                            "value": 0xFFF0F0F0
                          }))),
                          "borderRadius": BorderRadius.circular({
                            "radius": 3
                          })
                        }),
                        "child": new Text({
                          "style": (this.__k19 || (this.__k19 = new TextStyle({
                            "color": new Color({
                              "value": 0xFF666666
                            }),
                            "fontSize": 9
                          }))),
                          "data": deal.duration
                        })
                      }),
                      (this.__k20 || (this.__k20 = new SizedBox({
                        "width": 4
                      }))),
                      new Container({
                        "padding": (this.__k17 || (this.__k17 = EdgeInsets.symmetric({
                          "horizontal": 4,
                          "vertical": 1
                        }))),
                        "decoration": new BoxDecoration({
                          "color": (this.__k18 || (this.__k18 = new Color({
                            "value": 0xFFF0F0F0
                          }))),
                          "borderRadius": BorderRadius.circular({
                            "radius": 3
                          })
                        }),
                        "child": new Text({
                          "style": (this.__k19 || (this.__k19 = new TextStyle({
                            "color": new Color({
                              "value": 0xFF666666
                            }),
                            "fontSize": 9
                          }))),
                          "data": deal.part
                        })
                      }),
                      (this.__k21 || (this.__k21 = new Spacer({}))),
                      new Text({
                        "style": (this.__k22 || (this.__k22 = new TextStyle({
                          "color": new Color({
                            "value": 0xFFAAAAAA
                          }),
                          "fontSize": 9.5
                        }))),
                        "data": deal.sold
                      })
                    ]
                  }),
                  (this.__k23 || (this.__k23 = new SizedBox({
                    "height": 6
                  }))),
                  new Row({
                    "crossAxisAlignment": CrossAxisAlignment.end,
                    "children": [
                      (this.__k24 || (this.__k24 = new Text({
                        "data": "神券价 ",
                        "style": new TextStyle({
                          "fontSize": 9.5,
                          "color": new Color({
                            "value": 0xFFE8542F
                          })
                        })
                      }))),
                      new Text({
                        "style": (this.__k25 || (this.__k25 = new TextStyle({
                          "color": new Color({
                            "value": 0xFFE8542F
                          }),
                          "fontSize": 17,
                          "fontWeight": FontWeight.w900
                        }))),
                        "data": priceText
                      }),
                      (this.__k20 || (this.__k20 = new SizedBox({
                        "width": 4
                      }))),
                      new Container({
                        "padding": (this.__k26 || (this.__k26 = EdgeInsets.symmetric({
                          "horizontal": 3,
                          "vertical": 1
                        }))),
                        "decoration": new BoxDecoration({
                          "color": (this.__k27 || (this.__k27 = new Color({
                            "value": 0xFFFFF0E8
                          }))),
                          "borderRadius": BorderRadius.circular({
                            "radius": 3
                          })
                        }),
                        "child": new Text({
                          "style": (this.__k28 || (this.__k28 = new TextStyle({
                            "color": new Color({
                              "value": 0xFFE8542F
                            }),
                            "fontSize": 8.5
                          }))),
                          "data": deal.discount
                        })
                      }),
                      (this.__k20 || (this.__k20 = new SizedBox({
                        "width": 4
                      }))),
                      new Padding({
                        "padding": (this.__k29 || (this.__k29 = EdgeInsets.only({
                          "bottom": 3
                        }))),
                        "child": new Text({
                          "style": (this.__k30 || (this.__k30 = new TextStyle({
                            "color": new Color({
                              "value": 0xFFB0B0B0
                            }),
                            "decoration": TextDecoration.lineThrough,
                            "fontSize": 9.5
                          }))),
                          "data": oldText
                        })
                      }),
                      (this.__k21 || (this.__k21 = new Spacer({}))),
                      new GestureDetector({
                        "onTap": () => { return vm.buy(idx); },
                        "child": new Container({
                          "padding": (this.__k31 || (this.__k31 = EdgeInsets.symmetric({
                            "horizontal": 16,
                            "vertical": 6
                          }))),
                          "decoration": new BoxDecoration({
                            "color": (this.__k9 || (this.__k9 = new Color({
                              "value": 0xFFE8542F
                            }))),
                            "borderRadius": BorderRadius.circular({
                              "radius": 14
                            })
                          }),
                          "child": (this.__k32 || (this.__k32 = new Text({
                            "data": "抢购",
                            "style": new TextStyle({
                              "fontSize": 12.5,
                              "fontWeight": FontWeight.w700,
                              "color": Colors.white
                            })
                          })))
                        })
                      })
                    ]
                  })
                ]
              })
            })
          ]
        })
      }));
    }
    return out;
  }
  build(context) {
    return new Column({
      "crossAxisAlignment": CrossAxisAlignment.start,
      "children": [
        new Container({
          "color": Colors.white,
          "padding": (this.__k33 || (this.__k33 = EdgeInsets.fromLTRB({
            "bottom": 0,
            "left": 12,
            "right": 12,
            "top": 12
          }))),
          "child": new Row({
            "children": this._tabs(this.vm)
          })
        }),
        new Container({
          "color": Colors.white,
          "padding": (this.__k34 || (this.__k34 = EdgeInsets.fromLTRB({
            "bottom": 10,
            "left": 12,
            "right": 12,
            "top": 10
          }))),
          "child": new SizedBox({
            "height": 30,
            "child": new ListView({
              "scrollDirection": Axis.horizontal,
              "children": this._chips(this.vm)
            })
          })
        }),
        new Container({
          "color": Colors.white,
          "padding": (this.__k35 || (this.__k35 = EdgeInsets.fromLTRB({
            "bottom": 0,
            "left": 12,
            "right": 12,
            "top": 10
          }))),
          "child": new Column({
            "crossAxisAlignment": CrossAxisAlignment.start,
            "children": [
              new Row({
                "children": [
                  new Expanded({
                    "child": new Text({
                      "style": (this.__k36 || (this.__k36 = new TextStyle({
                        "color": new Color({
                          "value": 0xFF222222
                        }),
                        "fontSize": 15,
                        "fontWeight": FontWeight.w700
                      }))),
                      "data": this.vm.groupTitle
                    })
                  }),
                  (this.__k37 || (this.__k37 = new Icon({
                    "color": new Color({
                      "value": 0xFFE8542F
                    }),
                    "icon": Icons.keyboard_arrow_up,
                    "size": 18
                  })))
                ]
              }),
              (this.__k38 || (this.__k38 = new SizedBox({
                "height": 4
              }))),
              new Row({
                "children": [
                  new Container({
                    "padding": (this.__k17 || (this.__k17 = EdgeInsets.symmetric({
                      "horizontal": 4,
                      "vertical": 1
                    }))),
                    "decoration": new BoxDecoration({
                      "color": (this.__k8 || (this.__k8 = new Color({
                        "value": 0xFFF4F4F4
                      }))),
                      "borderRadius": BorderRadius.circular({
                        "radius": 3
                      })
                    }),
                    "child": new Text({
                      "style": (this.__k19 || (this.__k19 = new TextStyle({
                        "color": new Color({
                          "value": 0xFF666666
                        }),
                        "fontSize": 9
                      }))),
                      "data": this.vm.groupCount
                    })
                  }),
                  (this.__k39 || (this.__k39 = new SizedBox({
                    "width": 8
                  }))),
                  new Expanded({
                    "child": new Text({
                      "maxLines": 1,
                      "overflow": TextOverflow.ellipsis,
                      "style": (this.__k40 || (this.__k40 = new TextStyle({
                        "color": new Color({
                          "value": 0xFF9A9A9A
                        }),
                        "fontSize": 10.5
                      }))),
                      "data": this.vm.groupQuote
                    })
                  })
                ]
              }),
              (this.__k23 || (this.__k23 = new SizedBox({
                "height": 6
              }))),
              new Row({
                "crossAxisAlignment": CrossAxisAlignment.end,
                "children": [
                  new Text({
                    "style": (this.__k25 || (this.__k25 = new TextStyle({
                      "color": new Color({
                        "value": 0xFFE8542F
                      }),
                      "fontSize": 17,
                      "fontWeight": FontWeight.w900
                    }))),
                    "data": this.vm.groupPriceText
                  }),
                  (this.__k21 || (this.__k21 = new Spacer({}))),
                  new Text({
                    "style": (this.__k22 || (this.__k22 = new TextStyle({
                      "color": new Color({
                        "value": 0xFFAAAAAA
                      }),
                      "fontSize": 9.5
                    }))),
                    "data": this.vm.groupSold
                  })
                ]
              }),
              (this.__k41 || (this.__k41 = new SizedBox({
                "height": 12
              }))),
              new Column({
                "children": this._deals(this.vm)
              })
            ]
          })
        })
      ]
    });
  }
}

// 组件 StoreBottomBar
export class StoreBottomBar extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
  }
  build(context) {
    return new Container({
      "decoration": (this.__k0 || (this.__k0 = new BoxDecoration({
        "border": new Border({
          "top": new BorderSide({
            "color": new Color({
              "value": 0xFFEDEDED
            })
          })
        }),
        "color": Colors.white
      }))),
      "padding": (this.__k1 || (this.__k1 = EdgeInsets.fromLTRB({
        "bottom": 8,
        "left": 10,
        "right": 10,
        "top": 8
      }))),
      "child": new SafeArea({
        "top": false,
        "child": new Row({
          "children": [
            new GestureDetector({
              "onTap": () => AppNavigator.toast("问小团待接入"),
              "child": new SizedBox({
                "width": 52,
                "child": new Column({
                  "children": [
                    new Container({
                      "width": 26,
                      "height": 26,
                      "decoration": (this.__k2 || (this.__k2 = new BoxDecoration({
                        "gradient": new LinearGradient({
                          "colors": [
                            new Color({
                              "value": 0xFFFFB74D
                            }),
                            new Color({
                              "value": 0xFF7E57C2
                            }),
                            new Color({
                              "value": 0xFF29B6F6
                            })
                          ]
                        }),
                        "shape": BoxShape.circle
                      }))),
                      "alignment": Alignment.center,
                      "child": (this.__k3 || (this.__k3 = new Text({
                        "data": "AI",
                        "style": new TextStyle({
                          "fontSize": 9,
                          "fontWeight": FontWeight.w800,
                          "color": Colors.white
                        })
                      })))
                    }),
                    (this.__k4 || (this.__k4 = new SizedBox({
                      "height": 2
                    }))),
                    (this.__k5 || (this.__k5 = new Text({
                      "data": "问小团",
                      "style": new TextStyle({
                        "fontSize": 9.5,
                        "color": new Color({
                          "value": 0xFF666666
                        })
                      })
                    })))
                  ]
                })
              })
            }),
            new GestureDetector({
              "onTap": () => AppNavigator.toast("拨打电话中…"),
              "child": new SizedBox({
                "width": 52,
                "child": new Column({
                  "children": [
                    (this.__k6 || (this.__k6 = new Icon({
                      "color": new Color({
                        "value": 0xFF222222
                      }),
                      "icon": Icons.call,
                      "size": 22
                    }))),
                    (this.__k4 || (this.__k4 = new SizedBox({
                      "height": 2
                    }))),
                    (this.__k7 || (this.__k7 = new Text({
                      "data": "打电话",
                      "style": new TextStyle({
                        "fontSize": 9.5,
                        "color": new Color({
                          "value": 0xFF666666
                        })
                      })
                    })))
                  ]
                })
              })
            }),
            (this.__k8 || (this.__k8 = new SizedBox({
              "width": 6
            }))),
            new Expanded({
              "child": new GestureDetector({
                "onTap": () => AppNavigator.toast("在线咨询已发起"),
                "child": new Container({
                  "height": 42,
                  "alignment": Alignment.center,
                  "decoration": new BoxDecoration({
                    "color": (this.__k9 || (this.__k9 = new Color({
                      "value": 0xFF3A2318
                    }))),
                    "borderRadius": BorderRadius.circular({
                      "radius": 21
                    })
                  }),
                  "child": (this.__k10 || (this.__k10 = new Text({
                    "data": "在线咨询",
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
    });
  }
}

