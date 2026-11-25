// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/pages/home_page.dart 自动生成
// 重新生成：dart run build_runner build

import { MpRoutes } from '../base/app_navigator.js';
import { AppNavigator } from '../base/app_navigator.js';
import { MpTabBar } from '../widgets/mp_tab_bar.js';
import { Alignment, Border, BorderRadius, BoxDecoration, BoxFit, Clip, ClipRRect, Color, Column, Container, CrossAxisAlignment, EdgeInsets, Expanded, FontWeight, Icon, Icons, Image, InkWell, LinearGradient, ListView, MainAxisAlignment, Padding, Positioned, Radius, Row, SafeArea, Scaffold, SizedBox, Spacer, Stack, StatelessWidget, Text, TextOverflow, TextStyle, double } from '../flutter.js';

// 组件 HomePage
export class HomePage extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return new Scaffold({
      "backgroundColor": (this.__k0 || (this.__k0 = new Color({
        "value": 0xFFF5F5F5
      }))),
      "body": new Column({
        "children": [
          (this.__k1 || (this.__k1 = new _HomeHeader({}))),
          new Expanded({
            "child": new ListView({
              "padding": (this.__k2 || (this.__k2 = EdgeInsets.only({
                "bottom": 10
              }))),
              "children": [
                new _HomeFeed({}),
                new SizedBox({
                  "height": 12
                })
              ]
            })
          }),
          (this.__k3 || (this.__k3 = new MpTabBar({
            "active": MpRoutes.home
          })))
        ]
      })
    });
  }
}

// 组件 _HomeFeed
export class _HomeFeed extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return new Padding({
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 8,
        "right": 8,
        "top": 6
      }))),
      "child": new Row({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          new Expanded({
            "child": new Column({
              "children": [
                new _ElephantCard({}),
                new SizedBox({
                  "height": 8
                }),
                new _LiveCard({})
              ]
            })
          }),
          new SizedBox({
            "width": 8
          }),
          new Expanded({
            "child": new Column({
              "children": [
                new _FoodCard({}),
                new SizedBox({
                  "height": 8
                }),
                new _CutCard({})
              ]
            })
          })
        ]
      })
    });
  }
}

// 组件 _CutCard
export class _CutCard extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return new Container({
      "decoration": new BoxDecoration({
        "color": (this.__k0 || (this.__k0 = new Color({
          "value": 0xFFFFFFFF
        }))),
        "borderRadius": BorderRadius.circular({
          "radius": 12
        })
      }),
      "clipBehavior": Clip.antiAlias,
      "child": new Column({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          Image.asset({
            "width": double.infinity,
            "height": 120,
            "fit": BoxFit.cover,
            "name": "assets/meat_platter.jpg"
          }),
          (this.__k1 || (this.__k1 = new Padding({
            "child": new Column({
              "crossAxisAlignment": CrossAxisAlignment.start,
              "children": [
                new Text({
                  "style": new TextStyle({
                    "fontSize": 13.5,
                    "fontWeight": FontWeight.w600,
                    "color": new Color({
                      "value": 0xFF0B9A58
                    }),
                    "height": 1.35
                  }),
                  "data": "【5盒肉双原切】\n火锅大口吃肉不心疼3-4人餐"
                }),
                new SizedBox({
                  "height": 5
                }),
                new Text({
                  "style": new TextStyle({
                    "fontSize": 10,
                    "color": new Color({
                      "value": 0xFFFF8A00
                    })
                  }),
                  "data": "新客立减 · 免配送费"
                })
              ]
            }),
            "padding": EdgeInsets.fromLTRB({
              "left": 9,
              "top": 8,
              "right": 9,
              "bottom": 10
            })
          })))
        ]
      })
    });
  }
}

