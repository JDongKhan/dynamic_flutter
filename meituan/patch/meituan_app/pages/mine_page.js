// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/pages/mine_page.dart 自动生成
// 重新生成：dart run build_runner build

import { MineVm } from '../viewmodels/mine_vm.js';
import { AppNavigator } from '../base/app_navigator.js';
import { MpRoutes } from '../base/app_navigator.js';
import { MessageDetailStore } from '../viewmodels/message_detail_vm.js';
import { OrderStore } from '../viewmodels/orders_vm.js';
import { SimpleStore } from '../viewmodels/simple_vm.js';
import { Alignment, BorderRadius, BoxDecoration, BoxShape, Clip, Color, Column, Container, CrossAxisAlignment, DecoratedBox, EdgeInsets, Expanded, FontWeight, Icon, Icons, InkWell, LinearGradient, ListView, MainAxisAlignment, MainAxisSize, Padding, Positioned, Row, SafeArea, Scaffold, SizedBox, Spacer, Stack, StatelessWidget, Text, TextStyle } from '../../flutter.js';
import { ChangeNotifierProvider } from '../../packages/provider.js';

const _openSimple = (label) => { SimpleStore.vm.open(label, label, "「" + label + "」入口已经接上路由，演示版本用说明页承接，方便演示点击链路。", "返回首页"); };
const _openOrders = (label) => { let chip = 0;
  if ((label === "待收货/使用")) {
    chip = 2;
  }
  if ((label === "待评价")) {
    chip = 3;
  }
  if ((label === "退款售后")) {
    chip = 4;
  }
  OrderStore.vm.openList(chip); };
const _tapHeader = (label) => { if ((label === "客服")) {
    MessageDetailStore.vm.open("美团客服", "您好，我是美团客服，请问有什么可以帮您？", "刚刚", "chat");
  } else {
    AppNavigator.openSettings();
  } };

// 组件 MinePage
export class MinePage extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return new ChangeNotifierProvider({
      "create": (_) => { return new MineVm(); },
      "child": (this.__k0 || (this.__k0 = new _MineView({}))),
      "typeArguments": {"T": "MineVm"}
    });
  }
}

// 组件 _MineView
export class _MineView extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    const vm = context.watch({ typeArguments: {"T": "MineVm"} });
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
                new _MineHeader({
                  "actions": vm.headerActions,
                  "tiles": vm.goldTiles,
                  "cells": vm.goldCells
                }),
                new _ServiceRow({
                  "items": vm.serviceItems
                }),
                new _OrdersPanel({
                  "items": vm.orderItems
                }),
                new _WalletPanel({
                  "left": vm.walletLeft,
                  "right": vm.walletRight
                }),
                new _ToolsPanel({
                  "items": vm.tools
                }),
                (this.__k1 || (this.__k1 = new SizedBox({
                  "height": 12
                })))
              ]
            })
          })
        ]
      })
    });
  }
}

