// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/pages/paotui_page.dart 自动生成
// 重新生成：dart run build_runner build

import { PaotuiVm } from '../viewmodels/paotui_vm.js';
import { MpColors } from '../widgets/mp_ui.js';
import { AppNavigator } from '../base/app_navigator.js';
import { MpSubNav } from '../widgets/mp_ui.js';
import { Alignment, Border, BorderRadius, BoxDecoration, Clip, Color, Colors, Column, Container, CrossAxisAlignment, DecoratedBox, EdgeInsets, Expanded, FontWeight, Icon, IconButton, Icons, LinearGradient, ListView, Padding, Positioned, Radius, Row, SafeArea, Scaffold, SizedBox, Spacer, Stack, StatelessWidget, Text, TextSpan, TextStyle } from '../../flutter.js';
import { ChangeNotifierProvider } from '../../packages/provider.js';

// 组件 PaotuiPage
export class PaotuiPage extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return new ChangeNotifierProvider({
      "create": (_) => { return new PaotuiVm(); },
      "child": (this.__k0 || (this.__k0 = new _PaotuiView({}))),
      "typeArguments": {"T": "PaotuiVm"}
    });
  }
}

// 组件 _PaotuiView
export class _PaotuiView extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  _children(vm) {
    const out = [];
    out.add((this.__k0 || (this.__k0 = new _PinkCoupon({}))));
    out.add(new _OrderForm({
      "items": vm.cars,
      "from": vm.addrFrom,
      "to": vm.addrTo
    }));
    out.add(new _ServiceRow({
      "items": vm.services
    }));
    out.add(new _PromoPair({
      "items": vm.promos
    }));
    out.add((this.__k1 || (this.__k1 = new SizedBox({
      "height": 10
    }))));
    return out;
  }
  build(context) {
    const vm = context.watch({ typeArguments: {"T": "PaotuiVm"} });
    return new Scaffold({
      "backgroundColor": MpColors.bg,
      "body": new Column({
        "children": [
          new _PtHeader({
            "items": vm.pills
          }),
          new Expanded({
            "child": new ListView({
              "padding": (this.__k2 || (this.__k2 = EdgeInsets.only({
                "bottom": 10
              }))),
              "children": this._children(vm)
            })
          }),
          (this.__k3 || (this.__k3 = new MpSubNav({
            "active": 0,
            "items": [
              "🏃|跑腿",
              "📋|订单",
              "🙂|我的"
            ],
            "targets": [
              "/paotui",
              "/orders",
              "/mine"
            ]
          })))
        ]
      })
    });
  }
}

