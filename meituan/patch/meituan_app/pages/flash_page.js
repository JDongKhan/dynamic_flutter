// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/pages/flash_page.dart 自动生成
// 重新生成：dart run build_runner build

import { FlashVm } from '../viewmodels/flash_vm.js';
import { MpColors } from '../widgets/mp_ui.js';
import { AppNavigator } from '../base/app_navigator.js';
import { MpRoutes } from '../base/app_navigator.js';
import { MpSubNav } from '../widgets/mp_ui.js';
import { MpThumb } from '../widgets/mp_ui.js';
import { MpSection } from '../widgets/mp_ui.js';
import { Alignment, AspectRatio, Axis, BorderRadius, BoxDecoration, BoxFit, BoxShadow, BoxShape, ClipRRect, Color, Colors, Column, Container, CrossAxisAlignment, EdgeInsets, Expanded, FontWeight, Icon, IconButton, Icons, Image, InkWell, LinearGradient, ListView, Offset, Padding, Positioned, Radius, Row, SafeArea, Scaffold, SingleChildScrollView, SizedBox, Spacer, Stack, StatelessWidget, Text, TextDecoration, TextOverflow, TextSpan, TextStyle } from '../../flutter.js';
import { ChangeNotifierProvider } from '../../packages/provider.js';

// 组件 FlashPage
export class FlashPage extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return new ChangeNotifierProvider({
      "create": (_) => { return new FlashVm(); },
      "child": (this.__k0 || (this.__k0 = new _FlashView({}))),
      "typeArguments": {"T": "FlashVm"}
    });
  }
}

// 组件 _FlashView
export class _FlashView extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  _children(vm) {
    const out = [];
    out.add(new _TodayDeals({
      "items": vm.deals
    }));
    out.add(new _FlashCats({
      "items": vm.cats
    }));
    out.add(new _FlashFilter({
      "items": vm.filters
    }));
    for (let i = 0; (i < vm.stores.length); (i++)) {
      const cell35 = vm.stores[i];
      out.add(new _FlashStore({
        "data": cell35
      }));
    }
    out.add((this.__k0 || (this.__k0 = new SizedBox({
      "height": 8
    }))));
    return out;
  }
  build(context) {
    const vm = context.watch({ typeArguments: {"T": "FlashVm"} });
    return new Scaffold({
      "backgroundColor": MpColors.bg,
      "body": new Stack({
        "children": [
          new Column({
            "children": [
              (this.__k1 || (this.__k1 = new _FlashHeader({}))),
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
                  "⚡|闪购",
                  "🧧|奥雪生日会",
                  "🎟️|神券",
                  "🏠|宅家",
                  "📋|订单"
                ],
                "targets": [
                  "/flash",
                  "/flash/birthday?cat=birthday",
                  "/coupon",
                  "/flash/home?cat=home",
                  "/orders"
                ]
              })))
            ]
          }),
          (this.__k4 || (this.__k4 = new Positioned({
            "bottom": 96,
            "child": new _CartFab({}),
            "right": 14
          })))
        ]
      })
    });
  }
}

// 组件 _CartFab
export class _CartFab extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return new Container({
      "width": 52,
      "height": 52,
      "decoration": new BoxDecoration({
        "color": (this.__k0 || (this.__k0 = new Color({
          "value": 0xFFFFFFFF
        }))),
        "shape": BoxShape.circle,
        "boxShadow": [
          new BoxShadow({
            "color": (this.__k1 || (this.__k1 = new Color({
              "value": 0x26000000
            }))),
            "blurRadius": 10,
            "offset": (this.__k2 || (this.__k2 = new Offset({
              "dx": 0,
              "dy": 4
            })))
          })
        ]
      }),
      "alignment": Alignment.center,
      "child": (this.__k3 || (this.__k3 = new Text({
        "data": "🛒",
        "style": new TextStyle({
          "fontSize": 22
        })
      })))
    });
  }
}

