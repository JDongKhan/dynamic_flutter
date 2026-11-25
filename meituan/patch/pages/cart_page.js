// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/pages/cart_page.dart 自动生成
// 重新生成：dart run build_runner build

import { MpRoutes } from '../base/app_navigator.js';
import { MpTabBar } from '../widgets/mp_tab_bar.js';
import { Alignment, Border, BorderRadius, BorderSide, BoxDecoration, BoxFit, BoxShape, ClipRRect, Color, Column, Container, CrossAxisAlignment, EdgeInsets, Expanded, FontWeight, Icon, Icons, Image, ListView, Padding, Row, SafeArea, Scaffold, SizedBox, Spacer, StatelessWidget, Text, TextDecoration, TextOverflow, TextStyle } from '../flutter.js';

// 组件 CartPage
export class CartPage extends StatelessWidget {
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
          (this.__k1 || (this.__k1 = new _CartHeader({}))),
          (this.__k2 || (this.__k2 = new _CartChips({}))),
          new Expanded({
            "child": new ListView({
              "padding": (this.__k3 || (this.__k3 = EdgeInsets.only({
                "bottom": 10,
                "top": 2
              }))),
              "children": [
                new _StoreShell({
                  "name": "小象超市",
                  "tag": "30分钟达",
                  "exchange": "全场换购 满9.9元，可换购超值商品",
                  "child": new Column({
                    "children": [
                      new _CartLine({
                        "image": "assets/tomato_mix.jpg",
                        "name": "缤纷什锦小番茄 400g",
                        "desc": "三种小番茄拼在一起，酸甜脆爽…",
                        "price": "10.9",
                        "down": "比加入时降 ¥0.41"
                      }),
                      new _CartLine({
                        "image": "assets/tomato_plain.jpg",
                        "name": "国产千禧小番茄 500g",
                        "desc": "酸酸甜甜，果肉厚实多汁，一口唤…",
                        "price": "6.99",
                        "count": "3"
                      })
                    ]
                  })
                }),
                new _StoreShell({
                  "name": "水浒烤肉",
                  "tag": "到店吃",
                  "child": new Column({
                    "children": [
                      new _CartLine({
                        "image": "assets/buffet.jpg",
                        "name": "水浒烤肉双人自助无限量烤肉",
                        "desc": "周一至周日，免预约",
                        "price": "149",
                        "oldPrice": "¥316",
                        "isService": true
                      })
                    ]
                  })
                }),
                new _StoreShell({
                  "name": "京兆刘福记",
                  "tag": "到店吃",
                  "child": new Column({
                    "children": [
                      new _CartLine({
                        "image": "assets/duck.jpg",
                        "name": "避风塘鸭架半只北京烤鸭套餐",
                        "desc": "周一至周日，免预约",
                        "price": "68",
                        "oldPrice": "¥128",
                        "isService": true
                      })
                    ]
                  })
                })
              ]
            })
          }),
          (this.__k4 || (this.__k4 = new _SettleBar({}))),
          (this.__k5 || (this.__k5 = new MpTabBar({
            "active": MpRoutes.cart
          })))
        ]
      })
    });
  }
}

