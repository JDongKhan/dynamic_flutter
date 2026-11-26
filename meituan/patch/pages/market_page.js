// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/pages/market_page.dart 自动生成
// 重新生成：dart run build_runner build

import { MpColors } from '../widgets/mp_ui.js';
import { AppNavigator } from '../base/app_navigator.js';
import { MpSubNav } from '../widgets/mp_ui.js';
import { MpThumb } from '../widgets/mp_ui.js';
import { MpSection } from '../widgets/mp_ui.js';
import { Align, Alignment, Border, BorderRadius, BoxDecoration, BoxFit, BoxShape, ClipRRect, Color, Colors, Column, Container, CrossAxisAlignment, DecoratedBox, EdgeInsets, Expanded, FontWeight, Icon, IconButton, Icons, Image, LinearGradient, ListView, Padding, Positioned, Radius, Row, SafeArea, Scaffold, SizedBox, Spacer, Stack, StatelessWidget, Text, TextOverflow, TextStyle, double } from '../flutter.js';

// 组件 MarketPage
export class MarketPage extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return new Scaffold({
      "backgroundColor": MpColors.bg,
      "body": new Column({
        "children": [
          (this.__k0 || (this.__k0 = new _MarketHeader({}))),
          new Expanded({
            "child": new ListView({
              "padding": (this.__k1 || (this.__k1 = EdgeInsets.only({
                "bottom": 10
              }))),
              "children": [
                new _MemberCard({}),
                new _MarketCats({}),
                new _CherryBanner({}),
                new _MarketCols({}),
                new SizedBox({
                  "height": 8
                })
              ]
            })
          }),
          (this.__k2 || (this.__k2 = new MpSubNav({
            "active": 0,
            "items": [
              "👍|推荐",
              "▦|分类",
              "🛡️|不回本包退",
              "🛒|购物车",
              "🙂|我的"
            ]
          })))
        ]
      })
    });
  }
}

// 组件 _MarketCols
export class _MarketCols extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return (this.__k0 || (this.__k0 = new Padding({
      "child": new Row({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          new Expanded({
            "child": new _MarketCol({
              "title": "🌙 夜场秒杀",
              "sub": "每晚6点 准时开抢",
              "images": [
                "assets/tomato_mix.jpg",
                "assets/veg.jpg"
              ]
            })
          }),
          new SizedBox({
            "width": 8
          }),
          new Expanded({
            "child": new _MarketCol({
              "title": "✅ 严选好物",
              "sub": "品质保障 · 假一赔十",
              "images": [
                "assets/latte.jpg",
                "assets/tomato_plain.jpg"
              ]
            })
          }),
          new SizedBox({
            "width": 8
          }),
          new Expanded({
            "child": new DecoratedBox({
              "decoration": new BoxDecoration({
                "gradient": new LinearGradient({
                  "begin": Alignment.topLeft,
                  "end": Alignment.bottomRight,
                  "colors": [
                    new Color({
                      "value": 0xFFFFF5D6
                    }),
                    new Color({
                      "value": 0xFFFFE9A8
                    })
                  ]
                }),
                "borderRadius": BorderRadius.all({
                  "radius": Radius.circular({
                    "radius": 12
                  })
                })
              }),
              "child": new Padding({
                "padding": EdgeInsets.all({
                  "value": 9
                }),
                "child": new Column({
                  "crossAxisAlignment": CrossAxisAlignment.start,
                  "children": [
                    new Text({
                      "style": new TextStyle({
                        "fontSize": 13,
                        "fontWeight": FontWeight.w700
                      }),
                      "data": "🎫 领券"
                    }),
                    new SizedBox({
                      "height": 4
                    }),
                    new Text({
                      "style": new TextStyle({
                        "fontSize": 9,
                        "color": new Color({
                          "value": 0xFF999999
                        })
                      }),
                      "data": "福利中心 · 每天领"
                    }),
                    new SizedBox({
                      "height": 6
                    }),
                    new Text({
                      "style": new TextStyle({
                        "fontSize": 26
                      }),
                      "data": "🧧"
                    })
                  ]
                })
              })
            })
          })
        ]
      }),
      "padding": EdgeInsets.fromLTRB({
        "left": 8,
        "top": 8,
        "right": 8,
        "bottom": 0
      })
    })));
  }
}

