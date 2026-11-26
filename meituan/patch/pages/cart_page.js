// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/pages/cart_page.dart 自动生成
// 重新生成：dart run build_runner build

import { MpApi } from '../base/api_client.js';
import { AppNavigator } from '../base/app_navigator.js';
import { Alignment, Border, BorderRadius, BorderSide, BoxDecoration, BoxFit, BoxShape, Center, ClipRRect, Color, Column, Container, CrossAxisAlignment, EdgeInsets, Expanded, FontWeight, Icon, Icons, Image, InkWell, ListView, Padding, Row, SafeArea, Scaffold, SizedBox, Spacer, StatefulWidget, StatelessWidget, Text, TextDecoration, TextOverflow, TextStyle } from '../flutter.js';

// 组件 CartPage
export class CartPage extends StatefulWidget {
  constructor(args) {
    super(args);
    this._data = null;
    this._failed = false;
    this._chip = 0;
  }
  initState() {
    super.initState();
    this._load();
  }
  async _load() {
    const data = await MpApi.get("assets/api/cart.json");
    if ((!!this.__unmounted)) {
      return;
    }
    this.setState(() => {
      this._data = data;
      this._failed = (__nn(data) == null);
      this._chip = 0;
    });
  }
  _lineCount() {
    let n = 0;
    const stores = this._data["stores"];
    for (let i = 0; (i < stores.length); (i++)) {
      const lines = stores[i]["lines"];
      for (let j = 0; (j < lines.length); (j++)) {
        n = (n + 1);
      }
    }
    return n;
  }
  _toggleLine(line) {
    this.setState(() => {
      line["checked"] = (line["checked"] !== true);
    });
  }
  _toggleStore(store) {
    this.setState(() => {
      const lines = store["lines"];
      let all = true;
      for (let i = 0; (i < lines.length); (i++)) {
        if ((lines[i]["checked"] !== true)) {
          all = false;
        }
      }
      for (let i = 0; (i < lines.length); (i++)) {
        lines[i]["checked"] = (!all);
      }
    });
  }
  _changeCount(line, delta) {
    const next = (line["count"] + delta);
    if ((next < 1)) {
      return;
    }
    this.setState(() => {
      line["count"] = next;
    });
  }
  _allChecked() {
    let all = true;
    const stores = this._data["stores"];
    for (let i = 0; (i < stores.length); (i++)) {
      const lines = stores[i]["lines"];
      for (let j = 0; (j < lines.length); (j++)) {
        if ((lines[j]["checked"] !== true)) {
          all = false;
        }
      }
    }
    return all;
  }
  _toggleAll() {
    const target = (!this._allChecked());
    this.setState(() => {
      const stores = this._data["stores"];
      for (let i = 0; (i < stores.length); (i++)) {
        const lines = stores[i]["lines"];
        for (let j = 0; (j < lines.length); (j++)) {
          lines[j]["checked"] = target;
        }
      }
    });
  }
  _checkedCount() {
    let n = 0;
    const stores = this._data["stores"];
    for (let i = 0; (i < stores.length); (i++)) {
      const lines = stores[i]["lines"];
      for (let j = 0; (j < lines.length); (j++)) {
        if ((lines[j]["checked"] === true)) {
          n = (n + 1);
        }
      }
    }
    return n;
  }
  _total() {
    let sum = 0;
    const stores = this._data["stores"];
    for (let i = 0; (i < stores.length); (i++)) {
      const lines = stores[i]["lines"];
      for (let j = 0; (j < lines.length); (j++)) {
        if ((lines[j]["checked"] === true)) {
          sum = (sum + (lines[j]["price"] * lines[j]["count"]));
        }
      }
    }
    return sum;
  }
  _settle() {
    const n = this._checkedCount();
    if ((n === 0)) {
      AppNavigator.toast("请先选择要结算的商品");
      return;
    }
    AppNavigator.toast("已选 " + n + " 件，合计 ¥" + this._total().toStringAsFixed(2));
  }
  build(context) {
    if ((__nn(this._data) == null)) {
      return new Scaffold({
        "backgroundColor": (this.__k0 || (this.__k0 = new Color({
          "value": 0xFFF5F5F5
        }))),
        "body": new Center({
          "child": this._failed ? new InkWell({
            "onTap": () => this._load(),
            "child": (this.__k1 || (this.__k1 = new Padding({
              "child": new Text({
                "style": new TextStyle({
                  "fontSize": 13,
                  "color": new Color({
                    "value": 0xFF888888
                  })
                }),
                "data": "接口加载失败，点此重试"
              }),
              "padding": EdgeInsets.all({
                "value": 16
              })
            })))
          }) : (this.__k2 || (this.__k2 = new Text({
            "data": "加载中…",
            "style": new TextStyle({
              "fontSize": 13,
              "color": new Color({
                "value": 0xFF888888
              })
            })
          })))
        })
      });
    }
    const stores = this._data["stores"];
    return new Scaffold({
      "backgroundColor": (this.__k0 || (this.__k0 = new Color({
        "value": 0xFFF5F5F5
      }))),
      "body": new Column({
        "children": [
          (this.__k3 || (this.__k3 = new _CartHeader({}))),
          new _CartChips({
            "total": this._lineCount(),
            "active": this._chip,
            "onTap": (i) => { this.setState(() => {
                this._chip = i;
              }); }
          }),
          new Expanded({
            "child": (this._chip === 0) ? new ListView({
              "padding": (this.__k4 || (this.__k4 = EdgeInsets.only({
                "bottom": 10,
                "top": 2
              }))),
              "children": [
                ...(() => { var out = []; for (let i = 0; (i < stores.length); (i++)) { out.push.apply(out, [new _StoreShell({
                        "store": stores[i],
                        "onToggleStore": (__a0) => this._toggleStore(__a0),
                        "onToggleLine": (__a0) => this._toggleLine(__a0),
                        "onMinus": (line) => { return this._changeCount(line, (-1)); },
                        "onPlus": (line) => { return this._changeCount(line, 1); }
                      })]); } return out; })()
              ]
            }) : new Center({
              "child": new Text({
                "style": (this.__k5 || (this.__k5 = new TextStyle({
                  "color": new Color({
                    "value": 0xFF999999
                  }),
                  "fontSize": 13
                }))),
                "data": (this._chip === 1) ? "暂无收藏商品" : "暂无常购商品"
              })
            })
          }),
          new _SettleBar({
            "total": this._total().toStringAsFixed(2),
            "count": this._checkedCount(),
            "allChecked": this._allChecked(),
            "onToggleAll": () => this._toggleAll(),
            "onSettle": () => this._settle()
          })
        ]
      })
    });
  }
}

