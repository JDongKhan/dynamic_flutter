// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/pages/tuangou_page.dart 自动生成
// 重新生成：dart run build_runner build

import { TuangouVm } from '../viewmodels/tuangou_vm.js';
import { MpColors } from '../widgets/mp_ui.js';
import { AppNavigator } from '../base/app_navigator.js';
import { MpChipRow } from '../widgets/mp_ui.js';
import { MpThumb } from '../widgets/mp_ui.js';
import { MpSection } from '../widgets/mp_ui.js';
import { Alignment, BorderRadius, BoxDecoration, BoxFit, ClipRRect, Color, Colors, Column, Container, CrossAxisAlignment, EdgeInsets, Expanded, FontWeight, Icon, IconButton, Icons, Image, LinearGradient, ListView, MainAxisSize, Padding, Positioned, Radius, Row, SafeArea, Scaffold, SizedBox, Spacer, Stack, StatelessWidget, Text, TextDecoration, TextOverflow, TextSpan, TextStyle, double } from '../../flutter.js';
import { ChangeNotifierProvider } from '../../packages/provider.js';

// 组件 TuangouPage
export class TuangouPage extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return new ChangeNotifierProvider({
      "create": (_) => { return new TuangouVm(); },
      "child": (this.__k0 || (this.__k0 = new _TuangouView({}))),
      "typeArguments": {"T": "TuangouVm"}
    });
  }
}

// 组件 _TuangouView
export class _TuangouView extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    const vm = context.watch({ typeArguments: {"T": "TuangouVm"} });
    return new Scaffold({
      "backgroundColor": MpColors.bg,
      "body": new Column({
        "children": [
          (this.__k0 || (this.__k0 = new _TgHeader({}))),
          new Expanded({
            "child": new ListView({
              "padding": (this.__k1 || (this.__k1 = EdgeInsets.only({
                "bottom": 10
              }))),
              "children": [
                new _SpecialSection({
                  "items": vm.specials
                }),
                new _CatSection({
                  "items": vm.cats
                }),
                new MpChipRow({
                  "labels": vm.chips
                }),
                ...(() => { var out = []; for (let i = 0; (i < vm.deals.length); (i++)) { out.push.apply(out, [new _DealCard({
                        "data": vm.deals[i]
                      })]); } return out; })(),
                (this.__k2 || (this.__k2 = new SizedBox({
                  "height": 8
                })))
              ]
            })
          })
        ]
      })
    });
  }
}

