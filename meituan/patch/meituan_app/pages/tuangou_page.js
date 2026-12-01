// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/pages/tuangou_page.dart 自动生成
// 重新生成：dart run build_runner build

import { TuangouStore } from '../viewmodels/tuangou_vm.js';
import { TuangouVm } from '../viewmodels/tuangou_vm.js';
import { MpColors } from '../widgets/mp_ui.js';
import { AppNavigator } from '../base/app_navigator.js';
import { MpChipRow } from '../widgets/mp_ui.js';
import { MpThumb } from '../widgets/mp_ui.js';
import { MpSection } from '../widgets/mp_ui.js';
import { Alignment, Axis, Border, BorderRadius, BoxDecoration, BoxFit, Center, ClipRRect, Color, Colors, Column, Container, CrossAxisAlignment, EdgeInsets, Expanded, FontWeight, Icon, IconButton, Icons, Image, InkWell, LinearGradient, ListView, MainAxisSize, Padding, Positioned, Radius, Row, SafeArea, Scaffold, SingleChildScrollView, SizedBox, Spacer, Stack, StatelessWidget, Text, TextDecoration, TextOverflow, TextSpan, TextStyle, double } from '../../flutter.js';
import { ChangeNotifierProvider } from '../../packages/provider.js';

// 组件 TuangouPage
export class TuangouPage extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return ChangeNotifierProvider.value({
      "value": TuangouStore.vm,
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
    const children = [];
    const specials = vm.specials;
    if ((__nn(specials) != null)) {
      children.add(new _SpecialSection({
        "items": specials,
        "onOpen": (id) => { return vm.openDeal(id); },
        "onMore": () => { return vm.tapMore(); }
      }));
    }
    const cats = vm.cats;
    if ((__nn(cats) != null)) {
      children.add(new _CatSection({
        "items": cats,
        "active": vm.catIndex,
        "onSelect": (i) => { return vm.selectCat(i); }
      }));
    }
    children.add(new MpChipRow({
      "labels": vm.chips,
      "active": vm.chipIndex,
      "onTap": (i) => { return vm.selectChip(i); }
    }));
    const deals = vm.deals;
    if ((__nn(deals) != null)) {
      for (let i = 0; (i < deals.length); (i++)) {
        const deal = deals[i];
        const id = "" + deal["id"];
        children.add(new _DealCard({
          "data": deal,
          "onTap": () => { return vm.openDeal(id); }
        }));
      }
    }
    children.add((this.__k2 || (this.__k2 = new SizedBox({
      "height": 8
    }))));
    return new Scaffold({
      "backgroundColor": MpColors.bg,
      "body": new Column({
        "children": [
          new _TgHeader({
            "onTapAddress": () => { return vm.tapAddress(); },
            "onTapSearch": () => { return vm.tapSearch(); },
            "onTapOrder": () => { return vm.tapOrder(); }
          }),
          new Expanded({
            "child": new ListView({
              "padding": (this.__k3 || (this.__k3 = EdgeInsets.only({
                "bottom": 10
              }))),
              "children": children
            })
          })
        ]
      })
    });
  }
}