// 组件 _FlashHeader
export class _FlashHeader extends StatelessWidget {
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
              "value": 0xFFFFF7D9
            }),
            new Color({
              "value": 0xFFFFFDF2
            }),
            new Color({
              "value": 0xFFF5F5F5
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
                        "value": 0xFF111111
                      }),
                      "icon": Icons.chevron_left_rounded,
                      "size": 28
                    })))
                  }),
                  (this.__k3 || (this.__k3 = new Text({
                    "data": "闪购",
                    "style": new TextStyle({
                      "fontSize": 19,
                      "fontWeight": FontWeight.w700
                    })
                  }))),
                  (this.__k4 || (this.__k4 = new SizedBox({
                    "width": 4
                  }))),
                  (this.__k5 || (this.__k5 = new Text({
                    "data": "跃新园小区",
                    "style": new TextStyle({
                      "fontSize": 11.5,
                      "color": new Color({
                        "value": 0xFF555555
                      })
                    })
                  }))),
                  (this.__k6 || (this.__k6 = new Icon({
                    "color": new Color({
                      "value": 0xFF666666
                    }),
                    "icon": Icons.chevron_right,
                    "size": 14
                  }))),
                  (this.__k7 || (this.__k7 = new Spacer({}))),
                  new Container({
                    "padding": (this.__k8 || (this.__k8 = EdgeInsets.symmetric({
                      "horizontal": 6,
                      "vertical": 2
                    }))),
                    "decoration": new BoxDecoration({
                      "color": (this.__k9 || (this.__k9 = new Color({
                        "value": 0xFFFFE6E3
                      }))),
                      "borderRadius": BorderRadius.circular({
                        "radius": 8
                      })
                    }),
                    "child": (this.__k10 || (this.__k10 = new Text({
                      "data": "国家补贴",
                      "style": new TextStyle({
                        "fontSize": 9.5,
                        "color": new Color({
                          "value": 0xFFE2371E
                        })
                      })
                    })))
                  }),
                  (this.__k11 || (this.__k11 = new SizedBox({
                    "width": 6
                  }))),
                  (this.__k12 || (this.__k12 = new Icon({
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
              "padding": (this.__k13 || (this.__k13 = EdgeInsets.fromLTRB({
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
                      "padding": (this.__k14 || (this.__k14 = EdgeInsets.symmetric({
                        "horizontal": 12
                      }))),
                      "decoration": new BoxDecoration({
                        "color": Colors.white,
                        "borderRadius": BorderRadius.circular({
                          "radius": 19
                        })
                      }),
                      "child": (this.__k15 || (this.__k15 = new Row({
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
                          new Expanded({
                            "child": new Text({
                              "maxLines": 1,
                              "overflow": TextOverflow.ellipsis,
                              "style": new TextStyle({
                                "fontSize": 12.5,
                                "color": new Color({
                                  "value": 0xFF999999
                                })
                              }),
                              "data": "价探秋冬好物低至5折"
                            })
                          })
                        ]
                      })))
                    })
                  }),
                  (this.__k16 || (this.__k16 = new SizedBox({
                    "width": 8
                  }))),
                  new Container({
                    "height": 34,
                    "padding": (this.__k17 || (this.__k17 = EdgeInsets.symmetric({
                      "horizontal": 16
                    }))),
                    "alignment": Alignment.center,
                    "decoration": new BoxDecoration({
                      "color": MpColors.yellow,
                      "borderRadius": BorderRadius.circular({
                        "radius": 17
                      })
                    }),
                    "child": (this.__k18 || (this.__k18 = new Text({
                      "data": "搜索",
                      "style": new TextStyle({
                        "fontSize": 13,
                        "fontWeight": FontWeight.w700,
                        "color": new Color({
                          "value": 0xFF3A2D00
                        })
                      })
                    })))
                  })
                ]
              })
            }),
            new Padding({
              "padding": (this.__k19 || (this.__k19 = EdgeInsets.fromLTRB({
                "bottom": 12,
                "left": 12,
                "right": 12,
                "top": 10
              }))),
              "child": new Container({
                "padding": (this.__k20 || (this.__k20 = EdgeInsets.fromLTRB({
                  "bottom": 10,
                  "left": 12,
                  "right": 10,
                  "top": 10
                }))),
                "decoration": new BoxDecoration({
                  "gradient": (this.__k21 || (this.__k21 = new LinearGradient({
                    "colors": [
                      new Color({
                        "value": 0xFFFFE9A8
                      }),
                      new Color({
                        "value": 0xFFFFD54F
                      })
                    ]
                  }))),
                  "borderRadius": BorderRadius.circular({
                    "radius": 12
                  })
                }),
                "child": new Row({
                  "children": [
                    new Expanded({
                      "child": new Column({
                        "crossAxisAlignment": CrossAxisAlignment.start,
                        "children": [
                          (this.__k22 || (this.__k22 = new Text({
                            "data": "冬日暖锅 即刻到家",
                            "style": new TextStyle({
                              "fontSize": 15,
                              "fontWeight": FontWeight.w800,
                              "color": new Color({
                                "value": 0xFF5A3D00
                              })
                            })
                          }))),
                          (this.__k23 || (this.__k23 = new SizedBox({
                            "height": 3
                          }))),
                          (this.__k24 || (this.__k24 = new Text({
                            "data": "领券满49减12元",
                            "style": new TextStyle({
                              "fontSize": 10.5,
                              "color": new Color({
                                "value": 0xFF8A6D00
                              })
                            })
                          }))),
                          (this.__k25 || (this.__k25 = new SizedBox({
                            "height": 6
                          }))),
                          new Container({
                            "padding": (this.__k26 || (this.__k26 = EdgeInsets.symmetric({
                              "horizontal": 9,
                              "vertical": 3
                            }))),
                            "decoration": new BoxDecoration({
                              "color": (this.__k27 || (this.__k27 = new Color({
                                "value": 0xFF3A2D00
                              }))),
                              "borderRadius": BorderRadius.circular({
                                "radius": 10
                              })
                            }),
                            "child": (this.__k28 || (this.__k28 = new Text({
                              "data": "立即领券 ›",
                              "style": new TextStyle({
                                "fontSize": 9.5,
                                "fontWeight": FontWeight.w600,
                                "color": new Color({
                                  "value": 0xFFFFE9A8
                                })
                              })
                            })))
                          })
                        ]
                      })
                    }),
                    new MpThumb({
                      "image": "assets/drinks_row.jpg",
                      "width": 72,
                      "height": 62,
                      "radius": 8
                    })
                  ]
                })
              })
            })
          ]
        })
      })
    });
  }
}

