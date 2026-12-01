// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/pages/market_page.dart 自动生成
// 重新生成：dart run build_runner build

import { MarketVm } from '../viewmodels/market_vm.js';
import { MpColors } from '../widgets/mp_ui.js';
import { FlashStore } from '../viewmodels/flash_store_vm.js';
import { AppNavigator } from '../base/app_navigator.js';
import { MpSubNav } from '../widgets/mp_ui.js';
import { MpThumb } from '../widgets/mp_ui.js';
import { MpSection } from '../widgets/mp_ui.js';
import { Align, Alignment, Border, BorderRadius, BoxDecoration, BoxFit, BoxShape, ClipRRect, Color, Colors, Column, Container, CrossAxisAlignment, DecoratedBox, EdgeInsets, Expanded, FontWeight, GestureDetector, HitTestBehavior, Icon, IconButton, Icons, Image, LinearGradient, ListView, Padding, Positioned, Radius, Row, SafeArea, Scaffold, SizedBox, Spacer, Stack, StatelessWidget, Text, TextOverflow, TextStyle, double } from '../../flutter.js';
import { ChangeNotifierProvider } from '../../packages/provider.js';

// 组件 MarketPage
export class MarketPage extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return new ChangeNotifierProvider({
      "create": (_) => { return new MarketVm(); },
      "child": (this.__k0 || (this.__k0 = new _MarketView({}))),
      "typeArguments": {"T": "MarketVm"}
    });
  }
}

// 组件 _MarketView
export class _MarketView extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    const vm = context.watch({ typeArguments: {"T": "MarketVm"} });
    return new Scaffold({
      "backgroundColor": MpColors.bg,
      "body": new Column({
        "children": [
          new _MarketHeader({
            "data": vm.header
          }),
          new Expanded({
            "child": new ListView({
              "padding": (this.__k0 || (this.__k0 = EdgeInsets.only({
                "bottom": 10
              }))),
              "children": [
                new _MemberCard({
                  "data": vm.member,
                  "tiles": vm.memberTiles
                }),
                new _MarketCats({
                  "items": vm.cats
                }),
                new _CherryBanner({
                  "data": vm.banner
                }),
                new _MarketCols({
                  "columns": vm.columns,
                  "coupon": vm.coupon
                }),
                (this.__k1 || (this.__k1 = new SizedBox({
                  "height": 8
                })))
              ]
            })
          }),
          new MpSubNav({
            "items": vm.navItems,
            "active": vm.navActive,
            "targets": [
              "/market",
              "/market/category?cat=category",
              "/market/guarantee?cat=guarantee",
              "/cart",
              "/mine"
            ]
          })
        ]
      })
    });
  }
}

// 组件 _MarketCols
export class _MarketCols extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.columns = (args && args.columns !== undefined) ? args.columns : [];
    this.coupon = (args && args.coupon !== undefined) ? args.coupon : new Map();
  }
  _cells() {
    const out = [];
    for (let i = 0; (i < this.columns.length); (i++)) {
      if ((i > 0)) {
        out.add((this.__k0 || (this.__k0 = new SizedBox({
          "width": 8
        }))));
      }
      const cell329 = this.columns[i];
      out.add(new Expanded({
        "child": new _MarketCol({
          "data": cell329
        })
      }));
    }
    out.add((this.__k0 || (this.__k0 = new SizedBox({
      "width": 8
    }))));
    out.add(new Expanded({
      "child": new _CouponCol({
        "data": this.coupon
      })
    }));
    return out;
  }
  build(context) {
    return new Padding({
      "padding": (this.__k1 || (this.__k1 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 8,
        "right": 8,
        "top": 8
      }))),
      "child": new Row({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": this._cells()
      })
    });
  }
}

