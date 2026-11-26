// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/pages/waimai_page.dart 自动生成
// 重新生成：dart run build_runner build

import { MpColors } from '../widgets/mp_ui.js';
import { MpSubNav } from '../widgets/mp_ui.js';
import { MpTag } from '../widgets/mp_ui.js';
import { MpThumb } from '../widgets/mp_ui.js';
import { MpSubHeader } from '../widgets/mp_ui.js';
import { Alignment, Border, BorderRadius, BoxDecoration, BoxFit, BoxShape, Center, Clip, Color, Colors, Column, Container, CrossAxisAlignment, DecoratedBox, EdgeInsets, Expanded, FontWeight, Icon, Icons, Image, LinearGradient, ListView, MainAxisAlignment, MainAxisSize, Padding, Positioned, Radius, Row, Scaffold, SizedBox, Spacer, Stack, StatelessWidget, Text, TextOverflow, TextSpan, TextStyle, Wrap, double } from '../flutter.js';

// 模型 _CatData
export class _CatData {
  constructor(args) {
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.emoji = (args && args.emoji !== undefined) ? args.emoji : '';
    this.label = (args && args.label !== undefined) ? args.label : '';
    this.c1 = (args && args.c1 !== undefined) ? args.c1 : null;
    this.c2 = (args && args.c2 !== undefined) ? args.c2 : null;
  }
}

// 组件 WaimaiPage
export class WaimaiPage extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return new Scaffold({
      "backgroundColor": MpColors.bg,
      "body": new Column({
        "children": [
          (this.__k0 || (this.__k0 = new _WaimaiHeader({}))),
          new Expanded({
            "child": new ListView({
              "padding": (this.__k1 || (this.__k1 = EdgeInsets.only({
                "bottom": 10
              }))),
              "children": [
                new _CatRow({}),
                new _DualCards({}),
                new _NearbyTitle({}),
                new _MerchantCard({}),
                new _CoffeeBanner({})
              ]
            })
          }),
          (this.__k2 || (this.__k2 = new MpSubNav({
            "active": 0,
            "items": [
              "🥡|外卖",
              "🎟️|神券",
              "📋|订单",
              "🙂|我的"
            ]
          })))
        ]
      })
    });
  }
}

// 组件 _CoffeeBanner
export class _CoffeeBanner extends StatelessWidget {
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
      "padding": (this.__k1 || (this.__k1 = EdgeInsets.symmetric({
        "horizontal": 12,
        "vertical": 9
      }))),
      "decoration": new BoxDecoration({
        "gradient": (this.__k2 || (this.__k2 = new LinearGradient({
          "colors": [
            new Color({
              "value": 0xFFFFF0C2
            }),
            new Color({
              "value": 0xFFFFD84D
            })
          ]
        }))),
        "borderRadius": BorderRadius.circular({
          "radius": 12
        })
      }),
      "child": new Row({
        "children": [
          (this.__k3 || (this.__k3 = new Text({
            "data": "☕",
            "style": new TextStyle({
              "fontSize": 26
            })
          }))),
          (this.__k4 || (this.__k4 = new SizedBox({
            "width": 8
          }))),
          new Expanded({
            "child": Text.rich({
              "style": (this.__k6 || (this.__k6 = new TextStyle({
                "color": new Color({
                  "value": 0xFF5A3D00
                }),
                "fontSize": 15,
                "fontWeight": FontWeight.w800
              }))),
              "textSpan": (this.__k5 || (this.__k5 = new TextSpan({
                "children": [
                  new TextSpan({
                    "text": "大牌咖啡 每日"
                  }),
                  new TextSpan({
                    "text": "五折",
                    "style": new TextStyle({
                      "color": new Color({
                        "value": 0xFFE2371E
                      })
                    })
                  }),
                  new TextSpan({
                    "text": "起"
                  })
                ]
              })))
            })
          }),
          new Container({
            "padding": (this.__k7 || (this.__k7 = EdgeInsets.symmetric({
              "horizontal": 12,
              "vertical": 5
            }))),
            "decoration": new BoxDecoration({
              "borderRadius": BorderRadius.circular({
                "radius": 14
              }),
              "border": Border.all({
                "color": (this.__k8 || (this.__k8 = new Color({
                  "value": 0xFF7A5C00
                }))),
                "width": 0.6
              })
            }),
            "child": (this.__k9 || (this.__k9 = new Text({
              "data": "立即抢",
              "style": new TextStyle({
                "fontSize": 11.5,
                "fontWeight": FontWeight.w600,
                "color": new Color({
                  "value": 0xFF5A3D00
                })
              })
            })))
          })
        ]
      })
    });
  }
}