// 组件 _ToolsPanel
export class _ToolsPanel extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.items = (args && args.items !== undefined) ? args.items : [];
  }
  _cells(start) {
    const out = [];
    for (let i = start; ((i < (start + 4)) && (i < this.items.length)); (i++)) {
      const cell594 = this.items[i];
      const label594 = "" + __nn(__idx(cell594, "label"));
      out.add(new Expanded({
        "child": new InkWell({
          "onTap": () => { return _openSimple(label594); },
          "child": new _ToolItem({
            "data": cell594
          })
        })
      }));
    }
    return out;
  }
  _rows() {
    const count = Math.trunc(((this.items.length + 3)) / 4);
    const out = [];
    for (let r = 0; (r < count); (r++)) {
      if ((r > 0)) {
        out.add((this.__k0 || (this.__k0 = new SizedBox({
          "height": 18
        }))));
      }
      const start = (r * 4);
      out.add(new Row({
        "children": this._cells(start)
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
      "padding": (this.__k3 || (this.__k3 = EdgeInsets.fromLTRB({
        "bottom": 16,
        "left": 8,
        "right": 8,
        "top": 16
      }))),
      "child": new Column({
        "children": this._rows()
      })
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
    this.data = (args && args.data !== undefined) ? args.data : new Map();
  }
  build(context) {
    const emoji = "" + __nn(__idx(this.data, "emoji"));
    const label = "" + __nn(__idx(this.data, "label"));
    return new Column({
      "children": [
        new Text({
          "style": (this.__k0 || (this.__k0 = new TextStyle({
            "fontSize": 22
          }))),
          "data": emoji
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
          "data": label
        })
      ]
    });
  }
}

// 组件 _WalletPanel
export class _WalletPanel extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.left = (args && args.left !== undefined) ? args.left : new Map();
    this.right = (args && args.right !== undefined) ? args.right : new Map();
  }
  build(context) {
    const leftTitle = "" + __nn(__idx(this.left, "title"));
    const leftAmount = "" + __nn(__idx(this.left, "amount"));
    const leftUnit = "" + __nn(__idx(this.left, "unit"));
    const leftDesc = "" + __nn(__idx(this.left, "desc"));
    const leftDescRaw = __nn(__idx(this.left, "descColor"));
    const leftDescColor = new Color({value: leftDescRaw});
    const rightTitle = "" + __nn(__idx(this.right, "title"));
    const rightAmount = "" + __nn(__idx(this.right, "amount"));
    const rightUnit = "" + __nn(__idx(this.right, "unit"));
    const rightDesc = "" + __nn(__idx(this.right, "desc"));
    const rightDescRaw = __nn(__idx(this.right, "descColor"));
    const rightDescColor = new Color({value: rightDescRaw});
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
              (this.__k3 || (this.__k3 = new Text({
                "data": "钱包",
                "style": new TextStyle({
                  "fontSize": 15,
                  "fontWeight": FontWeight.w700
                })
              }))),
              (this.__k4 || (this.__k4 = new Spacer({}))),
              new InkWell({
                "onTap": () => AppNavigator.openPage("/profile"),
                "child": (this.__k5 || (this.__k5 = new Row({
                  "children": [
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
                  ],
                  "mainAxisSize": MainAxisSize.min
                })))
              })
            ]
          }),
          (this.__k6 || (this.__k6 = new SizedBox({
            "height": 12
          }))),
          new Row({
            "crossAxisAlignment": CrossAxisAlignment.start,
            "children": [
              new Expanded({
                "child": new Column({
                  "crossAxisAlignment": CrossAxisAlignment.center,
                  "children": [
                    new Row({
                      "mainAxisAlignment": MainAxisAlignment.center,
                      "children": [
                        new Text({
                          "style": (this.__k7 || (this.__k7 = new TextStyle({
                            "fontSize": 12.5
                          }))),
                          "data": leftTitle
                        }),
                        (this.__k8 || (this.__k8 = new SizedBox({
                          "width": 4
                        }))),
                        (this.__k9 || (this.__k9 = new _RecommendTag({})))
                      ]
                    }),
                    (this.__k10 || (this.__k10 = new SizedBox({
                      "height": 7
                    }))),
                    new Row({
                      "mainAxisAlignment": MainAxisAlignment.center,
                      "crossAxisAlignment": CrossAxisAlignment.end,
                      "children": [
                        new Text({
                          "style": (this.__k11 || (this.__k11 = new TextStyle({
                            "fontSize": 22,
                            "fontWeight": FontWeight.w700
                          }))),
                          "data": leftAmount
                        }),
                        new Text({
                          "style": (this.__k12 || (this.__k12 = new TextStyle({
                            "fontSize": 11
                          }))),
                          "data": leftUnit
                        })
                      ]
                    }),
                    (this.__k13 || (this.__k13 = new SizedBox({
                      "height": 4
                    }))),
                    new Text({
                      "style": new TextStyle({
                        "fontSize": 9.5,
                        "color": leftDescColor
                      }),
                      "data": leftDesc
                    })
                  ]
                })
              }),
              new Container({
                "width": 0.5,
                "height": 58,
                "color": (this.__k14 || (this.__k14 = new Color({
                  "value": 0xFFF0F0F0
                })))
              }),
              new Expanded({
                "child": new Column({
                  "crossAxisAlignment": CrossAxisAlignment.center,
                  "children": [
                    new Text({
                      "style": (this.__k7 || (this.__k7 = new TextStyle({
                        "fontSize": 12.5
                      }))),
                      "data": rightTitle
                    }),
                    (this.__k10 || (this.__k10 = new SizedBox({
                      "height": 7
                    }))),
                    new Row({
                      "mainAxisAlignment": MainAxisAlignment.center,
                      "crossAxisAlignment": CrossAxisAlignment.end,
                      "children": [
                        new Text({
                          "style": (this.__k11 || (this.__k11 = new TextStyle({
                            "fontSize": 22,
                            "fontWeight": FontWeight.w700
                          }))),
                          "data": rightAmount
                        }),
                        new Text({
                          "style": (this.__k12 || (this.__k12 = new TextStyle({
                            "fontSize": 11
                          }))),
                          "data": rightUnit
                        })
                      ]
                    }),
                    (this.__k13 || (this.__k13 = new SizedBox({
                      "height": 4
                    }))),
                    new Text({
                      "style": new TextStyle({
                        "fontSize": 9.5,
                        "color": rightDescColor
                      }),
                      "data": rightDesc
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
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.items = (args && args.items !== undefined) ? args.items : [];
  }
  _cells() {
    const out = [];
    for (let i = 0; (i < this.items.length); (i++)) {
      const cell396 = this.items[i];
      const label396 = "" + __nn(__idx(cell396, "label"));
      out.add(new Expanded({
        "child": new InkWell({
          "onTap": () => { return _openOrders(label396); },
          "child": new _OrderItem({
            "data": cell396
          })
        })
      }));
    }
    return out;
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
              (this.__k3 || (this.__k3 = new Text({
                "data": "订单",
                "style": new TextStyle({
                  "fontSize": 15,
                  "fontWeight": FontWeight.w700
                })
              }))),
              (this.__k4 || (this.__k4 = new Spacer({}))),
              new InkWell({
                "onTap": () => { return _openOrders("全部订单"); },
                "child": (this.__k5 || (this.__k5 = new Row({
                  "children": [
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
                  ],
                  "mainAxisSize": MainAxisSize.min
                })))
              })
            ]
          }),
          (this.__k6 || (this.__k6 = new SizedBox({
            "height": 12
          }))),
          new Row({
            "children": this._cells()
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
    this.data = (args && args.data !== undefined) ? args.data : new Map();
  }
  build(context) {
    const dot = (__idx(this.data, "dot") === true);
    const emoji = "" + __nn(__idx(this.data, "emoji"));
    const label = "" + __nn(__idx(this.data, "label"));
    return new Stack({
      "alignment": Alignment.center,
      "clipBehavior": Clip.none,
      "children": [
        new Column({
          "children": [
            new Text({
              "style": (this.__k0 || (this.__k0 = new TextStyle({
                "fontSize": 22
              }))),
              "data": emoji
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
              "data": label
            })
          ]
        }),
        ...(dot ? [new Positioned({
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
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.items = (args && args.items !== undefined) ? args.items : [];
  }
  _cells() {
    const out = [];
    for (let i = 0; (i < this.items.length); (i++)) {
      const cell333 = this.items[i];
      const label333 = "" + __nn(__idx(cell333, "label"));
      out.add(new Expanded({
        "child": new InkWell({
          "onTap": () => { return _openSimple(label333); },
          "child": new _ServiceItem({
            "data": cell333
          })
        })
      }));
    }
    return out;
  }
  build(context) {
    return new Container({
      "color": (this.__k0 || (this.__k0 = new Color({
        "value": 0xFFFFFFFF
      }))),
      "padding": (this.__k1 || (this.__k1 = EdgeInsets.symmetric({
        "vertical": 14
      }))),
      "child": new Row({
        "children": this._cells()
      })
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
    this.data = (args && args.data !== undefined) ? args.data : new Map();
  }
  build(context) {
    const emoji = "" + __nn(__idx(this.data, "emoji"));
    const label = "" + __nn(__idx(this.data, "label"));
    const badge = __nn(__idx(this.data, "badge"));
    const badgeText = ((__nn(badge) == null) ? "" : "" + badge);
    return new Stack({
      "alignment": Alignment.center,
      "clipBehavior": Clip.none,
      "children": [
        new Column({
          "children": [
            new Text({
              "style": (this.__k0 || (this.__k0 = new TextStyle({
                "fontSize": 22
              }))),
              "data": emoji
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
              "data": label
            })
          ]
        }),
        ...((__nn(badge) != null) ? [new Positioned({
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
                "data": badgeText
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
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.actions = (args && args.actions !== undefined) ? args.actions : [];
    this.tiles = (args && args.tiles !== undefined) ? args.tiles : [];
    this.cells = (args && args.cells !== undefined) ? args.cells : [];
  }
  _titleRow() {
    const out = [];
    out.add(new InkWell({
      "onTap": () => AppNavigator.openPage(MpRoutes.profile),
      "borderRadius": BorderRadius.circular({
        "radius": 27
      }),
      "child": new Container({
        "width": 54,
        "height": 54,
        "decoration": (this.__k0 || (this.__k0 = new BoxDecoration({
          "color": new Color({
            "value": 0xFFFFFFFF
          }),
          "shape": BoxShape.circle
        }))),
        "alignment": Alignment.center,
        "child": (this.__k1 || (this.__k1 = new Text({
          "data": "🐨",
          "style": new TextStyle({
            "fontSize": 30
          })
        })))
      })
    }));
    out.add((this.__k2 || (this.__k2 = new SizedBox({
      "width": 10
    }))));
    out.add((this.__k3 || (this.__k3 = new Text({
      "data": "MNM7745825...",
      "style": new TextStyle({
        "fontSize": 17,
        "fontWeight": FontWeight.w700,
        "letterSpacing": 0.3
      })
    }))));
    out.add((this.__k4 || (this.__k4 = new Spacer({}))));
    for (let i = 0; (i < this.actions.length); (i++)) {
      if ((i > 0)) {
        out.add((this.__k5 || (this.__k5 = new SizedBox({
          "width": 8
        }))));
      }
      const cell88 = this.actions[i];
      const label88 = "" + __nn(__idx(cell88, "label"));
      out.add(new InkWell({
        "onTap": () => { return _tapHeader(label88); },
        "child": new _GlassAction({
          "data": cell88
        })
      }));
    }
    return out;
  }
  _tiles() {
    const out = [];
    for (let i = 0; (i < this.tiles.length); (i++)) {
      if ((i > 0)) {
        out.add((this.__k6 || (this.__k6 = new SizedBox({
          "width": 6
        }))));
      }
      const cell98 = this.tiles[i];
      out.add(new Expanded({
        "child": new _GoldTile({
          "data": cell98
        })
      }));
    }
    return out;
  }
  _cells() {
    const out = [];
    for (let i = 0; (i < this.cells.length); (i++)) {
      if ((i > 0)) {
        out.add((this.__k7 || (this.__k7 = new SizedBox({
          "child": new DecoratedBox({
            "decoration": new BoxDecoration({
              "color": new Color({
                "value": 0xFFF2EBDA
              })
            })
          }),
          "height": 34,
          "width": 1
        }))));
      }
      const cell116 = this.cells[i];
      out.add(new Expanded({
        "child": new InkWell({
          "onTap": () => AppNavigator.openPage("/profile"),
          "child": new _GoldCell({
            "data": cell116
          })
        })
      }));
    }
    out.add((this.__k7 || (this.__k7 = new SizedBox({
      "child": new DecoratedBox({
        "decoration": new BoxDecoration({
          "color": new Color({
            "value": 0xFFF2EBDA
          })
        })
      }),
      "height": 34,
      "width": 1
    }))));
    out.add(new Expanded({
      "child": new InkWell({
        "onTap": () => AppNavigator.toast("已领取 3 张神券，可在红包卡券里查看"),
        "child": (this.__k8 || (this.__k8 = new _GoldCta({})))
      })
    }));
    return out;
  }
  build(context) {
    return new Container({
      "decoration": (this.__k9 || (this.__k9 = new BoxDecoration({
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
          "padding": (this.__k10 || (this.__k10 = EdgeInsets.fromLTRB({
            "bottom": 4,
            "left": 14,
            "right": 14,
            "top": 8
          }))),
          "child": new Column({
            "children": [
              new Row({
                "children": this._titleRow()
              }),
              (this.__k11 || (this.__k11 = new SizedBox({
                "height": 12
              }))),
              new InkWell({
                "onTap": () => AppNavigator.openPage("/profile"),
                "borderRadius": BorderRadius.circular({
                  "radius": 11
                }),
                "child": new Container({
                  "padding": (this.__k12 || (this.__k12 = EdgeInsets.symmetric({
                    "horizontal": 12,
                    "vertical": 9
                  }))),
                  "decoration": new BoxDecoration({
                    "color": (this.__k13 || (this.__k13 = new Color({
                      "value": 0xEBFFFFFF
                    }))),
                    "borderRadius": BorderRadius.circular({
                      "radius": 11
                    })
                  }),
                  "child": (this.__k14 || (this.__k14 = new Row({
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
                  })))
                })
              }),
              (this.__k15 || (this.__k15 = new SizedBox({
                "height": 8
              }))),
              new Container({
                "padding": (this.__k16 || (this.__k16 = EdgeInsets.all({
                  "value": 10
                }))),
                "decoration": new BoxDecoration({
                  "gradient": (this.__k17 || (this.__k17 = new LinearGradient({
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
                  "padding": (this.__k18 || (this.__k18 = EdgeInsets.all({
                    "value": 12
                  }))),
                  "decoration": new BoxDecoration({
                    "gradient": (this.__k19 || (this.__k19 = new LinearGradient({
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
                      (this.__k20 || (this.__k20 = new Row({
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
                      }))),
                      (this.__k21 || (this.__k21 = new SizedBox({
                        "height": 3
                      }))),
                      (this.__k22 || (this.__k22 = new Text({
                        "data": "成长值 2090 / 5000",
                        "style": new TextStyle({
                          "fontSize": 10.5,
                          "color": new Color({
                            "value": 0xCCFFF2CF
                          })
                        })
                      }))),
                      (this.__k23 || (this.__k23 = new SizedBox({
                        "height": 10
                      }))),
                      new Row({
                        "children": this._tiles()
                      }),
                      (this.__k15 || (this.__k15 = new SizedBox({
                        "height": 8
                      }))),
                      new Container({
                        "padding": (this.__k24 || (this.__k24 = EdgeInsets.symmetric({
                          "horizontal": 2,
                          "vertical": 9
                        }))),
                        "decoration": new BoxDecoration({
                          "color": (this.__k25 || (this.__k25 = new Color({
                            "value": 0xFFFFFFFF
                          }))),
                          "borderRadius": BorderRadius.circular({
                            "radius": 10
                          })
                        }),
                        "child": new Row({
                          "children": this._cells()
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
    this.data = (args && args.data !== undefined) ? args.data : new Map();
  }
  build(context) {
    const price = "" + __nn(__idx(this.data, "price"));
    const label = "" + __nn(__idx(this.data, "label"));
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
              "data": price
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
          "data": label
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
    this.data = (args && args.data !== undefined) ? args.data : new Map();
  }
  build(context) {
    const emoji = "" + __nn(__idx(this.data, "emoji"));
    const label = "" + __nn(__idx(this.data, "label"));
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
            "data": emoji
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
            "data": label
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
    this.data = (args && args.data !== undefined) ? args.data : new Map();
  }
  build(context) {
    const icon = "" + __nn(__idx(this.data, "icon"));
    const label = "" + __nn(__idx(this.data, "label"));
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
            "data": icon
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
            "data": label
          })
        ]
      })
    });
  }
}

