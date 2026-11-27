// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/pages/travel_train_page.dart 自动生成
// 重新生成：dart run build_runner build

import { TravelVm } from '../viewmodels/travel_vm.js';
import { TravelStore } from '../viewmodels/travel_vm.js';
import { MpColors } from '../widgets/mp_ui.js';
import { MpSubHeader } from '../widgets/mp_ui.js';
import { Alignment, Axis, Border, BorderRadius, BoxDecoration, Center, Color, Column, Container, CrossAxisAlignment, DecoratedBox, EdgeInsets, Expanded, FontWeight, Icon, Icons, InkWell, ListView, MainAxisAlignment, MainAxisSize, Padding, Positioned, Radius, Row, SafeArea, Scaffold, SingleChildScrollView, SizedBox, Spacer, Stack, StatelessWidget, Text, TextStyle } from '../../flutter.js';
import { ChangeNotifierProvider } from '../../packages/provider.js';

// 组件 TravelTrainPage
export class TravelTrainPage extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return ChangeNotifierProvider.value({
      "value": TravelStore.vm,
      "child": (this.__k0 || (this.__k0 = new _TrainView({}))),
      "typeArguments": {"T": "TravelVm"}
    });
  }
}

// 组件 _TrainView
export class _TrainView extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    const vm = context.watch({ typeArguments: {"T": "TravelVm"} });
    const doc = vm.trainDoc;
    if ((__nn(doc) == null)) {
      return (this.__k0 || (this.__k0 = new Scaffold({
        "backgroundColor": MpColors.bg,
        "body": new Center({
          "child": new Text({
            "style": new TextStyle({
              "fontSize": 13,
              "color": new Color({
                "value": 0xFF888888
              })
            }),
            "data": "加载中…"
          })
        })
      })));
    }
    const body = [new _RouteBlock({
        "vm": vm
      }), new _LegCard({
        "vm": vm,
        "legIndex": 0
      }), new _TransferBar({
        "vm": vm
      }), new _LegCard({
        "vm": vm,
        "legIndex": 1
      }), new _SeatSection({
        "vm": vm,
        "legIndex": 0
      }), new _SeatSection({
        "vm": vm,
        "legIndex": 1
      }), new _LoginCard({
        "vm": vm
      }), new _PassengerSection({
        "vm": vm
      }), new _PhoneRow({
        "vm": vm
      }), new Padding({
        "padding": (this.__k1 || (this.__k1 = EdgeInsets.fromLTRB({
          "bottom": 0,
          "left": 12,
          "right": 12,
          "top": 10
        }))),
        "child": new Text({
          "style": (this.__k2 || (this.__k2 = new TextStyle({
            "color": new Color({
              "value": 0xFFAAAAAA
            }),
            "fontSize": 10,
            "height": 1.4
          }))),
          "data": "" + doc["agreement"]
        })
      }), (this.__k3 || (this.__k3 = new SizedBox({
        "height": 12
      })))];
    return new Scaffold({
      "backgroundColor": MpColors.bg,
      "body": new Stack({
        "children": [
          new Column({
            "children": [
              new MpSubHeader({
                "title": "" + doc["dateHead"],
                "background": (this.__k4 || (this.__k4 = new Color({
                  "value": 0xFFFFFFFF
                }))),
                "trailing": new Text({
                  "style": (this.__k5 || (this.__k5 = new TextStyle({
                    "color": new Color({
                      "value": 0xFF666666
                    }),
                    "fontSize": 11
                  }))),
                  "data": "" + doc["notice"]
                })
              }),
              new Expanded({
                "child": new ListView({
                  "children": body
                })
              }),
              new _SubmitBar({
                "vm": vm
              })
            ]
          }),
          ...(vm.passengerSheet ? [new _PassengerSheet({
              "vm": vm
            })] : [])
        ]
      })
    });
  }
}