// 组件 _MarketCol
export class _MarketCol extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.title = (args && args.title !== undefined) ? args.title : '';
    this.sub = (args && args.sub !== undefined) ? args.sub : '';
    this.images = (args && args.images !== undefined) ? args.images : [];
  }
  build(context) {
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
            "data": this.title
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
            "data": this.sub
          }),
          (this.__k5 || (this.__k5 = new SizedBox({
            "height": 8
          }))),
          new Row({
            "children": [
              new _MarketThumb({
                "image": this.images.first
              }),
              (this.__k6 || (this.__k6 = new SizedBox({
                "width": 5
              }))),
              new _MarketThumb({
                "image": this.images.last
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
  }
  build(context) {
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
              "name": "assets/cherries.jpg"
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
                "child": (this.__k3 || (this.__k3 = new Text({
                  "data": "GO ›",
                  "style": new TextStyle({
                    "fontSize": 10,
                    "fontWeight": FontWeight.w700,
                    "color": new Color({
                      "value": 0xFFC0392B
                    })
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

// 组件 _MarketCats
export class _MarketCats extends StatelessWidget {
  constructor(args) {
    super(args);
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
      "child": new Column({
        "children": [
          ...(() => { var out = []; for (let row = 0; (row < 3); (row++)) { out.push.apply(out, [...((row > 0) ? [(this.__k2 || (this.__k2 = new SizedBox({
                    "height": 12
                  })))] : []), new Row({
                  "children": [
                    ...(() => { var out = []; for (let i = 0; (i < 5); (i++)) { out.push.apply(out, [new Expanded({
                            "child": new _MCat({
                              "emoji": _MarketCats._cats[((row * 5) + i)].$1,
                              "label": _MarketCats._cats[((row * 5) + i)].$2,
                              "color": _MarketCats._catColors[__mod((((row * 5) + i)), _MarketCats._catColors.length)]
                            })
                          })]); } return out; })()
                  ]
                })]); } return out; })()
        ]
      })
    });
  }
}
_MarketCats._cats = [{"$1": "🍒", "$2": "水果鲜花"}, {"$1": "🥦", "$2": "蔬菜豆制品"}, {"$1": "🥩", "$2": "肉禽蛋"}, {"$1": "🐟", "$2": "海鲜水产"}, {"$1": "🥛", "$2": "乳品烘焙"}, {"$1": "🍱", "$2": "熟食快手菜"}, {"$1": "🥟", "$2": "冻品面点"}, {"$1": "🍺", "$2": "酒水饮料"}, {"$1": "🍪", "$2": "休闲零食"}, {"$1": "🍚", "$2": "粮油调味"}, {"$1": "🍲", "$2": "火锅到家"}, {"$1": "🐘", "$2": "小象独家"}, {"$1": "🧴", "$2": "日用清洁"}, {"$1": "💄", "$2": "个护美妆"}, {"$1": "🥗", "$2": "轻食沙拉"}];
_MarketCats._catColors = [new Color({value: 0xFFFFF4E6}), new Color({value: 0xFFEFF8E9}), new Color({value: 0xFFEAF4FF}), new Color({value: 0xFFFFEFEF})];

// 组件 _MCat
export class _MCat extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.emoji = (args && args.emoji !== undefined) ? args.emoji : '';
    this.label = (args && args.label !== undefined) ? args.label : '';
    this.color = (args && args.color !== undefined) ? args.color : null;
  }
  build(context) {
    return new Column({
      "children": [
        new Container({
          "width": 50,
          "height": 50,
          "decoration": new BoxDecoration({
            "color": this.color,
            "shape": BoxShape.circle
          }),
          "alignment": Alignment.center,
          "child": new Text({
            "style": (this.__k0 || (this.__k0 = new TextStyle({
              "fontSize": 25
            }))),
            "data": this.emoji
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
          "data": this.label
        })
      ]
    });
  }
}

// 组件 _MemberCard
export class _MemberCard extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return new Container({
      "margin": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 8,
        "right": 8,
        "top": 8
      }))),
      "padding": (this.__k1 || (this.__k1 = EdgeInsets.all({
        "value": 12
      }))),
      "decoration": new BoxDecoration({
        "gradient": (this.__k2 || (this.__k2 = new LinearGradient({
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
          "color": (this.__k3 || (this.__k3 = new Color({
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
                "decoration": (this.__k4 || (this.__k4 = new BoxDecoration({
                  "color": new Color({
                    "value": 0xFF7A5B12
                  }),
                  "shape": BoxShape.circle
                }))),
                "child": (this.__k5 || (this.__k5 = new Text({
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
              (this.__k6 || (this.__k6 = new SizedBox({
                "width": 6
              }))),
              (this.__k7 || (this.__k7 = new Text({
                "data": "小象会员专享权益",
                "style": new TextStyle({
                  "fontSize": 15,
                  "fontWeight": FontWeight.w800,
                  "color": new Color({
                    "value": 0xFF6B4A00
                  })
                })
              }))),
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
                "child": (this.__k11 || (this.__k11 = new Text({
                  "data": "去开卡",
                  "style": new TextStyle({
                    "fontSize": 10.5,
                    "fontWeight": FontWeight.w600,
                    "color": new Color({
                      "value": 0xFFFFE6A8
                    })
                  })
                })))
              })
            ]
          }),
          (this.__k12 || (this.__k12 = new Align({
            "alignment": Alignment.centerLeft,
            "child": new Padding({
              "padding": EdgeInsets.only({
                "top": 4
              }),
              "child": new Text({
                "style": new TextStyle({
                  "fontSize": 10,
                  "color": new Color({
                    "value": 0xFFA07C2E
                  })
                }),
                "data": "预计年省1025元，不回本包退"
              })
            })
          }))),
          (this.__k13 || (this.__k13 = new SizedBox({
            "height": 10
          }))),
          (this.__k14 || (this.__k14 = new Row({
            "children": [
              new Expanded({
                "child": new _MemberTile({
                  "emoji": "🏷️",
                  "label": "会员折上折"
                })
              }),
              new SizedBox({
                "width": 6
              }),
              new Expanded({
                "child": new _MemberTile({
                  "emoji": "🚚",
                  "label": "周周免运费"
                })
              }),
              new SizedBox({
                "width": 6
              }),
              new Expanded({
                "child": new _MemberTile({
                  "emoji": "🛡️",
                  "label": "不回本包退"
                })
              }),
              new SizedBox({
                "width": 6
              }),
              new Expanded({
                "child": new _MemberTile({
                  "emoji": "🎧",
                  "label": "专属客服"
                })
              })
            ]
          })))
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
    this.emoji = (args && args.emoji !== undefined) ? args.emoji : '';
    this.label = (args && args.label !== undefined) ? args.label : '';
  }
  build(context) {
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
            "data": this.emoji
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
            "data": this.label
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
  }
  build(context) {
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
                  (this.__k3 || (this.__k3 = new Text({
                    "data": "小象超市",
                    "style": new TextStyle({
                      "fontSize": 19,
                      "fontWeight": FontWeight.w700
                    })
                  }))),
                  (this.__k4 || (this.__k4 = new SizedBox({
                    "width": 4
                  }))),
                  (this.__k5 || (this.__k5 = new Text({
                    "data": "📍 跃新园小区-4栋",
                    "style": new TextStyle({
                      "fontSize": 11,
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
                      "child": (this.__k11 || (this.__k11 = new Row({
                        "children": [
                          new Icon({
                            "size": 16,
                            "color": new Color({
                              "value": 0xFF555555
                            }),
                            "icon": Icons.qr_code_scanner_rounded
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
                                  "value": 0xFFB0B0B0
                                })
                              }),
                              "data": "车厘子礼盒139.9元"
                            })
                          })
                        ]
                      })))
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
                    "child": (this.__k14 || (this.__k14 = new Text({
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
            })
          ]
        })
      })
    });
  }
}