// 组件 _PtHeader
export class _PtHeader extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.items = (args && args.items !== undefined) ? args.items : [];
  }
  _cells() {
    const out = [];
    for (let i = 0; (i < this.items.length); (i++)) {
      if ((i > 0)) {
        out.add((this.__k0 || (this.__k0 = new SizedBox({
          "width": 8
        }))));
      }
      const cell70 = this.items[i];
      out.add(new _PtPill({
        "data": cell70
      }));
    }
    return out;
  }
  build(context) {
    return new Container({
      "decoration": (this.__k1 || (this.__k1 = new BoxDecoration({
        "gradient": new LinearGradient({
          "begin": Alignment.topCenter,
          "end": Alignment.bottomCenter,
          "colors": [
            new Color({
              "value": 0xFFFFE96B
            }),
            new Color({
              "value": 0xFFFFDE45
            }),
            new Color({
              "value": 0xFFFFF6D6
            })
          ],
          "stops": [
            0.0,
            0.7,
            1.0
          ]
        })
      }))),
      "child": new SafeArea({
        "bottom": false,
        "child": new Column({
          "children": [
            new Padding({
              "padding": (this.__k2 || (this.__k2 = EdgeInsets.fromLTRB({
                "bottom": 0,
                "left": 8,
                "right": 14,
                "top": 4
              }))),
              "child": new Row({
                "children": [
                  new IconButton({
                    "onPressed": () => AppNavigator.back(),
                    "icon": (this.__k3 || (this.__k3 = new Icon({
                      "color": new Color({
                        "value": 0xFF111111
                      }),
                      "icon": Icons.chevron_left_rounded,
                      "size": 28
                    })))
                  }),
                  (this.__k4 || (this.__k4 = new Text({
                    "data": "跑腿",
                    "style": new TextStyle({
                      "fontSize": 18,
                      "fontWeight": FontWeight.w700
                    })
                  }))),
                  (this.__k5 || (this.__k5 = new SizedBox({
                    "width": 4
                  }))),
                  (this.__k6 || (this.__k6 = new Text({
                    "data": "南京市",
                    "style": new TextStyle({
                      "fontSize": 11.5,
                      "color": new Color({
                        "value": 0xFF4A3700
                      })
                    })
                  }))),
                  (this.__k7 || (this.__k7 = new Icon({
                    "color": new Color({
                      "value": 0xFF4A3700
                    }),
                    "icon": Icons.chevron_right,
                    "size": 14
                  }))),
                  (this.__k8 || (this.__k8 = new Spacer({}))),
                  (this.__k9 || (this.__k9 = new Text({
                    "data": "🎧",
                    "style": new TextStyle({
                      "fontSize": 18
                    })
                  })))
                ]
              })
            }),
            new Padding({
              "padding": (this.__k10 || (this.__k10 = EdgeInsets.fromLTRB({
                "bottom": 0,
                "left": 14,
                "right": 14,
                "top": 4
              }))),
              "child": new Row({
                "children": this._cells()
              })
            }),
            new Padding({
              "padding": (this.__k11 || (this.__k11 = EdgeInsets.fromLTRB({
                "bottom": 14,
                "left": 20,
                "right": 16,
                "top": 14
              }))),
              "child": new Row({
                "children": [
                  new Expanded({
                    "child": Text.rich({
                      "style": (this.__k13 || (this.__k13 = new TextStyle({
                        "fontSize": 23,
                        "fontWeight": FontWeight.w800,
                        "height": 1.35
                      }))),
                      "textSpan": (this.__k12 || (this.__k12 = new TextSpan({
                        "children": [
                          new TextSpan({
                            "text": "“随叫随到\n",
                            "style": new TextStyle({
                              "color": new Color({
                                "value": 0xFF2B2200
                              })
                            })
                          }),
                          new TextSpan({
                            "text": "省时省心”",
                            "style": new TextStyle({
                              "color": new Color({
                                "value": 0xFFE2371E
                              })
                            })
                          })
                        ]
                      })))
                    })
                  }),
                  (this.__k14 || (this.__k14 = new Text({
                    "data": "🛵",
                    "style": new TextStyle({
                      "fontSize": 54
                    })
                  })))
                ]
              })
            })
          ]
        })
      })
    });
  }
}

// 组件 _PtPill
export class _PtPill extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.data = (args && args.data !== undefined) ? args.data : new Map();
  }
  build(context) {
    const active = (__idx(this.data, "active") === true);
    const badge = __nn(__idx(this.data, "badge"));
    const label = "" + __nn(__idx(this.data, "label"));
    return new Container({
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.symmetric({
        "horizontal": 11,
        "vertical": 7
      }))),
      "decoration": new BoxDecoration({
        "color": active ? (this.__k1 || (this.__k1 = new Color({
          "value": 0xFFFFFFFF
        }))) : (this.__k2 || (this.__k2 = new Color({
          "value": 0x33FFFFFF
        }))),
        "borderRadius": BorderRadius.circular({
          "radius": 18
        }),
        "border": Border.all({
          "color": active ? (this.__k1 || (this.__k1 = new Color({
            "value": 0xFFFFFFFF
          }))) : (this.__k3 || (this.__k3 = new Color({
            "value": 0x66FFFFFF
          }))),
          "width": 0.6
        })
      }),
      "child": new Row({
        "children": [
          new Text({
            "style": new TextStyle({
              "fontSize": 12.5,
              "fontWeight": active ? FontWeight.w700 : FontWeight.w500,
              "color": (this.__k4 || (this.__k4 = new Color({
                "value": 0xFF3A2D00
              })))
            }),
            "data": label
          }),
          ...((__nn(badge) != null) ? [new Container({
              "margin": (this.__k5 || (this.__k5 = EdgeInsets.only({
                "left": 4
              }))),
              "padding": (this.__k6 || (this.__k6 = EdgeInsets.symmetric({
                "horizontal": 3,
                "vertical": 1
              }))),
              "decoration": new BoxDecoration({
                "color": (this.__k7 || (this.__k7 = new Color({
                  "value": 0xFFFF4B2B
                }))),
                "borderRadius": BorderRadius.circular({
                  "radius": 4
                })
              }),
              "child": new Text({
                "style": (this.__k8 || (this.__k8 = new TextStyle({
                  "color": Colors.white,
                  "fontSize": 7.5
                }))),
                "data": badge
              })
            })] : [])
        ]
      })
    });
  }
}