// 组件 _PassengerSheet
export class _PassengerSheet extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
  }
  _row(i, item) {
    const picked = this.vm.passengerIndex;
    const on = (i === picked);
    return new InkWell({
      "onTap": () => { return this.vm.pickPassenger(i); },
      "child": new Container({
        "margin": (this.__k0 || (this.__k0 = EdgeInsets.only({
          "bottom": 8
        }))),
        "padding": (this.__k1 || (this.__k1 = EdgeInsets.symmetric({
          "horizontal": 12,
          "vertical": 11
        }))),
        "decoration": new BoxDecoration({
          "color": on ? (this.__k2 || (this.__k2 = new Color({
            "value": 0xFFFFF9E4
          }))) : (this.__k3 || (this.__k3 = new Color({
            "value": 0xFFF7F7F7
          }))),
          "borderRadius": BorderRadius.circular({
            "radius": 8
          }),
          "border": Border.all({
            "color": on ? (this.__k4 || (this.__k4 = new Color({
              "value": 0xFFFFD057
            }))) : (this.__k5 || (this.__k5 = new Color({
              "value": 0xFFEEEEEE
            }))),
            "width": 0.8
          })
        }),
        "child": new Row({
          "children": [
            (this.__k6 || (this.__k6 = new Text({
              "data": "👤",
              "style": new TextStyle({
                "fontSize": 13
              })
            }))),
            (this.__k7 || (this.__k7 = new SizedBox({
              "width": 6
            }))),
            new Expanded({
              "child": new Text({
                "style": (this.__k8 || (this.__k8 = new TextStyle({
                  "color": new Color({
                    "value": 0xFF111111
                  }),
                  "fontSize": 13
                }))),
                "data": "" + item
              })
            }),
            ...(on ? [(this.__k9 || (this.__k9 = new Icon({
                "color": new Color({
                  "value": 0xFF00A870
                }),
                "icon": Icons.check_circle,
                "size": 15
              })))] : [])
          ]
        })
      })
    });
  }
  build(context) {
    const choices = this.vm.passengerChoices;
    const rows = [];
    if ((__nn(choices) != null)) {
      for (let i = 0; (i < choices.length); (i++)) {
        rows.add(this._row(i, choices[i]));
      }
    }
    return Positioned.fill({
      "child": new Column({
        "children": [
          new Expanded({
            "child": new InkWell({
              "onTap": () => { return this.vm.closePassengerSheet(); },
              "child": new Container({
                "color": (this.__k10 || (this.__k10 = new Color({
                  "value": 0x66000000
                })))
              })
            })
          }),
          new Container({
            "decoration": (this.__k11 || (this.__k11 = new BoxDecoration({
              "borderRadius": BorderRadius.vertical({
                "top": Radius.circular({
                  "radius": 14
                })
              }),
              "color": new Color({
                "value": 0xFFFFFFFF
              })
            }))),
            "padding": (this.__k12 || (this.__k12 = EdgeInsets.fromLTRB({
              "bottom": 16,
              "left": 14,
              "right": 14,
              "top": 14
            }))),
            "child": new SafeArea({
              "top": false,
              "child": new Column({
                "crossAxisAlignment": CrossAxisAlignment.start,
                "mainAxisSize": MainAxisSize.min,
                "children": [
                  (this.__k13 || (this.__k13 = new Text({
                    "data": "选择乘车人",
                    "style": new TextStyle({
                      "fontSize": 15,
                      "fontWeight": FontWeight.w700
                    })
                  }))),
                  (this.__k14 || (this.__k14 = new SizedBox({
                    "height": 10
                  }))),
                  new Column({
                    "children": rows
                  })
                ]
              })
            })
          })
        ]
      })
    });
  }
}