// 组件 _FlashStore
export class _FlashStore extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.data = (args && args.data !== undefined) ? args.data : new Map();
  }
  _goodsCells() {
    const goods = __nn(__idx(this.data, "goods"));
    const out = [];
    for (let i = 0; (i < goods.length); (i++)) {
      if ((i > 0)) {
        out.add((this.__k0 || (this.__k0 = new SizedBox({
          "width": 7
        }))));
      }
      const cell350 = goods[i];
      out.add(new SizedBox({
        "width": 76,
        "child": new _GoodsCard({
          "data": cell350
        })
      }));
    }
    return out;
  }
  build(context) {
    const brandColorValue = __nn(__idx(this.data, "brandColor"));
    const brandColor = new Color({value: brandColorValue});
    const thumb = "" + __nn(__idx(this.data, "thumb"));
    const thumbBadge = __nn(__idx(this.data, "thumbBadge"));
    const brand = "" + __nn(__idx(this.data, "brand"));
    const name = "" + __nn(__idx(this.data, "name"));
    const delivery = "" + __nn(__idx(this.data, "delivery"));
    const rating = "" + __nn(__idx(this.data, "rating"));
    const start = "" + __nn(__idx(this.data, "start"));
    const free = "" + __nn(__idx(this.data, "free"));
    const distance = "" + __nn(__idx(this.data, "distance"));
    const sold = "" + __nn(__idx(this.data, "sold"));
    const coupon = __nn(__idx(this.data, "coupon"));
    const couponDesc = "" + (__idx(this.data, "couponDesc") ?? "");
    return new InkWell({
      "onTap": () => AppNavigator.openPage(MpRoutes.flashStore),
      "child": new Container({
        "margin": (this.__k1 || (this.__k1 = EdgeInsets.fromLTRB({
          "bottom": 8,
          "left": 8,
          "right": 8,
          "top": 0
        }))),
        "padding": (this.__k2 || (this.__k2 = EdgeInsets.all({
          "value": 12
        }))),
        "decoration": new BoxDecoration({
          "color": (this.__k3 || (this.__k3 = new Color({
            "value": 0xFFFFFFFF
          }))),
          "borderRadius": BorderRadius.circular({
            "radius": 12
          })
        }),
        "child": new Column({
          "children": [
            new Row({
              "crossAxisAlignment": CrossAxisAlignment.start,
              "children": [
                new Stack({
                  "children": [
                    new MpThumb({
                      "image": thumb,
                      "width": 56,
                      "height": 56,
                      "radius": 8
                    }),
                    ...((__nn(thumbBadge) != null) ? [new Positioned({
                        "left": 0,
                        "bottom": 0,
                        "child": new Container({
                          "padding": (this.__k4 || (this.__k4 = EdgeInsets.symmetric({
                            "horizontal": 3,
                            "vertical": 1
                          }))),
                          "decoration": (this.__k5 || (this.__k5 = new BoxDecoration({
                            "borderRadius": BorderRadius.only({
                              "bottomLeft": Radius.circular({
                                "radius": 8
                              })
                            }),
                            "color": new Color({
                              "value": 0xCCFF4B2B
                            })
                          }))),
                          "child": new Text({
                            "style": (this.__k6 || (this.__k6 = new TextStyle({
                              "color": Colors.white,
                              "fontSize": 7.5
                            }))),
                            "data": thumbBadge
                          })
                        })
                      })] : [])
                  ]
                }),
                (this.__k7 || (this.__k7 = new SizedBox({
                  "width": 9
                }))),
                new Expanded({
                  "child": new Column({
                    "crossAxisAlignment": CrossAxisAlignment.start,
                    "children": [
                      new Row({
                        "children": [
                          new Container({
                            "margin": (this.__k8 || (this.__k8 = EdgeInsets.only({
                              "right": 4
                            }))),
                            "padding": (this.__k4 || (this.__k4 = EdgeInsets.symmetric({
                              "horizontal": 3,
                              "vertical": 1
                            }))),
                            "decoration": new BoxDecoration({
                              "color": (this.__k9 || (this.__k9 = new Color({
                                "value": 0xFFFFF1E6
                              }))),
                              "borderRadius": BorderRadius.circular({
                                "radius": 3
                              })
                            }),
                            "child": new Text({
                              "style": new TextStyle({
                                "fontSize": 8.5,
                                "color": brandColor
                              }),
                              "data": brand
                            })
                          }),
                          new Expanded({
                            "child": new Text({
                              "maxLines": 1,
                              "overflow": TextOverflow.ellipsis,
                              "style": (this.__k10 || (this.__k10 = new TextStyle({
                                "fontSize": 13.5,
                                "fontWeight": FontWeight.w700
                              }))),
                              "data": name
                            })
                          }),
                          new Container({
                            "margin": (this.__k11 || (this.__k11 = EdgeInsets.only({
                              "left": 4
                            }))),
                            "padding": (this.__k4 || (this.__k4 = EdgeInsets.symmetric({
                              "horizontal": 3,
                              "vertical": 1
                            }))),
                            "decoration": new BoxDecoration({
                              "color": (this.__k12 || (this.__k12 = new Color({
                                "value": 0xFFF5F5F5
                              }))),
                              "borderRadius": BorderRadius.circular({
                                "radius": 3
                              })
                            }),
                            "child": new Text({
                              "style": (this.__k13 || (this.__k13 = new TextStyle({
                                "color": new Color({
                                  "value": 0xFF888888
                                }),
                                "fontSize": 8
                              }))),
                              "data": delivery
                            })
                          })
                        ]
                      }),
                      (this.__k14 || (this.__k14 = new SizedBox({
                        "height": 4
                      }))),
                      Text.rich({
                        "style": (this.__k17 || (this.__k17 = new TextStyle({
                          "fontSize": 9.5
                        }))),
                        "textSpan": new TextSpan({
                          "children": [
                            new TextSpan({
                              "text": rating,
                              "style": (this.__k15 || (this.__k15 = new TextStyle({
                                "color": new Color({
                                  "value": 0xFFFF6B00
                                }),
                                "fontWeight": FontWeight.w700
                              })))
                            }),
                            new TextSpan({
                              "text": "  " + start + "  " + free,
                              "style": (this.__k16 || (this.__k16 = new TextStyle({
                                "color": new Color({
                                  "value": 0xFF777777
                                })
                              })))
                            })
                          ]
                        })
                      }),
                      (this.__k18 || (this.__k18 = new SizedBox({
                        "height": 3
                      }))),
                      new Row({
                        "children": [
                          (this.__k19 || (this.__k19 = new Expanded({
                            "child": new Text({
                              "maxLines": 1,
                              "overflow": TextOverflow.ellipsis,
                              "style": new TextStyle({
                                "fontSize": 9,
                                "color": new Color({
                                  "value": 0xFFAAAAAA
                                })
                              }),
                              "data": "近期下单用户好评不断"
                            })
                          }))),
                          new Text({
                            "style": (this.__k20 || (this.__k20 = new TextStyle({
                              "color": new Color({
                                "value": 0xFF777777
                              }),
                              "fontSize": 9
                            }))),
                            "data": distance
                          }),
                          (this.__k21 || (this.__k21 = new SizedBox({
                            "width": 5
                          }))),
                          new Text({
                            "style": (this.__k20 || (this.__k20 = new TextStyle({
                              "color": new Color({
                                "value": 0xFF777777
                              }),
                              "fontSize": 9
                            }))),
                            "data": sold
                          })
                        ]
                      })
                    ]
                  })
                })
              ]
            }),
            ...((__nn(coupon) != null) ? [new Container({
                "margin": (this.__k22 || (this.__k22 = EdgeInsets.only({
                  "top": 9
                }))),
                "padding": (this.__k23 || (this.__k23 = EdgeInsets.symmetric({
                  "horizontal": 9,
                  "vertical": 7
                }))),
                "decoration": new BoxDecoration({
                  "color": (this.__k24 || (this.__k24 = new Color({
                    "value": 0xFFFFF7F5
                  }))),
                  "borderRadius": BorderRadius.circular({
                    "radius": 8
                  })
                }),
                "child": new Row({
                  "children": [
                    new Text({
                      "style": (this.__k25 || (this.__k25 = new TextStyle({
                        "color": new Color({
                          "value": 0xFFFF3B2F
                        }),
                        "fontSize": 15,
                        "fontWeight": FontWeight.w700
                      }))),
                      "data": coupon
                    }),
                    (this.__k0 || (this.__k0 = new SizedBox({
                      "width": 7
                    }))),
                    new Expanded({
                      "child": new Text({
                        "style": (this.__k26 || (this.__k26 = new TextStyle({
                          "color": new Color({
                            "value": 0xFFFF6B00
                          }),
                          "fontSize": 9
                        }))),
                        "data": couponDesc
                      })
                    }),
                    new Container({
                      "padding": (this.__k27 || (this.__k27 = EdgeInsets.symmetric({
                        "horizontal": 8,
                        "vertical": 3
                      }))),
                      "decoration": new BoxDecoration({
                        "color": (this.__k28 || (this.__k28 = new Color({
                          "value": 0xFFFF3B2F
                        }))),
                        "borderRadius": BorderRadius.circular({
                          "radius": 10
                        })
                      }),
                      "child": (this.__k29 || (this.__k29 = new Text({
                        "data": "去领取",
                        "style": new TextStyle({
                          "fontSize": 9,
                          "color": Colors.white
                        })
                      })))
                    })
                  ]
                })
              })] : []),
            (this.__k30 || (this.__k30 = new SizedBox({
              "height": 10
            }))),
            new SingleChildScrollView({
              "scrollDirection": Axis.horizontal,
              "child": new Row({
                "crossAxisAlignment": CrossAxisAlignment.start,
                "children": this._goodsCells()
              })
            })
          ]
        })
      })
    });
  }
}