// 组件 _SettleBar
export class _SettleBar extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return new Container({
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
        "bottom": 9,
        "left": 14,
        "right": 12,
        "top": 9
      }))),
      "decoration": (this.__k1 || (this.__k1 = new BoxDecoration({
        "border": new Border({
          "top": new BorderSide({
            "color": new Color({
              "value": 0xFFEFEFEF
            }),
            "width": 0.5
          })
        }),
        "color": new Color({
          "value": 0xFFFFFFFF
        })
      }))),
      "child": new Row({
        "children": [
          (this.__k2 || (this.__k2 = new _Radio({}))),
          (this.__k3 || (this.__k3 = new SizedBox({
            "width": 6
          }))),
          (this.__k4 || (this.__k4 = new Text({
            "data": "全选",
            "style": new TextStyle({
              "fontSize": 12.5
            })
          }))),
          (this.__k5 || (this.__k5 = new Spacer({}))),
          (this.__k6 || (this.__k6 = new Text({
            "data": "合计:",
            "style": new TextStyle({
              "fontSize": 12
            })
          }))),
          (this.__k7 || (this.__k7 = new Text({
            "data": "¥0",
            "style": new TextStyle({
              "fontSize": 18,
              "fontWeight": FontWeight.w700
            })
          }))),
          (this.__k8 || (this.__k8 = new SizedBox({
            "width": 10
          }))),
          new Container({
            "padding": (this.__k9 || (this.__k9 = EdgeInsets.symmetric({
              "horizontal": 22,
              "vertical": 9
            }))),
            "decoration": new BoxDecoration({
              "color": (this.__k10 || (this.__k10 = new Color({
                "value": 0xFFFFD400
              }))),
              "borderRadius": BorderRadius.circular({
                "radius": 19
              })
            }),
            "child": (this.__k11 || (this.__k11 = new Text({
              "data": "结算",
              "style": new TextStyle({
                "fontSize": 14,
                "fontWeight": FontWeight.w700,
                "color": new Color({
                  "value": 0xFF3A2B00
                })
              })
            })))
          })
        ]
      })
    });
  }
}

// 组件 _Radio
export class _Radio extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return new Container({
      "width": 20,
      "height": 20,
      "decoration": new BoxDecoration({
        "color": (this.__k0 || (this.__k0 = new Color({
          "value": 0xFFFFFFFF
        }))),
        "shape": BoxShape.circle,
        "border": Border.all({
          "color": (this.__k1 || (this.__k1 = new Color({
            "value": 0xFFD6D6D6
          }))),
          "width": 1.4
        })
      })
    });
  }
}

// 组件 _CartLine
export class _CartLine extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.image = (args && args.image !== undefined) ? args.image : '';
    this.name = (args && args.name !== undefined) ? args.name : '';
    this.desc = (args && args.desc !== undefined) ? args.desc : '';
    this.price = (args && args.price !== undefined) ? args.price : '';
    this.oldPrice = (args && args.oldPrice !== undefined) ? args.oldPrice : null;
    this.count = (args && args.count !== undefined) ? args.count : "1";
    this.down = (args && args.down !== undefined) ? args.down : null;
    this.isService = (args && args.isService !== undefined) ? args.isService : false;
  }
  build(context) {
    return new Padding({
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.only({
        "top": 12
      }))),
      "child": new Row({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          (this.__k1 || (this.__k1 = new Padding({
            "child": new _Radio({}),
            "padding": EdgeInsets.only({
              "top": 26
            })
          }))),
          (this.__k2 || (this.__k2 = new SizedBox({
            "width": 8
          }))),
          new ClipRRect({
            "borderRadius": BorderRadius.circular({
              "radius": 8
            }),
            "child": Image.asset({
              "width": 76,
              "height": 76,
              "fit": BoxFit.cover,
              "name": this.image
            })
          }),
          (this.__k3 || (this.__k3 = new SizedBox({
            "width": 9
          }))),
          new Expanded({
            "child": new Column({
              "crossAxisAlignment": CrossAxisAlignment.start,
              "children": [
                new Text({
                  "maxLines": 2,
                  "overflow": TextOverflow.ellipsis,
                  "style": (this.__k4 || (this.__k4 = new TextStyle({
                    "fontSize": 13.5,
                    "fontWeight": FontWeight.w600,
                    "height": 1.35
                  }))),
                  "data": this.name
                }),
                (this.__k5 || (this.__k5 = new SizedBox({
                  "height": 4
                }))),
                new Text({
                  "maxLines": 1,
                  "overflow": TextOverflow.ellipsis,
                  "style": (this.__k6 || (this.__k6 = new TextStyle({
                    "color": new Color({
                      "value": 0xFF999999
                    }),
                    "fontSize": 10.5
                  }))),
                  "data": this.desc
                }),
                (this.__k7 || (this.__k7 = new SizedBox({
                  "height": 6
                }))),
                new Row({
                  "crossAxisAlignment": CrossAxisAlignment.end,
                  "children": [
                    (this.__k8 || (this.__k8 = new Text({
                      "data": "¥",
                      "style": new TextStyle({
                        "fontSize": 10,
                        "color": new Color({
                          "value": 0xFFFF3B2F
                        }),
                        "fontWeight": FontWeight.w700
                      })
                    }))),
                    new Text({
                      "style": (this.__k9 || (this.__k9 = new TextStyle({
                        "color": new Color({
                          "value": 0xFFFF3B2F
                        }),
                        "fontSize": 18,
                        "fontWeight": FontWeight.w700
                      }))),
                      "data": this.price
                    }),
                    ...((__nn(this.oldPrice) != null) ? [new Padding({
                        "padding": (this.__k10 || (this.__k10 = EdgeInsets.only({
                          "left": 4
                        }))),
                        "child": new Text({
                          "style": (this.__k11 || (this.__k11 = new TextStyle({
                            "color": new Color({
                              "value": 0xFFA6A6A6
                            }),
                            "decoration": TextDecoration.lineThrough,
                            "fontSize": 10
                          }))),
                          "data": this.oldPrice
                        })
                      })] : []),
                    (this.__k12 || (this.__k12 = new Spacer({}))),
                    ...(this.isService ? [new Text({
                        "style": (this.__k13 || (this.__k13 = new TextStyle({
                          "color": new Color({
                            "value": 0xFF555555
                          }),
                          "fontSize": 12
                        }))),
                        "data": "×" + this.count
                      })] : [new _Stepper({
                        "count": this.count
                      })])
                  ]
                }),
                ...((__nn(this.down) != null) ? [new Padding({
                    "padding": (this.__k14 || (this.__k14 = EdgeInsets.only({
                      "top": 3
                    }))),
                    "child": new Text({
                      "style": (this.__k15 || (this.__k15 = new TextStyle({
                        "color": new Color({
                          "value": 0xFFFF8A00
                        }),
                        "fontSize": 9.5
                      }))),
                      "data": this.down
                    })
                  })] : [])
              ]
            })
          })
        ]
      })
    });
  }
}

