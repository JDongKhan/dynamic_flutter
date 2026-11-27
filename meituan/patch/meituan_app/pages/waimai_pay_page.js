// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/pages/waimai_pay_page.dart 自动生成
// 重新生成：dart run build_runner build

import { WaimaiVm } from '../viewmodels/waimai_vm.js';
import { WaimaiStore } from '../viewmodels/waimai_vm.js';
import { AppNavigator } from '../base/app_navigator.js';
import { MpColors } from '../widgets/mp_ui.js';
import { MpSection } from '../widgets/mp_ui.js';
import { Align, Alignment, Border, BorderRadius, BorderSide, BoxDecoration, BoxShape, Center, Color, Colors, Column, Container, CrossAxisAlignment, EdgeInsets, Expanded, FontWeight, Icon, IconButton, Icons, InkWell, ListView, Padding, Row, SafeArea, Scaffold, SizedBox, Spacer, Stack, StatelessWidget, Text, TextSpan, TextStyle } from '../../flutter.js';
import { ChangeNotifierProvider } from '../../packages/provider.js';

// 组件 WaimaiPayPage
export class WaimaiPayPage extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return ChangeNotifierProvider.value({
      "value": WaimaiStore.vm,
      "child": (this.__k0 || (this.__k0 = new _PayView({}))),
      "typeArguments": {"T": "WaimaiVm"}
    });
  }
}