// 组件 _GoodsCard
export class _GoodsCard extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.data = (args && args.data !== undefined) ? args.data : new Map();
  }
  build(context) {
    const oldPrice = __nn(__idx(this.data, "oldPrice"));
    const image = "" + __nn(__idx(this.data, "image"));
    const name = "" + __nn(__idx(this.data, "name"));
    const price = "" + __nn(__idx(this.data, "price"));
    return new Column({
      "crossAxisAlignment": CrossAxisAlignment.start,
      "children": [
        new ClipRRect({
          "borderRadius": BorderRadius.circular({
            "radius": 8
          }),
          "child": new AspectRatio({
            "aspectRatio": 1,
            "child": Image.asset({
              "fit": BoxFit.cover,
              "name": image
            })
          })
        }),
        (this.__k0 || (this.__k0 = new SizedBox({
          "height": 4
        }))),
        new Text({
          "maxLines": 1,
          "overflow": TextOverflow.ellipsis,
          "style": (this.__k1 || (this.__k1 = new TextStyle({
            "color": new Color({
              "value": 0xFF555555
            }),
            "fontSize": 9.5
          }))),
          "data": name
        }),
        Text.rich({
          "style": (this.__k4 || (this.__k4 = new TextStyle({
            "color": new Color({
              "value": 0xFFFF3B2F
            }),
            "fontSize": 13,
            "fontWeight": FontWeight.w700
          }))),
          "textSpan": new TextSpan({
            "children": [
              (this.__k2 || (this.__k2 = new TextSpan({
                "style": new TextStyle({
                  "fontSize": 8
                }),
                "text": "¥"
              }))),
              new TextSpan({
                "text": price
              }),
              ...((__nn(oldPrice) != null) ? [new TextSpan({
                  "text": " " + oldPrice,
                  "style": (this.__k3 || (this.__k3 = new TextStyle({
                    "color": new Color({
                      "value": 0xFFA6A6A6
                    }),
                    "decoration": TextDecoration.lineThrough,
                    "fontSize": 8,
                    "fontWeight": FontWeight.w400
                  })))
                })] : [])
            ]
          })
        })
      ]
    });
  }
}