// 组件 _FoodCard
export class _FoodCard extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return new Container({
      "decoration": new BoxDecoration({
        "color": (this.__k0 || (this.__k0 = new Color({
          "value": 0xFFFFFFFF
        }))),
        "borderRadius": BorderRadius.circular({
          "radius": 12
        })
      }),
      "clipBehavior": Clip.antiAlias,
      "child": new Column({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          Image.asset({
            "width": double.infinity,
            "height": 128,
            "fit": BoxFit.cover,
            "name": "assets/food_table.jpg"
          }),
          new Padding({
            "padding": (this.__k1 || (this.__k1 = EdgeInsets.fromLTRB({
              "bottom": 10,
              "left": 9,
              "right": 9,
              "top": 8
            }))),
            "child": new Column({
              "crossAxisAlignment": CrossAxisAlignment.start,
              "children": [
                new Row({
                  "children": [
                    new _HomeTag({
                      "text": "团购"
                    }),
                    new SizedBox({
                      "width": 4
                    }),
                    new Text({
                      "style": new TextStyle({
                        "fontSize": 10,
                        "color": new Color({
                          "value": 0xFF888888
                        })
                      }),
                      "data": "· 2.1km"
                    })
                  ]
                }),
                (this.__k2 || (this.__k2 = new SizedBox({
                  "height": 4
                }))),
                (this.__k3 || (this.__k3 = new Text({
                  "data": "神券 | 清味小厨3-4人餐",
                  "maxLines": 2,
                  "overflow": TextOverflow.ellipsis,
                  "style": new TextStyle({
                    "fontSize": 13.5,
                    "fontWeight": FontWeight.w600,
                    "height": 1.3
                  })
                }))),
                (this.__k4 || (this.__k4 = new SizedBox({
                  "height": 3
                }))),
                (this.__k5 || (this.__k5 = new Text({
                  "data": "近期买过2次 100%好评",
                  "style": new TextStyle({
                    "fontSize": 10,
                    "color": new Color({
                      "value": 0xFF999999
                    })
                  })
                }))),
                (this.__k6 || (this.__k6 = new SizedBox({
                  "height": 5
                }))),
                new Row({
                  "crossAxisAlignment": CrossAxisAlignment.end,
                  "children": [
                    new Text({
                      "style": new TextStyle({
                        "fontSize": 11,
                        "color": new Color({
                          "value": 0xFFFF3B2F
                        }),
                        "fontWeight": FontWeight.w700
                      }),
                      "data": "¥"
                    }),
                    new Text({
                      "style": new TextStyle({
                        "fontSize": 18,
                        "color": new Color({
                          "value": 0xFFFF3B2F
                        }),
                        "fontWeight": FontWeight.w700
                      }),
                      "data": "139"
                    }),
                    new SizedBox({
                      "width": 4
                    }),
                    new Text({
                      "style": new TextStyle({
                        "fontSize": 10,
                        "color": new Color({
                          "value": 0xFFFF8A00
                        })
                      }),
                      "data": "已减281元"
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

// 组件 _HomeTag
export class _HomeTag extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.text = (args && args.text !== undefined) ? args.text : '';
  }
  build(context) {
    return new Container({
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.symmetric({
        "horizontal": 5,
        "vertical": 1
      }))),
      "decoration": new BoxDecoration({
        "color": (this.__k1 || (this.__k1 = new Color({
          "value": 0xFFFFF1E6
        }))),
        "borderRadius": BorderRadius.circular({
          "radius": 4
        })
      }),
      "child": new Text({
        "style": (this.__k2 || (this.__k2 = new TextStyle({
          "color": new Color({
            "value": 0xFFFF6B00
          }),
          "fontSize": 10
        }))),
        "data": this.text
      })
    });
  }
}

// 组件 _LiveCard
export class _LiveCard extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return new Container({
      "decoration": new BoxDecoration({
        "color": (this.__k0 || (this.__k0 = new Color({
          "value": 0xFFFFFFFF
        }))),
        "borderRadius": BorderRadius.circular({
          "radius": 12
        })
      }),
      "child": new Column({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          new Padding({
            "padding": (this.__k1 || (this.__k1 = EdgeInsets.fromLTRB({
              "bottom": 4,
              "left": 9,
              "right": 9,
              "top": 9
            }))),
            "child": new Row({
              "children": [
                (this.__k2 || (this.__k2 = new Text({
                  "data": "美团直播",
                  "style": new TextStyle({
                    "fontSize": 13,
                    "fontWeight": FontWeight.w700
                  })
                }))),
                (this.__k3 || (this.__k3 = new SizedBox({
                  "width": 4
                }))),
                new Container({
                  "padding": (this.__k4 || (this.__k4 = EdgeInsets.symmetric({
                    "horizontal": 4,
                    "vertical": 1
                  }))),
                  "decoration": new BoxDecoration({
                    "color": (this.__k5 || (this.__k5 = new Color({
                      "value": 0xFFFF2D55
                    }))),
                    "borderRadius": BorderRadius.circular({
                      "radius": 4
                    })
                  }),
                  "child": (this.__k6 || (this.__k6 = new Text({
                    "data": "LIVE",
                    "style": new TextStyle({
                      "fontSize": 8,
                      "color": new Color({
                        "value": 0xFFFFFFFF
                      })
                    })
                  })))
                }),
                (this.__k7 || (this.__k7 = new Spacer({}))),
                (this.__k8 || (this.__k8 = new Text({
                  "data": "23.65万观看",
                  "style": new TextStyle({
                    "fontSize": 9.5,
                    "color": new Color({
                      "value": 0xFF999999
                    })
                  })
                }))),
                (this.__k9 || (this.__k9 = new Icon({
                  "color": new Color({
                    "value": 0xFF999999
                  }),
                  "icon": Icons.chevron_right,
                  "size": 13
                })))
              ]
            })
          }),
          new ClipRRect({
            "borderRadius": BorderRadius.circular({
              "radius": 8
            }),
            "child": Image.asset({
              "width": double.infinity,
              "height": 128,
              "fit": BoxFit.cover,
              "name": "assets/skewers.jpg"
            })
          }),
          new Padding({
            "padding": (this.__k10 || (this.__k10 = EdgeInsets.fromLTRB({
              "bottom": 10,
              "left": 9,
              "right": 9,
              "top": 6
            }))),
            "child": new Column({
              "crossAxisAlignment": CrossAxisAlignment.start,
              "children": [
                new _HomeTag({
                  "text": "团购"
                }),
                new SizedBox({
                  "height": 4
                }),
                new Text({
                  "maxLines": 1,
                  "overflow": TextOverflow.ellipsis,
                  "style": new TextStyle({
                    "fontSize": 13,
                    "fontWeight": FontWeight.w600
                  }),
                  "data": "宝记烧烤…【吃肉吃到爽】"
                })
              ]
            })
          })
        ]
      })
    });
  }
}

// 组件 _ElephantCard
export class _ElephantCard extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return new Container({
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 12,
        "right": 12,
        "top": 16
      }))),
      "decoration": new BoxDecoration({
        "gradient": (this.__k1 || (this.__k1 = new LinearGradient({
          "begin": Alignment.topCenter,
          "colors": [
            new Color({
              "value": 0xFF12C074
            }),
            new Color({
              "value": 0xFF0EA65F
            }),
            new Color({
              "value": 0xFF0A8E51
            })
          ],
          "end": Alignment.bottomCenter
        }))),
        "borderRadius": BorderRadius.circular({
          "radius": 12
        })
      }),
      "child": new Column({
        "children": [
          (this.__k2 || (this.__k2 = new Text({
            "data": "🐘",
            "style": new TextStyle({
              "fontSize": 48
            })
          }))),
          (this.__k3 || (this.__k3 = new SizedBox({
            "height": 4
          }))),
          (this.__k4 || (this.__k4 = new Text({
            "data": "小象超市",
            "style": new TextStyle({
              "fontSize": 22,
              "letterSpacing": 2,
              "fontWeight": FontWeight.w800,
              "color": new Color({
                "value": 0xFFFFFFFF
              })
            })
          }))),
          (this.__k5 || (this.__k5 = new SizedBox({
            "height": 3
          }))),
          (this.__k6 || (this.__k6 = new Text({
            "data": "美 团 自 营",
            "style": new TextStyle({
              "fontSize": 10,
              "letterSpacing": 4,
              "color": new Color({
                "value": 0xE6FFFFFF
              })
            })
          }))),
          (this.__k7 || (this.__k7 = new SizedBox({
            "height": 14
          }))),
          new Container({
            "width": double.infinity,
            "padding": (this.__k8 || (this.__k8 = EdgeInsets.symmetric({
              "vertical": 8
            }))),
            "decoration": (this.__k9 || (this.__k9 = new BoxDecoration({
              "borderRadius": BorderRadius.vertical({
                "top": Radius.circular({
                  "radius": 8
                })
              }),
              "color": new Color({
                "value": 0xFFFFFFFF
              })
            }))),
            "alignment": Alignment.center,
            "child": (this.__k10 || (this.__k10 = new Text({
              "data": "生鲜零食百货一站购",
              "style": new TextStyle({
                "fontSize": 12,
                "fontWeight": FontWeight.w700,
                "color": new Color({
                  "value": 0xFF0B9A58
                })
              })
            })))
          }),
          new Container({
            "width": double.infinity,
            "padding": (this.__k11 || (this.__k11 = EdgeInsets.fromLTRB({
              "bottom": 10,
              "left": 8,
              "right": 8,
              "top": 0
            }))),
            "decoration": (this.__k12 || (this.__k12 = new BoxDecoration({
              "borderRadius": BorderRadius.vertical({
                "bottom": Radius.circular({
                  "radius": 8
                })
              }),
              "color": new Color({
                "value": 0xFFFFFFFF
              })
            }))),
            "child": new Row({
              "mainAxisAlignment": MainAxisAlignment.center,
              "children": [
                new _MiniTag({
                  "text": "小象超市"
                }),
                new SizedBox({
                  "width": 4
                }),
                new _MiniTag({
                  "text": "最快30分钟"
                })
              ]
            })
          })
        ]
      })
    });
  }
}

// 组件 _MiniTag
export class _MiniTag extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.text = (args && args.text !== undefined) ? args.text : '';
  }
  build(context) {
    return new Container({
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.symmetric({
        "horizontal": 6,
        "vertical": 2
      }))),
      "decoration": new BoxDecoration({
        "color": (this.__k1 || (this.__k1 = new Color({
          "value": 0xFFE8F8EF
        }))),
        "borderRadius": BorderRadius.circular({
          "radius": 7
        }),
        "border": Border.all({
          "color": (this.__k2 || (this.__k2 = new Color({
            "value": 0xFFBFEAD3
          }))),
          "width": 0.5
        })
      }),
      "child": new Text({
        "style": (this.__k3 || (this.__k3 = new TextStyle({
          "color": new Color({
            "value": 0xFF0B9A58
          }),
          "fontSize": 9
        }))),
        "data": this.text
      })
    });
  }
}