// 组件 _CouponCol
export class _CouponCol extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.data = (args && args.data !== undefined) ? args.data : new Map();
  }
  build(context) {
    const title = "" + __nn(__idx(this.data, "title"));
    const sub = "" + __nn(__idx(this.data, "sub"));
    const emoji = "" + __nn(__idx(this.data, "emoji"));
    return new DecoratedBox({
      "decoration": new BoxDecoration({
        "gradient": (this.__k0 || (this.__k0 = new LinearGradient({
          "begin": Alignment.topLeft,
          "colors": [
            new Color({
              "value": 0xFFFFF5D6
            }),
            new Color({
              "value": 0xFFFFE9A8
            })
          ],
          "end": Alignment.bottomRight
        }))),
        "borderRadius": BorderRadius.all({
          "radius": Radius.circular({
            "radius": 12
          })
        })
      }),
      "child": new Padding({
        "padding": (this.__k1 || (this.__k1 = EdgeInsets.all({
          "value": 9
        }))),
        "child": new Column({
          "crossAxisAlignment": CrossAxisAlignment.start,
          "children": [
            new Text({
              "style": (this.__k2 || (this.__k2 = new TextStyle({
                "fontSize": 13,
                "fontWeight": FontWeight.w700
              }))),
              "data": title
            }),
            (this.__k3 || (this.__k3 = new SizedBox({
              "height": 4
            }))),
            new Text({
              "style": (this.__k4 || (this.__k4 = new TextStyle({
                "color": new Color({
                  "value": 0xFF999999
                }),
                "fontSize": 9
              }))),
              "data": sub
            }),
            (this.__k5 || (this.__k5 = new SizedBox({
              "height": 6
            }))),
            new Text({
              "style": (this.__k6 || (this.__k6 = new TextStyle({
                "fontSize": 26
              }))),
              "data": emoji
            })
          ]
        })
      })
    });
  }
}

// 组件 _MarketCol
export class _MarketCol extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.data = (args && args.data !== undefined) ? args.data : new Map();
  }
  build(context) {
    const images = __nn(__idx(this.data, "images"));
    const title = "" + __nn(__idx(this.data, "title"));
    const sub = "" + __nn(__idx(this.data, "sub"));
    return new Container({
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.all({
        "value": 9
      }))),
      "decoration": new BoxDecoration({
        "color": (this.__k1 || (this.__k1 = new Color({
          "value": 0xFFFFFFFF
        }))),
        "borderRadius": BorderRadius.circular({
          "radius": 12
        })
      }),
      "child": new Column({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          new Text({
            "style": (this.__k2 || (this.__k2 = new TextStyle({
              "fontSize": 13,
              "fontWeight": FontWeight.w700
            }))),
            "data": title
          }),
          (this.__k3 || (this.__k3 = new SizedBox({
            "height": 4
          }))),
          new Text({
            "maxLines": 1,
            "style": (this.__k4 || (this.__k4 = new TextStyle({
              "color": new Color({
                "value": 0xFF999999
              }),
              "fontSize": 9
            }))),
            "data": sub
          }),
          (this.__k5 || (this.__k5 = new SizedBox({
            "height": 8
          }))),
          new Row({
            "children": [
              new _MarketThumb({
                "image": images[0]
              }),
              (this.__k6 || (this.__k6 = new SizedBox({
                "width": 5
              }))),
              new _MarketThumb({
                "image": images[(images.length - 1)]
              })
            ]
          })
        ]
      })
    });
  }
}

// 组件 _MarketThumb
export class _MarketThumb extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.image = (args && args.image !== undefined) ? args.image : '';
  }
  build(context) {
    return new MpThumb({
      "image": this.image,
      "width": 34,
      "height": 34,
      "radius": 6
    });
  }
}

