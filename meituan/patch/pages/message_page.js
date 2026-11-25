// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/pages/message_page.dart 自动生成
// 重新生成：dart run build_runner build

import { MpRoutes } from '../base/app_navigator.js';
import { MpTabBar } from '../widgets/mp_tab_bar.js';
import { Alignment, Border, BorderRadius, BorderSide, BoxDecoration, BoxFit, ClipRRect, Color, Column, Container, CrossAxisAlignment, EdgeInsets, Expanded, FontWeight, Icon, Icons, Image, LinearGradient, ListView, Padding, Row, SafeArea, Scaffold, SizedBox, Spacer, StatelessWidget, Text, TextOverflow, TextStyle, double } from '../flutter.js';

// 组件 MessagePage
export class MessagePage extends StatelessWidget {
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
          (this.__k1 || (this.__k1 = new _MessageHeader({}))),
          new Expanded({
            "child": new ListView({
              "padding": (this.__k2 || (this.__k2 = EdgeInsets.only({
                "bottom": 10
              }))),
              "children": [
                new _MessageQuick({}),
                new Padding({
                  "padding": EdgeInsets.fromLTRB({
                    "left": 16,
                    "top": 14,
                    "right": 16,
                    "bottom": 6
                  }),
                  "child": new Text({
                    "style": new TextStyle({
                      "fontSize": 12,
                      "color": new Color({
                        "value": 0xFF8A8A8A
                      })
                    }),
                    "data": "2周前的消息"
                  })
                }),
                new _MessageList({}),
                new _SurveyCard({}),
                new _MessageList2({}),
                new SizedBox({
                  "height": 8
                }),
                new _NotifyBar({})
              ]
            })
          }),
          (this.__k3 || (this.__k3 = new MpTabBar({
            "active": MpRoutes.message
          })))
        ]
      })
    });
  }
}

// 组件 _NotifyBar
export class _NotifyBar extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return new Container({
      "margin": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
        "bottom": 6,
        "left": 12,
        "right": 12,
        "top": 0
      }))),
      "padding": (this.__k1 || (this.__k1 = EdgeInsets.fromLTRB({
        "bottom": 10,
        "left": 14,
        "right": 10,
        "top": 10
      }))),
      "decoration": new BoxDecoration({
        "color": (this.__k2 || (this.__k2 = new Color({
          "value": 0xEF1C1C1C
        }))),
        "borderRadius": BorderRadius.circular({
          "radius": 10
        })
      }),
      "child": new Row({
        "children": [
          (this.__k3 || (this.__k3 = new Expanded({
            "child": new Text({
              "style": new TextStyle({
                "fontSize": 11.5,
                "color": new Color({
                  "value": 0xFFFFFFFF
                })
              }),
              "data": "开启通知，获取外卖订单进度"
            })
          }))),
          new Container({
            "padding": (this.__k4 || (this.__k4 = EdgeInsets.symmetric({
              "horizontal": 12,
              "vertical": 5
            }))),
            "decoration": new BoxDecoration({
              "color": (this.__k5 || (this.__k5 = new Color({
                "value": 0xFFFFD400
              }))),
              "borderRadius": BorderRadius.circular({
                "radius": 13
              })
            }),
            "child": (this.__k6 || (this.__k6 = new Text({
              "data": "去开启",
              "style": new TextStyle({
                "fontSize": 11,
                "fontWeight": FontWeight.w700,
                "color": new Color({
                  "value": 0xFF3A2B00
                })
              })
            })))
          }),
          (this.__k7 || (this.__k7 = new SizedBox({
            "width": 6
          }))),
          (this.__k8 || (this.__k8 = new Text({
            "data": "✕",
            "style": new TextStyle({
              "fontSize": 13,
              "color": new Color({
                "value": 0xFF9A9A9A
              })
            })
          })))
        ]
      })
    });
  }
}

// 组件 _MessageList2
export class _MessageList2 extends StatelessWidget {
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
      "child": new Column({
        "children": [
          new _MessageRow({
            "emoji": "💬",
            "avatarBg": new Color({
              "value": 0xFFDDF7E3
            }),
            "title": "已结束聊天",
            "desc": "您的订单已送达，如有配送问题，可先联…",
            "date": "26/11/08"
          }),
          new _MessageRow({
            "emoji": "🏪",
            "avatarBg": new Color({
              "value": 0xFFFFE2CE
            }),
            "title": "美团官方补贴店",
            "desc": "[请您核对订单信息]",
            "date": "26/10/08",
            "orange": true
          }),
          new _MessageRow({
            "emoji": "🛒",
            "avatarBg": new Color({
              "value": 0xFFE3F3E6
            }),
            "title": "邻里生活万人药房旗舰店(快…",
            "desc": "[请您核对订单信息]",
            "date": "26/10/02"
          })
        ]
      })
    });
  }
}