// 组件 _Stepper
export class _Stepper extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.count = (args && args.count !== undefined) ? args.count : '';
  }
  build(context) {
    return new Container({
      "height": 24,
      "decoration": new BoxDecoration({
        "border": Border.all({
          "color": (this.__k0 || (this.__k0 = new Color({
            "value": 0xFFE5E5E5
          }))),
          "width": 0.6
        }),
        "borderRadius": BorderRadius.circular({
          "radius": 6
        })
      }),
      "child": new Row({
        "children": [
          new Container({
            "width": 24,
            "height": 23,
            "color": (this.__k1 || (this.__k1 = new Color({
              "value": 0xFFF7F7F7
            }))),
            "alignment": Alignment.center,
            "child": (this.__k2 || (this.__k2 = new Text({
              "data": "−",
              "style": new TextStyle({
                "fontSize": 13,
                "color": new Color({
                  "value": 0xFF555555
                })
              })
            })))
          }),
          new Container({
            "width": 26,
            "alignment": Alignment.center,
            "decoration": (this.__k3 || (this.__k3 = new BoxDecoration({
              "border": new Border({
                "left": new BorderSide({
                  "color": new Color({
                    "value": 0xFFEEEEEE
                  }),
                  "width": 0.5
                }),
                "right": new BorderSide({
                  "color": new Color({
                    "value": 0xFFEEEEEE
                  }),
                  "width": 0.5
                })
              })
            }))),
            "child": new Text({
              "style": (this.__k4 || (this.__k4 = new TextStyle({
                "fontSize": 11
              }))),
              "data": this.count
            })
          }),
          new Container({
            "width": 24,
            "height": 23,
            "color": (this.__k1 || (this.__k1 = new Color({
              "value": 0xFFF7F7F7
            }))),
            "alignment": Alignment.center,
            "child": (this.__k5 || (this.__k5 = new Text({
              "data": "+",
              "style": new TextStyle({
                "fontSize": 13,
                "color": new Color({
                  "value": 0xFF555555
                })
              })
            })))
          })
        ]
      })
    });
  }
}

