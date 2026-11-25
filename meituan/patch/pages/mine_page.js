// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/pages/mine_page.dart 自动生成
// 重新生成：dart run build_runner build

import { MpRoutes } from '../base/app_navigator.js';
import { MpTabBar } from '../widgets/mp_tab_bar.js';
import { Alignment, BorderRadius, BoxDecoration, BoxShape, Clip, Color, Column, Container, CrossAxisAlignment, DecoratedBox, EdgeInsets, Expanded, FontWeight, Icon, Icons, LinearGradient, ListView, MainAxisAlignment, Padding, Positioned, Row, SafeArea, Scaffold, SizedBox, Spacer, Stack, StatelessWidget, Text, TextStyle } from '../flutter.js';

// 组件 MinePage
export class MinePage extends StatelessWidget {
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
          new Expanded({
            "child": new ListView({
              "padding": EdgeInsets.zero,
              "children": [
                new _MineHeader({}),
                new _ServiceRow({}),
                new _OrdersPanel({}),
                new _WalletPanel({}),
                new _ToolsPanel({}),
                new SizedBox({
                  "height": 12
                })
              ]
            })
          }),
          (this.__k1 || (this.__k1 = new MpTabBar({
            "active": MpRoutes.mine
          })))
        ]
      })
    });
  }
}

// 组件 _ToolsPanel
export class _ToolsPanel extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return new Container({
      "margin": (this.__k0 || (this.__k0 = EdgeInsets.only({
        "top": 8
      }))),
      "color": (this.__k1 || (this.__k1 = new Color({
        "value": 0xFFFFFFFF
      }))),
      "padding": (this.__k2 || (this.__k2 = EdgeInsets.fromLTRB({
        "bottom": 16,
        "left": 8,
        "right": 8,
        "top": 16
      }))),
      "child": (this.__k3 || (this.__k3 = new Column({
        "children": [
          new Row({
            "children": [
              new Expanded({
                "child": new _ToolItem({
                  "emoji": "🧾",
                  "label": "开发票"
                })
              }),
              new Expanded({
                "child": new _ToolItem({
                  "emoji": "👥",
                  "label": "小美评审团"
                })
              }),
              new Expanded({
                "child": new _ToolItem({
                  "emoji": "🤝",
                  "label": "我的公益"
                })
              }),
              new Expanded({
                "child": new _ToolItem({
                  "emoji": "🍱",
                  "label": "员工餐补"
                })
              })
            ]
          }),
          new SizedBox({
            "height": 18
          }),
          new Row({
            "children": [
              new Expanded({
                "child": new _ToolItem({
                  "emoji": "🏷️",
                  "label": "入驻美团"
                })
              }),
              new Expanded({
                "child": new _ToolItem({
                  "emoji": "🏪",
                  "label": "我的店铺"
                })
              }),
              new Expanded({
                "child": new _ToolItem({
                  "emoji": "➕",
                  "label": "添加商户"
                })
              }),
              new Expanded({
                "child": new _ToolItem({
                  "emoji": "▦",
                  "label": "更多工具"
                })
              })
            ]
          })
        ]
      })))
    });
  }
}

// 组件 _ToolItem
export class _ToolItem extends StatelessWidget {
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
            "fontSize": 22
          }))),
          "data": this.emoji
        }),
        (this.__k1 || (this.__k1 = new SizedBox({
          "height": 6
        }))),
        new Text({
          "style": (this.__k2 || (this.__k2 = new TextStyle({
            "color": new Color({
              "value": 0xFF333333
            }),
            "fontSize": 11
          }))),
          "data": this.label
        })
      ]
    });
  }
}

