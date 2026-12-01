// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/pages/leisure_page.dart 自动生成
// 重新生成：dart run build_runner build

import { LeisureVm } from '../viewmodels/leisure_vm.js';
import { MpColors } from '../widgets/mp_ui.js';
import { MassageStore } from '../viewmodels/massage_vm.js';
import { AppNavigator } from '../base/app_navigator.js';
import { MpSubNav } from '../widgets/mp_ui.js';
import { MpThumb } from '../widgets/mp_ui.js';
import { Alignment, Axis, Border, BorderRadius, BoxDecoration, BoxFit, BoxShape, ClipRRect, Color, Colors, Column, Container, CrossAxisAlignment, EdgeInsets, Expanded, Flexible, FontWeight, GestureDetector, HitTestBehavior, Icon, IconButton, Icons, Image, LinearGradient, ListView, MainAxisAlignment, Padding, Positioned, Radius, Row, SafeArea, Scaffold, SingleChildScrollView, SizedBox, Spacer, Stack, StatelessWidget, Text, TextDecoration, TextOverflow, TextSpan, TextStyle, double } from '../../flutter.js';
import { ChangeNotifierProvider } from '../../packages/provider.js';

// 组件 LeisurePage
export class LeisurePage extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return new ChangeNotifierProvider({
      "create": (_) => { return new LeisureVm(); },
      "child": (this.__k0 || (this.__k0 = new _LeisureView({}))),
      "typeArguments": {"T": "LeisureVm"}
    });
  }
}

// 组件 _LeisureView
export class _LeisureView extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    const vm = context.watch({ typeArguments: {"T": "LeisureVm"} });
    return new Scaffold({
      "backgroundColor": MpColors.bg,
      "body": new Stack({
        "children": [
          new Column({
            "children": [
              new _LeisureHeader({
                "data": vm.header
              }),
              new Expanded({
                "child": new ListView({
                  "padding": EdgeInsets.zero,
                  "children": [
                    new _LeisureSheet({
                      "cats": vm.cats,
                      "filters": vm.filters,
                      "sorts": vm.sorts,
                      "stores": vm.stores
                    }),
                    (this.__k0 || (this.__k0 = new SizedBox({
                      "height": 10
                    })))
                  ]
                })
              }),
              new MpSubNav({
                "items": vm.navItems,
                "active": vm.navActive,
                "targets": [
                  "/leisure",
                  "/coupon",
                  "/tuangou",
                  "/leisure/nearby?cat=nearby",
                  "/orders"
                ]
              })
            ]
          }),
          (this.__k1 || (this.__k1 = new Positioned({
            "bottom": 96,
            "child": new _FloatRank({}),
            "right": 12
          })))
        ]
      })
    });
  }
}

// 组件 _FloatRank
export class _FloatRank extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return new Container({
      "width": 58,
      "height": 58,
      "decoration": new BoxDecoration({
        "gradient": (this.__k0 || (this.__k0 = new LinearGradient({
          "begin": Alignment.topLeft,
          "colors": [
            new Color({
              "value": 0xFF213B63
            }),
            new Color({
              "value": 0xFF101E36
            })
          ],
          "end": Alignment.bottomRight
        }))),
        "shape": BoxShape.circle,
        "border": Border.all({
          "color": (this.__k1 || (this.__k1 = new Color({
            "value": 0x40FFFFFF
          }))),
          "width": 1.5
        })
      }),
      "child": (this.__k2 || (this.__k2 = new Column({
        "children": [
          new Text({
            "style": new TextStyle({
              "fontSize": 16
            }),
            "data": "🏆"
          }),
          new Text({
            "style": new TextStyle({
              "fontSize": 8,
              "color": Colors.white
            }),
            "data": "密室主题榜"
          })
        ],
        "mainAxisAlignment": MainAxisAlignment.center
      })))
    });
  }
}