// 组件 _PromoPair
export class _PromoPair extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.items = (args && args.items !== undefined) ? args.items : [];
  }
  _card(data) {
    const bgValue = __nn(__idx(data, "bg"));
    const bg = new Color({value: bgValue});
    const title = "" + __nn(__idx(data, "title"));
    const titleColor = __nn(__idx(data, "titleColor"));
    const desc = "" + __nn(__idx(data, "desc"));
    const descColorValue = __nn(__idx(data, "descColor"));
    const descColor = new Color({value: descColorValue});
    return new DecoratedBox({
      "decoration": new BoxDecoration({
        "color": bg,
        "borderRadius": (this.__k0 || (this.__k0 = BorderRadius.all({
          "radius": Radius.circular({
            "radius": 12
          })
        })))
      }),
      "child": new Padding({
        "padding": (this.__k1 || (this.__k1 = EdgeInsets.all({
          "value": 12
        }))),
        "child": new Column({
          "crossAxisAlignment": CrossAxisAlignment.start,
          "children": [
            new Text({
              "style": new TextStyle({
                "fontSize": 13,
                "fontWeight": FontWeight.w700,
                "color": (__nn(titleColor) == null) ? null : new Color({
                  "value": titleColor
                })
              }),
              "data": title
            }),
            (this.__k2 || (this.__k2 = new SizedBox({
              "height": 3
            }))),
            new Text({
              "style": new TextStyle({
                "fontSize": 10,
                "color": descColor
              }),
              "data": desc
            })
          ]
        })
      })
    });
  }
  build(context) {
    return new Padding({
      "padding": (this.__k3 || (this.__k3 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 12,
        "right": 12,
        "top": 10
      }))),
      "child": new Row({
        "children": [
          new Expanded({
            "child": this._card(this.items[0])
          }),
          (this.__k4 || (this.__k4 = new SizedBox({
            "width": 8
          }))),
          new Expanded({
            "child": this._card(this.items[1])
          })
        ]
      })
    });
  }
}

// 组件 _ServiceRow
export class _ServiceRow extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.items = (args && args.items !== undefined) ? args.items : [];
  }
  _cells() {
    const out = [];
    for (let i = 0; (i < this.items.length); (i++)) {
      const cell357 = this.items[i];
      out.add(new Expanded({
        "child": new _Service({
          "data": cell357
        })
      }));
    }
    return out;
  }
  build(context) {
    return new Container({
      "margin": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 12,
        "right": 12,
        "top": 10
      }))),
      "padding": (this.__k1 || (this.__k1 = EdgeInsets.symmetric({
        "vertical": 12
      }))),
      "decoration": new BoxDecoration({
        "color": (this.__k2 || (this.__k2 = new Color({
          "value": 0xFFFFFFFF
        }))),
        "borderRadius": BorderRadius.circular({
          "radius": 12
        })
      }),
      "child": new Row({
        "children": this._cells()
      })
    });
  }
}