// 组件 _WalletPanel
export class _WalletPanel extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return new Container({
      "margin": (this.__k0 || (this.__k0 = EdgeInsets.only({
        "top": 8
      }))),
      "color": (this.__k1 || (this.__k1 = new Color({
        "value": 0xFFFFFFFF
      }))),
      "padding": (this.__k2 || (this.__k2 = EdgeInsets.fromLTRB({
        "bottom": 14,
        "left": 14,
        "right": 14,
        "top": 12
      }))),
      "child": new Column({
        "children": [
          new Row({
            "children": [
              new Text({
                "style": new TextStyle({
                  "fontSize": 15,
                  "fontWeight": FontWeight.w700
                }),
                "data": "钱包"
              }),
              new Spacer({}),
              new Text({
                "style": new TextStyle({
                  "fontSize": 10.5,
                  "color": new Color({
                    "value": 0xFF999999
                  })
                }),
                "data": "查看全部"
              }),
              new Icon({
                "size": 14,
                "color": new Color({
                  "value": 0xFF999999
                }),
                "icon": Icons.chevron_right
              })
            ]
          }),
          (this.__k3 || (this.__k3 = new SizedBox({
            "height": 12
          }))),
          new Row({
            "crossAxisAlignment": CrossAxisAlignment.start,
            "children": [
              new Expanded({
                "child": new Column({
                  "crossAxisAlignment": CrossAxisAlignment.start,
                  "children": [
                    new Row({
                      "children": [
                        new Text({
                          "style": new TextStyle({
                            "fontSize": 12.5
                          }),
                          "data": "美团 借钱"
                        }),
                        new SizedBox({
                          "width": 4
                        }),
                        new _RecommendTag({})
                      ]
                    }),
                    (this.__k4 || (this.__k4 = new SizedBox({
                      "height": 7
                    }))),
                    new Row({
                      "crossAxisAlignment": CrossAxisAlignment.end,
                      "children": [
                        new Text({
                          "style": new TextStyle({
                            "fontSize": 22,
                            "fontWeight": FontWeight.w700
                          }),
                          "data": "8,600"
                        }),
                        new Text({
                          "style": new TextStyle({
                            "fontSize": 11
                          }),
                          "data": "元"
                        })
                      ]
                    }),
                    (this.__k5 || (this.__k5 = new SizedBox({
                      "height": 4
                    }))),
                    (this.__k6 || (this.__k6 = new Text({
                      "data": "点击领：14天免息券",
                      "style": new TextStyle({
                        "fontSize": 9.5,
                        "color": new Color({
                          "value": 0xFFFF6B00
                        })
                      })
                    })))
                  ]
                })
              }),
              new Container({
                "width": 0.5,
                "height": 58,
                "color": (this.__k7 || (this.__k7 = new Color({
                  "value": 0xFFF0F0F0
                })))
              }),
              new Expanded({
                "child": new Padding({
                  "padding": (this.__k8 || (this.__k8 = EdgeInsets.only({
                    "left": 14
                  }))),
                  "child": new Column({
                    "crossAxisAlignment": CrossAxisAlignment.start,
                    "children": [
                      new Text({
                        "style": new TextStyle({
                          "fontSize": 12.5
                        }),
                        "data": "美团月付"
                      }),
                      new SizedBox({
                        "height": 7
                      }),
                      new Row({
                        "crossAxisAlignment": CrossAxisAlignment.end,
                        "children": [
                          new Text({
                            "style": new TextStyle({
                              "fontSize": 22,
                              "fontWeight": FontWeight.w700
                            }),
                            "data": "3"
                          }),
                          new Text({
                            "style": new TextStyle({
                              "fontSize": 11
                            }),
                            "data": "张"
                          })
                        ]
                      }),
                      new SizedBox({
                        "height": 4
                      }),
                      new Text({
                        "style": new TextStyle({
                          "fontSize": 9.5,
                          "color": new Color({
                            "value": 0xFF999999
                          })
                        }),
                        "data": "现金券待领"
                      })
                    ]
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

// 组件 _RecommendTag
export class _RecommendTag extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return new Container({
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.symmetric({
        "horizontal": 4,
        "vertical": 1
      }))),
      "decoration": new BoxDecoration({
        "color": (this.__k1 || (this.__k1 = new Color({
          "value": 0xFFFF3B2F
        }))),
        "borderRadius": BorderRadius.circular({
          "radius": 3
        })
      }),
      "child": (this.__k2 || (this.__k2 = new Text({
        "data": "推荐",
        "style": new TextStyle({
          "fontSize": 8,
          "color": new Color({
            "value": 0xFFFFFFFF
          })
        })
      })))
    });
  }
}

// 组件 _OrdersPanel
export class _OrdersPanel extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return new Container({
      "margin": (this.__k0 || (this.__k0 = EdgeInsets.only({
        "top": 8
      }))),
      "color": (this.__k1 || (this.__k1 = new Color({
        "value": 0xFFFFFFFF
      }))),
      "padding": (this.__k2 || (this.__k2 = EdgeInsets.fromLTRB({
        "bottom": 14,
        "left": 14,
        "right": 14,
        "top": 12
      }))),
      "child": new Column({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          new Row({
            "children": [
              new Text({
                "style": new TextStyle({
                  "fontSize": 15,
                  "fontWeight": FontWeight.w700
                }),
                "data": "订单"
              }),
              new Spacer({}),
              new Text({
                "style": new TextStyle({
                  "fontSize": 10.5,
                  "color": new Color({
                    "value": 0xFF999999
                  })
                }),
                "data": "全部订单"
              }),
              new Icon({
                "size": 14,
                "color": new Color({
                  "value": 0xFF999999
                }),
                "icon": Icons.chevron_right
              })
            ]
          }),
          (this.__k3 || (this.__k3 = new SizedBox({
            "height": 12
          }))),
          new Row({
            "children": [
              new Expanded({
                "child": new _OrderItem({
                  "emoji": "📋",
                  "label": "全部订单"
                })
              }),
              new Expanded({
                "child": new _OrderItem({
                  "emoji": "🕐",
                  "label": "待收货/使用"
                })
              }),
              new Expanded({
                "child": new _OrderItem({
                  "emoji": "💬",
                  "label": "待评价",
                  "dot": true
                })
              }),
              new Expanded({
                "child": new _OrderItem({
                  "emoji": "💴",
                  "label": "退款售后"
                })
              })
            ]
          })
        ]
      })
    });
  }
}

// 组件 _OrderItem
export class _OrderItem extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.emoji = (args && args.emoji !== undefined) ? args.emoji : '';
    this.label = (args && args.label !== undefined) ? args.label : '';
    this.dot = (args && args.dot !== undefined) ? args.dot : false;
  }
  build(context) {
    return new Stack({
      "clipBehavior": Clip.none,
      "children": [
        new Column({
          "children": [
            new Text({
              "style": (this.__k0 || (this.__k0 = new TextStyle({
                "fontSize": 22
              }))),
              "data": this.emoji
            }),
            (this.__k1 || (this.__k1 = new SizedBox({
              "height": 6
            }))),
            new Text({
              "style": (this.__k2 || (this.__k2 = new TextStyle({
                "color": new Color({
                  "value": 0xFF333333
                }),
                "fontSize": 11
              }))),
              "data": this.label
            })
          ]
        }),
        ...(this.dot ? [new Positioned({
            "top": (-2),
            "right": 26,
            "child": new Container({
              "width": 7,
              "height": 7,
              "decoration": (this.__k3 || (this.__k3 = new BoxDecoration({
                "color": new Color({
                  "value": 0xFFFF3B30
                }),
                "shape": BoxShape.circle
              })))
            })
          })] : [])
      ]
    });
  }
}

// 组件 _ServiceRow
export class _ServiceRow extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return new Container({
      "color": (this.__k0 || (this.__k0 = new Color({
        "value": 0xFFFFFFFF
      }))),
      "padding": (this.__k1 || (this.__k1 = EdgeInsets.symmetric({
        "vertical": 14
      }))),
      "child": (this.__k2 || (this.__k2 = new Row({
        "children": [
          new Expanded({
            "child": new _ServiceItem({
              "emoji": "⭐",
              "label": "收藏"
            })
          }),
          new Expanded({
            "child": new _ServiceItem({
              "emoji": "🕘",
              "label": "浏览记录"
            })
          }),
          new Expanded({
            "child": new _ServiceItem({
              "emoji": "🎫",
              "label": "红包卡券"
            })
          }),
          new Expanded({
            "child": new _ServiceItem({
              "emoji": "🪙",
              "label": "美团币",
              "badge": "25"
            })
          })
        ]
      })))
    });
  }
}

// 组件 _ServiceItem
export class _ServiceItem extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.emoji = (args && args.emoji !== undefined) ? args.emoji : '';
    this.label = (args && args.label !== undefined) ? args.label : '';
    this.badge = (args && args.badge !== undefined) ? args.badge : null;
  }
  build(context) {
    return new Stack({
      "clipBehavior": Clip.none,
      "children": [
        new Column({
          "children": [
            new Text({
              "style": (this.__k0 || (this.__k0 = new TextStyle({
                "fontSize": 22
              }))),
              "data": this.emoji
            }),
            (this.__k1 || (this.__k1 = new SizedBox({
              "height": 5
            }))),
            new Text({
              "style": (this.__k2 || (this.__k2 = new TextStyle({
                "color": new Color({
                  "value": 0xFF333333
                }),
                "fontSize": 11
              }))),
              "data": this.label
            })
          ]
        }),
        ...((__nn(this.badge) != null) ? [new Positioned({
            "top": (-3),
            "right": 26,
            "child": new Container({
              "padding": (this.__k3 || (this.__k3 = EdgeInsets.symmetric({
                "horizontal": 3
              }))),
              "decoration": new BoxDecoration({
                "color": (this.__k4 || (this.__k4 = new Color({
                  "value": 0xFF666666
                }))),
                "borderRadius": BorderRadius.circular({
                  "radius": 7
                })
              }),
              "child": new Text({
                "style": (this.__k5 || (this.__k5 = new TextStyle({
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
    });
  }
}

// 组件 _MineHeader
export class _MineHeader extends StatelessWidget {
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
              "value": 0xFFFFE05A
            }),
            new Color({
              "value": 0xFFFFE98B
            }),
            new Color({
              "value": 0xFFFFF6DA
            })
          ],
          "stops": [
            0.0,
            0.55,
            1.0
          ]
        })
      }))),
      "child": new SafeArea({
        "bottom": false,
        "child": new Padding({
          "padding": (this.__k1 || (this.__k1 = EdgeInsets.fromLTRB({
            "bottom": 4,
            "left": 14,
            "right": 14,
            "top": 8
          }))),
          "child": new Column({
            "children": [
              new Row({
                "children": [
                  new Container({
                    "width": 54,
                    "height": 54,
                    "decoration": (this.__k2 || (this.__k2 = new BoxDecoration({
                      "color": new Color({
                        "value": 0xFFFFFFFF
                      }),
                      "shape": BoxShape.circle
                    }))),
                    "alignment": Alignment.center,
                    "child": (this.__k3 || (this.__k3 = new Text({
                      "data": "🐨",
                      "style": new TextStyle({
                        "fontSize": 30
                      })
                    })))
                  }),
                  (this.__k4 || (this.__k4 = new SizedBox({
                    "width": 10
                  }))),
                  (this.__k5 || (this.__k5 = new Text({
                    "data": "MNM7745825...",
                    "style": new TextStyle({
                      "fontSize": 17,
                      "fontWeight": FontWeight.w700,
                      "letterSpacing": 0.3
                    })
                  }))),
                  (this.__k6 || (this.__k6 = new Spacer({}))),
                  (this.__k7 || (this.__k7 = new _GlassAction({
                    "icon": "🎧",
                    "label": "客服"
                  }))),
                  (this.__k8 || (this.__k8 = new SizedBox({
                    "width": 8
                  }))),
                  (this.__k9 || (this.__k9 = new _GlassAction({
                    "icon": "⚙️",
                    "label": "设置"
                  })))
                ]
              }),
              (this.__k10 || (this.__k10 = new SizedBox({
                "height": 12
              }))),
              new Container({
                "padding": (this.__k11 || (this.__k11 = EdgeInsets.symmetric({
                  "horizontal": 12,
                  "vertical": 9
                }))),
                "decoration": new BoxDecoration({
                  "color": (this.__k12 || (this.__k12 = new Color({
                    "value": 0xEBFFFFFF
                  }))),
                  "borderRadius": BorderRadius.circular({
                    "radius": 11
                  })
                }),
                "child": new Row({
                  "children": [
                    new Text({
                      "style": new TextStyle({
                        "fontSize": 13,
                        "fontWeight": FontWeight.w600
                      }),
                      "data": "🐘 会员中心"
                    }),
                    new Icon({
                      "size": 16,
                      "color": new Color({
                        "value": 0xFF4A3B00
                      }),
                      "icon": Icons.chevron_right
                    }),
                    new Spacer({}),
                    new Text({
                      "style": new TextStyle({
                        "fontSize": 10,
                        "color": new Color({
                          "value": 0xFF999999
                        })
                      }),
                      "data": "查看11项权益"
                    })
                  ]
                })
              }),
              (this.__k13 || (this.__k13 = new SizedBox({
                "height": 8
              }))),
              new Container({
                "padding": (this.__k14 || (this.__k14 = EdgeInsets.all({
                  "value": 10
                }))),
                "decoration": new BoxDecoration({
                  "gradient": (this.__k15 || (this.__k15 = new LinearGradient({
                    "begin": Alignment.topLeft,
                    "colors": [
                      new Color({
                        "value": 0xFFF6DFA9
                      }),
                      new Color({
                        "value": 0xFFE8C173
                      }),
                      new Color({
                        "value": 0xFFD9AE60
                      })
                    ],
                    "end": Alignment.bottomRight
                  }))),
                  "borderRadius": BorderRadius.circular({
                    "radius": 14
                  })
                }),
                "child": new Container({
                  "padding": (this.__k16 || (this.__k16 = EdgeInsets.all({
                    "value": 12
                  }))),
                  "decoration": new BoxDecoration({
                    "gradient": (this.__k17 || (this.__k17 = new LinearGradient({
                      "begin": Alignment.topLeft,
                      "colors": [
                        new Color({
                          "value": 0xFFC69A4F
                        }),
                        new Color({
                          "value": 0xFFB9853A
                        }),
                        new Color({
                          "value": 0xFFA9742C
                        })
                      ],
                      "end": Alignment.bottomRight
                    }))),
                    "borderRadius": BorderRadius.circular({
                      "radius": 11
                    })
                  }),
                  "child": new Column({
                    "crossAxisAlignment": CrossAxisAlignment.start,
                    "children": [
                      new Row({
                        "children": [
                          new Text({
                            "style": new TextStyle({
                              "fontSize": 15,
                              "fontWeight": FontWeight.w700,
                              "color": new Color({
                                "value": 0xFFFFF2CF
                              })
                            }),
                            "data": "🥇 黄金会员"
                          }),
                          new SizedBox({
                            "width": 5
                          }),
                          new Text({
                            "style": new TextStyle({
                              "fontSize": 8,
                              "color": new Color({
                                "value": 0xFFFFE3A0
                              })
                            }),
                            "data": "★★★★★"
                          })
                        ]
                      }),
                      (this.__k18 || (this.__k18 = new SizedBox({
                        "height": 3
                      }))),
                      (this.__k19 || (this.__k19 = new Text({
                        "data": "成长值 2090 / 5000",
                        "style": new TextStyle({
                          "fontSize": 10.5,
                          "color": new Color({
                            "value": 0xCCFFF2CF
                          })
                        })
                      }))),
                      (this.__k20 || (this.__k20 = new SizedBox({
                        "height": 10
                      }))),
                      new Row({
                        "children": [
                          new Expanded({
                            "child": new _GoldTile({
                              "emoji": "🎁",
                              "label": "惊喜多选1"
                            })
                          }),
                          new SizedBox({
                            "width": 6
                          }),
                          new Expanded({
                            "child": new _GoldTile({
                              "emoji": "💰",
                              "label": "会员神券包"
                            })
                          }),
                          new SizedBox({
                            "width": 6
                          }),
                          new Expanded({
                            "child": new _GoldTile({
                              "emoji": "🕒",
                              "label": "延迟退房"
                            })
                          })
                        ]
                      }),
                      (this.__k13 || (this.__k13 = new SizedBox({
                        "height": 8
                      }))),
                      new Container({
                        "padding": (this.__k21 || (this.__k21 = EdgeInsets.symmetric({
                          "horizontal": 2,
                          "vertical": 9
                        }))),
                        "decoration": new BoxDecoration({
                          "color": (this.__k22 || (this.__k22 = new Color({
                            "value": 0xFFFFFFFF
                          }))),
                          "borderRadius": BorderRadius.circular({
                            "radius": 10
                          })
                        }),
                        "child": new Row({
                          "children": [
                            new Expanded({
                              "child": new _GoldCell({
                                "price": "12",
                                "label": "外卖大额神券"
                              })
                            }),
                            new SizedBox({
                              "width": 1,
                              "height": 34,
                              "child": new DecoratedBox({
                                "decoration": new BoxDecoration({
                                  "color": new Color({
                                    "value": 0xFFF2EBDA
                                  })
                                })
                              })
                            }),
                            new Expanded({
                              "child": new _GoldCell({
                                "price": "12",
                                "label": "堂食膨胀神券"
                              })
                            }),
                            new SizedBox({
                              "width": 1,
                              "height": 34,
                              "child": new DecoratedBox({
                                "decoration": new BoxDecoration({
                                  "color": new Color({
                                    "value": 0xFFF2EBDA
                                  })
                                })
                              })
                            }),
                            new Expanded({
                              "child": new _GoldCell({
                                "price": "9",
                                "label": "堂食神券"
                              })
                            }),
                            new SizedBox({
                              "width": 1,
                              "height": 34,
                              "child": new DecoratedBox({
                                "decoration": new BoxDecoration({
                                  "color": new Color({
                                    "value": 0xFFF2EBDA
                                  })
                                })
                              })
                            }),
                            new Expanded({
                              "child": new _GoldCta({})
                            })
                          ]
                        })
                      })
                    ]
                  })
                })
              })
            ]
          })
        })
      })
    });
  }
}

// 组件 _GoldCta
export class _GoldCta extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return new Column({
      "mainAxisAlignment": MainAxisAlignment.center,
      "children": [
        (this.__k0 || (this.__k0 = new Text({
          "data": "每日领券",
          "style": new TextStyle({
            "fontSize": 8.5,
            "color": new Color({
              "value": 0xFF6B5A3A
            })
          })
        }))),
        (this.__k1 || (this.__k1 = new SizedBox({
          "height": 2
        }))),
        new Container({
          "padding": (this.__k2 || (this.__k2 = EdgeInsets.symmetric({
            "horizontal": 7,
            "vertical": 3
          }))),
          "decoration": new BoxDecoration({
            "color": (this.__k3 || (this.__k3 = new Color({
              "value": 0xFFFFD400
            }))),
            "borderRadius": BorderRadius.circular({
              "radius": 9
            })
          }),
          "child": (this.__k4 || (this.__k4 = new Text({
            "data": "一键领取",
            "style": new TextStyle({
              "fontSize": 8.5,
              "fontWeight": FontWeight.w700,
              "color": new Color({
                "value": 0xFF4A3700
              })
            })
          })))
        })
      ]
    });
  }
}