// 组件 _MessageRow
export class _MessageRow extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.image = (args && args.image !== undefined) ? args.image : null;
    this.emoji = (args && args.emoji !== undefined) ? args.emoji : null;
    this.avatarBg = (args && args.avatarBg !== undefined) ? args.avatarBg : null;
    this.title = (args && args.title !== undefined) ? args.title : '';
    this.desc = (args && args.desc !== undefined) ? args.desc : '';
    this.date = (args && args.date !== undefined) ? args.date : '';
    this.orange = (args && args.orange !== undefined) ? args.orange : false;
  }
  build(context) {
    return new Container({
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
        "bottom": 12,
        "left": 14,
        "right": 14,
        "top": 12
      }))),
      "decoration": (this.__k1 || (this.__k1 = new BoxDecoration({
        "border": new Border({
          "bottom": new BorderSide({
            "color": new Color({
              "value": 0xFFF2F2F2
            }),
            "width": 0.5
          })
        })
      }))),
      "child": new Row({
        "children": [
          ...((__nn(this.image) != null) ? [new ClipRRect({
              "borderRadius": BorderRadius.circular({
                "radius": 9
              }),
              "child": Image.asset({
                "width": 46,
                "height": 46,
                "fit": BoxFit.cover,
                "name": this.image
              })
            })] : [new Container({
              "width": 46,
              "height": 46,
              "decoration": new BoxDecoration({
                "color": (this.avatarBg ?? new Color({value: 0xFFF0F0F0})),
                "borderRadius": BorderRadius.circular({
                  "radius": 9
                })
              }),
              "alignment": Alignment.center,
              "child": new Text({
                "style": (this.__k2 || (this.__k2 = new TextStyle({
                  "fontSize": 20
                }))),
                "data": (this.emoji ?? "💬")
              })
            })]),
          (this.__k3 || (this.__k3 = new SizedBox({
            "width": 10
          }))),
          new Expanded({
            "child": new Column({
              "crossAxisAlignment": CrossAxisAlignment.start,
              "children": [
                new Text({
                  "maxLines": 1,
                  "overflow": TextOverflow.ellipsis,
                  "style": (this.__k4 || (this.__k4 = new TextStyle({
                    "fontSize": 14,
                    "fontWeight": FontWeight.w600
                  }))),
                  "data": this.title
                }),
                (this.__k5 || (this.__k5 = new SizedBox({
                  "height": 4
                }))),
                new Text({
                  "maxLines": 1,
                  "overflow": TextOverflow.ellipsis,
                  "style": new TextStyle({
                    "fontSize": 12,
                    "color": this.orange ? (this.__k6 || (this.__k6 = new Color({
                      "value": 0xFFFF6B00
                    }))) : (this.__k7 || (this.__k7 = new Color({
                      "value": 0xFF999999
                    })))
                  }),
                  "data": this.desc
                })
              ]
            })
          }),
          (this.__k8 || (this.__k8 = new SizedBox({
            "width": 8
          }))),
          new Column({
            "crossAxisAlignment": CrossAxisAlignment.end,
            "children": [
              new Text({
                "style": (this.__k9 || (this.__k9 = new TextStyle({
                  "color": new Color({
                    "value": 0xFFB5B5B5
                  }),
                  "fontSize": 9.5
                }))),
                "data": this.date
              }),
              (this.__k10 || (this.__k10 = new SizedBox({
                "height": 8
              }))),
              new Container({
                "width": 6,
                "height": 6,
                "decoration": new BoxDecoration({
                  "color": (this.__k11 || (this.__k11 = new Color({
                    "value": 0xFFC9C9C9
                  }))),
                  "borderRadius": BorderRadius.circular({
                    "radius": 3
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

// 组件 _SurveyCard
export class _SurveyCard extends StatelessWidget {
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
      "padding": (this.__k2 || (this.__k2 = EdgeInsets.all({
        "value": 14
      }))),
      "child": new Column({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          (this.__k3 || (this.__k3 = new Text({
            "data": "您觉得在本页面查找消息容易吗？",
            "style": new TextStyle({
              "fontSize": 13.5,
              "fontWeight": FontWeight.w600
            })
          }))),
          (this.__k4 || (this.__k4 = new SizedBox({
            "height": 10
          }))),
          new Row({
            "children": [
              new Expanded({
                "child": new _ScaleItem({
                  "score": "1",
                  "label": "非常困难"
                })
              }),
              new SizedBox({
                "width": 6
              }),
              new Expanded({
                "child": new _ScaleItem({
                  "score": "2",
                  "label": "比较困难"
                })
              }),
              new SizedBox({
                "width": 6
              }),
              new Expanded({
                "child": new _ScaleItem({
                  "score": "3",
                  "label": "一般"
                })
              }),
              new SizedBox({
                "width": 6
              }),
              new Expanded({
                "child": new _ScaleItem({
                  "score": "4",
                  "label": "比较容易"
                })
              }),
              new SizedBox({
                "width": 6
              }),
              new Expanded({
                "child": new _ScaleItem({
                  "score": "5",
                  "label": "非常容易"
                })
              })
            ]
          })
        ]
      })
    });
  }
}

// 组件 _ScaleItem
export class _ScaleItem extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.score = (args && args.score !== undefined) ? args.score : '';
    this.label = (args && args.label !== undefined) ? args.label : '';
  }
  build(context) {
    return new Column({
      "children": [
        new Container({
          "width": double.infinity,
          "padding": (this.__k0 || (this.__k0 = EdgeInsets.symmetric({
            "vertical": 9
          }))),
          "decoration": new BoxDecoration({
            "color": (this.__k1 || (this.__k1 = new Color({
              "value": 0xFFF7F7F7
            }))),
            "borderRadius": BorderRadius.circular({
              "radius": 6
            })
          }),
          "alignment": Alignment.center,
          "child": new Text({
            "style": (this.__k2 || (this.__k2 = new TextStyle({
              "fontSize": 13
            }))),
            "data": this.score
          })
        }),
        (this.__k3 || (this.__k3 = new SizedBox({
          "height": 4
        }))),
        new Text({
          "style": (this.__k4 || (this.__k4 = new TextStyle({
            "color": new Color({
              "value": 0xFF999999
            }),
            "fontSize": 8.5
          }))),
          "data": this.label
        })
      ]
    });
  }
}

// 组件 _MessageList
export class _MessageList extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return new Container({
      "color": (this.__k0 || (this.__k0 = new Color({
        "value": 0xFFFFFFFF
      }))),
      "child": new Column({
        "children": [
          new _MessageRow({
            "image": "assets/food_table.jpg",
            "title": "李真彪盆盆水煮鱼(月苑店)",
            "desc": "[优惠券] 您收到一张满25减2的李真彪…",
            "date": "26/11/10"
          }),
          new _MessageRow({
            "image": "assets/buffet.jpg",
            "title": "锅圈食汇火锅烧烤超市(板仓…",
            "desc": "[邀您点评] 订单已送达，来评价一下吧～",
            "date": "26/11/08"
          })
        ]
      })
    });
  }
}

// 组件 _MessageQuick
export class _MessageQuick extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return (this.__k0 || (this.__k0 = new Padding({
      "child": new Column({
        "children": [
          new Row({
            "children": [
              new Expanded({
                "child": new _QuickCard({
                  "title": "订单动态",
                  "color": new Color({
                    "value": 0xFF2F7BFF
                  }),
                  "bg1": new Color({
                    "value": 0xFFEEF4FF
                  }),
                  "bg2": new Color({
                    "value": 0xFFE3EDFF
                  }),
                  "icon": "⚡",
                  "name": "美团闪购",
                  "desc": "商品已送达"
                })
              }),
              new SizedBox({
                "width": 8
              }),
              new Expanded({
                "child": new _QuickCard({
                  "title": "服务提醒",
                  "color": new Color({
                    "value": 0xFFFF4D6D
                  }),
                  "bg1": new Color({
                    "value": 0xFFFFF0F3
                  }),
                  "bg2": new Color({
                    "value": 0xFFFFE7EC
                  }),
                  "icon": "💳",
                  "name": "美团钱包",
                  "desc": "您月付11月账单…"
                })
              })
            ]
          }),
          new SizedBox({
            "height": 8
          }),
          new _QuickCard({
            "title": "粉丝福利",
            "color": new Color({
              "value": 0xFFE09A00
            }),
            "bg1": new Color({
              "value": 0xFFFFF8E3
            }),
            "bg2": new Color({
              "value": 0xFFFFF2CC
            }),
            "icon": "🎁",
            "name": "曼玲粥（墨香路…",
            "desc": "您收到一张满35…",
            "wide": true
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

// 组件 _QuickCard
export class _QuickCard extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.title = (args && args.title !== undefined) ? args.title : '';
    this.color = (args && args.color !== undefined) ? args.color : null;
    this.bg1 = (args && args.bg1 !== undefined) ? args.bg1 : null;
    this.bg2 = (args && args.bg2 !== undefined) ? args.bg2 : null;
    this.icon = (args && args.icon !== undefined) ? args.icon : '';
    this.name = (args && args.name !== undefined) ? args.name : '';
    this.desc = (args && args.desc !== undefined) ? args.desc : '';
    this.wide = (args && args.wide !== undefined) ? args.wide : false;
  }
  build(context) {
    return new Container({
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.all({
        "value": 10
      }))),
      "decoration": new BoxDecoration({
        "gradient": new LinearGradient({
          "begin": Alignment.topLeft,
          "end": Alignment.bottomRight,
          "colors": [
            this.bg1,
            this.bg2
          ]
        }),
        "borderRadius": BorderRadius.circular({
          "radius": 12
        })
      }),
      "child": new Column({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          new Row({
            "children": [
              new Text({
                "style": new TextStyle({
                  "fontSize": 13,
                  "fontWeight": FontWeight.w700,
                  "color": this.color
                }),
                "data": this.title
              }),
              (this.__k1 || (this.__k1 = new SizedBox({
                "width": 2
              }))),
              new Icon({
                "size": 14,
                "color": this.color,
                "icon": Icons.chevron_right
              })
            ]
          }),
          new SizedBox({
            "height": this.wide ? 6 : 8
          }),
          new Row({
            "children": [
              new Container({
                "width": 34,
                "height": 34,
                "decoration": new BoxDecoration({
                  "color": (this.__k2 || (this.__k2 = new Color({
                    "value": 0xFFFFFFFF
                  }))),
                  "borderRadius": BorderRadius.circular({
                    "radius": 9
                  })
                }),
                "alignment": Alignment.center,
                "child": new Text({
                  "style": (this.__k3 || (this.__k3 = new TextStyle({
                    "fontSize": 18
                  }))),
                  "data": this.icon
                })
              }),
              (this.__k4 || (this.__k4 = new SizedBox({
                "width": 8
              }))),
              new Expanded({
                "child": new Column({
                  "crossAxisAlignment": CrossAxisAlignment.start,
                  "children": [
                    new Text({
                      "maxLines": 1,
                      "overflow": TextOverflow.ellipsis,
                      "style": (this.__k5 || (this.__k5 = new TextStyle({
                        "fontSize": 12,
                        "fontWeight": FontWeight.w600
                      }))),
                      "data": this.name
                    }),
                    new Text({
                      "maxLines": 1,
                      "overflow": TextOverflow.ellipsis,
                      "style": (this.__k6 || (this.__k6 = new TextStyle({
                        "color": new Color({
                          "value": 0xFF8A8A8A
                        }),
                        "fontSize": 10
                      }))),
                      "data": this.desc
                    })
                  ]
                })
              })
            ]
          })
        ]
      })
    });
  }
}

// 组件 _MessageHeader
export class _MessageHeader extends StatelessWidget {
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
            "bottom": 12,
            "left": 16,
            "right": 16,
            "top": 6
          }))),
          "child": new Row({
            "crossAxisAlignment": CrossAxisAlignment.end,
            "children": [
              (this.__k2 || (this.__k2 = new Text({
                "data": "消息",
                "style": new TextStyle({
                  "fontSize": 24,
                  "fontWeight": FontWeight.w700
                })
              }))),
              (this.__k3 || (this.__k3 = new Spacer({}))),
              new _HeaderAction({
                "icon": "🧹",
                "label": "清除未读"
              }),
              (this.__k4 || (this.__k4 = new SizedBox({
                "width": 14
              }))),
              new _HeaderAction({
                "icon": "⚙️",
                "label": "消息设置"
              })
            ]
          })
        })
      })
    });
  }
}

// 组件 _HeaderAction
export class _HeaderAction extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.icon = (args && args.icon !== undefined) ? args.icon : '';
    this.label = (args && args.label !== undefined) ? args.label : '';
  }
  build(context) {
    return new Column({
      "children": [
        new Text({
          "style": (this.__k0 || (this.__k0 = new TextStyle({
            "fontSize": 16
          }))),
          "data": this.icon
        }),
        (this.__k1 || (this.__k1 = new SizedBox({
          "height": 2
        }))),
        new Text({
          "style": (this.__k2 || (this.__k2 = new TextStyle({
            "color": new Color({
              "value": 0xFF555555
            }),
            "fontSize": 9.5
          }))),
          "data": this.label
        })
      ]
    });
  }
}