// 组件 _FlashFilter
export class _FlashFilter extends StatelessWidget {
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
          "width": 14
        }))));
      }
      const item = this.items[i];
      const active = (__idx(item, "active") === true);
      const label = "" + __nn(__idx(item, "label"));
      out.add(new Text({
        "style": new TextStyle({
          "fontSize": 12,
          "fontWeight": active ? FontWeight.w700 : FontWeight.w400,
          "color": active ? (this.__k1 || (this.__k1 = new Color({
            "value": 0xFFFF4B2B
          }))) : (this.__k2 || (this.__k2 = new Color({
            "value": 0xFF555555
          })))
        }),
        "data": label
      }));
    }
    return out;
  }
  build(context) {
    return new SingleChildScrollView({
      "scrollDirection": Axis.horizontal,
      "padding": (this.__k3 || (this.__k3 = EdgeInsets.symmetric({
        "horizontal": 12,
        "vertical": 9
      }))),
      "child": new Row({
        "children": this._cells()
      })
    });
  }
}

// 组件 _FlashCats
export class _FlashCats extends StatelessWidget {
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
      const cell260 = this.items[i];
      out.add(new Expanded({
        "child": new _FCat({
          "data": cell260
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
        "horizontal": 4,
        "vertical": 10
      }))),
      "child": new Row({
        "children": this._cells()
      })
    });
  }
}

