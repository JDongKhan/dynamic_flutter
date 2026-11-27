// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/pages/travel_hotel_order_page.dart 自动生成
// 重新生成：dart run build_runner build

import { TravelVm } from '../viewmodels/travel_vm.js';
import { TravelStore } from '../viewmodels/travel_vm.js';
import { MpColors } from '../widgets/mp_ui.js';
import { MpSubHeader } from '../widgets/mp_ui.js';
import { MpTag } from '../widgets/mp_ui.js';
import { Alignment, Border, BorderRadius, BoxDecoration, BoxShape, Center, Color, Column, Container, CrossAxisAlignment, Divider, EdgeInsets, Expanded, FontWeight, Icon, Icons, InkWell, ListView, MainAxisSize, Padding, Row, SafeArea, Scaffold, SizedBox, Spacer, StatelessWidget, Text, TextStyle } from '../../flutter.js';
import { ChangeNotifierProvider } from '../../packages/provider.js';

// 组件 TravelHotelOrderPage
export class TravelHotelOrderPage extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return ChangeNotifierProvider.value({
      "value": TravelStore.vm,
      "child": (this.__k0 || (this.__k0 = new _HotelOrderView({}))),
      "typeArguments": {"T": "TravelVm"}
    });
  }
}

// 组件 _HotelOrderView
export class _HotelOrderView extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    const vm = context.watch({ typeArguments: {"T": "TravelVm"} });
    const doc = vm.hotelDoc;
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
    return new Scaffold({
      "backgroundColor": MpColors.bg,
      "body": new Column({
        "children": [
          new MpSubHeader({
            "title": "确认订单",
            "background": (this.__k1 || (this.__k1 = new Color({
              "value": 0xFFFFFFFF
            })))
          }),
          new Expanded({
            "child": new ListView({
              "padding": (this.__k2 || (this.__k2 = EdgeInsets.only({
                "bottom": 12
              }))),
              "children": [
                new _Warning({
                  "text": "" + doc["roomTip"]
                }),
                new _RoomCard({
                  "vm": vm
                }),
                new _GuestCard({
                  "vm": vm
                }),
                new _MemberCard({
                  "vm": vm
                }),
                (this.__k3 || (this.__k3 = new Padding({
                  "child": new Text({
                    "style": new TextStyle({
                      "fontSize": 10,
                      "color": new Color({
                        "value": 0xFFAAAAAA
                      })
                    }),
                    "data": "下单即视为同意《美团酒店预订服务协议》，到店后凭身份证办理入住。"
                  }),
                  "padding": EdgeInsets.fromLTRB({
                    "left": 16,
                    "top": 10,
                    "right": 16,
                    "bottom": 0
                  })
                })))
              ]
            })
          }),
          new _PayBar({
            "vm": vm
          })
        ]
      })
    });
  }
}