// 组件 _StoreShell
export class _StoreShell extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.name = (args && args.name !== undefined) ? args.name : '';
    this.tag = (args && args.tag !== undefined) ? args.tag : '';
    this.child = (args && args.child !== undefined) ? args.child : null;
    this.exchange = (args && args.exchange !== undefined) ? args.exchange : null;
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
        "color": (this.__k2 || (this.__k2 = new Color({
          "value": 0xFFFFFFFF
        }))),
        "borderRadius": BorderRadius.circular({
          "radius": 12
        })
      }),
      "child": new Column({
        "children": [
          new Row({
            "children": [
              (this.__k3 || (this.__k3 = new _Radio({}))),
              (this.__k4 || (this.__k4 = new SizedBox({
                "width": 8
              }))),
              new Text({
                "style": (this.__k5 || (this.__k5 = new TextStyle({
                  "fontSize": 15,
                  "fontWeight": FontWeight.w600
                }))),
                "data": this.name
              }),
              (this.__k6 || (this.__k6 = new SizedBox({
                "width": 6
              }))),
              new Container({
                "padding": (this.__k7 || (this.__k7 = EdgeInsets.symmetric({
                  "horizontal": 4,
                  "vertical": 1
                }))),
                "decoration": new BoxDecoration({
                  "color": (this.__k8 || (this.__k8 = new Color({
                    "value": 0xFFFFF6EE
                  }))),
                  "borderRadius": BorderRadius.circular({
                    "radius": 4
                  }),
                  "border": Border.all({
                    "color": (this.__k9 || (this.__k9 = new Color({
                      "value": 0xFFFFC89B
                    }))),
                    "width": 0.5
                  })
                }),
                "child": new Text({
                  "style": (this.__k10 || (this.__k10 = new TextStyle({
                    "color": new Color({
                      "value": 0xFFFF6B00
                    }),
                    "fontSize": 9
                  }))),
                  "data": this.tag
                })
              }),
              (this.__k11 || (this.__k11 = new Icon({
                "color": new Color({
                  "value": 0xFF666666
                }),
                "icon": Icons.chevron_right,
                "size": 16
              })))
            ]
          }),
          ...((__nn(this.exchange) != null) ? [new Container({
              "margin": (this.__k12 || (this.__k12 = EdgeInsets.only({
                "bottom": 2,
                "top": 8
              }))),
              "padding": (this.__k13 || (this.__k13 = EdgeInsets.symmetric({
                "horizontal": 9,
                "vertical": 7
              }))),
              "decoration": new BoxDecoration({
                "color": (this.__k14 || (this.__k14 = new Color({
                  "value": 0xFFFFF7F5
                }))),
                "borderRadius": BorderRadius.circular({
                  "radius": 8
                })
              }),
              "child": new Row({
                "children": [
                  (this.__k15 || (this.__k15 = new _CartTag({
                    "bg": new Color({
                      "value": 0xFFFFEBE5
                    }),
                    "fg": new Color({
                      "value": 0xFFFF4B2B
                    }),
                    "text": "全场换购"
                  }))),
                  (this.__k6 || (this.__k6 = new SizedBox({
                    "width": 6
                  }))),
                  new Expanded({
                    "child": new Text({
                      "maxLines": 1,
                      "overflow": TextOverflow.ellipsis,
                      "style": (this.__k16 || (this.__k16 = new TextStyle({
                        "fontSize": 10.5
                      }))),
                      "data": this.exchange
                    })
                  }),
                  (this.__k17 || (this.__k17 = new Text({
                    "data": "去凑单 ›",
                    "style": new TextStyle({
                      "fontSize": 10.5,
                      "color": new Color({
                        "value": 0xFFFF6B00
                      })
                    })
                  })))
                ]
              })
            })] : []),
          this.child
        ]
      })
    });
  }
}

// 组件 _CartTag
export class _CartTag extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.text = (args && args.text !== undefined) ? args.text : '';
    this.bg = (args && args.bg !== undefined) ? args.bg : null;
    this.fg = (args && args.fg !== undefined) ? args.fg : null;
  }
  build(context) {
    return new Container({
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.symmetric({
        "horizontal": 4,
        "vertical": 1
      }))),
      "decoration": new BoxDecoration({
        "color": this.bg,
        "borderRadius": BorderRadius.circular({
          "radius": 4
        })
      }),
      "child": new Text({
        "style": new TextStyle({
          "fontSize": 9.5,
          "color": this.fg
        }),
        "data": this.text
      })
    });
  }
}