// 组件 _TgHeader
export class _TgHeader extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.onTapAddress = (args && args.onTapAddress !== undefined) ? args.onTapAddress : null;
    this.onTapSearch = (args && args.onTapSearch !== undefined) ? args.onTapSearch : null;
    this.onTapOrder = (args && args.onTapOrder !== undefined) ? args.onTapOrder : null;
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
                  new InkWell({
                    "onTap": this.onTapAddress,
                    "borderRadius": BorderRadius.circular({
                      "radius": 8
                    }),
                    "child": (this.__k9 || (this.__k9 = new Padding({
                      "child": new Row({
                        "mainAxisSize": MainAxisSize.min,
                        "children": [
                          new Text({
                            "style": new TextStyle({
                              "fontSize": 11,
                              "color": new Color({
                                "value": 0xFF555555
                              })
                            }),
                            "data": "跃新园小区"
                          }),
                          new Icon({
                            "size": 14,
                            "color": new Color({
                              "value": 0xFF777777
                            }),
                            "icon": Icons.chevron_right
                          })
                        ]
                      }),
                      "padding": EdgeInsets.symmetric({
                        "vertical": 2,
                        "horizontal": 2
                      })
                    })))
                  })
                ]
              })
            }),
            new Padding({
              "padding": (this.__k10 || (this.__k10 = EdgeInsets.fromLTRB({
                "bottom": 12,
                "left": 12,
                "right": 12,
                "top": 4
              }))),
              "child": new Row({
                "children": [
                  new Expanded({
                    "child": new InkWell({
                      "onTap": this.onTapSearch,
                      "borderRadius": BorderRadius.circular({
                        "radius": 19
                      }),
                      "child": new Container({
                        "height": 38,
                        "padding": (this.__k11 || (this.__k11 = EdgeInsets.symmetric({
                          "horizontal": 12
                        }))),
                        "decoration": new BoxDecoration({
                          "color": (this.__k12 || (this.__k12 = new Color({
                            "value": 0xFFFFFFFF
                          }))),
                          "borderRadius": BorderRadius.circular({
                            "radius": 19
                          })
                        }),
                        "child": (this.__k13 || (this.__k13 = new Row({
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
                    })
                  }),
                  (this.__k14 || (this.__k14 = new SizedBox({
                    "width": 8
                  }))),
                  new InkWell({
                    "onTap": this.onTapSearch,
                    "borderRadius": BorderRadius.circular({
                      "radius": 17
                    }),
                    "child": new Container({
                      "height": 34,
                      "padding": (this.__k15 || (this.__k15 = EdgeInsets.symmetric({
                        "horizontal": 15
                      }))),
                      "decoration": new BoxDecoration({
                        "color": MpColors.yellow,
                        "borderRadius": BorderRadius.circular({
                          "radius": 17
                        })
                      }),
                      "alignment": Alignment.center,
                      "child": (this.__k16 || (this.__k16 = new Text({
                        "data": "搜索",
                        "style": new TextStyle({
                          "fontSize": 13,
                          "fontWeight": FontWeight.w700,
                          "color": new Color({
                            "value": 0xFF3D2F00
                          })
                        })
                      })))
                    })
                  }),
                  (this.__k17 || (this.__k17 = new SizedBox({
                    "width": 10
                  }))),
                  new InkWell({
                    "onTap": this.onTapOrder,
                    "borderRadius": BorderRadius.circular({
                      "radius": 8
                    }),
                    "child": (this.__k18 || (this.__k18 = new Padding({
                      "child": new Column({
                        "mainAxisSize": MainAxisSize.min,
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
                        ]
                      }),
                      "padding": EdgeInsets.symmetric({
                        "horizontal": 2,
                        "vertical": 2
                      })
                    })))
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

// 组件 _DealCard
export class _DealCard extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.data = (args && args.data !== undefined) ? args.data : null;
    this.onTap = (args && args.onTap !== undefined) ? args.onTap : null;
  }
  build(context) {
    const image = "" + this.data["image"];
    const title = "" + this.data["title"];
    const sub = "" + this.data["sub"];
    const rating = "" + this.data["rating"];
    const shop = "" + this.data["shop"];
    const distance = "" + this.data["distance"];
    const price = "" + this.data["price"];
    const discount = "" + this.data["discount"];
    const oldPrice = "" + this.data["oldPrice"];
    return new InkWell({
      "onTap": this.onTap,
      "borderRadius": BorderRadius.circular({
        "radius": 12
      }),
      "child": new Container({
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
    this.items = (args && args.items !== undefined) ? args.items : null;
    this.active = (args && args.active !== undefined) ? args.active : 0;
    this.onSelect = (args && args.onSelect !== undefined) ? args.onSelect : null;
  }
  _cells() {
    const out = [];
    for (let i = 0; (i < this.items.length); (i++)) {
      const item = this.items[i];
      const index = i;
      out.add(new Expanded({
        "child": new InkWell({
          "onTap": () => this.onSelect(index),
          "child": new _TgCat({
            "data": item,
            "active": (index === this.active)
          })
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
    this.data = (args && args.data !== undefined) ? args.data : null;
    this.active = (args && args.active !== undefined) ? args.active : false;
  }
  build(context) {
    const c1 = new Color({value: this.data["c1"]});
    const c2 = new Color({value: this.data["c2"]});
    const emoji = "" + this.data["emoji"];
    const label = "" + this.data["label"];
    const border = (this.active ? Border.all({color: new Color({value: 0xFFE23E5C}), width: 1.2}) : null);
    const weight = (this.active ? FontWeight.w700 : FontWeight.w400);
    const labelColor = (this.active ? new Color({value: 0xFFE23E5C}) : new Color({value: 0xFF444444}));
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
            }),
            "border": border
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
          "style": new TextStyle({
            "fontSize": 9,
            "color": labelColor,
            "fontWeight": weight
          }),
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
    this.items = (args && args.items !== undefined) ? args.items : null;
    this.onOpen = (args && args.onOpen !== undefined) ? args.onOpen : null;
    this.onMore = (args && args.onMore !== undefined) ? args.onMore : null;
  }
  _cells() {
    const out = [];
    for (let i = 0; (i < this.items.length); (i++)) {
      if ((i > 0)) {
        out.add((this.__k0 || (this.__k0 = new SizedBox({
          "width": 8
        }))));
      }
      const cell = this.items[i];
      const id = "" + cell["id"];
      out.add(new SizedBox({
        "width": 78,
        "child": new InkWell({
          "onTap": () => this.onOpen(id),
          "child": new _SpecialItem({
            "data": cell
          })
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
          new Row({
            "children": [
              (this.__k2 || (this.__k2 = new Text({
                "data": "特价团",
                "style": new TextStyle({
                  "fontSize": 15,
                  "fontWeight": FontWeight.w700
                })
              }))),
              (this.__k3 || (this.__k3 = new SizedBox({
                "width": 5
              }))),
              (this.__k4 || (this.__k4 = new Text({
                "data": "天天有低价",
                "style": new TextStyle({
                  "fontSize": 9.5,
                  "color": new Color({
                    "value": 0xFFFF6B00
                  })
                })
              }))),
              (this.__k5 || (this.__k5 = new Spacer({}))),
              new InkWell({
                "onTap": this.onMore,
                "borderRadius": BorderRadius.circular({
                  "radius": 6
                }),
                "child": (this.__k6 || (this.__k6 = new Padding({
                  "child": new Row({
                    "mainAxisSize": MainAxisSize.min,
                    "children": [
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
                  }),
                  "padding": EdgeInsets.symmetric({
                    "horizontal": 2,
                    "vertical": 2
                  })
                })))
              })
            ]
          }),
          (this.__k7 || (this.__k7 = new SizedBox({
            "height": 10
          }))),
          new SingleChildScrollView({
            "scrollDirection": Axis.horizontal,
            "child": new Row({
              "crossAxisAlignment": CrossAxisAlignment.start,
              "children": this._cells()
            })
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
    this.data = (args && args.data !== undefined) ? args.data : null;
  }
  build(context) {
    const corner = this.data["corner"];
    const cornerText = ((__nn(corner) == null) ? null : "" + corner);
    const image = "" + this.data["image"];
    const shop = "" + this.data["shop"];
    const desc = "" + this.data["desc"];
    const price = "" + this.data["price"];
    const tag = "" + this.data["tag"];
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