// 组件 _PayBar
export class _PayBar extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
  }
  build(context) {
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
        "child": new Column({
          "mainAxisSize": MainAxisSize.min,
          "children": [
            new Row({
              "children": [
                new Container({
                  "width": 14,
                  "height": 14,
                  "decoration": new BoxDecoration({
                    "border": Border.all({
                      "color": (this.__k2 || (this.__k2 = new Color({
                        "value": 0xFFE23A1E
                      }))),
                      "width": 1
                    }),
                    "shape": BoxShape.circle
                  }),
                  "alignment": Alignment.center,
                  "child": new Container({
                    "width": 6,
                    "height": 6,
                    "decoration": (this.__k3 || (this.__k3 = new BoxDecoration({
                      "color": new Color({
                        "value": 0xFFE23A1E
                      }),
                      "shape": BoxShape.circle
                    })))
                  })
                }),
                (this.__k4 || (this.__k4 = new SizedBox({
                  "width": 6
                }))),
                (this.__k5 || (this.__k5 = new Text({
                  "data": "月付",
                  "style": new TextStyle({
                    "fontSize": 12,
                    "fontWeight": FontWeight.w600,
                    "color": new Color({
                      "value": 0xFFE23A1E
                    })
                  })
                }))),
                (this.__k4 || (this.__k4 = new SizedBox({
                  "width": 6
                }))),
                (this.__k6 || (this.__k6 = new Expanded({
                  "child": new Text({
                    "style": new TextStyle({
                      "fontSize": 10.5,
                      "color": new Color({
                        "value": 0xFF666666
                      })
                    }),
                    "data": "用美团月付·住完再付 享3期免息"
                  })
                })))
              ]
            }),
            (this.__k7 || (this.__k7 = new SizedBox({
              "height": 8
            }))),
            new Row({
              "children": [
                new Expanded({
                  "child": new Column({
                    "crossAxisAlignment": CrossAxisAlignment.start,
                    "children": [
                      new Row({
                        "crossAxisAlignment": CrossAxisAlignment.end,
                        "children": [
                          (this.__k8 || (this.__k8 = new Text({
                            "data": "￥",
                            "style": new TextStyle({
                              "fontSize": 12,
                              "color": new Color({
                                "value": 0xFFE23A1E
                              }),
                              "fontWeight": FontWeight.w600
                            })
                          }))),
                          new Text({
                            "style": (this.__k9 || (this.__k9 = new TextStyle({
                              "color": new Color({
                                "value": 0xFFE23A1E
                              }),
                              "fontSize": 22,
                              "fontWeight": FontWeight.w700,
                              "height": 1.1
                            }))),
                            "data": this.vm.orderTotalText
                          }),
                          (this.__k10 || (this.__k10 = new Padding({
                            "child": new Text({
                              "style": new TextStyle({
                                "fontSize": 9.5,
                                "color": new Color({
                                  "value": 0xFF999999
                                })
                              }),
                              "data": "本单可再减¥0.02"
                            }),
                            "padding": EdgeInsets.only({
                              "left": 4,
                              "bottom": 2
                            })
                          })))
                        ]
                      })
                    ]
                  })
                }),
                new InkWell({
                  "onTap": () => { return this.vm.payHotel(); },
                  "child": new Container({
                    "padding": (this.__k11 || (this.__k11 = EdgeInsets.symmetric({
                      "horizontal": 26,
                      "vertical": 10
                    }))),
                    "decoration": new BoxDecoration({
                      "color": (this.__k12 || (this.__k12 = new Color({
                        "value": 0xFF16335E
                      }))),
                      "borderRadius": BorderRadius.circular({
                        "radius": 22
                      })
                    }),
                    "child": (this.__k13 || (this.__k13 = new Text({
                      "data": "极速支付",
                      "style": new TextStyle({
                        "fontSize": 14,
                        "color": new Color({
                          "value": 0xFFFFFFFF
                        }),
                        "fontWeight": FontWeight.w700
                      })
                    })))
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

// 组件 _MemberCard
export class _MemberCard extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
  }
  build(context) {
    const doc = this.vm.hotelDoc;
    const member = doc["member"];
    const benefits = member["benefits"];
    const rows = [];
    if ((__nn(benefits) != null)) {
      for (let i = 0; (i < benefits.length); (i++)) {
        const benefit = benefits[i];
        const title = "" + benefit["title"];
        const sub = "" + benefit["sub"];
        rows.add(new Padding({
          "padding": (this.__k0 || (this.__k0 = EdgeInsets.only({
            "top": 7
          }))),
          "child": new Row({
            "children": [
              new Expanded({
                "child": new Column({
                  "crossAxisAlignment": CrossAxisAlignment.start,
                  "children": [
                    new Text({
                      "style": (this.__k1 || (this.__k1 = new TextStyle({
                        "color": new Color({
                          "value": 0xFF111111
                        }),
                        "fontSize": 12,
                        "fontWeight": FontWeight.w600
                      }))),
                      "data": title
                    }),
                    new Text({
                      "style": (this.__k2 || (this.__k2 = new TextStyle({
                        "color": new Color({
                          "value": 0xFF999999
                        }),
                        "fontSize": 10
                      }))),
                      "data": sub
                    })
                  ]
                })
              }),
              (this.__k3 || (this.__k3 = new Text({
                "data": "免费兑1份",
                "style": new TextStyle({
                  "fontSize": 10,
                  "color": new Color({
                    "value": 0xFF888888
                  })
                })
              }))),
              (this.__k4 || (this.__k4 = new SizedBox({
                "width": 4
              }))),
              (this.__k5 || (this.__k5 = new Icon({
                "color": new Color({
                  "value": 0xFF00A870
                }),
                "icon": Icons.check_circle,
                "size": 14
              })))
            ]
          })
        }));
      }
    }
    return new Container({
      "margin": (this.__k6 || (this.__k6 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 8,
        "right": 8,
        "top": 8
      }))),
      "padding": (this.__k7 || (this.__k7 = EdgeInsets.fromLTRB({
        "bottom": 10,
        "left": 10,
        "right": 10,
        "top": 10
      }))),
      "decoration": new BoxDecoration({
        "color": (this.__k8 || (this.__k8 = new Color({
          "value": 0xFFFFFBEE
        }))),
        "borderRadius": BorderRadius.circular({
          "radius": 10
        }),
        "border": Border.all({
          "color": (this.__k9 || (this.__k9 = new Color({
            "value": 0xFFFFE9A8
          }))),
          "width": 0.6
        })
      }),
      "child": new Column({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          new Row({
            "children": [
              new Text({
                "style": (this.__k10 || (this.__k10 = new TextStyle({
                  "color": new Color({
                    "value": 0xFF7A5B00
                  }),
                  "fontSize": 13,
                  "fontWeight": FontWeight.w700
                }))),
                "data": "" + member["level"]
              }),
              (this.__k11 || (this.__k11 = new SizedBox({
                "width": 5
              }))),
              (this.__k12 || (this.__k12 = new Text({
                "data": "★★★★☆",
                "style": new TextStyle({
                  "fontSize": 11,
                  "color": new Color({
                    "value": 0xFFD99B00
                  })
                })
              })))
            ]
          }),
          (this.__k13 || (this.__k13 = new SizedBox({
            "height": 6
          }))),
          new Row({
            "children": [
              (this.__k14 || (this.__k14 = new SizedBox({
                "child": new Text({
                  "style": new TextStyle({
                    "fontSize": 11.5,
                    "color": new Color({
                      "value": 0xFF888888
                    })
                  }),
                  "data": "可享优惠"
                }),
                "width": 64
              }))),
              new Text({
                "style": (this.__k15 || (this.__k15 = new TextStyle({
                  "color": new Color({
                    "value": 0xFF666666
                  }),
                  "fontSize": 11.5
                }))),
                "data": "" + member["noDiscount"]
              })
            ]
          }),
          (this.__k16 || (this.__k16 = new SizedBox({
            "height": 8
          }))),
          (this.__k17 || (this.__k17 = new Text({
            "data": "可享权益",
            "style": new TextStyle({
              "fontSize": 11.5,
              "color": new Color({
                "value": 0xFF888888
              })
            })
          }))),
          new Column({
            "children": rows
          })
        ]
      })
    });
  }
}

// 组件 _GuestCard
export class _GuestCard extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
  }
  _row(label, value, __o) {
    let arrow = (__o && __o.arrow !== undefined) ? __o.arrow : false;
    return new Padding({
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.symmetric({
        "vertical": 5
      }))),
      "child": new Row({
        "children": [
          new SizedBox({
            "width": 64,
            "child": new Text({
              "style": (this.__k1 || (this.__k1 = new TextStyle({
                "color": new Color({
                  "value": 0xFF888888
                }),
                "fontSize": 12
              }))),
              "data": label
            })
          }),
          new Expanded({
            "child": new Text({
              "style": (this.__k2 || (this.__k2 = new TextStyle({
                "color": new Color({
                  "value": 0xFF111111
                }),
                "fontSize": 12.5,
                "fontWeight": FontWeight.w500
              }))),
              "data": value
            })
          }),
          ...(arrow ? [(this.__k3 || (this.__k3 = new Icon({
              "icon": Icons.chevron_right_rounded,
              "size": 15
            })))] : [])
        ]
      })
    });
  }
  _counter() {
    return new Row({
      "children": [
        new InkWell({
          "onTap": () => { return this.vm.changeRooms((-1)); },
          "child": new Container({
            "width": 22,
            "height": 22,
            "decoration": new BoxDecoration({
              "border": Border.all({
                "color": (this.__k4 || (this.__k4 = new Color({
                  "value": 0xFFDDDDDD
                }))),
                "width": 0.8
              }),
              "borderRadius": BorderRadius.circular({
                "radius": 11
              })
            }),
            "alignment": Alignment.center,
            "child": (this.__k5 || (this.__k5 = new Text({
              "data": "−",
              "style": new TextStyle({
                "fontSize": 12
              })
            })))
          })
        }),
        new Padding({
          "padding": (this.__k6 || (this.__k6 = EdgeInsets.symmetric({
            "horizontal": 8
          }))),
          "child": new Text({
            "style": (this.__k7 || (this.__k7 = new TextStyle({
              "fontSize": 12.5,
              "fontWeight": FontWeight.w600
            }))),
            "data": this.vm.guestRooms + "间"
          })
        }),
        new InkWell({
          "onTap": () => { return this.vm.changeRooms(1); },
          "child": new Container({
            "width": 22,
            "height": 22,
            "decoration": new BoxDecoration({
              "border": Border.all({
                "color": (this.__k4 || (this.__k4 = new Color({
                  "value": 0xFFDDDDDD
                }))),
                "width": 0.8
              }),
              "borderRadius": BorderRadius.circular({
                "radius": 11
              })
            }),
            "alignment": Alignment.center,
            "child": (this.__k8 || (this.__k8 = new Text({
              "data": "+",
              "style": new TextStyle({
                "fontSize": 12
              })
            })))
          })
        })
      ]
    });
  }
  build(context) {
    const doc = this.vm.hotelDoc;
    const guest = doc["guest"];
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
        "color": (this.__k11 || (this.__k11 = new Color({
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
              (this.__k12 || (this.__k12 = new Text({
                "data": "入住信息",
                "style": new TextStyle({
                  "fontSize": 13.5,
                  "fontWeight": FontWeight.w700
                })
              }))),
              (this.__k13 || (this.__k13 = new SizedBox({
                "width": 3
              }))),
              (this.__k14 || (this.__k14 = new Text({
                "data": "?",
                "style": new TextStyle({
                  "fontSize": 11,
                  "color": new Color({
                    "value": 0xFFBBBBBB
                  })
                })
              }))),
              (this.__k15 || (this.__k15 = new Spacer({}))),
              this._counter()
            ]
          }),
          (this.__k16 || (this.__k16 = new Divider({
            "color": new Color({
              "value": 0xFFF3F3F3
            }),
            "height": 14
          }))),
          this._row("住客姓名", "" + guest["name"], { "arrow": true }),
          this._row("联系手机", "+86 | " + guest["phone"], { "arrow": true }),
          this._row("预计到店", "" + guest["arrive"], { "arrow": true }),
          (this.__k17 || (this.__k17 = new SizedBox({
            "height": 2
          }))),
          (this.__k18 || (this.__k18 = new Text({
            "data": "房间将整晚保留，如需晚到请提前联系酒店",
            "style": new TextStyle({
              "fontSize": 10,
              "color": new Color({
                "value": 0xFFAAAAAA
              })
            })
          })))
        ]
      })
    });
  }
}