// 组件 _DealCard
export class _DealCard extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.data = (args && args.data !== undefined) ? args.data : new Map();
  }
  build(context) {
    const image = "" + __nn(__idx(this.data, "image"));
    const title = "" + __nn(__idx(this.data, "title"));
    const sub = "" + __nn(__idx(this.data, "sub"));
    const rating = "" + __nn(__idx(this.data, "rating"));
    const shop = "" + __nn(__idx(this.data, "shop"));
    const distance = "" + __nn(__idx(this.data, "distance"));
    const price = "" + __nn(__idx(this.data, "price"));
    const discount = "" + __nn(__idx(this.data, "discount"));
    const oldPrice = "" + __nn(__idx(this.data, "oldPrice"));
    return new Container({
      "margin": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 8,
        "right": 8,
        "top": 8
      }))),
      "padding": (this.__k1 || (this.__k1 = EdgeInsets.all({
        "value": 10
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
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          new Stack({
            "children": [
              new MpThumb({
                "image": image,
                "width": 100,
                "height": 100,
                "radius": 9
              }),
              new Positioned({
                "left": 0,
                "bottom": 0,
                "child": new Container({
                  "padding": (this.__k3 || (this.__k3 = EdgeInsets.symmetric({
                    "horizontal": 4,
                    "vertical": 1
                  }))),
                  "decoration": (this.__k4 || (this.__k4 = new BoxDecoration({
                    "borderRadius": BorderRadius.only({
                      "topRight": Radius.circular({
                        "radius": 5
                      })
                    }),
                    "color": new Color({
                      "value": 0xCCFF6B00
                    })
                  }))),
                  "child": (this.__k5 || (this.__k5 = new Text({
                    "data": "特价团",
                    "style": new TextStyle({
                      "fontSize": 8,
                      "color": Colors.white
                    })
                  })))
                })
              })
            ]
          }),
          (this.__k6 || (this.__k6 = new SizedBox({
            "width": 10
          }))),
          new Expanded({
            "child": new Column({
              "crossAxisAlignment": CrossAxisAlignment.start,
              "children": [
                new Text({
                  "maxLines": 2,
                  "overflow": TextOverflow.ellipsis,
                  "style": (this.__k7 || (this.__k7 = new TextStyle({
                    "fontSize": 13.5,
                    "fontWeight": FontWeight.w600,
                    "height": 1.3
                  }))),
                  "data": title
                }),
                (this.__k8 || (this.__k8 = new SizedBox({
                  "height": 4
                }))),
                new Text({
                  "maxLines": 1,
                  "overflow": TextOverflow.ellipsis,
                  "style": (this.__k9 || (this.__k9 = new TextStyle({
                    "color": new Color({
                      "value": 0xFF777777
                    }),
                    "fontSize": 10
                  }))),
                  "data": sub
                }),
                (this.__k10 || (this.__k10 = new SizedBox({
                  "height": 5
                }))),
                new Row({
                  "children": [
                    new Text({
                      "style": (this.__k11 || (this.__k11 = new TextStyle({
                        "color": new Color({
                          "value": 0xFFFF6B00
                        }),
                        "fontSize": 9.5,
                        "fontWeight": FontWeight.w600
                      }))),
                      "data": rating
                    }),
                    (this.__k12 || (this.__k12 = new SizedBox({
                      "width": 6
                    }))),
                    new Expanded({
                      "child": new Text({
                        "maxLines": 1,
                        "overflow": TextOverflow.ellipsis,
                        "style": (this.__k13 || (this.__k13 = new TextStyle({
                          "color": new Color({
                            "value": 0xFF999999
                          }),
                          "fontSize": 9.5
                        }))),
                        "data": shop
                      })
                    }),
                    new Text({
                      "style": (this.__k13 || (this.__k13 = new TextStyle({
                        "color": new Color({
                          "value": 0xFF999999
                        }),
                        "fontSize": 9.5
                      }))),
                      "data": distance
                    })
                  ]
                }),
                (this.__k10 || (this.__k10 = new SizedBox({
                  "height": 5
                }))),
                new Row({
                  "crossAxisAlignment": CrossAxisAlignment.end,
                  "children": [
                    Text.rich({
                      "style": (this.__k15 || (this.__k15 = new TextStyle({
                        "color": new Color({
                          "value": 0xFFFF3B2F
                        }),
                        "fontSize": 18,
                        "fontWeight": FontWeight.w700
                      }))),
                      "textSpan": new TextSpan({
                        "children": [
                          (this.__k14 || (this.__k14 = new TextSpan({
                            "style": new TextStyle({
                              "fontSize": 10
                            }),
                            "text": "¥"
                          }))),
                          new TextSpan({
                            "text": price
                          })
                        ]
                      })
                    }),
                    (this.__k12 || (this.__k12 = new SizedBox({
                      "width": 6
                    }))),
                    new Text({
                      "style": (this.__k16 || (this.__k16 = new TextStyle({
                        "color": new Color({
                          "value": 0xFFB08200
                        }),
                        "fontSize": 9
                      }))),
                      "data": discount
                    }),
                    (this.__k17 || (this.__k17 = new SizedBox({
                      "width": 5
                    }))),
                    new Text({
                      "style": (this.__k18 || (this.__k18 = new TextStyle({
                        "color": new Color({
                          "value": 0xFFA6A6A6
                        }),
                        "decoration": TextDecoration.lineThrough,
                        "fontSize": 9.5
                      }))),
                      "data": oldPrice
                    }),
                    (this.__k19 || (this.__k19 = new Spacer({}))),
                    new Container({
                      "padding": (this.__k20 || (this.__k20 = EdgeInsets.symmetric({
                        "horizontal": 12,
                        "vertical": 5
                      }))),
                      "decoration": new BoxDecoration({
                        "gradient": (this.__k21 || (this.__k21 = new LinearGradient({
                          "colors": [
                            new Color({
                              "value": 0xFFFF8A00
                            }),
                            new Color({
                              "value": 0xFFFF6B00
                            })
                          ]
                        }))),
                        "borderRadius": BorderRadius.circular({
                          "radius": 14
                        })
                      }),
                      "child": (this.__k22 || (this.__k22 = new Text({
                        "data": "抢",
                        "style": new TextStyle({
                          "fontSize": 12,
                          "fontWeight": FontWeight.w700,
                          "color": Colors.white
                        })
                      })))
                    })
                  ]
                })
              ]
            })
          })
        ]
      })
    });
  }
}