// 组件 _HomeHeader
export class _HomeHeader extends StatelessWidget {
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
              "value": 0xFFFFE45C
            }),
            new Color({
              "value": 0xFFFFDD45
            }),
            new Color({
              "value": 0xFFFFF7D9
            }),
            new Color({
              "value": 0xFFF5F5F5
            })
          ],
          "stops": [
            0.0,
            0.58,
            0.88,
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
                "bottom": 10,
                "left": 16,
                "right": 12,
                "top": 8
              }))),
              "child": new Row({
                "children": [
                  (this.__k2 || (this.__k2 = new Icon({
                    "color": new Color({
                      "value": 0xFF333333
                    }),
                    "icon": Icons.location_on,
                    "size": 16
                  }))),
                  (this.__k3 || (this.__k3 = new SizedBox({
                    "width": 3
                  }))),
                  (this.__k4 || (this.__k4 = new Text({
                    "data": "跃新园小区",
                    "style": new TextStyle({
                      "fontSize": 15,
                      "fontWeight": FontWeight.w600
                    })
                  }))),
                  (this.__k5 || (this.__k5 = new Icon({
                    "color": new Color({
                      "value": 0xFF333333
                    }),
                    "icon": Icons.chevron_right,
                    "size": 18
                  }))),
                  (this.__k6 || (this.__k6 = new Spacer({}))),
                  new InkWell({
                    "onTap": () => AppNavigator.openRouteModePanel(),
                    "borderRadius": BorderRadius.circular({
                      "radius": 14
                    }),
                    "child": new Container({
                      "padding": (this.__k7 || (this.__k7 = EdgeInsets.symmetric({
                        "horizontal": 9,
                        "vertical": 5
                      }))),
                      "decoration": new BoxDecoration({
                        "color": (this.__k8 || (this.__k8 = new Color({
                          "value": 0x66FFFFFF
                        }))),
                        "borderRadius": BorderRadius.circular({
                          "radius": 14
                        })
                      }),
                      "child": (this.__k9 || (this.__k9 = new Row({
                        "children": [
                          new Icon({
                            "size": 13,
                            "color": new Color({
                              "value": 0xFF4A3B00
                            }),
                            "icon": Icons.tune_rounded
                          }),
                          new SizedBox({
                            "width": 3
                          }),
                          new Text({
                            "style": new TextStyle({
                              "fontSize": 10.5,
                              "color": new Color({
                                "value": 0xFF4A3B00
                              })
                            }),
                            "data": "路由模式"
                          })
                        ]
                      })))
                    })
                  })
                ]
              })
            }),
            new Padding({
              "padding": (this.__k10 || (this.__k10 = EdgeInsets.fromLTRB({
                "bottom": 12,
                "left": 12,
                "right": 12,
                "top": 0
              }))),
              "child": new Row({
                "children": [
                  new Expanded({
                    "child": new Container({
                      "height": 40,
                      "padding": (this.__k11 || (this.__k11 = EdgeInsets.only({
                        "left": 14,
                        "right": 4
                      }))),
                      "decoration": new BoxDecoration({
                        "color": (this.__k12 || (this.__k12 = new Color({
                          "value": 0xFFFFFFFF
                        }))),
                        "borderRadius": BorderRadius.circular({
                          "radius": 20
                        })
                      }),
                      "child": new Row({
                        "children": [
                          (this.__k13 || (this.__k13 = new Expanded({
                            "child": new Text({
                              "style": new TextStyle({
                                "fontSize": 13.5,
                                "color": new Color({
                                  "value": 0xFF9A9A9A
                                })
                              }),
                              "data": "欢乐牧场自助餐厅"
                            })
                          }))),
                          new Container({
                            "height": 32,
                            "padding": (this.__k14 || (this.__k14 = EdgeInsets.symmetric({
                              "horizontal": 15
                            }))),
                            "decoration": new BoxDecoration({
                              "color": (this.__k15 || (this.__k15 = new Color({
                                "value": 0xFFFFD400
                              }))),
                              "borderRadius": BorderRadius.circular({
                                "radius": 16
                              })
                            }),
                            "alignment": Alignment.center,
                            "child": (this.__k16 || (this.__k16 = new Text({
                              "data": "搜索",
                              "style": new TextStyle({
                                "fontSize": 12.5,
                                "fontWeight": FontWeight.w600,
                                "color": new Color({
                                  "value": 0xFF3D2F00
                                })
                              })
                            })))
                          })
                        ]
                      })
                    })
                  }),
                  (this.__k17 || (this.__k17 = new SizedBox({
                    "width": 6
                  }))),
                  (this.__k18 || (this.__k18 = new Icon({
                    "color": new Color({
                      "value": 0xFF222222
                    }),
                    "icon": Icons.qr_code_scanner_rounded,
                    "size": 24
                  })))
                ]
              })
            }),
            (this.__k19 || (this.__k19 = new _HomeCats({}))),
            (this.__k20 || (this.__k20 = new SizedBox({
              "height": 4
            }))),
            new Row({
              "mainAxisAlignment": MainAxisAlignment.center,
              "children": [
                new Container({
                  "width": 12,
                  "height": 3,
                  "decoration": new BoxDecoration({
                    "color": (this.__k21 || (this.__k21 = new Color({
                      "value": 0xFF8A7A2E
                    }))),
                    "borderRadius": BorderRadius.circular({
                      "radius": 2
                    })
                  })
                }),
                (this.__k22 || (this.__k22 = new SizedBox({
                  "width": 4
                }))),
                new Container({
                  "width": 12,
                  "height": 3,
                  "decoration": new BoxDecoration({
                    "color": (this.__k23 || (this.__k23 = new Color({
                      "value": 0xFFE3D8A8
                    }))),
                    "borderRadius": BorderRadius.circular({
                      "radius": 2
                    })
                  })
                })
              ]
            }),
            (this.__k24 || (this.__k24 = new SizedBox({
              "height": 6
            })))
          ]
        })
      })
    });
  }
}