// 组件 _Service
export class _Service extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.data = (args && args.data !== undefined) ? args.data : new Map();
  }
  build(context) {
    const badge = __nn(__idx(this.data, "badge"));
    const icon = "" + __nn(__idx(this.data, "icon"));
    const label = "" + __nn(__idx(this.data, "label"));
    return new Column({
      "children": [
        new Stack({
          "clipBehavior": Clip.none,
          "children": [
            new Text({
              "style": (this.__k0 || (this.__k0 = new TextStyle({
                "fontSize": 22
              }))),
              "data": icon
            }),
            ...((__nn(badge) != null) ? [new Positioned({
                "top": (-6),
                "right": (-12),
                "child": new Container({
                  "padding": (this.__k1 || (this.__k1 = EdgeInsets.symmetric({
                    "horizontal": 2,
                    "vertical": 1
                  }))),
                  "decoration": new BoxDecoration({
                    "color": (this.__k2 || (this.__k2 = new Color({
                      "value": 0xFFFF4B2B
                    }))),
                    "borderRadius": BorderRadius.circular({
                      "radius": 4
                    })
                  }),
                  "child": new Text({
                    "style": (this.__k3 || (this.__k3 = new TextStyle({
                      "color": Colors.white,
                      "fontSize": 7
                    }))),
                    "data": badge
                  })
                })
              })] : [])
          ]
        }),
        (this.__k4 || (this.__k4 = new SizedBox({
          "height": 5
        }))),
        new Text({
          "maxLines": 1,
          "style": (this.__k5 || (this.__k5 = new TextStyle({
            "color": new Color({
              "value": 0xFF444444
            }),
            "fontSize": 10
          }))),
          "data": label
        })
      ]
    });
  }
}

