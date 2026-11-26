// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/pages/leisure_page.dart 自动生成
// 重新生成：dart run build_runner build

import { MpColors } from '../widgets/mp_ui.js';
import { AppNavigator } from '../base/app_navigator.js';
import { MpSubNav } from '../widgets/mp_ui.js';
import { MpThumb } from '../widgets/mp_ui.js';
import { Alignment, Axis, Border, BorderRadius, BoxDecoration, BoxFit, BoxShape, ClipRRect, Color, Colors, Column, Container, CrossAxisAlignment, EdgeInsets, Expanded, Flexible, FontWeight, Icon, IconButton, Icons, Image, LinearGradient, ListView, MainAxisAlignment, Padding, Positioned, Radius, Row, SafeArea, Scaffold, SingleChildScrollView, SizedBox, Spacer, Stack, StatelessWidget, Text, TextDecoration, TextOverflow, TextSpan, TextStyle, double } from '../flutter.js';

// 组件 LeisurePage
export class LeisurePage extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return new Scaffold({
      "backgroundColor": MpColors.bg,
      "body": new Stack({
        "children": [
          new Column({
            "children": [
              (this.__k0 || (this.__k0 = new _LeisureHeader({}))),
              new Expanded({
                "child": new ListView({
                  "padding": EdgeInsets.zero,
                  "children": [
                    new _LeisureSheet({}),
                    new SizedBox({
                      "height": 10
                    })
                  ]
                })
              }),
              (this.__k1 || (this.__k1 = new MpSubNav({
                "active": 0,
                "items": [
                  "🎡|休闲玩乐",
                  "🎟️|优惠",
                  "✦|小团",
                  "📍|附近活动",
                  "📋|订单"
                ]
              })))
            ]
          }),
          (this.__k2 || (this.__k2 = new Positioned({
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
  }
  build(context) {
    return new Container({
      "decoration": (this.__k0 || (this.__k0 = new BoxDecoration({
        "borderRadius": BorderRadius.vertical({
          "top": Radius.circular({
            "radius": 14
          })
        }),
        "color": new Color({
          "value": 0xFFFFFFFF
        })
      }))),
      "padding": (this.__k1 || (this.__k1 = EdgeInsets.only({
        "top": 8
      }))),
      "child": new Column({
        "children": [
          (this.__k2 || (this.__k2 = new _CatGrid({}))),
          new Row({
            "mainAxisAlignment": MainAxisAlignment.center,
            "children": [
              new Container({
                "width": 14,
                "height": 3,
                "decoration": new BoxDecoration({
                  "color": (this.__k3 || (this.__k3 = new Color({
                    "value": 0xFFFF6B2C
                  }))),
                  "borderRadius": BorderRadius.circular({
                    "radius": 2
                  })
                })
              }),
              (this.__k4 || (this.__k4 = new SizedBox({
                "width": 4
              }))),
              new Container({
                "width": 14,
                "height": 3,
                "decoration": new BoxDecoration({
                  "color": (this.__k5 || (this.__k5 = new Color({
                    "value": 0xFFEDEDED
                  }))),
                  "borderRadius": BorderRadius.circular({
                    "radius": 2
                  })
                })
              })
            ]
          }),
          (this.__k6 || (this.__k6 = new SizedBox({
            "height": 8
          }))),
          (this.__k7 || (this.__k7 = new SingleChildScrollView({
            "child": new Row({
              "children": [
                new _FilterChip({
                  "text": "全部",
                  "active": true
                }),
                new _FilterChip({
                  "text": "推拿养生"
                }),
                new _FilterChip({
                  "text": "SPA"
                }),
                new _FilterChip({
                  "text": "休闲足浴"
                })
              ]
            }),
            "padding": EdgeInsets.symmetric({
              "horizontal": 12
            }),
            "scrollDirection": Axis.horizontal
          }))),
          (this.__k6 || (this.__k6 = new SizedBox({
            "height": 8
          }))),
          (this.__k8 || (this.__k8 = new SingleChildScrollView({
            "child": new Row({
              "children": [
                new Text({
                  "style": new TextStyle({
                    "fontSize": 11.5,
                    "color": new Color({
                      "value": 0xFF555555
                    })
                  }),
                  "data": "附近"
                }),
                new SizedBox({
                  "width": 14
                }),
                new Text({
                  "style": new TextStyle({
                    "fontSize": 11.5,
                    "color": new Color({
                      "value": 0xFF555555
                    })
                  }),
                  "data": "智能排序"
                }),
                new SizedBox({
                  "width": 14
                }),
                new Text({
                  "style": new TextStyle({
                    "fontSize": 11.5,
                    "color": new Color({
                      "value": 0xFF555555
                    })
                  }),
                  "data": "筛选"
                }),
                new SizedBox({
                  "width": 14
                }),
                new Text({
                  "style": new TextStyle({
                    "fontSize": 11.5,
                    "color": new Color({
                      "value": 0xFFFF6B2C
                    })
                  }),
                  "data": "🕐 1小时内可订"
                }),
                new SizedBox({
                  "width": 14
                }),
                new Text({
                  "style": new TextStyle({
                    "fontSize": 11.5,
                    "color": new Color({
                      "value": 0xFFFF6B2C
                    })
                  }),
                  "data": "神券"
                })
              ]
            }),
            "padding": EdgeInsets.symmetric({
              "horizontal": 12
            }),
            "scrollDirection": Axis.horizontal
          }))),
          (this.__k9 || (this.__k9 = new SizedBox({
            "height": 6
          }))),
          (this.__k10 || (this.__k10 = new _StoreCard({
            "desc1": "【手艺绽放】镇店团队",
            "desc2": "【即刻预约】过程很放松",
            "discount1": "6.6折",
            "discount2": "4.9折",
            "distance": "直线 5.2km",
            "image": "assets/spa.jpg",
            "name": "洛尘轩轻奢SPA养生",
            "old1": "¥329",
            "old2": "¥399",
            "price1": "215",
            "price2": "194",
            "rating": "3.4分",
            "sold": "400+人消费",
            "tags": [
              "精油SPA",
              "珠江路沿线"
            ]
          }))),
          (this.__k11 || (this.__k11 = new _StoreCard({
            "desc1": "除湿拔罐 15 分钟",
            "desc2": "全身任选刮痧 | 祛湿刮痧",
            "discount1": "2.8折",
            "discount2": "4.2折",
            "distance": "直线 4.2km",
            "image": "assets/spa.jpg",
            "name": "凯康盲人推拿",
            "old1": "¥53.6",
            "old2": "¥58",
            "price1": "14.9",
            "price2": "23.8",
            "rating": "暂无星级",
            "sold": "3人消费",
            "tags": [
              "推拿养生",
              "鼓楼区"
            ]
          })))
        ]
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
    this.image = (args && args.image !== undefined) ? args.image : '';
    this.name = (args && args.name !== undefined) ? args.name : '';
    this.rating = (args && args.rating !== undefined) ? args.rating : '';
    this.sold = (args && args.sold !== undefined) ? args.sold : '';
    this.tags = (args && args.tags !== undefined) ? args.tags : [];
    this.distance = (args && args.distance !== undefined) ? args.distance : '';
    this.price1 = (args && args.price1 !== undefined) ? args.price1 : '';
    this.discount1 = (args && args.discount1 !== undefined) ? args.discount1 : '';
    this.old1 = (args && args.old1 !== undefined) ? args.old1 : '';
    this.desc1 = (args && args.desc1 !== undefined) ? args.desc1 : '';
    this.price2 = (args && args.price2 !== undefined) ? args.price2 : '';
    this.discount2 = (args && args.discount2 !== undefined) ? args.discount2 : '';
    this.old2 = (args && args.old2 !== undefined) ? args.old2 : '';
    this.desc2 = (args && args.desc2 !== undefined) ? args.desc2 : '';
  }
  build(context) {
    return new Container({
      "margin": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
        "bottom": 6,
        "left": 12,
        "right": 12,
        "top": 5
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
        }),
        "border": Border.all({
          "color": (this.__k3 || (this.__k3 = new Color({
            "value": 0xFFF0F0F0
          }))),
          "width": 0.6
        })
      }),
      "child": new Row({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          new MpThumb({
            "image": this.image,
            "width": 86,
            "height": 86,
            "radius": 9
          }),
          (this.__k4 || (this.__k4 = new SizedBox({
            "width": 10
          }))),
          new Expanded({
            "child": new Column({
              "crossAxisAlignment": CrossAxisAlignment.start,
              "children": [
                new Row({
                  "children": [
                    new Expanded({
                      "child": new Text({
                        "maxLines": 1,
                        "overflow": TextOverflow.ellipsis,
                        "style": (this.__k5 || (this.__k5 = new TextStyle({
                          "fontSize": 14.5,
                          "fontWeight": FontWeight.w700
                        }))),
                        "data": this.name
                      })
                    }),
                    new Text({
                      "style": (this.__k6 || (this.__k6 = new TextStyle({
                        "color": new Color({
                          "value": 0xFF999999
                        }),
                        "fontSize": 9
                      }))),
                      "data": this.distance
                    })
                  ]
                }),
                (this.__k7 || (this.__k7 = new SizedBox({
                  "height": 3
                }))),
                Text.rich({
                  "style": (this.__k10 || (this.__k10 = new TextStyle({
                    "fontSize": 9.5
                  }))),
                  "textSpan": new TextSpan({
                    "children": [
                      new TextSpan({
                        "text": this.rating,
                        "style": (this.__k8 || (this.__k8 = new TextStyle({
                          "color": new Color({
                            "value": 0xFFFF7A00
                          }),
                          "fontWeight": FontWeight.w600
                        })))
                      }),
                      new TextSpan({
                        "text": "  " + this.sold,
                        "style": (this.__k9 || (this.__k9 = new TextStyle({
                          "color": new Color({
                            "value": 0xFF999999
                          })
                        })))
                      })
                    ]
                  })
                }),
                (this.__k11 || (this.__k11 = new SizedBox({
                  "height": 5
                }))),
                new Row({
                  "children": [
                    ...(() => { var out = []; for (let tag of this.tags) { out.push.apply(out, [new Container({
                            "margin": (this.__k12 || (this.__k12 = EdgeInsets.only({
                              "right": 4
                            }))),
                            "padding": (this.__k13 || (this.__k13 = EdgeInsets.symmetric({
                              "horizontal": 4,
                              "vertical": 1
                            }))),
                            "decoration": new BoxDecoration({
                              "color": (this.__k14 || (this.__k14 = new Color({
                                "value": 0xFFF5F5F5
                              }))),
                              "borderRadius": BorderRadius.circular({
                                "radius": 3
                              })
                            }),
                            "child": new Text({
                              "style": (this.__k15 || (this.__k15 = new TextStyle({
                                "color": new Color({
                                  "value": 0xFF777777
                                }),
                                "fontSize": 8.5
                              }))),
                              "data": tag
                            })
                          })]); } return out; })()
                  ]
                }),
                new _DealLine({
                  "price": this.price1,
                  "discount": this.discount1,
                  "oldPrice": this.old1,
                  "desc": this.desc1
                }),
                new _DealLine({
                  "price": this.price2,
                  "discount": this.discount2,
                  "oldPrice": this.old2,
                  "desc": this.desc2
                })
              ]
            })
          })
        ]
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
    this.price = (args && args.price !== undefined) ? args.price : '';
    this.discount = (args && args.discount !== undefined) ? args.discount : '';
    this.oldPrice = (args && args.oldPrice !== undefined) ? args.oldPrice : '';
    this.desc = (args && args.desc !== undefined) ? args.desc : '';
  }
  build(context) {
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
                  "text": this.price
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
            "data": this.discount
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
            "data": this.oldPrice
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
                "data": this.desc
              })
            })
          })
        ]
      })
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
    this.text = (args && args.text !== undefined) ? args.text : '';
    this.active = (args && args.active !== undefined) ? args.active : false;
  }
  build(context) {
    return new Container({
      "margin": (this.__k0 || (this.__k0 = EdgeInsets.only({
        "right": 8
      }))),
      "padding": (this.__k1 || (this.__k1 = EdgeInsets.symmetric({
        "horizontal": 10,
        "vertical": 4
      }))),
      "decoration": new BoxDecoration({
        "color": this.active ? (this.__k2 || (this.__k2 = new Color({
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
          "color": this.active ? (this.__k4 || (this.__k4 = new Color({
            "value": 0xFFFF6B2C
          }))) : (this.__k5 || (this.__k5 = new Color({
            "value": 0xFF555555
          }))),
          "fontWeight": this.active ? FontWeight.w600 : FontWeight.w400
        }),
        "data": this.text
      })
    });
  }
}

// 组件 _CatGrid
export class _CatGrid extends StatelessWidget {
  constructor(args) {
    super(args);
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
            "children": [
              ...(() => { var out = []; for (let i = 0; (i < 5); (i++)) { out.push.apply(out, [new Expanded({
                      "child": new _LCat({
                        "emoji": _CatGrid._cats[i].$1,
                        "label": _CatGrid._cats[i].$2
                      })
                    })]); } return out; })()
            ]
          }),
          (this.__k1 || (this.__k1 = new SizedBox({
            "height": 12
          }))),
          new Row({
            "children": [
              ...(() => { var out = []; for (let i = 5; (i < 10); (i++)) { out.push.apply(out, [new Expanded({
                      "child": new _LCat({
                        "emoji": _CatGrid._cats[i].$1,
                        "label": _CatGrid._cats[i].$2
                      })
                    })]); } return out; })()
            ]
          })
        ]
      })
    });
  }
}
_CatGrid._cats = [{"$1": "👍", "$2": "推荐"}, {"$1": "💆", "$2": "按摩足疗"}, {"$1": "🛁", "$2": "洗浴汗蒸"}, {"$1": "🎤", "$2": "KTV"}, {"$1": "💻", "$2": "网吧电竞"}, {"$1": "🎬", "$2": "私人影院"}, {"$1": "🎱", "$2": "台球馆"}, {"$1": "🃏", "$2": "棋牌室"}, {"$1": "🧩", "$2": "组局活动"}, {"$1": "🎭", "$2": "演出赛事"}];