// 组件 _RoomCard
export class _RoomCard extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
  }
  build(context) {
    const doc = this.vm.hotelDoc;
    const date = doc["date"];
    const room = this.vm.room;
    if ((__nn(room) == null)) {
      return (this.__k0 || (this.__k0 = new SizedBox({
        "height": 0
      })));
    }
    return new Container({
      "margin": (this.__k1 || (this.__k1 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 8,
        "right": 8,
        "top": 8
      }))),
      "padding": (this.__k2 || (this.__k2 = EdgeInsets.fromLTRB({
        "bottom": 10,
        "left": 10,
        "right": 10,
        "top": 10
      }))),
      "decoration": new BoxDecoration({
        "color": (this.__k3 || (this.__k3 = new Color({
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
            "crossAxisAlignment": CrossAxisAlignment.center,
            "children": [
              new Column({
                "crossAxisAlignment": CrossAxisAlignment.start,
                "children": [
                  new Text({
                    "style": (this.__k4 || (this.__k4 = new TextStyle({
                      "color": new Color({
                        "value": 0xFF111111
                      }),
                      "fontSize": 15,
                      "fontWeight": FontWeight.w700
                    }))),
                    "data": "" + date["checkIn"]
                  }),
                  new Text({
                    "style": (this.__k5 || (this.__k5 = new TextStyle({
                      "color": new Color({
                        "value": 0xFF888888
                      }),
                      "fontSize": 10
                    }))),
                    "data": "" + date["inLabel"]
                  })
                ]
              }),
              (this.__k6 || (this.__k6 = new Padding({
                "child": new Text({
                  "style": new TextStyle({
                    "fontSize": 11,
                    "color": new Color({
                      "value": 0xFFAAAAAA
                    })
                  }),
                  "data": "—"
                }),
                "padding": EdgeInsets.symmetric({
                  "horizontal": 8
                })
              }))),
              new Column({
                "crossAxisAlignment": CrossAxisAlignment.start,
                "children": [
                  new Text({
                    "style": (this.__k4 || (this.__k4 = new TextStyle({
                      "color": new Color({
                        "value": 0xFF111111
                      }),
                      "fontSize": 15,
                      "fontWeight": FontWeight.w700
                    }))),
                    "data": "" + date["checkOut"]
                  }),
                  new Text({
                    "style": (this.__k5 || (this.__k5 = new TextStyle({
                      "color": new Color({
                        "value": 0xFF888888
                      }),
                      "fontSize": 10
                    }))),
                    "data": "" + date["outLabel"]
                  })
                ]
              }),
              (this.__k7 || (this.__k7 = new SizedBox({
                "width": 6
              }))),
              new Text({
                "style": (this.__k8 || (this.__k8 = new TextStyle({
                  "color": new Color({
                    "value": 0xFF888888
                  }),
                  "fontSize": 10.5
                }))),
                "data": "(" + date["nights"] + ")"
              }),
              (this.__k9 || (this.__k9 = new Spacer({}))),
              (this.__k10 || (this.__k10 = new Text({
                "data": "房型详情 ›",
                "style": new TextStyle({
                  "fontSize": 11,
                  "color": new Color({
                    "value": 0xFF3355AA
                  })
                })
              })))
            ]
          }),
          (this.__k11 || (this.__k11 = new SizedBox({
            "height": 8
          }))),
          new Row({
            "children": [
              new Text({
                "style": (this.__k4 || (this.__k4 = new TextStyle({
                  "color": new Color({
                    "value": 0xFF111111
                  }),
                  "fontSize": 15,
                  "fontWeight": FontWeight.w700
                }))),
                "data": "" + this.vm.room["name"]
              }),
              (this.__k12 || (this.__k12 = new SizedBox({
                "width": 5
              }))),
              new MpTag({
                "text": "代理",
                "bg": (this.__k13 || (this.__k13 = new Color({
                  "value": 0xFFF0F0F0
                }))),
                "fg": (this.__k14 || (this.__k14 = new Color({
                  "value": 0xFF777777
                })))
              })
            ]
          }),
          (this.__k15 || (this.__k15 = new SizedBox({
            "height": 4
          }))),
          new Text({
            "style": (this.__k16 || (this.__k16 = new TextStyle({
              "color": new Color({
                "value": 0xFF666666
              }),
              "fontSize": 11
            }))),
            "data": "大床 | " + this.vm.room["breakfast"] + " | " + this.vm.room["window"] + " | " + this.vm.room["smoke"]
          }),
          (this.__k17 || (this.__k17 = new SizedBox({
            "height": 3
          }))),
          new Row({
            "children": [
              new Text({
                "style": (this.__k16 || (this.__k16 = new TextStyle({
                  "color": new Color({
                    "value": 0xFF666666
                  }),
                  "fontSize": 11
                }))),
                "data": "" + this.vm.room["cancel"]
              }),
              (this.__k18 || (this.__k18 = new Padding({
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
                "style": (this.__k19 || (this.__k19 = new TextStyle({
                  "color": new Color({
                    "value": 0xFF00A870
                  }),
                  "fontSize": 11
                }))),
                "data": "" + this.vm.room["confirm"]
              }),
              (this.__k20 || (this.__k20 = new Icon({
                "icon": Icons.chevron_right_rounded,
                "size": 13
              })))
            ]
          }),
          (this.__k21 || (this.__k21 = new Divider({
            "color": new Color({
              "value": 0xFFF3F3F3
            }),
            "height": 16
          }))),
          new Row({
            "children": [
              (this.__k22 || (this.__k22 = new Expanded({
                "child": new Text({
                  "style": new TextStyle({
                    "fontSize": 10.5,
                    "color": new Color({
                      "value": 0xFF888888
                    })
                  }),
                  "data": "接待来自任何国家/地区的客人"
                })
              }))),
              (this.__k23 || (this.__k23 = new Text({
                "data": "订房必读 ›",
                "style": new TextStyle({
                  "fontSize": 10.5,
                  "color": new Color({
                    "value": 0xFF3355AA
                  })
                })
              })))
            ]
          })
        ]
      })
    });
  }
}

// 组件 _Warning
export class _Warning extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.text = (args && args.text !== undefined) ? args.text : '';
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
        "horizontal": 10,
        "vertical": 8
      }))),
      "decoration": new BoxDecoration({
        "color": (this.__k2 || (this.__k2 = new Color({
          "value": 0xFFFFF3E6
        }))),
        "borderRadius": BorderRadius.circular({
          "radius": 8
        })
      }),
      "child": new Row({
        "children": [
          (this.__k3 || (this.__k3 = new Text({
            "data": "⏰",
            "style": new TextStyle({
              "fontSize": 12
            })
          }))),
          (this.__k4 || (this.__k4 = new SizedBox({
            "width": 5
          }))),
          new Expanded({
            "child": new Text({
              "style": (this.__k5 || (this.__k5 = new TextStyle({
                "color": new Color({
                  "value": 0xFFD46B00
                }),
                "fontSize": 11.5
              }))),
              "data": this.text
            })
          })
        ]
      })
    });
  }
}