// 组件 _PayView
export class _PayView extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    const vm = context.watch({ typeArguments: {"T": "WaimaiVm"} });
    return this._pay(vm);
  }
  _subHeader(title) {
    return new Container({
      "color": (this.__k0 || (this.__k0 = new Color({
        "value": 0xFFFFFFFF
      }))),
      "child": new SafeArea({
        "bottom": false,
        "child": new SizedBox({
          "height": 48,
          "child": new Stack({
            "children": [
              new Align({
                "alignment": Alignment.centerLeft,
                "child": new IconButton({
                  "onPressed": () => AppNavigator.back(),
                  "icon": (this.__k1 || (this.__k1 = new Icon({
                    "color": new Color({
                      "value": 0xFF1A1A1A
                    }),
                    "icon": Icons.chevron_left_rounded,
                    "size": 28
                  })))
                })
              }),
              new Align({
                "alignment": Alignment.center,
                "child": new Text({
                  "style": (this.__k2 || (this.__k2 = new TextStyle({
                    "fontSize": 16.5,
                    "fontWeight": FontWeight.w700
                  }))),
                  "data": title
                })
              })
            ]
          })
        })
      })
    });
  }
  _modeTabs(vm) {
    return new Container({
      "color": (this.__k0 || (this.__k0 = new Color({
        "value": 0xFFFFFFFF
      }))),
      "padding": (this.__k3 || (this.__k3 = EdgeInsets.only({
        "top": 4
      }))),
      "child": new Row({
        "children": [
          new Expanded({
            "child": this._modeTab("外卖配送", (vm.deliveryMode === 0), vm, 0)
          }),
          new Expanded({
            "child": this._modeTab("到店自取", (vm.deliveryMode === 1), vm, 1)
          })
        ]
      })
    });
  }
  _modeTab(text, active, vm, mode) {
    return new InkWell({
      "onTap": () => { return vm.setDeliveryMode(mode); },
      "child": new Container({
        "padding": (this.__k4 || (this.__k4 = EdgeInsets.symmetric({
          "vertical": 10
        }))),
        "child": new Column({
          "children": [
            new Text({
              "style": new TextStyle({
                "fontSize": 14.5,
                "fontWeight": active ? FontWeight.w700 : FontWeight.w400,
                "color": active ? (this.__k5 || (this.__k5 = new Color({
                  "value": 0xFF111111
                }))) : (this.__k6 || (this.__k6 = new Color({
                  "value": 0xFF777777
                })))
              }),
              "data": text
            }),
            (this.__k7 || (this.__k7 = new SizedBox({
              "height": 5
            }))),
            new Container({
              "width": 24,
              "height": 2.5,
              "color": active ? (this.__k8 || (this.__k8 = new Color({
                "value": 0xFFFFC400
              }))) : (this.__k9 || (this.__k9 = new Color({
                "value": 0x00FFFFFF
              })))
            })
          ]
        })
      })
    });
  }
  _pay(vm) {
    return new Scaffold({
      "backgroundColor": MpColors.bg,
      "body": new Column({
        "children": [
          this._subHeader("收银台"),
          new Expanded({
            "child": new ListView({
              "padding": (this.__k10 || (this.__k10 = EdgeInsets.only({
                "bottom": 10
              }))),
              "children": [
                this._modeTabs(vm),
                this._payGroups(vm),
                this._invoiceCard(),
                this._rightsCard(vm),
                this._payHint(vm)
              ]
            })
          }),
          this._payBar(vm)
        ]
      })
    });
  }
  _payGroups(vm) {
    const groups = vm.payGroups;
    const cards = [];
    if ((__nn(groups) != null)) {
      for (let g = 0; (g < groups.length); (g++)) {
        cards.add(this._payGroupCard(vm, groups[g]));
      }
    }
    return new Column({
      "children": cards
    });
  }
  _payGroupCard(vm, group) {
    const rows = group["rows"];
    const title = "" + group["title"];
    const more = group["more"];
    const out = [];
    if ((title !== "")) {
      out.add(new Padding({
        "padding": (this.__k11 || (this.__k11 = EdgeInsets.only({
          "bottom": 2,
          "top": 2
        }))),
        "child": new Row({
          "children": [
            new Text({
              "style": (this.__k12 || (this.__k12 = new TextStyle({
                "color": new Color({
                  "value": 0xFF333333
                }),
                "fontSize": 13,
                "fontWeight": FontWeight.w600
              }))),
              "data": title
            })
          ]
        })
      }));
    }
    for (let r = 0; (r < rows.length); (r++)) {
      out.add(this._payRow(vm, rows[r], ((r > 0) || (title !== ""))));
    }
    if ((__nn(more) != null)) {
      out.add(new InkWell({
        "onTap": () => {},
        "child": new Container({
          "padding": (this.__k4 || (this.__k4 = EdgeInsets.symmetric({
            "vertical": 10
          }))),
          "child": new Center({
            "child": new Text({
              "style": (this.__k13 || (this.__k13 = new TextStyle({
                "color": new Color({
                  "value": 0xFF999999
                }),
                "fontSize": 11.5
              }))),
              "data": more + "  ›"
            })
          })
        })
      }));
    }
    return new MpSection({
      "padding": (this.__k14 || (this.__k14 = EdgeInsets.fromLTRB({
        "bottom": 4,
        "left": 12,
        "right": 12,
        "top": 10
      }))),
      "child": new Column({
        "children": out
      })
    });
  }
  _payRow(vm, row, divider) {
    const id = "" + row["id"];
    const on = (vm.payId === id);
    const tag = "" + row["tag"];
    const desc = "" + row["desc"];
    const cut = row["cut"];
    return new InkWell({
      "onTap": () => { return vm.selectPay(id); },
      "child": new Container({
        "padding": (this.__k15 || (this.__k15 = EdgeInsets.symmetric({
          "vertical": 11
        }))),
        "decoration": new BoxDecoration({
          "border": divider ? (this.__k16 || (this.__k16 = new Border({
            "top": new BorderSide({
              "color": new Color({
                "value": 0xFFF4F4F4
              }),
              "width": 0.5
            })
          }))) : null
        }),
        "child": new Row({
          "children": [
            new Container({
              "width": 22,
              "height": 22,
              "decoration": new BoxDecoration({
                "color": (this.__k17 || (this.__k17 = new Color({
                  "value": 0xFFFFF6D2
                }))),
                "borderRadius": BorderRadius.circular({
                  "radius": 5
                })
              }),
              "alignment": Alignment.center,
              "child": new Text({
                "style": (this.__k18 || (this.__k18 = new TextStyle({
                  "fontSize": 10
                }))),
                "data": tag
              })
            }),
            (this.__k19 || (this.__k19 = new SizedBox({
              "width": 9
            }))),
            new Expanded({
              "child": new Column({
                "crossAxisAlignment": CrossAxisAlignment.start,
                "children": [
                  new Text({
                    "style": (this.__k20 || (this.__k20 = new TextStyle({
                      "color": new Color({
                        "value": 0xFF222222
                      }),
                      "fontSize": 14
                    }))),
                    "data": "" + row["title"]
                  }),
                  ...((desc !== "") ? [new Padding({
                      "padding": (this.__k21 || (this.__k21 = EdgeInsets.only({
                        "top": 2
                      }))),
                      "child": new Text({
                        "style": (this.__k22 || (this.__k22 = new TextStyle({
                          "color": new Color({
                            "value": 0xFF999999
                          }),
                          "fontSize": 10.5
                        }))),
                        "data": desc
                      })
                    })] : [])
                ]
              })
            }),
            ...((cut > 0) ? [new Text({
                "style": (this.__k23 || (this.__k23 = new TextStyle({
                  "color": new Color({
                    "value": 0xFFFF3B2F
                  }),
                  "fontSize": 12
                }))),
                "data": "-¥" + cut.toStringAsFixed(2)
              })] : []),
            (this.__k24 || (this.__k24 = new SizedBox({
              "width": 10
            }))),
            new _RadioDot({
              "checked": on,
              "onTap": () => { return vm.selectPay(id); }
            })
          ]
        })
      })
    });
  }
  _invoiceCard() {
    return (this.__k25 || (this.__k25 = new MpSection({
      "child": new Row({
        "children": [
          new Text({
            "style": new TextStyle({
              "fontSize": 13
            }),
            "data": "开发票"
          }),
          new Spacer({}),
          new Text({
            "style": new TextStyle({
              "fontSize": 11.5,
              "color": new Color({
                "value": 0xFF999999
              })
            }),
            "data": "未选择"
          }),
          new Icon({
            "size": 16,
            "color": new Color({
              "value": 0xFFBBBBBB
            }),
            "icon": Icons.chevron_right
          })
        ]
      }),
      "padding": EdgeInsets.fromLTRB({
        "left": 12,
        "top": 12,
        "right": 12,
        "bottom": 12
      })
    })));
  }
  _rightsCard(vm) {
    const rights = vm.payRights;
    const chips = [];
    if ((__nn(rights) != null)) {
      for (let i = 0; (i < rights.length); (i++)) {
        const right = rights[i];
        chips.add(new Container({
          "margin": (this.__k26 || (this.__k26 = EdgeInsets.only({
            "left": 10
          }))),
          "child": new Text({
            "style": (this.__k27 || (this.__k27 = new TextStyle({
              "color": new Color({
                "value": 0xFF666666
              }),
              "fontSize": 10.5
            }))),
            "data": "✓ " + right
          })
        }));
      }
    }
    return new MpSection({
      "padding": (this.__k28 || (this.__k28 = EdgeInsets.fromLTRB({
        "bottom": 10,
        "left": 12,
        "right": 12,
        "top": 10
      }))),
      "child": new Row({
        "children": [
          (this.__k29 || (this.__k29 = new Text({
            "data": "可享权益",
            "style": new TextStyle({
              "fontSize": 11.5,
              "color": new Color({
                "value": 0xFF666666
              })
            })
          }))),
          (this.__k30 || (this.__k30 = new Spacer({}))),
          new Row({
            "children": chips
          })
        ]
      })
    });
  }
  _payHint(vm) {
    const quick = (vm.payId === "quick");
    return new Padding({
      "padding": (this.__k31 || (this.__k31 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 8,
        "right": 8,
        "top": 10
      }))),
      "child": new InkWell({
        "onTap": () => { return vm.selectPay("quick"); },
        "child": new Container({
          "padding": (this.__k32 || (this.__k32 = EdgeInsets.symmetric({
            "horizontal": 10,
            "vertical": 9
          }))),
          "decoration": new BoxDecoration({
            "color": (this.__k33 || (this.__k33 = new Color({
              "value": 0xFFFFF7D6
            }))),
            "borderRadius": BorderRadius.circular({
              "radius": 8
            })
          }),
          "child": new Row({
            "children": [
              new Container({
                "padding": (this.__k34 || (this.__k34 = EdgeInsets.symmetric({
                  "horizontal": 3,
                  "vertical": 1
                }))),
                "decoration": new BoxDecoration({
                  "color": (this.__k35 || (this.__k35 = new Color({
                    "value": 0xFFFF7A1A
                  }))),
                  "borderRadius": BorderRadius.circular({
                    "radius": 3
                  })
                }),
                "child": (this.__k36 || (this.__k36 = new Text({
                  "data": "省",
                  "style": new TextStyle({
                    "fontSize": 9,
                    "color": Colors.white
                  })
                })))
              }),
              (this.__k37 || (this.__k37 = new SizedBox({
                "width": 6
              }))),
              (this.__k38 || (this.__k38 = new Expanded({
                "child": new Text({
                  "style": new TextStyle({
                    "fontSize": 11.5,
                    "color": new Color({
                      "value": 0xFF7A5B00
                    })
                  }),
                  "data": "使用极速支付支付再减¥0.02"
                })
              }))),
              new _RadioDot({
                "checked": quick,
                "onTap": () => { return vm.selectPay("quick"); }
              })
            ]
          })
        })
      })
    });
  }
  _payBar(vm) {
    return new Container({
      "color": (this.__k0 || (this.__k0 = new Color({
        "value": 0xFFFFFFFF
      }))),
      "padding": (this.__k39 || (this.__k39 = EdgeInsets.fromLTRB({
        "bottom": 8,
        "left": 14,
        "right": 12,
        "top": 8
      }))),
      "child": new SafeArea({
        "top": false,
        "child": new Row({
          "children": [
            new Column({
              "crossAxisAlignment": CrossAxisAlignment.start,
              "children": [
                Text.rich({
                  "style": (this.__k41 || (this.__k41 = new TextStyle({
                    "color": new Color({
                      "value": 0xFFFF3B2F
                    }),
                    "fontSize": 20,
                    "fontWeight": FontWeight.w800
                  }))),
                  "textSpan": new TextSpan({
                    "children": [
                      (this.__k40 || (this.__k40 = new TextSpan({
                        "style": new TextStyle({
                          "fontSize": 12
                        }),
                        "text": "券前 "
                      }))),
                      new TextSpan({
                        "text": "¥" + vm.payBeforeText
                      })
                    ]
                  })
                }),
                new Text({
                  "style": (this.__k42 || (this.__k42 = new TextStyle({
                    "color": new Color({
                      "value": 0xFF888888
                    }),
                    "fontSize": 10.5
                  }))),
                  "data": "共减 ¥" + vm.savedText
                })
              ]
            }),
            (this.__k30 || (this.__k30 = new Spacer({}))),
            new InkWell({
              "onTap": () => { return vm.pay(); },
              "borderRadius": BorderRadius.circular({
                "radius": 24
              }),
              "child": new Container({
                "padding": (this.__k43 || (this.__k43 = EdgeInsets.symmetric({
                  "horizontal": 36,
                  "vertical": 12
                }))),
                "decoration": new BoxDecoration({
                  "color": (this.__k44 || (this.__k44 = new Color({
                    "value": 0xFFFFD400
                  }))),
                  "borderRadius": BorderRadius.circular({
                    "radius": 24
                  })
                }),
                "child": (this.__k45 || (this.__k45 = new Text({
                  "data": "立即支付",
                  "style": new TextStyle({
                    "fontSize": 15,
                    "fontWeight": FontWeight.w700,
                    "color": new Color({
                      "value": 0xFF3A2B00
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

// 组件 _RadioDot
export class _RadioDot extends StatelessWidget {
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
        "radius": 11
      }),
      "child": new Container({
        "width": 21,
        "height": 21,
        "decoration": new BoxDecoration({
          "color": this.checked ? (this.__k0 || (this.__k0 = new Color({
            "value": 0xFFFFD400
          }))) : (this.__k1 || (this.__k1 = new Color({
            "value": 0x00FFFFFF
          }))),
          "shape": BoxShape.circle,
          "border": Border.all({
            "color": this.checked ? (this.__k0 || (this.__k0 = new Color({
              "value": 0xFFFFD400
            }))) : (this.__k2 || (this.__k2 = new Color({
              "value": 0xFFDDDDDD
            }))),
            "width": 1
          })
        }),
        "alignment": Alignment.center,
        "child": this.checked ? (this.__k3 || (this.__k3 = new Icon({
          "color": new Color({
            "value": 0xFF1A1A1A
          }),
          "icon": Icons.check_rounded,
          "size": 14
        }))) : (this.__k4 || (this.__k4 = new SizedBox({
          "height": 0,
          "width": 0
        })))
      })
    });
  }
}