// 组件 _MerchantCard
export class _MerchantCard extends StatelessWidget {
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
      "clipBehavior": Clip.antiAlias,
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
          Image.asset({
            "width": double.infinity,
            "height": 142,
            "fit": BoxFit.cover,
            "name": "assets/skewers.jpg"
          }),
          new Padding({
            "padding": (this.__k2 || (this.__k2 = EdgeInsets.fromLTRB({
              "bottom": 10,
              "left": 10,
              "right": 10,
              "top": 9
            }))),
            "child": new Column({
              "crossAxisAlignment": CrossAxisAlignment.start,
              "children": [
                (this.__k3 || (this.__k3 = new Text({
                  "data": "新疆和田热合曼烧烤(墨香山)",
                  "style": new TextStyle({
                    "fontSize": 15.5,
                    "fontWeight": FontWeight.w700
                  })
                }))),
                (this.__k4 || (this.__k4 = new SizedBox({
                  "height": 5
                }))),
                Text.rich({
                  "style": (this.__k6 || (this.__k6 = new TextStyle({
                    "color": new Color({
                      "value": 0xFF777777
                    }),
                    "fontSize": 10.5
                  }))),
                  "textSpan": (this.__k5 || (this.__k5 = new TextSpan({
                    "children": [
                      new TextSpan({
                        "text": "4.4分",
                        "style": new TextStyle({
                          "color": new Color({
                            "value": 0xFFFF6B00
                          }),
                          "fontWeight": FontWeight.w700
                        })
                      }),
                      new TextSpan({
                        "text": "  月售100+  人均￥32"
                      })
                    ]
                  })))
                }),
                (this.__k7 || (this.__k7 = new SizedBox({
                  "height": 4
                }))),
                (this.__k8 || (this.__k8 = new Row({
                  "children": [
                    new Text({
                      "style": new TextStyle({
                        "fontSize": 10.5,
                        "color": new Color({
                          "value": 0xFF777777
                        })
                      }),
                      "data": "起送￥35"
                    }),
                    new SizedBox({
                      "width": 8
                    }),
                    new Text({
                      "style": new TextStyle({
                        "fontSize": 10.5,
                        "color": new Color({
                          "value": 0xFF777777
                        })
                      }),
                      "data": "免配送费"
                    }),
                    new Spacer({}),
                    new Text({
                      "style": new TextStyle({
                        "fontSize": 10.5,
                        "color": new Color({
                          "value": 0xFF777777
                        })
                      }),
                      "data": "2.6km"
                    }),
                    new SizedBox({
                      "width": 6
                    }),
                    new Text({
                      "style": new TextStyle({
                        "fontSize": 10.5,
                        "color": new Color({
                          "value": 0xFFFF6B00
                        })
                      }),
                      "data": "⚡ 20分钟"
                    })
                  ]
                }))),
                (this.__k7 || (this.__k7 = new SizedBox({
                  "height": 4
                }))),
                (this.__k9 || (this.__k9 = new Row({
                  "children": [
                    new Text({
                      "style": new TextStyle({
                        "fontSize": 10.5,
                        "color": new Color({
                          "value": 0xFF2F7BFF
                        })
                      }),
                      "data": "美团快送"
                    }),
                    new Spacer({}),
                    new Text({
                      "style": new TextStyle({
                        "fontSize": 10.5,
                        "color": new Color({
                          "value": 0xFF777777
                        })
                      }),
                      "data": "月售2000+"
                    })
                  ]
                }))),
                (this.__k10 || (this.__k10 = new SizedBox({
                  "height": 8
                }))),
                new Wrap({
                  "spacing": 4,
                  "runSpacing": 4,
                  "children": [
                    new MpTag({
                      "text": "大众点评高分店铺"
                    }),
                    new MpTag({
                      "text": "点评收录3年"
                    }),
                    new MpTag({
                      "text": "堂食店",
                      "bg": new Color({
                        "value": 0xFFE8F8EF
                      }),
                      "fg": new Color({
                        "value": 0xFF0B9A58
                      })
                    }),
                    new MpTag({
                      "text": "神券 满33减12",
                      "bg": new Color({
                        "value": 0xFFFFF1F0
                      }),
                      "fg": new Color({
                        "value": 0xFFFF3B2F
                      })
                    }),
                    new MpTag({
                      "text": "新客减2"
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

// 组件 _NearbyTitle
export class _NearbyTitle extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return (this.__k0 || (this.__k0 = new Padding({
      "child": new Row({
        "children": [
          new Text({
            "style": new TextStyle({
              "fontSize": 17,
              "fontWeight": FontWeight.w700
            }),
            "data": "附近商家"
          }),
          new SizedBox({
            "width": 6
          }),
          new Text({
            "style": new TextStyle({
              "fontSize": 10.5,
              "color": new Color({
                "value": 0xFFFF6B00
              })
            }),
            "data": "特价外卖"
          }),
          new SizedBox({
            "width": 6
          }),
          new MpTag({
            "text": "一键下单"
          }),
          new Spacer({}),
          new Icon({
            "size": 18,
            "color": new Color({
              "value": 0xFF999999
            }),
            "icon": Icons.more_horiz
          })
        ]
      }),
      "padding": EdgeInsets.fromLTRB({
        "left": 12,
        "top": 12,
        "right": 12,
        "bottom": 0
      })
    })));
  }
}

// 组件 _DualCards
export class _DualCards extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return (this.__k0 || (this.__k0 = new Padding({
      "child": new Row({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          new Expanded({
            "child": new _GCard({
              "title": "晚餐一口价",
              "sub": "0元起送",
              "items": [
                new _GItem({
                  "image": "assets/latte.jpg",
                  "free": true,
                  "name": "瑞幸咖啡",
                  "desc": "茉莉花香拿铁",
                  "price": "12.9",
                  "note": "到手价"
                }),
                new _GItem({
                  "image": "assets/skewers.jpg",
                  "free": true,
                  "name": "阿杜烧烤-龙",
                  "desc": "招牌神串串桶-单",
                  "price": "26.9",
                  "note": "到手价"
                })
              ]
            })
          }),
          new SizedBox({
            "width": 8
          }),
          new Expanded({
            "child": new _GCard({
              "title": "神券手",
              "sub": "品质精选省心价",
              "items": [
                new _GItem({
                  "image": "assets/skewers.jpg",
                  "name": "蒙卡尔烧烤店",
                  "desc": "5串羊肉串+5",
                  "price": "25",
                  "note": "低至5.8折"
                }),
                new _GItem({
                  "image": "assets/skewers.jpg",
                  "name": "徐人徐味",
                  "desc": "5串现烤肉筋+",
                  "price": "19.9",
                  "note": "买贵必赔"
                })
              ]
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

// 组件 _GItem
export class _GItem extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.image = (args && args.image !== undefined) ? args.image : '';
    this.name = (args && args.name !== undefined) ? args.name : '';
    this.desc = (args && args.desc !== undefined) ? args.desc : '';
    this.price = (args && args.price !== undefined) ? args.price : '';
    this.note = (args && args.note !== undefined) ? args.note : '';
    this.free = (args && args.free !== undefined) ? args.free : false;
  }
  build(context) {
    return new Padding({
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.only({
        "top": 7
      }))),
      "child": new Row({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          new MpThumb({
            "image": this.image,
            "width": 52,
            "height": 52,
            "radius": 7
          }),
          (this.__k1 || (this.__k1 = new SizedBox({
            "width": 6
          }))),
          new Expanded({
            "child": new Column({
              "crossAxisAlignment": CrossAxisAlignment.start,
              "children": [
                new Row({
                  "children": [
                    ...(this.free ? [new Container({
                        "margin": (this.__k2 || (this.__k2 = EdgeInsets.only({
                          "right": 3
                        }))),
                        "padding": (this.__k3 || (this.__k3 = EdgeInsets.symmetric({
                          "horizontal": 3,
                          "vertical": 1
                        }))),
                        "decoration": new BoxDecoration({
                          "color": (this.__k4 || (this.__k4 = new Color({
                            "value": 0xFFFF4B2B
                          }))),
                          "borderRadius": BorderRadius.circular({
                            "radius": 3
                          })
                        }),
                        "child": (this.__k5 || (this.__k5 = new Text({
                          "data": "免配送费",
                          "style": new TextStyle({
                            "fontSize": 7.5,
                            "color": Colors.white
                          })
                        })))
                      })] : []),
                    new Expanded({
                      "child": new Text({
                        "maxLines": 1,
                        "overflow": TextOverflow.ellipsis,
                        "style": (this.__k6 || (this.__k6 = new TextStyle({
                          "fontSize": 11.5,
                          "fontWeight": FontWeight.w500
                        }))),
                        "data": this.name
                      })
                    })
                  ]
                }),
                (this.__k7 || (this.__k7 = new SizedBox({
                  "height": 2
                }))),
                new Text({
                  "maxLines": 1,
                  "overflow": TextOverflow.ellipsis,
                  "style": (this.__k8 || (this.__k8 = new TextStyle({
                    "color": new Color({
                      "value": 0xFF888888
                    }),
                    "fontSize": 10
                  }))),
                  "data": this.desc
                }),
                (this.__k7 || (this.__k7 = new SizedBox({
                  "height": 2
                }))),
                Text.rich({
                  "style": (this.__k11 || (this.__k11 = new TextStyle({
                    "color": new Color({
                      "value": 0xFFFF3B2F
                    }),
                    "fontSize": 13,
                    "fontWeight": FontWeight.w700
                  }))),
                  "textSpan": new TextSpan({
                    "children": [
                      new TextSpan({
                        "text": "¥",
                        "style": (this.__k9 || (this.__k9 = new TextStyle({
                          "fontSize": 9
                        })))
                      }),
                      new TextSpan({
                        "text": this.price
                      }),
                      new TextSpan({
                        "text": " " + this.note,
                        "style": (this.__k10 || (this.__k10 = new TextStyle({
                          "color": new Color({
                            "value": 0xFF999999
                          }),
                          "fontSize": 8,
                          "fontWeight": FontWeight.w400
                        })))
                      })
                    ]
                  })
                })
              ]
            })
          })
        ]
      })
    });
  }
}

// 组件 _GCard
export class _GCard extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.title = (args && args.title !== undefined) ? args.title : '';
    this.sub = (args && args.sub !== undefined) ? args.sub : '';
    this.items = (args && args.items !== undefined) ? args.items : [];
  }
  build(context) {
    return new Container({
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.all({
        "value": 10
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
          new Row({
            "crossAxisAlignment": CrossAxisAlignment.end,
            "children": [
              new Text({
                "style": (this.__k2 || (this.__k2 = new TextStyle({
                  "fontSize": 14.5,
                  "fontWeight": FontWeight.w700
                }))),
                "data": this.title
              }),
              (this.__k3 || (this.__k3 = new SizedBox({
                "width": 4
              }))),
              new Expanded({
                "child": new Text({
                  "maxLines": 1,
                  "overflow": TextOverflow.ellipsis,
                  "style": (this.__k4 || (this.__k4 = new TextStyle({
                    "color": new Color({
                      "value": 0xFFFF6B00
                    }),
                    "fontSize": 9
                  }))),
                  "data": this.sub
                })
              })
            ]
          }),
          ...(() => { var out = []; for (let item of this.items) { out.push.apply(out, [item]); } return out; })()
        ]
      })
    });
  }
}

// 组件 _CatRow
export class _CatRow extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return new Container({
      "color": (this.__k0 || (this.__k0 = new Color({
        "value": 0xFFFFFFFF
      }))),
      "padding": (this.__k1 || (this.__k1 = EdgeInsets.fromLTRB({
        "bottom": 6,
        "left": 4,
        "right": 4,
        "top": 10
      }))),
      "child": new Column({
        "children": [
          new Row({
            "children": [
              ...(() => { var out = []; for (let i = 0; (i < 5); (i++)) { out.push.apply(out, [new Expanded({
                      "child": new _CatCell({
                        "data": _catItems[i]
                      })
                    })]); } return out; })()
            ]
          }),
          (this.__k2 || (this.__k2 = new SizedBox({
            "height": 10
          }))),
          new Row({
            "children": [
              ...(() => { var out = []; for (let i = 5; (i < 10); (i++)) { out.push.apply(out, [new Expanded({
                      "child": new _CatCell({
                        "data": _catItems[i]
                      })
                    })]); } return out; })()
            ]
          }),
          (this.__k3 || (this.__k3 = new SizedBox({
            "height": 6
          }))),
          new Row({
            "mainAxisAlignment": MainAxisAlignment.center,
            "children": [
              new Container({
                "width": 12,
                "height": 3,
                "decoration": new BoxDecoration({
                  "color": (this.__k4 || (this.__k4 = new Color({
                    "value": 0xFFFFC400
                  }))),
                  "borderRadius": BorderRadius.circular({
                    "radius": 2
                  })
                })
              }),
              (this.__k5 || (this.__k5 = new SizedBox({
                "width": 4
              }))),
              new Container({
                "width": 12,
                "height": 3,
                "decoration": new BoxDecoration({
                  "color": (this.__k6 || (this.__k6 = new Color({
                    "value": 0xFFEDEDED
                  }))),
                  "borderRadius": BorderRadius.circular({
                    "radius": 2
                  })
                })
              })
            ]
          })
        ]
      })
    });
  }
}

// 组件 _CatCell
export class _CatCell extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.data = (args && args.data !== undefined) ? args.data : null;
  }
  build(context) {
    return new Column({
      "children": [
        new Container({
          "width": 44,
          "height": 44,
          "decoration": new BoxDecoration({
            "gradient": new LinearGradient({
              "begin": Alignment.topLeft,
              "end": Alignment.bottomRight,
              "colors": [
                this.data.c1,
                this.data.c2
              ]
            }),
            "borderRadius": BorderRadius.circular({
              "radius": 14
            })
          }),
          "alignment": Alignment.center,
          "child": new Text({
            "style": (this.__k0 || (this.__k0 = new TextStyle({
              "fontSize": 24
            }))),
            "data": this.data.emoji
          })
        }),
        (this.__k1 || (this.__k1 = new SizedBox({
          "height": 5
        }))),
        new Text({
          "maxLines": 1,
          "style": (this.__k2 || (this.__k2 = new TextStyle({
            "color": new Color({
              "value": 0xFF333333
            }),
            "fontSize": 10.5
          }))),
          "data": this.data.label
        })
      ]
    });
  }
}

// 组件 _WaimaiHeader
export class _WaimaiHeader extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return (this.__k0 || (this.__k0 = new MpSubHeader({
      "background": new Color({
        "value": 0xFFFFD83A
      }),
      "bottom": new Padding({
        "padding": EdgeInsets.fromLTRB({
          "left": 14,
          "top": 0,
          "right": 14,
          "bottom": 10
        }),
        "child": new Column({
          "children": [
            new Row({
              "children": [
                new Icon({
                  "size": 14,
                  "color": new Color({
                    "value": 0xFF4A3700
                  }),
                  "icon": Icons.location_on
                }),
                new SizedBox({
                  "width": 2
                }),
                new Text({
                  "style": new TextStyle({
                    "fontSize": 12.5,
                    "color": new Color({
                      "value": 0xFF3A2D00
                    })
                  }),
                  "data": "跃新园小区"
                }),
                new Icon({
                  "size": 15,
                  "color": new Color({
                    "value": 0xFF3A2D00
                  }),
                  "icon": Icons.chevron_right
                }),
                new Spacer({}),
                new _ChatFab({})
              ]
            }),
            new SizedBox({
              "height": 8
            }),
            new Row({
              "children": [
                new Expanded({
                  "child": new SizedBox({
                    "height": 38,
                    "child": new DecoratedBox({
                      "decoration": new BoxDecoration({
                        "color": new Color({
                          "value": 0xFFFFFFFF
                        }),
                        "borderRadius": BorderRadius.all({
                          "radius": Radius.circular({
                            "radius": 19
                          })
                        })
                      }),
                      "child": new Padding({
                        "padding": EdgeInsets.symmetric({
                          "horizontal": 12
                        }),
                        "child": new Row({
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
                              "data": "杨枝甘露"
                            })
                          ]
                        })
                      })
                    })
                  })
                }),
                new SizedBox({
                  "width": 8
                }),
                new SizedBox({
                  "height": 34,
                  "child": new DecoratedBox({
                    "decoration": new BoxDecoration({
                      "color": new Color({
                        "value": 0xFFFFF0A8
                      }),
                      "borderRadius": BorderRadius.all({
                        "radius": Radius.circular({
                          "radius": 17
                        })
                      })
                    }),
                    "child": new Padding({
                      "padding": EdgeInsets.symmetric({
                        "horizontal": 17
                      }),
                      "child": new Center({
                        "child": new Text({
                          "style": new TextStyle({
                            "fontSize": 13,
                            "fontWeight": FontWeight.w700,
                            "color": new Color({
                              "value": 0xFF3D2F00
                            })
                          }),
                          "data": "搜索"
                        })
                      })
                    })
                  })
                })
              ]
            })
          ]
        })
      }),
      "title": "外卖",
      "trailing": new _HeadTabs({})
    })));
  }
}

// 组件 _ChatFab
export class _ChatFab extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return new Stack({
      "clipBehavior": Clip.none,
      "children": [
        new Container({
          "width": 30,
          "height": 30,
          "decoration": (this.__k0 || (this.__k0 = new BoxDecoration({
            "color": new Color({
              "value": 0xFFFF5A7A
            }),
            "shape": BoxShape.circle
          }))),
          "alignment": Alignment.center,
          "child": (this.__k1 || (this.__k1 = new Text({
            "data": "💬",
            "style": new TextStyle({
              "fontSize": 13
            })
          })))
        }),
        new Positioned({
          "top": (-5),
          "right": (-5),
          "child": new Container({
            "padding": (this.__k2 || (this.__k2 = EdgeInsets.symmetric({
              "horizontal": 3,
              "vertical": 1
            }))),
            "decoration": new BoxDecoration({
              "color": (this.__k3 || (this.__k3 = new Color({
                "value": 0xFFFF3B30
              }))),
              "borderRadius": BorderRadius.circular({
                "radius": 7
              }),
              "border": Border.all({
                "color": Colors.white,
                "width": 0.8
              })
            }),
            "child": (this.__k4 || (this.__k4 = new Text({
              "data": "27",
              "style": new TextStyle({
                "fontSize": 8,
                "color": Colors.white
              })
            })))
          })
        })
      ]
    });
  }
}