// 组件 _LeisureSheet
export class _LeisureSheet extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.cats = (args && args.cats !== undefined) ? args.cats : [];
    this.filters = (args && args.filters !== undefined) ? args.filters : [];
    this.sorts = (args && args.sorts !== undefined) ? args.sorts : [];
    this.stores = (args && args.stores !== undefined) ? args.stores : [];
  }
  _chips() {
    const out = [];
    for (let i = 0; (i < this.filters.length); (i++)) {
      const cell157 = this.filters[i];
      out.add(new _FilterChip({
        "data": cell157
      }));
    }
    return out;
  }
  _sortItems() {
    const out = [];
    for (let i = 0; (i < this.sorts.length); (i++)) {
      if ((i > 0)) {
        out.add((this.__k0 || (this.__k0 = new SizedBox({
          "width": 14
        }))));
      }
      const cell166 = this.sorts[i];
      out.add(new _SortText({
        "data": cell166
      }));
    }
    return out;
  }
  _sections() {
    const out = [];
    out.add(new _CatGrid({
      "items": this.cats
    }));
    out.add(new Row({
      "mainAxisAlignment": MainAxisAlignment.center,
      "children": [
        new Container({
          "width": 14,
          "height": 3,
          "decoration": new BoxDecoration({
            "color": (this.__k1 || (this.__k1 = new Color({
              "value": 0xFFFF6B2C
            }))),
            "borderRadius": BorderRadius.circular({
              "radius": 2
            })
          })
        }),
        (this.__k2 || (this.__k2 = new SizedBox({
          "width": 4
        }))),
        new Container({
          "width": 14,
          "height": 3,
          "decoration": new BoxDecoration({
            "color": (this.__k3 || (this.__k3 = new Color({
              "value": 0xFFEDEDED
            }))),
            "borderRadius": BorderRadius.circular({
              "radius": 2
            })
          })
        })
      ]
    }));
    out.add((this.__k4 || (this.__k4 = new SizedBox({
      "height": 8
    }))));
    out.add(new SingleChildScrollView({
      "scrollDirection": Axis.horizontal,
      "padding": (this.__k5 || (this.__k5 = EdgeInsets.symmetric({
        "horizontal": 12
      }))),
      "child": new Row({
        "children": this._chips()
      })
    }));
    out.add((this.__k4 || (this.__k4 = new SizedBox({
      "height": 8
    }))));
    out.add(new SingleChildScrollView({
      "scrollDirection": Axis.horizontal,
      "padding": (this.__k5 || (this.__k5 = EdgeInsets.symmetric({
        "horizontal": 12
      }))),
      "child": new Row({
        "children": this._sortItems()
      })
    }));
    out.add((this.__k6 || (this.__k6 = new SizedBox({
      "height": 6
    }))));
    for (let i = 0; (i < this.stores.length); (i++)) {
      const cell203 = this.stores[i];
      out.add(new _StoreCard({
        "data": cell203
      }));
    }
    return out;
  }
  build(context) {
    return new Container({
      "decoration": (this.__k7 || (this.__k7 = new BoxDecoration({
        "borderRadius": BorderRadius.vertical({
          "top": Radius.circular({
            "radius": 14
          })
        }),
        "color": new Color({
          "value": 0xFFFFFFFF
        })
      }))),
      "padding": (this.__k8 || (this.__k8 = EdgeInsets.only({
        "top": 8
      }))),
      "child": new Column({
        "children": this._sections()
      })
    });
  }
}