// 组件 _GoldCell
export class _GoldCell extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.price = (args && args.price !== undefined) ? args.price : '';
    this.label = (args && args.label !== undefined) ? args.label : '';
  }
  build(context) {
    return new Column({
      "children": [
        new Row({
          "mainAxisAlignment": MainAxisAlignment.center,
          "crossAxisAlignment": CrossAxisAlignment.end,
          "children": [
            (this.__k0 || (this.__k0 = new Text({
              "data": "¥",
              "style": new TextStyle({
                "fontSize": 9,
                "color": new Color({
                  "value": 0xFFE2371E
                }),
                "fontWeight": FontWeight.w700
              })
            }))),
            new Text({
              "style": (this.__k1 || (this.__k1 = new TextStyle({
                "color": new Color({
                  "value": 0xFFE2371E
                }),
                "fontSize": 16,
                "fontWeight": FontWeight.w700
              }))),
              "data": this.price
            })
          ]
        }),
        (this.__k2 || (this.__k2 = new SizedBox({
          "height": 2
        }))),
        new Text({
          "style": (this.__k3 || (this.__k3 = new TextStyle({
            "color": new Color({
              "value": 0xFF8A7A5C
            }),
            "fontSize": 8.5
          }))),
          "data": this.label
        })
      ]
    });
  }
}