// 组件 _CherryBanner
export class _CherryBanner extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.data = (args && args.data !== undefined) ? args.data : new Map();
  }
  build(context) {
    const image = "" + __nn(__idx(this.data, "image"));
    const label = "" + __nn(__idx(this.data, "label"));
    return new Padding({
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 8,
        "right": 8,
        "top": 8
      }))),
      "child": new ClipRRect({
        "borderRadius": BorderRadius.circular({
          "radius": 12
        }),
        "child": new Stack({
          "children": [
            Image.asset({
              "width": double.infinity,
              "height": 116,
              "fit": BoxFit.cover,
              "name": image
            }),
            new Positioned({
              "right": 8,
              "bottom": 8,
              "child": new Container({
                "padding": (this.__k1 || (this.__k1 = EdgeInsets.symmetric({
                  "horizontal": 8,
                  "vertical": 3
                }))),
                "decoration": new BoxDecoration({
                  "color": (this.__k2 || (this.__k2 = new Color({
                    "value": 0xE6FFFFFF
                  }))),
                  "borderRadius": BorderRadius.circular({
                    "radius": 10
                  })
                }),
                "child": new Text({
                  "style": (this.__k3 || (this.__k3 = new TextStyle({
                    "color": new Color({
                      "value": 0xFFC0392B
                    }),
                    "fontSize": 10,
                    "fontWeight": FontWeight.w700
                  }))),
                  "data": label
                })
              })
            })
          ]
        })
      })
    });
  }
}

// 组件 _MarketCats
export class _MarketCats extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.items = (args && args.items !== undefined) ? args.items : [];
  }
  _rowCells(row) {
    const out = [];
    for (let i = 0; (i < 5); (i++)) {
      const cell235 = this.items[((row * 5) + i)];
      out.add(new Expanded({
        "child": new _MCat({
          "data": cell235
        })
      }));
    }
    return out;
  }
  _rows() {
    const out = [];
    for (let row = 0; (row < 3); (row++)) {
      if ((row > 0)) {
        out.add((this.__k0 || (this.__k0 = new SizedBox({
          "height": 12
        }))));
      }
      const cells = this._rowCells(row);
      out.add(new Row({
        "children": cells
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
      "padding": (this.__k2 || (this.__k2 = EdgeInsets.symmetric({
        "horizontal": 4,
        "vertical": 10
      }))),
      "child": new Column({
        "children": this._rows()
      })
    });
  }
}

// 组件 _MCat
export class _MCat extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.data = (args && args.data !== undefined) ? args.data : new Map();
  }
  build(context) {
    const colorRaw = __nn(__idx(this.data, "color"));
    const color = new Color({value: colorRaw});
    const emoji = "" + __nn(__idx(this.data, "emoji"));
    const label = "" + __nn(__idx(this.data, "label"));
    return new GestureDetector({
      "onTap": () => { return FlashStore.vm.openCategory(); },
      "behavior": HitTestBehavior.opaque,
      "child": new Column({
        "children": [
          new Container({
            "width": 50,
            "height": 50,
            "decoration": new BoxDecoration({
              "color": color,
              "shape": BoxShape.circle
            }),
            "alignment": Alignment.center,
            "child": new Text({
              "style": (this.__k0 || (this.__k0 = new TextStyle({
                "fontSize": 25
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
                "value": 0xFF333333
              }),
              "fontSize": 9
            }))),
            "data": label
          })
        ]
      })
    });
  }
}