// 组件 _SubmitBar
export class _SubmitBar extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
  }
  build(context) {
    const ok = this.vm.canSubmit;
    return new Container({
      "color": (this.__k0 || (this.__k0 = new Color({
        "value": 0xFFFFFFFF
      }))),
      "padding": (this.__k1 || (this.__k1 = EdgeInsets.fromLTRB({
        "bottom": 10,
        "left": 12,
        "right": 12,
        "top": 8
      }))),
      "child": new SafeArea({
        "top": false,
        "child": new Row({
          "children": [
            new Expanded({
              "child": new Column({
                "crossAxisAlignment": CrossAxisAlignment.start,
                "children": [
                  new Row({
                    "crossAxisAlignment": CrossAxisAlignment.end,
                    "children": [
                      (this.__k2 || (this.__k2 = new Text({
                        "data": "合计 ",
                        "style": new TextStyle({
                          "fontSize": 11,
                          "color": new Color({
                            "value": 0xFF888888
                          })
                        })
                      }))),
                      (this.__k3 || (this.__k3 = new Text({
                        "data": "¥",
                        "style": new TextStyle({
                          "fontSize": 11,
                          "color": new Color({
                            "value": 0xFFE23A1E
                          }),
                          "fontWeight": FontWeight.w600
                        })
                      }))),
                      new Text({
                        "style": (this.__k4 || (this.__k4 = new TextStyle({
                          "color": new Color({
                            "value": 0xFFE23A1E
                          }),
                          "fontSize": 20,
                          "fontWeight": FontWeight.w700,
                          "height": 1.1
                        }))),
                        "data": "" + this.vm.trainPrice
                      })
                    ]
                  }),
                  new Text({
                    "style": (this.__k5 || (this.__k5 = new TextStyle({
                      "color": new Color({
                        "value": 0xFF999999
                      }),
                      "fontSize": 10
                    }))),
                    "data": this.vm.canSubmit ? "含两程车票，出票后不可拆分退改" : "请先添加乘客"
                  })
                ]
              })
            }),
            new InkWell({
              "onTap": () => { return this.vm.submitTrain(); },
              "child": new Container({
                "padding": (this.__k6 || (this.__k6 = EdgeInsets.symmetric({
                  "horizontal": 26,
                  "vertical": 10
                }))),
                "decoration": new BoxDecoration({
                  "color": this.vm.canSubmit ? MpColors.yellow : (this.__k7 || (this.__k7 = new Color({
                    "value": 0xFFE4E4E4
                  }))),
                  "borderRadius": BorderRadius.circular({
                    "radius": 22
                  })
                }),
                "child": new Text({
                  "style": new TextStyle({
                    "fontSize": 14,
                    "fontWeight": FontWeight.w700,
                    "color": this.vm.canSubmit ? (this.__k8 || (this.__k8 = new Color({
                      "value": 0xFF111111
                    }))) : (this.__k9 || (this.__k9 = new Color({
                      "value": 0xFF999999
                    })))
                  }),
                  "data": "提交订单"
                })
              })
            })
          ]
        })
      })
    });
  }
}

// 组件 _PhoneRow
export class _PhoneRow extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
  }
  build(context) {
    const doc = this.vm.trainDoc;
    return new Container({
      "margin": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 8,
        "right": 8,
        "top": 8
      }))),
      "padding": (this.__k1 || (this.__k1 = EdgeInsets.fromLTRB({
        "bottom": 10,
        "left": 10,
        "right": 10,
        "top": 10
      }))),
      "decoration": new BoxDecoration({
        "color": (this.__k2 || (this.__k2 = new Color({
          "value": 0xFFFFFFFF
        }))),
        "borderRadius": BorderRadius.circular({
          "radius": 10
        })
      }),
      "child": new Row({
        "children": [
          (this.__k3 || (this.__k3 = new SizedBox({
            "child": new Text({
              "style": new TextStyle({
                "fontSize": 12,
                "color": new Color({
                  "value": 0xFF888888
                })
              }),
              "data": "联系手机"
            }),
            "width": 64
          }))),
          new Text({
            "style": (this.__k4 || (this.__k4 = new TextStyle({
              "color": new Color({
                "value": 0xFF111111
              }),
              "fontSize": 12.5,
              "fontWeight": FontWeight.w600
            }))),
            "data": "" + this.vm.trainDoc["phone"]
          }),
          (this.__k5 || (this.__k5 = new SizedBox({
            "width": 6
          }))),
          (this.__k6 || (this.__k6 = new Icon({
            "color": new Color({
              "value": 0xFF888888
            }),
            "icon": Icons.contacts_outlined,
            "size": 14
          })))
        ]
      })
    });
  }
}