// 组件 _GoldTile
export class _GoldTile extends StatelessWidget {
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
        "horizontal": 4,
        "vertical": 8
      }))),
      "decoration": new BoxDecoration({
        "color": (this.__k1 || (this.__k1 = new Color({
          "value": 0xEDFFFFFF
        }))),
        "borderRadius": BorderRadius.circular({
          "radius": 9
        })
      }),
      "child": new Column({
        "children": [
          new Text({
            "style": (this.__k2 || (this.__k2 = new TextStyle({
              "fontSize": 18
            }))),
            "data": this.emoji
          }),
          (this.__k3 || (this.__k3 = new SizedBox({
            "height": 3
          }))),
          new Text({
            "style": (this.__k4 || (this.__k4 = new TextStyle({
              "color": new Color({
                "value": 0xFF6B4D1C
              }),
              "fontSize": 9.5,
              "fontWeight": FontWeight.w600
            }))),
            "data": this.label
          })
        ]
      })
    });
  }
}

// 组件 _GlassAction
export class _GlassAction extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.icon = (args && args.icon !== undefined) ? args.icon : '';
    this.label = (args && args.label !== undefined) ? args.label : '';
  }
  build(context) {
    return new Container({
      "width": 36,
      "height": 36,
      "decoration": new BoxDecoration({
        "color": (this.__k0 || (this.__k0 = new Color({
          "value": 0x8CFFFFFF
        }))),
        "shape": BoxShape.circle
      }),
      "child": new Column({
        "mainAxisAlignment": MainAxisAlignment.center,
        "children": [
          new Text({
            "style": (this.__k1 || (this.__k1 = new TextStyle({
              "fontSize": 12,
              "height": 1
            }))),
            "data": this.icon
          }),
          (this.__k2 || (this.__k2 = new SizedBox({
            "height": 1
          }))),
          new Text({
            "style": (this.__k3 || (this.__k3 = new TextStyle({
              "color": new Color({
                "value": 0xFF4A3B00
              }),
              "fontSize": 8,
              "height": 1
            }))),
            "data": this.label
          })
        ]
      })
    });
  }
}