// 组件 _HomeCats
export class _HomeCats extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return (this.__k0 || (this.__k0 = new Column({
      "children": [
        new Padding({
          "padding": EdgeInsets.symmetric({
            "horizontal": 6
          }),
          "child": new Row({
            "children": [
              new Expanded({
                "child": new _HomeCat({
                  "emoji": "🥡",
                  "label": "外卖",
                  "route": MpRoutes.waimai,
                  "bg": new Color({
                    "value": 0xFFFFF3B0
                  })
                })
              }),
              new Expanded({
                "child": new _HomeCat({
                  "emoji": "🎟️",
                  "label": "团购",
                  "route": MpRoutes.tuangou,
                  "bg": new Color({
                    "value": 0xFFFFF6CC
                  })
                })
              }),
              new Expanded({
                "child": new _HomeCat({
                  "emoji": "🏨",
                  "label": "酒店民宿",
                  "route": MpRoutes.travel,
                  "bg": new Color({
                    "value": 0xFFE8F1FF
                  })
                })
              }),
              new Expanded({
                "child": new _HomeCat({
                  "emoji": "⚡",
                  "label": "闪购",
                  "route": MpRoutes.flash,
                  "bg": new Color({
                    "value": 0xFFFFF1D6
                  })
                })
              }),
              new Expanded({
                "child": new _HomeCat({
                  "emoji": "💊",
                  "label": "看病买药",
                  "route": "",
                  "bg": new Color({
                    "value": 0xFFFFF0E6
                  })
                })
              })
            ]
          })
        }),
        new SizedBox({
          "height": 8
        }),
        new Padding({
          "padding": EdgeInsets.symmetric({
            "horizontal": 6
          }),
          "child": new Row({
            "children": [
              new Expanded({
                "child": new _HomeCat({
                  "emoji": "🐘",
                  "label": "小象超市",
                  "route": MpRoutes.market,
                  "bg": new Color({
                    "value": 0xFFEAFBF1
                  }),
                  "badge": "车厘子"
                })
              }),
              new Expanded({
                "child": new _HomeCat({
                  "emoji": "🍜",
                  "label": "美食",
                  "route": MpRoutes.tuangou,
                  "bg": new Color({
                    "value": 0xFFFFECEC
                  })
                })
              }),
              new Expanded({
                "child": new _HomeCat({
                  "emoji": "🎡",
                  "label": "休闲玩乐",
                  "route": MpRoutes.leisure,
                  "bg": new Color({
                    "value": 0xFFF3E9FF
                  })
                })
              }),
              new Expanded({
                "child": new _HomeCat({
                  "emoji": "🏛️",
                  "label": "景点游玩",
                  "route": MpRoutes.travel,
                  "bg": new Color({
                    "value": 0xFFE8F4FF
                  }),
                  "badge": "神券"
                })
              }),
              new Expanded({
                "child": new _HomeCat({
                  "emoji": "🎬",
                  "label": "电影演出",
                  "route": MpRoutes.movie,
                  "bg": new Color({
                    "value": 0xFFFFEDF3
                  })
                })
              })
            ]
          })
        }),
        new SizedBox({
          "height": 8
        }),
        new Padding({
          "padding": EdgeInsets.symmetric({
            "horizontal": 6
          }),
          "child": new Row({
            "children": [
              new Expanded({
                "child": new _HomeCat({
                  "emoji": "💆",
                  "label": "按摩足疗",
                  "route": MpRoutes.leisure,
                  "bg": new Color({
                    "value": 0xFFFDE9F2
                  })
                })
              }),
              new Expanded({
                "child": new _HomeCat({
                  "emoji": "✈️",
                  "label": "机票火车票",
                  "route": MpRoutes.travel,
                  "bg": new Color({
                    "value": 0xFFE7F2FF
                  })
                })
              }),
              new Expanded({
                "child": new _HomeCat({
                  "emoji": "🏃",
                  "label": "跑腿",
                  "route": MpRoutes.paotui,
                  "bg": new Color({
                    "value": 0xFFFFF6DC
                  })
                })
              }),
              new Expanded({
                "child": new _HomeCat({
                  "emoji": "🍎",
                  "label": "免费水果",
                  "route": "",
                  "bg": new Color({
                    "value": 0xFFEAF8E7
                  })
                })
              }),
              new Expanded({
                "child": new _HomeCat({
                  "emoji": "🏖️",
                  "label": "旅游度假",
                  "route": MpRoutes.travel,
                  "bg": new Color({
                    "value": 0xFFE6F7FA
                  })
                })
              })
            ]
          })
        })
      ]
    })));
  }
}