// 组件 _PassengerSection
export class _PassengerSection extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
  }
  build(context) {
    const doc = this.vm.trainDoc;
    const current = this.vm.passengerText;
    return new Container({
      "margin": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 8,
        "right": 8,
        "top": 8
      }))),
      "padding": (this.__k1 || (this.__k1 = EdgeInsets.fromLTRB({
        "bottom": 10,
        "left": 10,
        "right": 10,
        "top": 10
      }))),
      "decoration": new BoxDecoration({
        "color": (this.__k2 || (this.__k2 = new Color({
          "value": 0xFFFFFFFF
        }))),
        "borderRadius": BorderRadius.circular({
          "radius": 10
        })
      }),
      "child": new Column({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          new Row({
            "children": [
              new Text({
                "style": (this.__k3 || (this.__k3 = new TextStyle({
                  "color": new Color({
                    "value": 0xFF111111
                  }),
                  "fontSize": 13.5,
                  "fontWeight": FontWeight.w700
                }))),
                "data": "" + this.vm.trainDoc["passengerTitle"]
              }),
              (this.__k4 || (this.__k4 = new Spacer({}))),
              new Text({
                "style": (this.__k5 || (this.__k5 = new TextStyle({
                  "color": new Color({
                    "value": 0xFFAAAAAA
                  }),
                  "fontSize": 10
                }))),
                "data": "" + this.vm.trainDoc["passengerTip"]
              })
            ]
          }),
          (this.__k6 || (this.__k6 = new SizedBox({
            "height": 8
          }))),
          ...((this.vm.passengerText !== "") ? [new Container({
              "margin": (this.__k7 || (this.__k7 = EdgeInsets.only({
                "bottom": 8
              }))),
              "padding": (this.__k8 || (this.__k8 = EdgeInsets.symmetric({
                "horizontal": 8,
                "vertical": 5
              }))),
              "decoration": new BoxDecoration({
                "color": (this.__k9 || (this.__k9 = new Color({
                  "value": 0xFFFFF9E4
                }))),
                "borderRadius": BorderRadius.circular({
                  "radius": 6
                }),
                "border": Border.all({
                  "color": (this.__k10 || (this.__k10 = new Color({
                    "value": 0xFFFFE08A
                  }))),
                  "width": 0.6
                })
              }),
              "child": new Row({
                "children": [
                  (this.__k11 || (this.__k11 = new Text({
                    "data": "👤",
                    "style": new TextStyle({
                      "fontSize": 11
                    })
                  }))),
                  (this.__k12 || (this.__k12 = new SizedBox({
                    "width": 4
                  }))),
                  new Text({
                    "style": (this.__k13 || (this.__k13 = new TextStyle({
                      "color": new Color({
                        "value": 0xFF111111
                      }),
                      "fontSize": 11.5,
                      "fontWeight": FontWeight.w600
                    }))),
                    "data": this.vm.passengerText
                  })
                ]
              })
            })] : []),
          new InkWell({
            "onTap": () => { return this.vm.openPassengerSheet(); },
            "child": new Container({
              "padding": (this.__k14 || (this.__k14 = EdgeInsets.symmetric({
                "vertical": 9
              }))),
              "decoration": new BoxDecoration({
                "border": Border.all({
                  "color": (this.__k15 || (this.__k15 = new Color({
                    "value": 0xFFE2E2E2
                  }))),
                  "width": 0.8
                }),
                "borderRadius": BorderRadius.circular({
                  "radius": 8
                })
              }),
              "child": new Row({
                "mainAxisAlignment": MainAxisAlignment.center,
                "children": [
                  (this.__k16 || (this.__k16 = new Icon({
                    "color": new Color({
                      "value": 0xFF666666
                    }),
                    "icon": Icons.add_circle_outline,
                    "size": 14
                  }))),
                  (this.__k12 || (this.__k12 = new SizedBox({
                    "width": 4
                  }))),
                  new Text({
                    "style": (this.__k17 || (this.__k17 = new TextStyle({
                      "color": new Color({
                        "value": 0xFF444444
                      }),
                      "fontSize": 11.5
                    }))),
                    "data": "" + this.vm.trainDoc["addPassenger"]
                  })
                ]
              })
            })
          })
        ]
      })
    });
  }
}

// 组件 _LoginCard
export class _LoginCard extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
  }
  build(context) {
    const doc = this.vm.trainDoc;
    const logged = this.vm.login;
    return new Container({
      "margin": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 8,
        "right": 8,
        "top": 8
      }))),
      "padding": (this.__k1 || (this.__k1 = EdgeInsets.fromLTRB({
        "bottom": 8,
        "left": 10,
        "right": 10,
        "top": 8
      }))),
      "decoration": new BoxDecoration({
        "color": (this.__k2 || (this.__k2 = new Color({
          "value": 0xFFF3F7FF
        }))),
        "borderRadius": BorderRadius.circular({
          "radius": 8
        })
      }),
      "child": new Row({
        "children": [
          (this.__k3 || (this.__k3 = new Text({
            "data": "🚆",
            "style": new TextStyle({
              "fontSize": 13
            })
          }))),
          (this.__k4 || (this.__k4 = new SizedBox({
            "width": 5
          }))),
          new Expanded({
            "child": new Text({
              "style": (this.__k5 || (this.__k5 = new TextStyle({
                "color": new Color({
                  "value": 0xFF556688
                }),
                "fontSize": 10.5
              }))),
              "data": "" + this.vm.trainDoc["loginTip"]
            })
          }),
          new InkWell({
            "onTap": () => { return this.vm.toggleLogin(); },
            "child": new Container({
              "padding": (this.__k6 || (this.__k6 = EdgeInsets.symmetric({
                "horizontal": 9,
                "vertical": 3
              }))),
              "decoration": new BoxDecoration({
                "color": this.vm.login ? (this.__k7 || (this.__k7 = new Color({
                  "value": 0xFFE5E9F0
                }))) : (this.__k8 || (this.__k8 = new Color({
                  "value": 0xFF2F5BD8
                }))),
                "borderRadius": BorderRadius.circular({
                  "radius": 10
                })
              }),
              "child": new Text({
                "style": new TextStyle({
                  "fontSize": 10.5,
                  "color": this.vm.login ? (this.__k9 || (this.__k9 = new Color({
                    "value": 0xFF666666
                  }))) : (this.__k10 || (this.__k10 = new Color({
                    "value": 0xFFFFFFFF
                  }))),
                  "fontWeight": FontWeight.w600
                }),
                "data": this.vm.login ? "已登录" : "" + this.vm.trainDoc["loginBtn"]
              })
            })
          })
        ]
      })
    });
  }
}