// 组件 _FCat
export class _FCat extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.data = (args && args.data !== undefined) ? args.data : new Map();
  }
  build(context) {
    const color = __nn(__idx(this.data, "color"));
    const bg = new Color({value: color});
    const emoji = "" + __nn(__idx(this.data, "emoji"));
    const label = "" + __nn(__idx(this.data, "label"));
    return new Column({
      "children": [
        new Container({
          "width": 38,
          "height": 38,
          "decoration": new BoxDecoration({
            "color": bg,
            "shape": BoxShape.circle
          }),
          "alignment": Alignment.center,
          "child": new Text({
            "style": (this.__k0 || (this.__k0 = new TextStyle({
              "fontSize": 19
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

// 组件 _TodayDeals
export class _TodayDeals extends StatelessWidget {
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
          "width": 7
        }))));
      }
      const cell192 = this.items[i];
      out.add(new SizedBox({
        "width": 78,
        "child": new _DealProduct({
          "data": cell192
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
                "data": "每日神价"
              }),
              new SizedBox({
                "width": 5
              }),
              new Text({
                "style": new TextStyle({
                  "fontSize": 8.5,
                  "color": new Color({
                    "value": 0xFFFF4B2B
                  })
                }),
                "data": "官方补贴 天天低价"
              }),
              new Spacer({}),
              new Text({
                "style": new TextStyle({
                  "fontSize": 9,
                  "color": new Color({
                    "value": 0xFFFF6B00
                  })
                }),
                "data": "12元优惠待领"
              })
            ]
          }))),
          (this.__k3 || (this.__k3 = new SizedBox({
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

// 组件 _DealProduct
export class _DealProduct extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.data = (args && args.data !== undefined) ? args.data : new Map();
  }
  build(context) {
    const image = "" + __nn(__idx(this.data, "image"));
    const price = "" + __nn(__idx(this.data, "price"));
    return new Column({
      "crossAxisAlignment": CrossAxisAlignment.start,
      "children": [
        new ClipRRect({
          "borderRadius": BorderRadius.circular({
            "radius": 8
          }),
          "child": new AspectRatio({
            "aspectRatio": 1,
            "child": Image.asset({
              "fit": BoxFit.cover,
              "name": image
            })
          })
        }),
        (this.__k0 || (this.__k0 = new SizedBox({
          "height": 4
        }))),
        Text.rich({
          "style": (this.__k2 || (this.__k2 = new TextStyle({
            "color": new Color({
              "value": 0xFFFF3B2F
            }),
            "fontSize": 14,
            "fontWeight": FontWeight.w700
          }))),
          "textSpan": new TextSpan({
            "children": [
              (this.__k1 || (this.__k1 = new TextSpan({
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
        (this.__k3 || (this.__k3 = new Text({
          "data": "到手价",
          "style": new TextStyle({
            "fontSize": 8,
            "color": new Color({
              "value": 0xFF999999
            })
          })
        })))
      ]
    });
  }
}