// 组件 _MemberCard
export class _MemberCard extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.data = (args && args.data !== undefined) ? args.data : new Map();
    this.tiles = (args && args.tiles !== undefined) ? args.tiles : [];
  }
  _cells() {
    const out = [];
    for (let i = 0; (i < this.tiles.length); (i++)) {
      if ((i > 0)) {
        out.add((this.__k0 || (this.__k0 = new SizedBox({
          "width": 6
        }))));
      }
      const cell149 = this.tiles[i];
      out.add(new Expanded({
        "child": new _MemberTile({
          "data": cell149
        })
      }));
    }
    return out;
  }
  build(context) {
    const title = "" + __nn(__idx(this.data, "title"));
    const cta = "" + __nn(__idx(this.data, "cta"));
    const sub = "" + __nn(__idx(this.data, "sub"));
    return new Container({
      "margin": (this.__k1 || (this.__k1 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 8,
        "right": 8,
        "top": 8
      }))),
      "padding": (this.__k2 || (this.__k2 = EdgeInsets.all({
        "value": 12
      }))),
      "decoration": new BoxDecoration({
        "gradient": (this.__k3 || (this.__k3 = new LinearGradient({
          "begin": Alignment.topLeft,
          "colors": [
            new Color({
              "value": 0xFFFFF1D6
            }),
            new Color({
              "value": 0xFFFFE6BC
            })
          ],
          "end": Alignment.bottomRight
        }))),
        "borderRadius": BorderRadius.circular({
          "radius": 12
        }),
        "border": Border.all({
          "color": (this.__k4 || (this.__k4 = new Color({
            "value": 0xFFFFE0AC
          }))),
          "width": 0.6
        })
      }),
      "child": new Column({
        "children": [
          new Row({
            "children": [
              new Container({
                "width": 17,
                "height": 17,
                "alignment": Alignment.center,
                "decoration": (this.__k5 || (this.__k5 = new BoxDecoration({
                  "color": new Color({
                    "value": 0xFF7A5B12
                  }),
                  "shape": BoxShape.circle
                }))),
                "child": (this.__k6 || (this.__k6 = new Text({
                  "data": "V",
                  "style": new TextStyle({
                    "fontSize": 9,
                    "fontWeight": FontWeight.w700,
                    "color": new Color({
                      "value": 0xFFFFE6A8
                    })
                  })
                })))
              }),
              (this.__k0 || (this.__k0 = new SizedBox({
                "width": 6
              }))),
              new Text({
                "style": (this.__k7 || (this.__k7 = new TextStyle({
                  "color": new Color({
                    "value": 0xFF6B4A00
                  }),
                  "fontSize": 15,
                  "fontWeight": FontWeight.w800
                }))),
                "data": title
              }),
              (this.__k8 || (this.__k8 = new Spacer({}))),
              new Container({
                "padding": (this.__k9 || (this.__k9 = EdgeInsets.symmetric({
                  "horizontal": 12,
                  "vertical": 5
                }))),
                "decoration": new BoxDecoration({
                  "color": (this.__k10 || (this.__k10 = new Color({
                    "value": 0xFF6B4A00
                  }))),
                  "borderRadius": BorderRadius.circular({
                    "radius": 14
                  })
                }),
                "child": new Text({
                  "style": (this.__k11 || (this.__k11 = new TextStyle({
                    "color": new Color({
                      "value": 0xFFFFE6A8
                    }),
                    "fontSize": 10.5,
                    "fontWeight": FontWeight.w600
                  }))),
                  "data": cta
                })
              })
            ]
          }),
          new Align({
            "alignment": Alignment.centerLeft,
            "child": new Padding({
              "padding": (this.__k12 || (this.__k12 = EdgeInsets.only({
                "top": 4
              }))),
              "child": new Text({
                "style": (this.__k13 || (this.__k13 = new TextStyle({
                  "color": new Color({
                    "value": 0xFFA07C2E
                  }),
                  "fontSize": 10
                }))),
                "data": sub
              })
            })
          }),
          (this.__k14 || (this.__k14 = new SizedBox({
            "height": 10
          }))),
          new Row({
            "children": this._cells()
          })
        ]
      })
    });
  }
}