// 组件 _SeatSection
export class _SeatSection extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
    this.legIndex = (args && args.legIndex !== undefined) ? args.legIndex : 0;
  }
  _chip(seat, on, index) {
    const stock = "" + seat["stock"];
    const scarce = (stock === "1张");
    return new InkWell({
      "onTap": () => { return this.vm.pickSeat(this.legIndex, index); },
      "child": new Container({
        "width": 78,
        "margin": (this.__k0 || (this.__k0 = EdgeInsets.only({
          "right": 6
        }))),
        "padding": (this.__k1 || (this.__k1 = EdgeInsets.symmetric({
          "vertical": 6
        }))),
        "decoration": new BoxDecoration({
          "color": on ? MpColors.yellow : (this.__k2 || (this.__k2 = new Color({
            "value": 0xFFFFFFFF
          }))),
          "borderRadius": BorderRadius.circular({
            "radius": 6
          }),
          "border": Border.all({
            "color": on ? (this.__k3 || (this.__k3 = new Color({
              "value": 0xFFFFC400
            }))) : (this.__k4 || (this.__k4 = new Color({
              "value": 0xFFE6E6E6
            }))),
            "width": 0.8
          })
        }),
        "child": new Column({
          "children": [
            new Text({
              "style": (this.__k5 || (this.__k5 = new TextStyle({
                "color": new Color({
                  "value": 0xFF111111
                }),
                "fontSize": 11,
                "fontWeight": FontWeight.w600
              }))),
              "data": "" + seat["name"]
            }),
            new Text({
              "style": (this.__k6 || (this.__k6 = new TextStyle({
                "color": new Color({
                  "value": 0xFFE23A1E
                }),
                "fontSize": 11.5,
                "fontWeight": FontWeight.w700
              }))),
              "data": "¥" + seat["price"]
            }),
            new Text({
              "style": new TextStyle({
                "fontSize": 9.5,
                "color": scarce ? (this.__k7 || (this.__k7 = new Color({
                  "value": 0xFFE23A1E
                }))) : (this.__k8 || (this.__k8 = new Color({
                  "value": 0xFF999999
                })))
              }),
              "data": stock
            })
          ]
        })
      })
    });
  }
  build(context) {
    const doc = this.vm.trainDoc;
    const legs = doc["legs"];
    const seats = legs[this.legIndex]["seats"];
    const picked = ((this.legIndex === 0) ? this.vm.leg1Seat : this.vm.leg2Seat);
    const chips = [];
    if ((__nn(seats) != null)) {
      for (let i = 0; (i < seats.length); (i++)) {
        chips.add(this._chip(seats[i], (i === picked), i));
      }
    }
    return new Container({
      "margin": (this.__k9 || (this.__k9 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 8,
        "right": 8,
        "top": 8
      }))),
      "padding": (this.__k10 || (this.__k10 = EdgeInsets.fromLTRB({
        "bottom": 10,
        "left": 10,
        "right": 10,
        "top": 8
      }))),
      "decoration": new BoxDecoration({
        "color": (this.__k2 || (this.__k2 = new Color({
          "value": 0xFFFFFFFF
        }))),
        "borderRadius": BorderRadius.circular({
          "radius": 10
        })
      }),
      "child": new Column({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          new Row({
            "children": [
              new Container({
                "padding": (this.__k11 || (this.__k11 = EdgeInsets.symmetric({
                  "horizontal": 5,
                  "vertical": 1
                }))),
                "decoration": new BoxDecoration({
                  "color": (this.__k12 || (this.__k12 = new Color({
                    "value": 0xFFFFF3D6
                  }))),
                  "borderRadius": BorderRadius.circular({
                    "radius": 3
                  })
                }),
                "child": new Text({
                  "style": (this.__k13 || (this.__k13 = new TextStyle({
                    "color": new Color({
                      "value": 0xFF8A6A00
                    }),
                    "fontSize": 9.5
                  }))),
                  "data": (this.legIndex === 0) ? "第一程" : "第二程"
                })
              }),
              (this.__k14 || (this.__k14 = new SizedBox({
                "width": 5
              }))),
              (this.__k15 || (this.__k15 = new Text({
                "data": "选择座位",
                "style": new TextStyle({
                  "fontSize": 11,
                  "color": new Color({
                    "value": 0xFF888888
                  })
                })
              })))
            ]
          }),
          (this.__k16 || (this.__k16 = new SizedBox({
            "height": 7
          }))),
          new SingleChildScrollView({
            "scrollDirection": Axis.horizontal,
            "child": new Row({
              "children": chips
            })
          })
        ]
      })
    });
  }
}