// 组件 _HeadTabs
export class _HeadTabs extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return new Row({
      "crossAxisAlignment": CrossAxisAlignment.end,
      "children": [
        new Column({
          "mainAxisSize": MainAxisSize.min,
          "children": [
            (this.__k0 || (this.__k0 = new Text({
              "data": "首页",
              "style": new TextStyle({
                "fontSize": 15,
                "fontWeight": FontWeight.w700
              })
            }))),
            new Container({
              "width": 18,
              "height": 2.5,
              "margin": (this.__k1 || (this.__k1 = EdgeInsets.only({
                "top": 3
              }))),
              "color": (this.__k2 || (this.__k2 = new Color({
                "value": 0xFF111111
              })))
            })
          ]
        }),
        (this.__k3 || (this.__k3 = new SizedBox({
          "width": 16
        }))),
        (this.__k4 || (this.__k4 = new Padding({
          "child": new Text({
            "style": new TextStyle({
              "fontSize": 15,
              "color": new Color({
                "value": 0xFF6B5A00
              })
            }),
            "data": "自取"
          }),
          "padding": EdgeInsets.only({
            "bottom": 6
          })
        })))
      ]
    });
  }
}

const _catItems = [new _CatData({emoji: "🍜", label: "美食", c1: new Color({value: 0xFFFFE9C9}), c2: new Color({value: 0xFFFFD08A})}), new _CatData({emoji: "🧋", label: "甜点饮品", c1: new Color({value: 0xFFFFE4EF}), c2: new Color({value: 0xFFFFC0D8})}), new _CatData({emoji: "🏪", label: "超市便利", c1: new Color({value: 0xFFE6F2FF}), c2: new Color({value: 0xFFBBD8FF})}), new _CatData({emoji: "🍎", label: "蔬菜水果", c1: new Color({value: 0xFFE6F8E7}), c2: new Color({value: 0xFFB7E8BA})}), new _CatData({emoji: "💊", label: "看病买药", c1: new Color({value: 0xFFFFF4D6}), c2: new Color({value: 0xFFFFDD8A})}), new _CatData({emoji: "🍚", label: "晚餐", c1: new Color({value: 0xFFEEE7FF}), c2: new Color({value: 0xFFCFC3FF})}), new _CatData({emoji: "🍱", label: "拼好饭", c1: new Color({value: 0xFFFFEFE3}), c2: new Color({value: 0xFFFFC9A8})}), new _CatData({emoji: "🪙", label: "天天津贴", c1: new Color({value: 0xFFFFE7E5}), c2: new Color({value: 0xFFFFBDB8})}), new _CatData({emoji: "🏃", label: "跑腿", c1: new Color({value: 0xFFFFECF4}), c2: new Color({value: 0xFFFFC2DA})}), new _CatData({emoji: "💐", label: "浪漫鲜花", c1: new Color({value: 0xFFFFE8F3}), c2: new Color({value: 0xFFFFC0DC})})];