// 组件 _StoreCard
export class _StoreCard extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.data = (args && args.data !== undefined) ? args.data : new Map();
  }
  _tags() {
    const out = [];
    const tags = __nn(__idx(this.data, "tags"));
    for (let i = 0; (i < tags.length); (i++)) {
      const tag = tags[i];
      out.add(new Container({
        "margin": (this.__k0 || (this.__k0 = EdgeInsets.only({
          "right": 4
        }))),
        "padding": (this.__k1 || (this.__k1 = EdgeInsets.symmetric({
          "horizontal": 4,
          "vertical": 1
        }))),
        "decoration": new BoxDecoration({
          "color": (this.__k2 || (this.__k2 = new Color({
            "value": 0xFFF5F5F5
          }))),
          "borderRadius": BorderRadius.circular({
            "radius": 3
          })
        }),
        "child": new Text({
          "style": (this.__k3 || (this.__k3 = new TextStyle({
            "color": new Color({
              "value": 0xFF777777
            }),
            "fontSize": 8.5
          }))),
          "data": tag
        })
      }));
    }
    return out;
  }
  _deals() {
    const out = [];
    const deals = __nn(__idx(this.data, "deals"));
    for (let i = 0; (i < deals.length); (i++)) {
      const cell334 = deals[i];
      out.add(new _DealLine({
        "data": cell334
      }));
    }
    return out;
  }
  _info() {
    const out = [];
    const name = "" + __nn(__idx(this.data, "name"));
    const distance = "" + __nn(__idx(this.data, "distance"));
    const rating = "" + __nn(__idx(this.data, "rating"));
    const sold = "" + __nn(__idx(this.data, "sold"));
    out.add(new Row({
      "children": [
        new Expanded({
          "child": new Text({
            "maxLines": 1,
            "overflow": TextOverflow.ellipsis,
            "style": (this.__k4 || (this.__k4 = new TextStyle({
              "fontSize": 14.5,
              "fontWeight": FontWeight.w700
            }))),
            "data": name
          })
        }),
        new Text({
          "style": (this.__k5 || (this.__k5 = new TextStyle({
            "color": new Color({
              "value": 0xFF999999
            }),
            "fontSize": 9
          }))),
          "data": distance
        })
      ]
    }));
    out.add((this.__k6 || (this.__k6 = new SizedBox({
      "height": 3
    }))));
    out.add(Text.rich({
      "style": (this.__k9 || (this.__k9 = new TextStyle({
        "fontSize": 9.5
      }))),
      "textSpan": new TextSpan({
        "children": [
          new TextSpan({
            "text": rating,
            "style": (this.__k7 || (this.__k7 = new TextStyle({
              "color": new Color({
                "value": 0xFFFF7A00
              }),
              "fontWeight": FontWeight.w600
            })))
          }),
          new TextSpan({
            "text": "  " + sold,
            "style": (this.__k8 || (this.__k8 = new TextStyle({
              "color": new Color({
                "value": 0xFF999999
              })
            })))
          })
        ]
      })
    }));
    out.add((this.__k10 || (this.__k10 = new SizedBox({
      "height": 5
    }))));
    out.add(new Row({
      "children": this._tags()
    }));
    const deals = this._deals();
    for (let i = 0; (i < deals.length); (i++)) {
      out.add(deals[i]);
    }
    return out;
  }
  build(context) {
    const image = "" + __nn(__idx(this.data, "image"));
    return new GestureDetector({
      "onTap": () => { return MassageStore.vm.openShop(0); },
      "behavior": HitTestBehavior.opaque,
      "child": new Container({
        "margin": (this.__k11 || (this.__k11 = EdgeInsets.fromLTRB({
          "bottom": 6,
          "left": 12,
          "right": 12,
          "top": 5
        }))),
        "padding": (this.__k12 || (this.__k12 = EdgeInsets.all({
          "value": 10
        }))),
        "decoration": new BoxDecoration({
          "color": (this.__k13 || (this.__k13 = new Color({
            "value": 0xFFFFFFFF
          }))),
          "borderRadius": BorderRadius.circular({
            "radius": 12
          }),
          "border": Border.all({
            "color": (this.__k14 || (this.__k14 = new Color({
              "value": 0xFFF0F0F0
            }))),
            "width": 0.6
          })
        }),
        "child": new Row({
          "crossAxisAlignment": CrossAxisAlignment.start,
          "children": [
            new MpThumb({
              "image": image,
              "width": 86,
              "height": 86,
              "radius": 9
            }),
            (this.__k15 || (this.__k15 = new SizedBox({
              "width": 10
            }))),
            new Expanded({
              "child": new Column({
                "crossAxisAlignment": CrossAxisAlignment.start,
                "children": this._info()
              })
            })
          ]
        })
      })
    });
  }
}