// 组件 _TransferBar
export class _TransferBar extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
  }
  build(context) {
    const doc = this.vm.trainDoc;
    return new Container({
      "margin": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 8,
        "right": 8,
        "top": 8
      }))),
      "padding": (this.__k1 || (this.__k1 = EdgeInsets.symmetric({
        "horizontal": 10,
        "vertical": 7
      }))),
      "decoration": new BoxDecoration({
        "color": (this.__k2 || (this.__k2 = new Color({
          "value": 0xFFF6F6F6
        }))),
        "borderRadius": BorderRadius.circular({
          "radius": 8
        })
      }),
      "child": new Row({
        "children": [
          (this.__k3 || (this.__k3 = new Icon({
            "color": new Color({
              "value": 0xFF888888
            }),
            "icon": Icons.directions_transit_rounded,
            "size": 13
          }))),
          (this.__k4 || (this.__k4 = new SizedBox({
            "width": 5
          }))),
          new Expanded({
            "child": new Text({
              "style": (this.__k5 || (this.__k5 = new TextStyle({
                "color": new Color({
                  "value": 0xFF666666
                }),
                "fontSize": 10.5
              }))),
              "data": "" + this.vm.trainDoc["transferNote"]
            })
          }),
          new Text({
            "style": (this.__k6 || (this.__k6 = new TextStyle({
              "color": new Color({
                "value": 0xFF3355AA
              }),
              "fontSize": 10.5
            }))),
            "data": "" + this.vm.trainDoc["transferHelp"]
          })
        ]
      })
    });
  }
}