// 组件 _CatSection
export class _CatSection extends StatelessWidget {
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
      const cell247 = this.items[i];
      out.add(new Expanded({
        "child": new _TgCat({
          "data": cell247
        })
      }));
    }
    return out;
  }
  build(context) {
    return new MpSection({
      "margin": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 8,
        "right": 8,
        "top": 8
      }))),
      "padding": (this.__k1 || (this.__k1 = EdgeInsets.symmetric({
        "horizontal": 6,
        "vertical": 12
      }))),
      "child": new Row({
        "children": this._cells()
      })
    });
  }
}

// 组件 _TgCat
export class _TgCat extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.data = (args && args.data !== undefined) ? args.data : new Map();
  }
  build(context) {
    const c1 = new Color({value: __nn(__idx(this.data, "c1"))});
    const c2 = new Color({value: __nn(__idx(this.data, "c2"))});
    const emoji = "" + __nn(__idx(this.data, "emoji"));
    const label = "" + __nn(__idx(this.data, "label"));
    return new Column({
      "children": [
        new Container({
          "width": 38,
          "height": 38,
          "decoration": new BoxDecoration({
            "gradient": new LinearGradient({
              "begin": Alignment.topLeft,
              "end": Alignment.bottomRight,
              "colors": [
                c1,
                c2
              ]
            }),
            "borderRadius": BorderRadius.circular({
              "radius": 12
            })
          }),
          "alignment": Alignment.center,
          "child": new Text({
            "style": (this.__k0 || (this.__k0 = new TextStyle({
              "fontSize": 20
            }))),
            "data": emoji
          })
        }),
        (this.__k1 || (this.__k1 = new SizedBox({
          "height": 4
        }))),
        new Text({
          "maxLines": 1,
          "style": (this.__k2 || (this.__k2 = new TextStyle({
            "color": new Color({
              "value": 0xFF444444
            }),
            "fontSize": 9
          }))),
          "data": label
        })
      ]
    });
  }
}

// 组件 _SpecialSection
export class _SpecialSection extends StatelessWidget {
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
      const cell147 = this.items[i];
      out.add(new Expanded({
        "child": new _SpecialItem({
          "data": cell147
        })
      }));
    }
    return out;
  }
  build(context) {
    return new MpSection({
      "margin": (this.__k1 || (this.__k1 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 8,
        "right": 8,
        "top": 8
      }))),
      "child": new Column({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          (this.__k2 || (this.__k2 = new Row({
            "children": [
              new Text({
                "style": new TextStyle({
                  "fontSize": 15,
                  "fontWeight": FontWeight.w700
                }),
                "data": "特价团"
              }),
              new SizedBox({
                "width": 5
              }),
              new Text({
                "style": new TextStyle({
                  "fontSize": 9.5,
                  "color": new Color({
                    "value": 0xFFFF6B00
                  })
                }),
                "data": "天天有低价"
              }),
              new Spacer({}),
              new Text({
                "style": new TextStyle({
                  "fontSize": 9.5,
                  "color": new Color({
                    "value": 0xFF999999
                  })
                }),
                "data": "查看更多"
              }),
              new Icon({
                "size": 13,
                "color": new Color({
                  "value": 0xFF999999
                }),
                "icon": Icons.chevron_right
              })
            ]
          }))),
          (this.__k3 || (this.__k3 = new SizedBox({
            "height": 10
          }))),
          new Row({
            "crossAxisAlignment": CrossAxisAlignment.start,
            "children": this._cells()
          })
        ]
      })
    });
  }
}