// 组件 _DealLine
export class _DealLine extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.data = (args && args.data !== undefined) ? args.data : new Map();
  }
  build(context) {
    const price = "" + __nn(__idx(this.data, "price"));
    const discount = "" + __nn(__idx(this.data, "discount"));
    const old = "" + __nn(__idx(this.data, "old"));
    const desc = "" + __nn(__idx(this.data, "desc"));
    return new Padding({
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.only({
        "top": 6
      }))),
      "child": new Row({
        "children": [
          new Container({
            "padding": (this.__k1 || (this.__k1 = EdgeInsets.symmetric({
              "horizontal": 3,
              "vertical": 1
            }))),
            "decoration": new BoxDecoration({
              "color": (this.__k2 || (this.__k2 = new Color({
                "value": 0xFFFF3B30
              }))),
              "borderRadius": BorderRadius.circular({
                "radius": 3
              })
            }),
            "child": (this.__k3 || (this.__k3 = new Text({
              "data": "神券+",
              "style": new TextStyle({
                "fontSize": 7.5,
                "color": Colors.white
              })
            })))
          }),
          (this.__k4 || (this.__k4 = new SizedBox({
            "width": 4
          }))),
          Text.rich({
            "style": (this.__k6 || (this.__k6 = new TextStyle({
              "color": new Color({
                "value": 0xFFFF3B2F
              }),
              "fontSize": 14,
              "fontWeight": FontWeight.w700
            }))),
            "textSpan": new TextSpan({
              "children": [
                (this.__k5 || (this.__k5 = new TextSpan({
                  "style": new TextStyle({
                    "fontSize": 9
                  }),
                  "text": "¥"
                }))),
                new TextSpan({
                  "text": price
                })
              ]
            })
          }),
          (this.__k4 || (this.__k4 = new SizedBox({
            "width": 4
          }))),
          new Text({
            "style": (this.__k7 || (this.__k7 = new TextStyle({
              "color": new Color({
                "value": 0xFFA6A6A6
              }),
              "decoration": TextDecoration.lineThrough,
              "fontSize": 9
            }))),
            "data": discount
          }),
          (this.__k8 || (this.__k8 = new SizedBox({
            "width": 3
          }))),
          new Text({
            "style": (this.__k7 || (this.__k7 = new TextStyle({
              "color": new Color({
                "value": 0xFFA6A6A6
              }),
              "decoration": TextDecoration.lineThrough,
              "fontSize": 9
            }))),
            "data": old
          }),
          (this.__k4 || (this.__k4 = new SizedBox({
            "width": 4
          }))),
          new Flexible({
            "child": new Container({
              "padding": (this.__k9 || (this.__k9 = EdgeInsets.symmetric({
                "horizontal": 4,
                "vertical": 1
              }))),
              "decoration": new BoxDecoration({
                "color": (this.__k10 || (this.__k10 = new Color({
                  "value": 0xFFFFF3E6
                }))),
                "borderRadius": BorderRadius.circular({
                  "radius": 3
                })
              }),
              "child": new Text({
                "maxLines": 1,
                "overflow": TextOverflow.ellipsis,
                "style": (this.__k11 || (this.__k11 = new TextStyle({
                  "color": new Color({
                    "value": 0xFFFF6B00
                  }),
                  "fontSize": 8.5
                }))),
                "data": desc
              })
            })
          })
        ]
      })
    });
  }
}