// 组件 _CartChips
export class _CartChips extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return new Container({
      "color": (this.__k0 || (this.__k0 = new Color({
        "value": 0xFFF7F7F7
      }))),
      "padding": (this.__k1 || (this.__k1 = EdgeInsets.fromLTRB({
        "bottom": 8,
        "left": 8,
        "right": 8,
        "top": 8
      }))),
      "child": new Row({
        "children": [
          new _CartChip({
            "text": "全部 (8)",
            "active": true
          }),
          new SizedBox({
            "width": 8
          }),
          new _CartChip({
            "text": "⭐ 收藏"
          }),
          new SizedBox({
            "width": 8
          }),
          new _CartChip({
            "text": "常购"
          })
        ]
      })
    });
  }
}

// 组件 _CartChip
export class _CartChip extends StatelessWidget {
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
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.symmetric({
        "horizontal": 12,
        "vertical": 7
      }))),
      "decoration": new BoxDecoration({
        "color": this.active ? (this.__k1 || (this.__k1 = new Color({
          "value": 0xFFFFF6D6
        }))) : (this.__k2 || (this.__k2 = new Color({
          "value": 0xFFFFFFFF
        }))),
        "borderRadius": BorderRadius.circular({
          "radius": 15
        }),
        "border": Border.all({
          "color": this.active ? (this.__k3 || (this.__k3 = new Color({
            "value": 0xFFFFE07A
          }))) : (this.__k4 || (this.__k4 = new Color({
            "value": 0xFFE9E9E9
          }))),
          "width": 0.6
        })
      }),
      "child": new Text({
        "style": new TextStyle({
          "fontSize": 12,
          "color": this.active ? (this.__k5 || (this.__k5 = new Color({
            "value": 0xFF7A5B00
          }))) : (this.__k6 || (this.__k6 = new Color({
            "value": 0xFF444444
          }))),
          "fontWeight": this.active ? FontWeight.w600 : FontWeight.w400
        }),
        "data": this.text
      })
    });
  }
}

// 组件 _CartHeader
export class _CartHeader extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return new Container({
      "color": (this.__k0 || (this.__k0 = new Color({
        "value": 0xFFFFFFFF
      }))),
      "child": new SafeArea({
        "bottom": false,
        "child": new Padding({
          "padding": (this.__k1 || (this.__k1 = EdgeInsets.fromLTRB({
            "bottom": 10,
            "left": 14,
            "right": 14,
            "top": 8
          }))),
          "child": new Row({
            "crossAxisAlignment": CrossAxisAlignment.end,
            "children": [
              (this.__k2 || (this.__k2 = new Text({
                "data": "购物车",
                "style": new TextStyle({
                  "fontSize": 26,
                  "fontWeight": FontWeight.w700
                })
              }))),
              (this.__k3 || (this.__k3 = new SizedBox({
                "width": 8
              }))),
              (this.__k4 || (this.__k4 = new Icon({
                "color": new Color({
                  "value": 0xFF777777
                }),
                "icon": Icons.location_on,
                "size": 12
              }))),
              (this.__k5 || (this.__k5 = new Text({
                "data": "跃新园小区",
                "style": new TextStyle({
                  "fontSize": 11,
                  "color": new Color({
                    "value": 0xFF777777
                  })
                })
              }))),
              (this.__k6 || (this.__k6 = new Icon({
                "color": new Color({
                  "value": 0xFF777777
                }),
                "icon": Icons.chevron_right,
                "size": 15
              }))),
              (this.__k7 || (this.__k7 = new Spacer({}))),
              (this.__k8 || (this.__k8 = new Text({
                "data": "管理",
                "style": new TextStyle({
                  "fontSize": 13,
                  "color": new Color({
                    "value": 0xFF333333
                  })
                })
              })))
            ]
          })
        })
      })
    });
  }
}

