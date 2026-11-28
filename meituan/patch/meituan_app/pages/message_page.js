// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/pages/message_page.dart 自动生成
// 重新生成：dart run build_runner build

import { MessageVm } from '../viewmodels/message_vm.js';
import { MessageDetailStore } from '../viewmodels/message_detail_vm.js';
import { Alignment, Border, BorderRadius, BorderSide, BoxDecoration, BoxFit, ClipRRect, Color, Column, Container, CrossAxisAlignment, EdgeInsets, Expanded, FontWeight, Icon, Icons, Image, InkWell, LinearGradient, ListView, Padding, Row, SafeArea, Scaffold, SizedBox, Spacer, StatelessWidget, Text, TextOverflow, TextStyle, double } from '../../flutter.js';
import { ChangeNotifierProvider } from '../../packages/provider.js';

// 组件 MessagePage
export class MessagePage extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return new ChangeNotifierProvider({
      "create": (_) => { return new MessageVm(); },
      "child": (this.__k0 || (this.__k0 = new _MessageView({}))),
      "typeArguments": {"T": "MessageVm"}
    });
  }
}

// 组件 _MessageView
export class _MessageView extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    const vm = context.watch({ typeArguments: {"T": "MessageVm"} });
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
                new _MessageQuick({
                  "items": vm.quickCards
                }),
                (this.__k3 || (this.__k3 = new Padding({
                  "child": new Text({
                    "style": new TextStyle({
                      "fontSize": 12,
                      "color": new Color({
                        "value": 0xFF8A8A8A
                      })
                    }),
                    "data": "2周前的消息"
                  }),
                  "padding": EdgeInsets.fromLTRB({
                    "left": 16,
                    "top": 14,
                    "right": 16,
                    "bottom": 6
                  })
                }))),
                new _MessageList({
                  "rows": vm.recent
                }),
                new _SurveyCard({
                  "items": vm.scale
                }),
                new _MessageList2({
                  "rows": vm.earlier
                }),
                (this.__k4 || (this.__k4 = new SizedBox({
                  "height": 8
                }))),
                (this.__k5 || (this.__k5 = new _NotifyBar({})))
              ]
            })
          })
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
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.rows = (args && args.rows !== undefined) ? args.rows : [];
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
          ...(() => { var out = []; for (let i = 0; (i < this.rows.length); (i++)) { out.push.apply(out, [new _MessageRow({
                  "data": this.rows[i]
                })]); } return out; })()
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
    this.data = (args && args.data !== undefined) ? args.data : new Map();
  }
  build(context) {
    const orange = (__idx(this.data, "orange") === true);
    const avatar = __nn(__idx(this.data, "avatarBg"));
    const avatarBg = ((__nn(avatar) == null) ? new Color({value: 0xFFF0F0F0}) : new Color({value: avatar}));
    const image = __nn(__idx(this.data, "image"));
    const imageName = ((__nn(image) == null) ? "" : "" + image);
    const emoji = __nn(__idx(this.data, "emoji"));
    const emojiText = "" + (emoji ?? "💬");
    const title = "" + __nn(__idx(this.data, "title"));
    const desc = "" + __nn(__idx(this.data, "desc"));
    const date = "" + __nn(__idx(this.data, "date"));
    const kind = ((imageName === "") ? "chat" : "order");
    return new InkWell({
      "onTap": () => { return MessageDetailStore.vm.open(title, ((desc === "") ? "您的订单有新动态，点击查看详情。" : desc), date, kind); },
      "child": new Container({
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
            ...((imageName !== "") ? [new ClipRRect({
                "borderRadius": BorderRadius.circular({
                  "radius": 9
                }),
                "child": Image.asset({
                  "width": 46,
                  "height": 46,
                  "fit": BoxFit.cover,
                  "name": imageName
                })
              })] : [new Container({
                "width": 46,
                "height": 46,
                "decoration": new BoxDecoration({
                  "color": avatarBg,
                  "borderRadius": BorderRadius.circular({
                    "radius": 9
                  })
                }),
                "alignment": Alignment.center,
                "child": new Text({
                  "style": (this.__k2 || (this.__k2 = new TextStyle({
                    "fontSize": 20
                  }))),
                  "data": emojiText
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
                    "data": title
                  }),
                  (this.__k5 || (this.__k5 = new SizedBox({
                    "height": 4
                  }))),
                  new Text({
                    "maxLines": 1,
                    "overflow": TextOverflow.ellipsis,
                    "style": new TextStyle({
                      "fontSize": 12,
                      "color": orange ? (this.__k6 || (this.__k6 = new Color({
                        "value": 0xFFFF6B00
                      }))) : (this.__k7 || (this.__k7 = new Color({
                        "value": 0xFF999999
                      })))
                    }),
                    "data": desc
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
                  "data": date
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
      })
    });
  }
}

// 组件 _SurveyCard
export class _SurveyCard extends StatelessWidget {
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
          "width": 6
        }))));
      }
      const cell351 = this.items[i];
      out.add(new Expanded({
        "child": new _ScaleItem({
          "data": cell351
        })
      }));
    }
    return out;
  }
  build(context) {
    return new Container({
      "margin": (this.__k1 || (this.__k1 = EdgeInsets.only({
        "top": 8
      }))),
      "color": (this.__k2 || (this.__k2 = new Color({
        "value": 0xFFFFFFFF
      }))),
      "padding": (this.__k3 || (this.__k3 = EdgeInsets.all({
        "value": 14
      }))),
      "child": new Column({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          (this.__k4 || (this.__k4 = new Text({
            "data": "您觉得在本页面查找消息容易吗？",
            "style": new TextStyle({
              "fontSize": 13.5,
              "fontWeight": FontWeight.w600
            })
          }))),
          (this.__k5 || (this.__k5 = new SizedBox({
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

// 组件 _ScaleItem
export class _ScaleItem extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.data = (args && args.data !== undefined) ? args.data : new Map();
  }
  build(context) {
    const score = "" + __nn(__idx(this.data, "score"));
    const label = "" + __nn(__idx(this.data, "label"));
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
            "data": score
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
          "data": label
        })
      ]
    });
  }
}

// 组件 _MessageList
export class _MessageList extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.rows = (args && args.rows !== undefined) ? args.rows : [];
  }
  build(context) {
    return new Container({
      "color": (this.__k0 || (this.__k0 = new Color({
        "value": 0xFFFFFFFF
      }))),
      "child": new Column({
        "children": [
          ...(() => { var out = []; for (let i = 0; (i < this.rows.length); (i++)) { out.push.apply(out, [new _MessageRow({
                  "data": this.rows[i]
                })]); } return out; })()
        ]
      })
    });
  }
}