// 组件 _CatGrid
export class _CatGrid extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.items = (args && args.items !== undefined) ? args.items : [];
  }
  _rowCells(start) {
    const out = [];
    for (let i = start; (i < (start + 5)); (i++)) {
      const cell229 = this.items[i];
      out.add(new Expanded({
        "child": new _LCat({
          "data": cell229
        })
      }));
    }
    return out;
  }
  build(context) {
    return new Padding({
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
        "bottom": 4,
        "left": 4,
        "right": 4,
        "top": 8
      }))),
      "child": new Column({
        "children": [
          new Row({
            "children": this._rowCells(0)
          }),
          (this.__k1 || (this.__k1 = new SizedBox({
            "height": 12
          }))),
          new Row({
            "children": this._rowCells(5)
          })
        ]
      })
    });
  }
}

// 组件 _LCat
export class _LCat extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.data = (args && args.data !== undefined) ? args.data : new Map();
  }
  build(context) {
    const emoji = "" + __nn(__idx(this.data, "emoji"));
    const label = "" + __nn(__idx(this.data, "label"));
    return new GestureDetector({
      "onTap": () => { return this._onCatTap(label); },
      "behavior": HitTestBehavior.opaque,
      "child": new Column({
        "children": [
          new Text({
            "style": (this.__k0 || (this.__k0 = new TextStyle({
              "fontSize": 24
            }))),
            "data": emoji
          }),
          (this.__k1 || (this.__k1 = new SizedBox({
            "height": 3
          }))),
          new Text({
            "maxLines": 1,
            "style": (this.__k2 || (this.__k2 = new TextStyle({
              "color": new Color({
                "value": 0xFF333333
              }),
              "fontSize": 9.5
            }))),
            "data": label
          })
        ]
      })
    });
  }
  _onCatTap(label) {
    if ((label === "按摩足疗")) {
      MassageStore.vm.openShop(0);
      return;
    }
    AppNavigator.toast("该分类暂未接入，先看按摩足疗");
  }
}

// 组件 _SortText
export class _SortText extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.data = (args && args.data !== undefined) ? args.data : new Map();
  }
  build(context) {
    const text = "" + __nn(__idx(this.data, "text"));
    const colorRaw = __nn(__idx(this.data, "color"));
    const color = new Color({value: colorRaw});
    return new Text({
      "style": new TextStyle({
        "fontSize": 11.5,
        "color": color
      }),
      "data": text
    });
  }
}

// 组件 _FilterChip
export class _FilterChip extends StatelessWidget {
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
      "margin": (this.__k0 || (this.__k0 = EdgeInsets.only({
        "right": 8
      }))),
      "padding": (this.__k1 || (this.__k1 = EdgeInsets.symmetric({
        "horizontal": 10,
        "vertical": 4
      }))),
      "decoration": new BoxDecoration({
        "color": active ? (this.__k2 || (this.__k2 = new Color({
          "value": 0xFFFFF0EC
        }))) : (this.__k3 || (this.__k3 = new Color({
          "value": 0xFFF7F7F7
        }))),
        "borderRadius": BorderRadius.circular({
          "radius": 12
        })
      }),
      "child": new Text({
        "style": new TextStyle({
          "fontSize": 11.5,
          "color": active ? (this.__k4 || (this.__k4 = new Color({
            "value": 0xFFFF6B2C
          }))) : (this.__k5 || (this.__k5 = new Color({
            "value": 0xFF555555
          }))),
          "fontWeight": active ? FontWeight.w600 : FontWeight.w400
        }),
        "data": text
      })
    });
  }
}