// 组件 _OrderForm
export class _OrderForm extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.items = (args && args.items !== undefined) ? args.items : [];
    this.from = (args && args.from !== undefined) ? args.from : new Map();
    this.to = (args && args.to !== undefined) ? args.to : new Map();
  }
  build(context) {
    return new Container({
      "margin": (this.__k0 || (this.__k0 = EdgeInsets.symmetric({
        "horizontal": 12
      }))),
      "padding": (this.__k1 || (this.__k1 = EdgeInsets.all({
        "value": 12
      }))),
      "decoration": (this.__k2 || (this.__k2 = new BoxDecoration({
        "borderRadius": BorderRadius.vertical({
          "bottom": Radius.circular({
            "radius": 12
          })
        }),
        "color": new Color({
          "value": 0xFFFFFFFF
        })
      }))),
      "child": new Column({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          new Row({
            "children": [
              (this.__k3 || (this.__k3 = new Text({
                "data": "帮送",
                "style": new TextStyle({
                  "fontSize": 14,
                  "fontWeight": FontWeight.w700
                })
              }))),
              (this.__k4 || (this.__k4 = new Text({
                "data": "  ·  ",
                "style": new TextStyle({
                  "fontSize": 12,
                  "color": new Color({
                    "value": 0xFFBBBBBB
                  })
                })
              }))),
              (this.__k5 || (this.__k5 = new Text({
                "data": "帮取",
                "style": new TextStyle({
                  "fontSize": 14,
                  "fontWeight": FontWeight.w700
                })
              }))),
              (this.__k4 || (this.__k4 = new Text({
                "data": "  ·  ",
                "style": new TextStyle({
                  "fontSize": 12,
                  "color": new Color({
                    "value": 0xFFBBBBBB
                  })
                })
              }))),
              (this.__k6 || (this.__k6 = new Text({
                "data": "1对1急送",
                "style": new TextStyle({
                  "fontSize": 14,
                  "fontWeight": FontWeight.w700
                })
              }))),
              (this.__k7 || (this.__k7 = new Spacer({}))),
              new _CarPill({
                "data": this.items[0]
              }),
              (this.__k8 || (this.__k8 = new SizedBox({
                "width": 4
              }))),
              new _CarPill({
                "data": this.items[1]
              })
            ]
          }),
          (this.__k9 || (this.__k9 = new SizedBox({
            "height": 7
          }))),
          (this.__k10 || (this.__k10 = new Text({
            "data": "附近有242位骑手，预计1分钟内接单",
            "style": new TextStyle({
              "fontSize": 10,
              "color": new Color({
                "value": 0xFF999999
              })
            })
          }))),
          (this.__k11 || (this.__k11 = new SizedBox({
            "height": 10
          }))),
          new Row({
            "children": [
              new _AddrBadge({
                "data": this.from
              }),
              (this.__k12 || (this.__k12 = new SizedBox({
                "width": 8
              }))),
              (this.__k13 || (this.__k13 = new Expanded({
                "child": new Column({
                  "crossAxisAlignment": CrossAxisAlignment.start,
                  "children": [
                    new Text({
                      "style": new TextStyle({
                        "fontSize": 14,
                        "fontWeight": FontWeight.w600
                      }),
                      "data": "跃新园小区-4栋-4单元"
                    }),
                    new Text({
                      "style": new TextStyle({
                        "fontSize": 11,
                        "color": new Color({
                          "value": 0xFFBBBBBB
                        })
                      }),
                      "data": "请填发件人"
                    })
                  ]
                })
              }))),
              (this.__k14 || (this.__k14 = new Icon({
                "color": new Color({
                  "value": 0xFFBBBBBB
                }),
                "icon": Icons.chevron_left,
                "size": 16
              })))
            ]
          }),
          (this.__k11 || (this.__k11 = new SizedBox({
            "height": 10
          }))),
          new Row({
            "children": [
              new _AddrBadge({
                "data": this.to
              }),
              (this.__k12 || (this.__k12 = new SizedBox({
                "width": 8
              }))),
              new Expanded({
                "child": new Container({
                  "padding": (this.__k15 || (this.__k15 = EdgeInsets.symmetric({
                    "horizontal": 10,
                    "vertical": 9
                  }))),
                  "decoration": new BoxDecoration({
                    "border": Border.all({
                      "color": (this.__k16 || (this.__k16 = new Color({
                        "value": 0xFFEFEFEF
                      }))),
                      "width": 0.8
                    }),
                    "borderRadius": BorderRadius.circular({
                      "radius": 10
                    })
                  }),
                  "child": new Row({
                    "children": [
                      (this.__k17 || (this.__k17 = new Text({
                        "data": "送到哪里？",
                        "style": new TextStyle({
                          "fontSize": 13,
                          "color": new Color({
                            "value": 0xFFBBBBBB
                          })
                        })
                      }))),
                      (this.__k7 || (this.__k7 = new Spacer({}))),
                      new _CarPill({
                        "data": this.items[2]
                      })
                    ]
                  })
                })
              })
            ]
          }),
          (this.__k18 || (this.__k18 = new SizedBox({
            "height": 12
          }))),
          new Row({
            "crossAxisAlignment": CrossAxisAlignment.end,
            "children": [
              Text.rich({
                "style": (this.__k20 || (this.__k20 = new TextStyle({
                  "color": new Color({
                    "value": 0xFFFF3B2F
                  }),
                  "fontSize": 22,
                  "fontWeight": FontWeight.w700
                }))),
                "textSpan": (this.__k19 || (this.__k19 = new TextSpan({
                  "children": [
                    new TextSpan({
                      "text": "¥",
                      "style": new TextStyle({
                        "fontSize": 11
                      })
                    }),
                    new TextSpan({
                      "text": "4"
                    }),
                    new TextSpan({
                      "text": "起",
                      "style": new TextStyle({
                        "fontSize": 11
                      })
                    })
                  ]
                })))
              }),
              (this.__k21 || (this.__k21 = new SizedBox({
                "width": 6
              }))),
              (this.__k22 || (this.__k22 = new Padding({
                "child": new Text({
                  "style": new TextStyle({
                    "fontSize": 9,
                    "color": new Color({
                      "value": 0xFF999999
                    })
                  }),
                  "data": "券后已减4元"
                }),
                "padding": EdgeInsets.only({
                  "bottom": 3
                })
              }))),
              (this.__k7 || (this.__k7 = new Spacer({}))),
              new Container({
                "padding": (this.__k23 || (this.__k23 = EdgeInsets.symmetric({
                  "horizontal": 24,
                  "vertical": 9
                }))),
                "decoration": new BoxDecoration({
                  "color": MpColors.yellow,
                  "borderRadius": BorderRadius.circular({
                    "radius": 19
                  })
                }),
                "child": (this.__k24 || (this.__k24 = new Text({
                  "data": "去下单",
                  "style": new TextStyle({
                    "fontSize": 13.5,
                    "fontWeight": FontWeight.w700,
                    "color": new Color({
                      "value": 0xFF3A2D00
                    })
                  })
                })))
              })
            ]
          }),
          (this.__k25 || (this.__k25 = new SizedBox({
            "height": 8
          }))),
          (this.__k26 || (this.__k26 = new Text({
            "data": "🎧 隐藏真实手机号码，保护您的隐私",
            "style": new TextStyle({
              "fontSize": 9.5,
              "color": new Color({
                "value": 0xFF999999
              })
            })
          })))
        ]
      })
    });
  }
}