// 组件 _SettleBar
export class _SettleBar extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.total = (args && args.total !== undefined) ? args.total : '';
    this.count = (args && args.count !== undefined) ? args.count : 0;
    this.allChecked = (args && args.allChecked !== undefined) ? args.allChecked : false;
    this.onToggleAll = (args && args.onToggleAll !== undefined) ? args.onToggleAll : null;
    this.onSettle = (args && args.onSettle !== undefined) ? args.onSettle : null;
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
          new InkWell({
            "onTap": this.onToggleAll,
            "borderRadius": BorderRadius.circular({
              "radius": 4
            }),
            "child": new Row({
              "children": [
                new _Radio({
                  "checked": this.allChecked,
                  "onTap": this.onToggleAll
                }),
                (this.__k2 || (this.__k2 = new SizedBox({
                  "width": 6
                }))),
                (this.__k3 || (this.__k3 = new Text({
                  "data": "全选",
                  "style": new TextStyle({
                    "fontSize": 12.5
                  })
                })))
              ]
            })
          }),
          (this.__k4 || (this.__k4 = new Spacer({}))),
          (this.__k5 || (this.__k5 = new Text({
            "data": "合计:",
            "style": new TextStyle({
              "fontSize": 12
            })
          }))),
          new Text({
            "style": (this.__k6 || (this.__k6 = new TextStyle({
              "fontSize": 18,
              "fontWeight": FontWeight.w700
            }))),
            "data": "¥" + this.total
          }),
          (this.__k7 || (this.__k7 = new SizedBox({
            "width": 10
          }))),
          new InkWell({
            "onTap": this.onSettle,
            "borderRadius": BorderRadius.circular({
              "radius": 19
            }),
            "child": new Container({
              "padding": (this.__k8 || (this.__k8 = EdgeInsets.symmetric({
                "horizontal": 22,
                "vertical": 9
              }))),
              "decoration": new BoxDecoration({
                "color": (this.count > 0) ? (this.__k9 || (this.__k9 = new Color({
                  "value": 0xFFFFD400
                }))) : (this.__k10 || (this.__k10 = new Color({
                  "value": 0xFFE9E9E9
                }))),
                "borderRadius": BorderRadius.circular({
                  "radius": 19
                })
              }),
              "child": new Text({
                "style": new TextStyle({
                  "fontSize": 14,
                  "fontWeight": FontWeight.w700,
                  "color": (this.count > 0) ? (this.__k11 || (this.__k11 = new Color({
                    "value": 0xFF3A2B00
                  }))) : (this.__k12 || (this.__k12 = new Color({
                    "value": 0xFFAAAAAA
                  })))
                }),
                "data": "结算"
              })
            })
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
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.checked = (args && args.checked !== undefined) ? args.checked : false;
    this.onTap = (args && args.onTap !== undefined) ? args.onTap : null;
  }
  build(context) {
    return new InkWell({
      "onTap": this.onTap,
      "borderRadius": BorderRadius.circular({
        "radius": 12
      }),
      "child": new Container({
        "width": 20,
        "height": 20,
        "decoration": new BoxDecoration({
          "color": this.checked ? (this.__k0 || (this.__k0 = new Color({
            "value": 0xFFFFD400
          }))) : (this.__k1 || (this.__k1 = new Color({
            "value": 0xFFFFFFFF
          }))),
          "shape": BoxShape.circle,
          "border": Border.all({
            "color": this.checked ? (this.__k0 || (this.__k0 = new Color({
              "value": 0xFFFFD400
            }))) : (this.__k2 || (this.__k2 = new Color({
              "value": 0xFFD6D6D6
            }))),
            "width": 1.4
          })
        }),
        "alignment": Alignment.center,
        "child": this.checked ? (this.__k3 || (this.__k3 = new Icon({
          "color": new Color({
            "value": 0xFF3A2B00
          }),
          "icon": Icons.check_rounded,
          "size": 13
        }))) : null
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
    this.store = (args && args.store !== undefined) ? args.store : null;
    this.onToggleStore = (args && args.onToggleStore !== undefined) ? args.onToggleStore : null;
    this.onToggleLine = (args && args.onToggleLine !== undefined) ? args.onToggleLine : null;
    this.onMinus = (args && args.onMinus !== undefined) ? args.onMinus : null;
    this.onPlus = (args && args.onPlus !== undefined) ? args.onPlus : null;
  }
  _allChecked() {
    const lines = this.store["lines"];
    let all = true;
    for (let i = 0; (i < lines.length); (i++)) {
      if ((lines[i]["checked"] !== true)) {
        all = false;
      }
    }
    return all;
  }
  build(context) {
    const lines = this.store["lines"];
    const exchange = "" + (this.store["exchange"] ?? "");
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
              new _Radio({
                "checked": this._allChecked(),
                "onTap": () => this.onToggleStore(this.store)
              }),
              (this.__k3 || (this.__k3 = new SizedBox({
                "width": 8
              }))),
              new Text({
                "style": (this.__k4 || (this.__k4 = new TextStyle({
                  "fontSize": 15,
                  "fontWeight": FontWeight.w600
                }))),
                "data": "" + this.store["name"]
              }),
              (this.__k5 || (this.__k5 = new SizedBox({
                "width": 6
              }))),
              new Container({
                "padding": (this.__k6 || (this.__k6 = EdgeInsets.symmetric({
                  "horizontal": 4,
                  "vertical": 1
                }))),
                "decoration": new BoxDecoration({
                  "color": (this.__k7 || (this.__k7 = new Color({
                    "value": 0xFFFFF6EE
                  }))),
                  "borderRadius": BorderRadius.circular({
                    "radius": 4
                  }),
                  "border": Border.all({
                    "color": (this.__k8 || (this.__k8 = new Color({
                      "value": 0xFFFFC89B
                    }))),
                    "width": 0.5
                  })
                }),
                "child": new Text({
                  "style": (this.__k9 || (this.__k9 = new TextStyle({
                    "color": new Color({
                      "value": 0xFFFF6B00
                    }),
                    "fontSize": 9
                  }))),
                  "data": "" + this.store["tag"]
                })
              }),
              (this.__k10 || (this.__k10 = new Icon({
                "color": new Color({
                  "value": 0xFF666666
                }),
                "icon": Icons.chevron_right,
                "size": 16
              })))
            ]
          }),
          ...((exchange !== "") ? [new Container({
              "margin": (this.__k11 || (this.__k11 = EdgeInsets.only({
                "bottom": 2,
                "top": 8
              }))),
              "padding": (this.__k12 || (this.__k12 = EdgeInsets.symmetric({
                "horizontal": 9,
                "vertical": 7
              }))),
              "decoration": new BoxDecoration({
                "color": (this.__k13 || (this.__k13 = new Color({
                  "value": 0xFFFFF7F5
                }))),
                "borderRadius": BorderRadius.circular({
                  "radius": 8
                })
              }),
              "child": new Row({
                "children": [
                  (this.__k14 || (this.__k14 = new _CartTag({
                    "bg": new Color({
                      "value": 0xFFFFEBE5
                    }),
                    "fg": new Color({
                      "value": 0xFFFF4B2B
                    }),
                    "text": "全场换购"
                  }))),
                  (this.__k5 || (this.__k5 = new SizedBox({
                    "width": 6
                  }))),
                  new Expanded({
                    "child": new Text({
                      "maxLines": 1,
                      "overflow": TextOverflow.ellipsis,
                      "style": (this.__k15 || (this.__k15 = new TextStyle({
                        "fontSize": 10.5
                      }))),
                      "data": exchange
                    })
                  })
                ]
              })
            })] : []),
          ...(() => { var out = []; for (let i = 0; (i < lines.length); (i++)) { out.push.apply(out, [new _CartLine({
                  "line": lines[i],
                  "onToggle": () => this.onToggleLine(lines[i]),
                  "onMinus": () => this.onMinus(lines[i]),
                  "onPlus": () => this.onPlus(lines[i])
                })]); } return out; })()
        ]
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
    this.line = (args && args.line !== undefined) ? args.line : null;
    this.onToggle = (args && args.onToggle !== undefined) ? args.onToggle : null;
    this.onMinus = (args && args.onMinus !== undefined) ? args.onMinus : null;
    this.onPlus = (args && args.onPlus !== undefined) ? args.onPlus : null;
  }
  build(context) {
    const oldPrice = "" + (this.line["oldPrice"] ?? "");
    const down = "" + (this.line["down"] ?? "");
    const service = (this.line["service"] === true);
    return new Padding({
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.only({
        "top": 12
      }))),
      "child": new Row({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          new Padding({
            "padding": (this.__k1 || (this.__k1 = EdgeInsets.only({
              "top": 26
            }))),
            "child": new _Radio({
              "checked": (this.line["checked"] === true),
              "onTap": this.onToggle
            })
          }),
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
              "name": this.line["image"]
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
                  "data": "" + this.line["name"]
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
                  "data": "" + this.line["desc"]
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
                      "data": "" + this.line["price"]
                    }),
                    ...((oldPrice !== "") ? [new Padding({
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
                          "data": oldPrice
                        })
                      })] : []),
                    (this.__k12 || (this.__k12 = new Spacer({}))),
                    ...(service ? [new Text({
                        "style": (this.__k13 || (this.__k13 = new TextStyle({
                          "color": new Color({
                            "value": 0xFF555555
                          }),
                          "fontSize": 12
                        }))),
                        "data": "×" + this.line["count"]
                      })] : [new _Stepper({
                        "count": "" + this.line["count"],
                        "onMinus": this.onMinus,
                        "onPlus": this.onPlus
                      })])
                  ]
                }),
                ...((down !== "") ? [new Padding({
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
                      "data": down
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
    this.onMinus = (args && args.onMinus !== undefined) ? args.onMinus : null;
    this.onPlus = (args && args.onPlus !== undefined) ? args.onPlus : null;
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
          new InkWell({
            "onTap": this.onMinus,
            "child": new Container({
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
            })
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
          new InkWell({
            "onTap": this.onPlus,
            "child": new Container({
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
          })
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
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.total = (args && args.total !== undefined) ? args.total : 0;
    this.active = (args && args.active !== undefined) ? args.active : 0;
    this.onTap = (args && args.onTap !== undefined) ? args.onTap : null;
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
            "text": "全部 (" + this.total + ")",
            "active": (this.active === 0),
            "onTap": () => this.onTap(0)
          }),
          (this.__k2 || (this.__k2 = new SizedBox({
            "width": 8
          }))),
          new _CartChip({
            "text": "⭐ 收藏",
            "active": (this.active === 1),
            "onTap": () => this.onTap(1)
          }),
          (this.__k2 || (this.__k2 = new SizedBox({
            "width": 8
          }))),
          new _CartChip({
            "text": "常购",
            "active": (this.active === 2),
            "onTap": () => this.onTap(2)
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
    this.onTap = (args && args.onTap !== undefined) ? args.onTap : null;
  }
  build(context) {
    return new InkWell({
      "onTap": this.onTap,
      "borderRadius": BorderRadius.circular({
        "radius": 15
      }),
      "child": new Container({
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