// 组件 _LeisureHeader
export class _LeisureHeader extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.data = (args && args.data !== undefined) ? args.data : new Map();
  }
  build(context) {
    const title = "" + __nn(__idx(this.data, "title"));
    const location = "" + __nn(__idx(this.data, "location"));
    const hintIcon = "" + __nn(__idx(this.data, "hintIcon"));
    const hint = "" + __nn(__idx(this.data, "hint"));
    const search = "" + __nn(__idx(this.data, "search"));
    const image = "" + __nn(__idx(this.data, "image"));
    return new Container({
      "decoration": (this.__k0 || (this.__k0 = new BoxDecoration({
        "gradient": new LinearGradient({
          "begin": Alignment.topLeft,
          "end": Alignment.bottomRight,
          "colors": [
            new Color({
              "value": 0xFF132A52
            }),
            new Color({
              "value": 0xFF1B3F73
            }),
            new Color({
              "value": 0xFF2C5E9E
            })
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
                      "color": Colors.white,
                      "icon": Icons.chevron_left_rounded,
                      "size": 28
                    })))
                  }),
                  new Text({
                    "style": (this.__k3 || (this.__k3 = new TextStyle({
                      "color": Colors.white,
                      "fontSize": 18,
                      "fontWeight": FontWeight.w700
                    }))),
                    "data": title
                  }),
                  (this.__k4 || (this.__k4 = new SizedBox({
                    "width": 6
                  }))),
                  new Text({
                    "style": (this.__k5 || (this.__k5 = new TextStyle({
                      "color": new Color({
                        "value": 0xBFFFFFFF
                      }),
                      "fontSize": 10
                    }))),
                    "data": location
                  }),
                  (this.__k6 || (this.__k6 = new Spacer({}))),
                  (this.__k7 || (this.__k7 = new Icon({
                    "color": new Color({
                      "value": 0xBFFFFFFF
                    }),
                    "icon": Icons.more_horiz,
                    "size": 20
                  })))
                ]
              })
            }),
            new Padding({
              "padding": (this.__k8 || (this.__k8 = EdgeInsets.fromLTRB({
                "bottom": 0,
                "left": 12,
                "right": 12,
                "top": 4
              }))),
              "child": new Row({
                "children": [
                  new Expanded({
                    "child": new Container({
                      "height": 38,
                      "padding": (this.__k9 || (this.__k9 = EdgeInsets.symmetric({
                        "horizontal": 12
                      }))),
                      "decoration": new BoxDecoration({
                        "color": Colors.white,
                        "borderRadius": BorderRadius.circular({
                          "radius": 19
                        })
                      }),
                      "child": new Row({
                        "children": [
                          new Text({
                            "style": (this.__k10 || (this.__k10 = new TextStyle({
                              "fontSize": 13
                            }))),
                            "data": hintIcon
                          }),
                          (this.__k4 || (this.__k4 = new SizedBox({
                            "width": 6
                          }))),
                          new Text({
                            "style": (this.__k11 || (this.__k11 = new TextStyle({
                              "color": new Color({
                                "value": 0xFF666666
                              }),
                              "fontSize": 12.5
                            }))),
                            "data": hint
                          })
                        ]
                      })
                    })
                  }),
                  (this.__k12 || (this.__k12 = new SizedBox({
                    "width": 8
                  }))),
                  new Container({
                    "height": 34,
                    "padding": (this.__k13 || (this.__k13 = EdgeInsets.symmetric({
                      "horizontal": 16
                    }))),
                    "alignment": Alignment.center,
                    "decoration": new BoxDecoration({
                      "color": MpColors.yellow,
                      "borderRadius": BorderRadius.circular({
                        "radius": 17
                      })
                    }),
                    "child": new Text({
                      "style": (this.__k14 || (this.__k14 = new TextStyle({
                        "color": new Color({
                          "value": 0xFF3A2D00
                        }),
                        "fontSize": 13,
                        "fontWeight": FontWeight.w700
                      }))),
                      "data": search
                    })
                  })
                ]
              })
            }),
            new Padding({
              "padding": (this.__k15 || (this.__k15 = EdgeInsets.fromLTRB({
                "bottom": 0,
                "left": 12,
                "right": 12,
                "top": 10
              }))),
              "child": new ClipRRect({
                "borderRadius": (this.__k16 || (this.__k16 = BorderRadius.vertical({
                  "top": Radius.circular({
                    "radius": 12
                  })
                }))),
                "child": Image.asset({
                  "width": double.infinity,
                  "height": 94,
                  "fit": BoxFit.cover,
                  "name": image
                })
              })
            })
          ]
        })
      })
    });
  }
}