// 组件 _LegCard
export class _LegCard extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
    this.legIndex = (args && args.legIndex !== undefined) ? args.legIndex : 0;
  }
  build(context) {
    const doc = this.vm.trainDoc;
    const legs = doc["legs"];
    const leg = legs[this.legIndex];
    const badge = "" + leg["badge"];
    return new Container({
      "margin": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 8,
        "right": 8,
        "top": 8
      }))),
      "padding": (this.__k1 || (this.__k1 = EdgeInsets.fromLTRB({
        "bottom": 10,
        "left": 10,
        "right": 10,
        "top": 8
      }))),
      "decoration": new BoxDecoration({
        "color": (this.__k2 || (this.__k2 = new Color({
          "value": 0xFFFFFFFF
        }))),
        "borderRadius": BorderRadius.circular({
          "radius": 10
        })
      }),
      "child": new Column({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          new Row({
            "children": [
              new Text({
                "style": (this.__k3 || (this.__k3 = new TextStyle({
                  "color": new Color({
                    "value": 0xFF999999
                  }),
                  "fontSize": 10
                }))),
                "data": "第" + (this.legIndex + 1) + "程"
              }),
              (this.__k4 || (this.__k4 = new SizedBox({
                "width": 5
              }))),
              new Text({
                "style": (this.__k5 || (this.__k5 = new TextStyle({
                  "color": new Color({
                    "value": 0xFF555555
                  }),
                  "fontSize": 11
                }))),
                "data": "" + leg["dateText"]
              }),
              (this.__k6 || (this.__k6 = new SizedBox({
                "width": 6
              }))),
              new Text({
                "style": (this.__k7 || (this.__k7 = new TextStyle({
                  "color": new Color({
                    "value": 0xFF111111
                  }),
                  "fontSize": 13,
                  "fontWeight": FontWeight.w700
                }))),
                "data": "" + leg["code"]
              }),
              ...((badge !== "") ? [new Padding({
                  "padding": (this.__k8 || (this.__k8 = EdgeInsets.only({
                    "left": 4
                  }))),
                  "child": new Container({
                    "width": 13,
                    "height": 13,
                    "decoration": new BoxDecoration({
                      "color": (this.__k9 || (this.__k9 = new Color({
                        "value": 0xFFEEEEEE
                      }))),
                      "borderRadius": BorderRadius.circular({
                        "radius": 2
                      })
                    }),
                    "alignment": Alignment.center,
                    "child": new Text({
                      "style": (this.__k10 || (this.__k10 = new TextStyle({
                        "color": new Color({
                          "value": 0xFF666666
                        }),
                        "fontSize": 8
                      }))),
                      "data": badge
                    })
                  })
                })] : []),
              (this.__k11 || (this.__k11 = new Spacer({}))),
              (this.__k12 || (this.__k12 = new Text({
                "data": "时刻表 ›",
                "style": new TextStyle({
                  "fontSize": 10.5,
                  "color": new Color({
                    "value": 0xFF3355AA
                  })
                })
              })))
            ]
          }),
          (this.__k13 || (this.__k13 = new SizedBox({
            "height": 8
          }))),
          new Row({
            "children": [
              new Column({
                "crossAxisAlignment": CrossAxisAlignment.start,
                "children": [
                  new Text({
                    "style": (this.__k14 || (this.__k14 = new TextStyle({
                      "color": new Color({
                        "value": 0xFF111111
                      }),
                      "fontSize": 18,
                      "fontWeight": FontWeight.w700,
                      "height": 1.1
                    }))),
                    "data": "" + leg["departTime"]
                  }),
                  new Text({
                    "style": (this.__k15 || (this.__k15 = new TextStyle({
                      "color": new Color({
                        "value": 0xFF666666
                      }),
                      "fontSize": 10.5
                    }))),
                    "data": "" + leg["from"]
                  })
                ]
              }),
              (this.__k16 || (this.__k16 = new Expanded({
                "child": new Padding({
                  "padding": EdgeInsets.symmetric({
                    "horizontal": 8
                  }),
                  "child": new SizedBox({
                    "height": 1,
                    "child": new DecoratedBox({
                      "decoration": new BoxDecoration({
                        "color": new Color({
                          "value": 0xFFE6E6E6
                        })
                      })
                    })
                  })
                })
              }))),
              new Column({
                "crossAxisAlignment": CrossAxisAlignment.end,
                "children": [
                  new Text({
                    "style": (this.__k14 || (this.__k14 = new TextStyle({
                      "color": new Color({
                        "value": 0xFF111111
                      }),
                      "fontSize": 18,
                      "fontWeight": FontWeight.w700,
                      "height": 1.1
                    }))),
                    "data": "" + leg["arriveTime"]
                  }),
                  new Text({
                    "style": (this.__k15 || (this.__k15 = new TextStyle({
                      "color": new Color({
                        "value": 0xFF666666
                      }),
                      "fontSize": 10.5
                    }))),
                    "data": "" + leg["to"]
                  })
                ]
              })
            ]
          })
        ]
      })
    });
  }
}