// 组件 _HomeCat
export class _HomeCat extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.emoji = (args && args.emoji !== undefined) ? args.emoji : '';
    this.label = (args && args.label !== undefined) ? args.label : '';
    this.route = (args && args.route !== undefined) ? args.route : '';
    this.bg = (args && args.bg !== undefined) ? args.bg : null;
    this.badge = (args && args.badge !== undefined) ? args.badge : null;
  }
  _open() {
    if ((this.route !== "")) {
      AppNavigator.openPage(this.route);
    }
  }
  build(context) {
    return new InkWell({
      "onTap": () => { return this._open(); },
      "child": new Padding({
        "padding": (this.__k0 || (this.__k0 = EdgeInsets.symmetric({
          "vertical": 4
        }))),
        "child": new Column({
          "children": [
            new Stack({
              "clipBehavior": Clip.none,
              "children": [
                new Container({
                  "width": 46,
                  "height": 46,
                  "decoration": new BoxDecoration({
                    "color": this.bg,
                    "borderRadius": BorderRadius.circular({
                      "radius": 14
                    })
                  }),
                  "alignment": Alignment.center,
                  "child": new Text({
                    "style": (this.__k1 || (this.__k1 = new TextStyle({
                      "fontSize": 25
                    }))),
                    "data": this.emoji
                  })
                }),
                ...((__nn(this.badge) != null) ? [new Positioned({
                    "top": (-7),
                    "right": (-8),
                    "child": new Container({
                      "padding": (this.__k2 || (this.__k2 = EdgeInsets.symmetric({
                        "horizontal": 3,
                        "vertical": 1
                      }))),
                      "decoration": new BoxDecoration({
                        "color": (this.__k3 || (this.__k3 = new Color({
                          "value": 0xFFFF4B2B
                        }))),
                        "borderRadius": BorderRadius.circular({
                          "radius": 4
                        })
                      }),
                      "child": new Text({
                        "style": (this.__k4 || (this.__k4 = new TextStyle({
                          "color": new Color({
                            "value": 0xFFFFFFFF
                          }),
                          "fontSize": 8
                        }))),
                        "data": this.badge
                      })
                    })
                  })] : [])
              ]
            }),
            (this.__k5 || (this.__k5 = new SizedBox({
              "height": 5
            }))),
            new Text({
              "style": (this.__k6 || (this.__k6 = new TextStyle({
                "color": new Color({
                  "value": 0xFF2A2A2A
                }),
                "fontSize": 11
              }))),
              "data": this.label
            })
          ]
        })
      })
    });
  }
}