// 组件 _SpecialItem
export class _SpecialItem extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.data = (args && args.data !== undefined) ? args.data : new Map();
  }
  build(context) {
    const corner = __nn(__idx(this.data, "corner"));
    const cornerText = ((__nn(corner) == null) ? null : "" + corner);
    const image = "" + __nn(__idx(this.data, "image"));
    const shop = "" + __nn(__idx(this.data, "shop"));
    const desc = "" + __nn(__idx(this.data, "desc"));
    const price = "" + __nn(__idx(this.data, "price"));
    const tag = "" + __nn(__idx(this.data, "tag"));
    return new Column({
      "crossAxisAlignment": CrossAxisAlignment.start,
      "children": [
        new Stack({
          "children": [
            new ClipRRect({
              "borderRadius": BorderRadius.circular({
                "radius": 8
              }),
              "child": Image.asset({
                "width": double.infinity,
                "height": 64,
                "fit": BoxFit.cover,
                "name": image
              })
            }),
            ...((__nn(cornerText) != null) ? [new Positioned({
                "left": 0,
                "right": 0,
                "bottom": 0,
                "child": new Container({
                  "color": (this.__k0 || (this.__k0 = new Color({
                    "value": 0xCCFF6B00
                  }))),
                  "alignment": Alignment.center,
                  "padding": (this.__k1 || (this.__k1 = EdgeInsets.symmetric({
                    "vertical": 1
                  }))),
                  "child": new Text({
                    "style": (this.__k2 || (this.__k2 = new TextStyle({
                      "color": Colors.white,
                      "fontSize": 7.5
                    }))),
                    "data": cornerText
                  })
                })
              })] : [])
          ]
        }),
        (this.__k3 || (this.__k3 = new SizedBox({
          "height": 4
        }))),
        new Text({
          "maxLines": 1,
          "overflow": TextOverflow.ellipsis,
          "style": (this.__k4 || (this.__k4 = new TextStyle({
            "fontSize": 11,
            "fontWeight": FontWeight.w600
          }))),
          "data": shop
        }),
        new Text({
          "maxLines": 1,
          "overflow": TextOverflow.ellipsis,
          "style": (this.__k5 || (this.__k5 = new TextStyle({
            "color": new Color({
              "value": 0xFF777777
            }),
            "fontSize": 9.5
          }))),
          "data": desc
        }),
        (this.__k6 || (this.__k6 = new SizedBox({
          "height": 2
        }))),
        Text.rich({
          "style": (this.__k8 || (this.__k8 = new TextStyle({
            "color": new Color({
              "value": 0xFFFF3B2F
            }),
            "fontSize": 14,
            "fontWeight": FontWeight.w700
          }))),
          "textSpan": new TextSpan({
            "children": [
              (this.__k7 || (this.__k7 = new TextSpan({
                "style": new TextStyle({
                  "fontSize": 8.5
                }),
                "text": "¥"
              }))),
              new TextSpan({
                "text": price
              })
            ]
          })
        }),
        (this.__k6 || (this.__k6 = new SizedBox({
          "height": 2
        }))),
        new Container({
          "padding": (this.__k9 || (this.__k9 = EdgeInsets.symmetric({
            "horizontal": 4,
            "vertical": 1
          }))),
          "decoration": new BoxDecoration({
            "color": (this.__k10 || (this.__k10 = new Color({
              "value": 0xFFFFF6D9
            }))),
            "borderRadius": BorderRadius.circular({
              "radius": 3
            })
          }),
          "child": new Text({
            "style": (this.__k11 || (this.__k11 = new TextStyle({
              "color": new Color({
                "value": 0xFFB08200
              }),
              "fontSize": 8.5
            }))),
            "data": tag
          })
        })
      ]
    });
  }
}