// 组件 _MemberTile
export class _MemberTile extends StatelessWidget {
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
    return new Container({
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.symmetric({
        "vertical": 8
      }))),
      "decoration": new BoxDecoration({
        "color": (this.__k1 || (this.__k1 = new Color({
          "value": 0xFFFFFFFF
        }))),
        "borderRadius": BorderRadius.circular({
          "radius": 9
        })
      }),
      "child": new Column({
        "children": [
          new Text({
            "style": (this.__k2 || (this.__k2 = new TextStyle({
              "fontSize": 19
            }))),
            "data": emoji
          }),
          (this.__k3 || (this.__k3 = new SizedBox({
            "height": 3
          }))),
          new Text({
            "maxLines": 1,
            "style": (this.__k4 || (this.__k4 = new TextStyle({
              "color": new Color({
                "value": 0xFF6B5A3A
              }),
              "fontSize": 8.5
            }))),
            "data": label
          })
        ]
      })
    });
  }
}

// 组件 _MarketHeader
export class _MarketHeader extends StatelessWidget {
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
    const hint = "" + __nn(__idx(this.data, "hint"));
    const search = "" + __nn(__idx(this.data, "search"));
    return new Container({
      "decoration": (this.__k0 || (this.__k0 = new BoxDecoration({
        "gradient": new LinearGradient({
          "begin": Alignment.topCenter,
          "end": Alignment.bottomCenter,
          "colors": [
            new Color({
              "value": 0xFFFFF6E3
            }),
            new Color({
              "value": 0xFFFFFDF7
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
                "right": 12,
                "top": 4
              }))),
              "child": new Row({
                "children": [
                  new IconButton({
                    "onPressed": () => AppNavigator.back(),
                    "icon": (this.__k2 || (this.__k2 = new Icon({
                      "color": new Color({
                        "value": 0xFF222222
                      }),
                      "icon": Icons.chevron_left_rounded,
                      "size": 28
                    })))
                  }),
                  new Text({
                    "style": (this.__k3 || (this.__k3 = new TextStyle({
                      "fontSize": 19,
                      "fontWeight": FontWeight.w700
                    }))),
                    "data": title
                  }),
                  (this.__k4 || (this.__k4 = new SizedBox({
                    "width": 4
                  }))),
                  new Text({
                    "style": (this.__k5 || (this.__k5 = new TextStyle({
                      "color": new Color({
                        "value": 0xFF555555
                      }),
                      "fontSize": 11
                    }))),
                    "data": location
                  }),
                  (this.__k6 || (this.__k6 = new Icon({
                    "color": new Color({
                      "value": 0xFF666666
                    }),
                    "icon": Icons.chevron_right,
                    "size": 14
                  }))),
                  (this.__k7 || (this.__k7 = new Spacer({}))),
                  (this.__k8 || (this.__k8 = new Icon({
                    "color": new Color({
                      "value": 0xFF555555
                    }),
                    "icon": Icons.more_horiz,
                    "size": 18
                  })))
                ]
              })
            }),
            new Padding({
              "padding": (this.__k9 || (this.__k9 = EdgeInsets.fromLTRB({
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
                      "padding": (this.__k10 || (this.__k10 = EdgeInsets.symmetric({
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
                          (this.__k11 || (this.__k11 = new Icon({
                            "color": new Color({
                              "value": 0xFF555555
                            }),
                            "icon": Icons.qr_code_scanner_rounded,
                            "size": 16
                          }))),
                          (this.__k12 || (this.__k12 = new SizedBox({
                            "width": 6
                          }))),
                          new Expanded({
                            "child": new Text({
                              "maxLines": 1,
                              "overflow": TextOverflow.ellipsis,
                              "style": (this.__k13 || (this.__k13 = new TextStyle({
                                "color": new Color({
                                  "value": 0xFFB0B0B0
                                }),
                                "fontSize": 12.5
                              }))),
                              "data": hint
                            })
                          })
                        ]
                      })
                    })
                  }),
                  (this.__k14 || (this.__k14 = new SizedBox({
                    "width": 8
                  }))),
                  new Container({
                    "height": 34,
                    "padding": (this.__k15 || (this.__k15 = EdgeInsets.symmetric({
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
                      "style": (this.__k16 || (this.__k16 = new TextStyle({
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
            })
          ]
        })
      })
    });
  }
}