// 组件 _LCat
export class _LCat extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.emoji = (args && args.emoji !== undefined) ? args.emoji : '';
    this.label = (args && args.label !== undefined) ? args.label : '';
  }
  build(context) {
    return new Column({
      "children": [
        new Text({
          "style": (this.__k0 || (this.__k0 = new TextStyle({
            "fontSize": 24
          }))),
          "data": this.emoji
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
          "data": this.label
        })
      ]
    });
  }
}

// 组件 _LeisureHeader
export class _LeisureHeader extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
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
                  (this.__k3 || (this.__k3 = new Text({
                    "data": "休闲玩乐",
                    "style": new TextStyle({
                      "fontSize": 18,
                      "fontWeight": FontWeight.w700,
                      "color": Colors.white
                    })
                  }))),
                  (this.__k4 || (this.__k4 = new SizedBox({
                    "width": 6
                  }))),
                  (this.__k5 || (this.__k5 = new Text({
                    "data": "📍 跃新园小区",
                    "style": new TextStyle({
                      "fontSize": 10,
                      "color": new Color({
                        "value": 0xBFFFFFFF
                      })
                    })
                  }))),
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
                      "child": (this.__k10 || (this.__k10 = new Row({
                        "children": [
                          new Text({
                            "style": new TextStyle({
                              "fontSize": 13
                            }),
                            "data": "🔥"
                          }),
                          new SizedBox({
                            "width": 6
                          }),
                          new Text({
                            "style": new TextStyle({
                              "fontSize": 12.5,
                              "color": new Color({
                                "value": 0xFF666666
                              })
                            }),
                            "data": "密室主题榜全新发布"
                          })
                        ]
                      })))
                    })
                  }),
                  (this.__k11 || (this.__k11 = new SizedBox({
                    "width": 8
                  }))),
                  new Container({
                    "height": 34,
                    "padding": (this.__k12 || (this.__k12 = EdgeInsets.symmetric({
                      "horizontal": 16
                    }))),
                    "alignment": Alignment.center,
                    "decoration": new BoxDecoration({
                      "color": MpColors.yellow,
                      "borderRadius": BorderRadius.circular({
                        "radius": 17
                      })
                    }),
                    "child": (this.__k13 || (this.__k13 = new Text({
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
              "padding": (this.__k14 || (this.__k14 = EdgeInsets.fromLTRB({
                "bottom": 0,
                "left": 12,
                "right": 12,
                "top": 10
              }))),
              "child": new ClipRRect({
                "borderRadius": (this.__k15 || (this.__k15 = BorderRadius.vertical({
                  "top": Radius.circular({
                    "radius": 12
                  })
                }))),
                "child": Image.asset({
                  "width": double.infinity,
                  "height": 94,
                  "fit": BoxFit.cover,
                  "name": "assets/escape.jpg"
                })
              })
            })
          ]
        })
      })
    });
  }
}