// 组件 _TgHeader
export class _TgHeader extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return new Container({
      "decoration": (this.__k0 || (this.__k0 = new BoxDecoration({
        "gradient": new LinearGradient({
          "begin": Alignment.topCenter,
          "end": Alignment.bottomCenter,
          "colors": [
            new Color({
              "value": 0xFFFFF0F4
            }),
            new Color({
              "value": 0xFFFFF7F9
            }),
            new Color({
              "value": 0xFFF5F5F5
            })
          ],
          "stops": [
            0.0,
            0.65,
            1.0
          ]
        })
      }))),
      "child": new SafeArea({
        "bottom": false,
        "child": new Column({
          "children": [
            new Padding({
              "padding": (this.__k1 || (this.__k1 = EdgeInsets.fromLTRB({
                "bottom": 0,
                "left": 8,
                "right": 14,
                "top": 4
              }))),
              "child": new Row({
                "children": [
                  new IconButton({
                    "onPressed": () => AppNavigator.back(),
                    "icon": (this.__k2 || (this.__k2 = new Icon({
                      "color": new Color({
                        "value": 0xFF111111
                      }),
                      "icon": Icons.chevron_left_rounded,
                      "size": 28
                    })))
                  }),
                  (this.__k3 || (this.__k3 = new Text({
                    "data": "团购",
                    "style": new TextStyle({
                      "fontSize": 19,
                      "fontWeight": FontWeight.w700
                    })
                  }))),
                  (this.__k4 || (this.__k4 = new SizedBox({
                    "width": 6
                  }))),
                  new Container({
                    "padding": (this.__k5 || (this.__k5 = EdgeInsets.symmetric({
                      "horizontal": 6,
                      "vertical": 2
                    }))),
                    "decoration": new BoxDecoration({
                      "color": (this.__k6 || (this.__k6 = new Color({
                        "value": 0xFFFFE3E9
                      }))),
                      "borderRadius": BorderRadius.circular({
                        "radius": 9
                      })
                    }),
                    "child": (this.__k7 || (this.__k7 = new Text({
                      "data": "吃喝玩乐 全站低价",
                      "style": new TextStyle({
                        "fontSize": 9.5,
                        "color": new Color({
                          "value": 0xFFE23E5C
                        })
                      })
                    })))
                  }),
                  (this.__k8 || (this.__k8 = new Spacer({}))),
                  (this.__k9 || (this.__k9 = new Text({
                    "data": "跃新园小区",
                    "style": new TextStyle({
                      "fontSize": 11,
                      "color": new Color({
                        "value": 0xFF555555
                      })
                    })
                  }))),
                  (this.__k10 || (this.__k10 = new Icon({
                    "color": new Color({
                      "value": 0xFF777777
                    }),
                    "icon": Icons.chevron_right,
                    "size": 14
                  })))
                ]
              })
            }),
            new Padding({
              "padding": (this.__k11 || (this.__k11 = EdgeInsets.fromLTRB({
                "bottom": 12,
                "left": 12,
                "right": 12,
                "top": 4
              }))),
              "child": new Row({
                "children": [
                  new Expanded({
                    "child": new Container({
                      "height": 38,
                      "padding": (this.__k12 || (this.__k12 = EdgeInsets.symmetric({
                        "horizontal": 12
                      }))),
                      "decoration": new BoxDecoration({
                        "color": (this.__k13 || (this.__k13 = new Color({
                          "value": 0xFFFFFFFF
                        }))),
                        "borderRadius": BorderRadius.circular({
                          "radius": 19
                        })
                      }),
                      "child": (this.__k14 || (this.__k14 = new Row({
                        "children": [
                          new Text({
                            "style": new TextStyle({
                              "fontSize": 13
                            }),
                            "data": "🔍"
                          }),
                          new SizedBox({
                            "width": 6
                          }),
                          new Text({
                            "style": new TextStyle({
                              "fontSize": 13,
                              "color": new Color({
                                "value": 0xFF9A9A9A
                              })
                            }),
                            "data": "自助餐"
                          })
                        ]
                      })))
                    })
                  }),
                  (this.__k15 || (this.__k15 = new SizedBox({
                    "width": 8
                  }))),
                  new Container({
                    "height": 34,
                    "padding": (this.__k16 || (this.__k16 = EdgeInsets.symmetric({
                      "horizontal": 15
                    }))),
                    "decoration": new BoxDecoration({
                      "color": MpColors.yellow,
                      "borderRadius": BorderRadius.circular({
                        "radius": 17
                      })
                    }),
                    "alignment": Alignment.center,
                    "child": (this.__k17 || (this.__k17 = new Text({
                      "data": "搜索",
                      "style": new TextStyle({
                        "fontSize": 13,
                        "fontWeight": FontWeight.w700,
                        "color": new Color({
                          "value": 0xFF3D2F00
                        })
                      })
                    })))
                  }),
                  (this.__k18 || (this.__k18 = new SizedBox({
                    "width": 10
                  }))),
                  (this.__k19 || (this.__k19 = new Column({
                    "children": [
                      new Text({
                        "style": new TextStyle({
                          "fontSize": 15
                        }),
                        "data": "📋"
                      }),
                      new Text({
                        "style": new TextStyle({
                          "fontSize": 9,
                          "color": new Color({
                            "value": 0xFF555555
                          })
                        }),
                        "data": "订单"
                      })
                    ],
                    "mainAxisSize": MainAxisSize.min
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