// 组件 _MessageQuick
export class _MessageQuick extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.items = (args && args.items !== undefined) ? args.items : [];
  }
  build(context) {
    return new Padding({
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 8,
        "right": 8,
        "top": 8
      }))),
      "child": new Column({
        "children": [
          new Row({
            "children": [
              new Expanded({
                "child": new _QuickCard({
                  "data": this.items[0]
                })
              }),
              (this.__k1 || (this.__k1 = new SizedBox({
                "width": 8
              }))),
              new Expanded({
                "child": new _QuickCard({
                  "data": this.items[1]
                })
              })
            ]
          }),
          (this.__k2 || (this.__k2 = new SizedBox({
            "height": 8
          }))),
          new _QuickCard({
            "data": this.items[2]
          })
        ]
      })
    });
  }
}

// 组件 _QuickCard
export class _QuickCard extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.data = (args && args.data !== undefined) ? args.data : new Map();
  }
  build(context) {
    const color = new Color({value: __nn(__idx(this.data, "color"))});
    const bg1 = new Color({value: __nn(__idx(this.data, "bg1"))});
    const bg2 = new Color({value: __nn(__idx(this.data, "bg2"))});
    const wide = (__idx(this.data, "wide") === true);
    const title = "" + __nn(__idx(this.data, "title"));
    const icon = "" + __nn(__idx(this.data, "icon"));
    const name = "" + __nn(__idx(this.data, "name"));
    const desc = "" + __nn(__idx(this.data, "desc"));
    const kind = ((title === "订单动态") ? "order" : "coupon");
    return new InkWell({
      "onTap": () => { return MessageDetailStore.vm.open(name, desc, "今天 09:12", kind); },
      "child": new Container({
        "padding": (this.__k0 || (this.__k0 = EdgeInsets.all({
          "value": 10
        }))),
        "decoration": new BoxDecoration({
          "gradient": new LinearGradient({
            "begin": Alignment.topLeft,
            "end": Alignment.bottomRight,
            "colors": [
              bg1,
              bg2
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
                    "color": color
                  }),
                  "data": title
                }),
                (this.__k1 || (this.__k1 = new SizedBox({
                  "width": 2
                }))),
                new Icon({
                  "size": 14,
                  "color": color,
                  "icon": Icons.chevron_right
                })
              ]
            }),
            new SizedBox({
              "height": wide ? 6 : 8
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
                    "data": icon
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
                        "data": name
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
                        "data": desc
                      })
                    ]
                  })
                })
              ]
            })
          ]
        })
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