// 组件 _AddrBadge
export class _AddrBadge extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.data = (args && args.data !== undefined) ? args.data : new Map();
  }
  build(context) {
    const color = __nn(__idx(this.data, "color"));
    const badgeColor = new Color({value: color});
    const text = "" + __nn(__idx(this.data, "text"));
    return new Container({
      "width": 20,
      "height": 20,
      "alignment": Alignment.center,
      "decoration": new BoxDecoration({
        "color": badgeColor,
        "borderRadius": BorderRadius.circular({
          "radius": 5
        })
      }),
      "child": new Text({
        "style": (this.__k0 || (this.__k0 = new TextStyle({
          "color": Colors.white,
          "fontSize": 10.5,
          "fontWeight": FontWeight.w700
        }))),
        "data": text
      })
    });
  }
}

// 组件 _CarPill
export class _CarPill extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.data = (args && args.data !== undefined) ? args.data : new Map();
  }
  build(context) {
    const active = (__idx(this.data, "active") === true);
    const text = "" + __nn(__idx(this.data, "text"));
    return new Container({
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.symmetric({
        "horizontal": 8,
        "vertical": 2
      }))),
      "decoration": new BoxDecoration({
        "color": active ? (this.__k1 || (this.__k1 = new Color({
          "value": 0xFFFFF6D6
        }))) : (this.__k2 || (this.__k2 = new Color({
          "value": 0xFFFFFFFF
        }))),
        "borderRadius": BorderRadius.circular({
          "radius": 10
        }),
        "border": Border.all({
          "color": (this.__k3 || (this.__k3 = new Color({
            "value": 0xFFE8E8E8
          }))),
          "width": 0.6
        })
      }),
      "child": new Text({
        "style": (this.__k4 || (this.__k4 = new TextStyle({
          "color": new Color({
            "value": 0xFF666666
          }),
          "fontSize": 9.5
        }))),
        "data": text
      })
    });
  }
}

// 组件 _PinkCoupon
export class _PinkCoupon extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return new Container({
      "margin": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 12,
        "right": 12,
        "top": 10
      }))),
      "padding": (this.__k1 || (this.__k1 = EdgeInsets.symmetric({
        "horizontal": 12,
        "vertical": 10
      }))),
      "decoration": (this.__k2 || (this.__k2 = new BoxDecoration({
        "borderRadius": BorderRadius.vertical({
          "top": Radius.circular({
            "radius": 12
          })
        }),
        "gradient": new LinearGradient({
          "colors": [
            new Color({
              "value": 0xFFFF6C8E
            }),
            new Color({
              "value": 0xFFFF9A5A
            })
          ]
        })
      }))),
      "child": new Row({
        "children": [
          (this.__k3 || (this.__k3 = new Text({
            "data": "🎁",
            "style": new TextStyle({
              "fontSize": 14
            })
          }))),
          (this.__k4 || (this.__k4 = new SizedBox({
            "width": 6
          }))),
          (this.__k5 || (this.__k5 = new Expanded({
            "child": new Text({
              "style": new TextStyle({
                "fontSize": 13,
                "fontWeight": FontWeight.w600,
                "color": Colors.white
              }),
              "data": "限时领新人福利"
            })
          }))),
          new Container({
            "padding": (this.__k6 || (this.__k6 = EdgeInsets.symmetric({
              "horizontal": 12,
              "vertical": 4
            }))),
            "decoration": new BoxDecoration({
              "color": Colors.white,
              "borderRadius": BorderRadius.circular({
                "radius": 13
              })
            }),
            "child": (this.__k7 || (this.__k7 = new Text({
              "data": "领18元券",
              "style": new TextStyle({
                "fontSize": 11,
                "fontWeight": FontWeight.w700,
                "color": new Color({
                  "value": 0xFFFF5A7A
                })
              })
            })))
          })
        ]
      })
    });
  }
}