// 组件 _RouteBlock
export class _RouteBlock extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
  }
  build(context) {
    const doc = this.vm.trainDoc;
    const next = "" + doc["arriveNext"];
    return new Container({
      "color": (this.__k0 || (this.__k0 = new Color({
        "value": 0xFFFFFFFF
      }))),
      "padding": (this.__k1 || (this.__k1 = EdgeInsets.fromLTRB({
        "bottom": 12,
        "left": 14,
        "right": 14,
        "top": 12
      }))),
      "child": new Column({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          new Row({
            "crossAxisAlignment": CrossAxisAlignment.center,
            "children": [
              new Column({
                "crossAxisAlignment": CrossAxisAlignment.start,
                "children": [
                  new Text({
                    "style": (this.__k2 || (this.__k2 = new TextStyle({
                      "color": new Color({
                        "value": 0xFF111111
                      }),
                      "fontSize": 24,
                      "fontWeight": FontWeight.w700,
                      "height": 1.1
                    }))),
                    "data": "" + this.vm.trainDoc["depart"]
                  }),
                  new Text({
                    "style": (this.__k3 || (this.__k3 = new TextStyle({
                      "color": new Color({
                        "value": 0xFF666666
                      }),
                      "fontSize": 11
                    }))),
                    "data": "" + this.vm.trainDoc["fromStation"]
                  })
                ]
              }),
              (this.__k4 || (this.__k4 = new Spacer({}))),
              (this.__k5 || (this.__k5 = new Column({
                "children": [
                  new Text({
                    "style": new TextStyle({
                      "fontSize": 16
                    }),
                    "data": "🚄"
                  }),
                  new Icon({
                    "size": 14,
                    "color": new Color({
                      "value": 0xFFAAAAAA
                    }),
                    "icon": Icons.chevron_right_rounded
                  })
                ]
              }))),
              (this.__k4 || (this.__k4 = new Spacer({}))),
              new Column({
                "crossAxisAlignment": CrossAxisAlignment.end,
                "children": [
                  new Row({
                    "crossAxisAlignment": CrossAxisAlignment.end,
                    "children": [
                      new Text({
                        "style": (this.__k2 || (this.__k2 = new TextStyle({
                          "color": new Color({
                            "value": 0xFF111111
                          }),
                          "fontSize": 24,
                          "fontWeight": FontWeight.w700,
                          "height": 1.1
                        }))),
                        "data": "" + this.vm.trainDoc["arrive"]
                      }),
                      ...((next !== "") ? [new Text({
                          "style": (this.__k6 || (this.__k6 = new TextStyle({
                            "color": new Color({
                              "value": 0xFFE23A1E
                            }),
                            "fontSize": 11,
                            "fontWeight": FontWeight.w700
                          }))),
                          "data": next
                        })] : [])
                    ]
                  }),
                  new Text({
                    "style": (this.__k3 || (this.__k3 = new TextStyle({
                      "color": new Color({
                        "value": 0xFF666666
                      }),
                      "fontSize": 11
                    }))),
                    "data": "" + this.vm.trainDoc["toStation"]
                  })
                ]
              })
            ]
          }),
          (this.__k7 || (this.__k7 = new SizedBox({
            "height": 8
          }))),
          new Row({
            "children": [
              new Text({
                "style": (this.__k8 || (this.__k8 = new TextStyle({
                  "color": new Color({
                    "value": 0xFF888888
                  }),
                  "fontSize": 11
                }))),
                "data": "" + this.vm.trainDoc["duration"]
              }),
              (this.__k9 || (this.__k9 = new Padding({
                "child": new Text({
                  "style": new TextStyle({
                    "fontSize": 10,
                    "color": new Color({
                      "value": 0xFFDDDDDD
                    })
                  }),
                  "data": "|"
                }),
                "padding": EdgeInsets.symmetric({
                  "horizontal": 6
                })
              }))),
              new Text({
                "style": (this.__k8 || (this.__k8 = new TextStyle({
                  "color": new Color({
                    "value": 0xFF888888
                  }),
                  "fontSize": 11
                }))),
                "data": "" + this.vm.trainDoc["transfer"]
              }),
              (this.__k10 || (this.__k10 = new SizedBox({
                "width": 6
              }))),
              new Text({
                "style": (this.__k8 || (this.__k8 = new TextStyle({
                  "color": new Color({
                    "value": 0xFF888888
                  }),
                  "fontSize": 11
                }))),
                "data": "" + this.vm.trainDoc["transferTime"]
              })
            ]
          }),
          (this.__k7 || (this.__k7 = new SizedBox({
            "height": 8
          }))),
          new Container({
            "padding": (this.__k11 || (this.__k11 = EdgeInsets.symmetric({
              "horizontal": 8,
              "vertical": 4
            }))),
            "decoration": new BoxDecoration({
              "color": (this.__k12 || (this.__k12 = new Color({
                "value": 0xFFFDECEC
              }))),
              "borderRadius": BorderRadius.circular({
                "radius": 5
              })
            }),
            "child": new Text({
              "style": (this.__k13 || (this.__k13 = new TextStyle({
                "color": new Color({
                  "value": 0xFFD8342A
                }),
                "fontSize": 10.5
              }))),
              "data": "" + this.vm.trainDoc["warning"]
            })
          })
        ]
      })
    });
  }
}

