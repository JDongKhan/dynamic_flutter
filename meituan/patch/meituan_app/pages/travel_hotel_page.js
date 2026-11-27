// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/pages/travel_hotel_page.dart 自动生成
// 重新生成：dart run build_runner build

import { TravelVm } from '../viewmodels/travel_vm.js';
import { TravelStore } from '../viewmodels/travel_vm.js';
import { MpColors } from '../widgets/mp_ui.js';
import { AppNavigator } from '../base/app_navigator.js';
import { MpThumb } from '../widgets/mp_ui.js';
import { Alignment, Axis, Border, BorderRadius, BoxDecoration, BoxFit, BoxShape, Center, Color, Column, Container, CrossAxisAlignment, DecoratedBox, Divider, EdgeInsets, Expanded, FontWeight, Icon, IconButton, Icons, Image, InkWell, LinearGradient, ListView, MainAxisSize, Padding, Positioned, Row, SafeArea, Scaffold, SingleChildScrollView, SizedBox, Spacer, Stack, StatelessWidget, Text, TextOverflow, TextStyle, Wrap } from '../../flutter.js';
import { ChangeNotifierProvider } from '../../packages/provider.js';

// 组件 TravelHotelPage
export class TravelHotelPage extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return ChangeNotifierProvider.value({
      "value": TravelStore.vm,
      "child": (this.__k0 || (this.__k0 = new _HotelView({}))),
      "typeArguments": {"T": "TravelVm"}
    });
  }
}

// 组件 _HotelView
export class _HotelView extends StatelessWidget {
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
    const body = [new _Gallery({
        "vm": vm
      }), new _HotelInfo({
        "vm": vm
      }), new _RatingCard({
        "vm": vm
      }), new _CouponRow({
        "vm": vm
      }), new _DetailTabs({
        "vm": vm
      }), new _BookingCard({
        "vm": vm
      }), new _QuickChips({
        "vm": vm
      })];
    const rooms = vm.roomList;
    if ((__nn(rooms) != null)) {
      for (let i = 0; (i < rooms.length); (i++)) {
        const index = i;
        body.add(new _RoomCard({
          "vm": vm,
          "index": index
        }));
      }
    }
    body.add((this.__k1 || (this.__k1 = new SizedBox({
      "height": 70
    }))));
    return new Scaffold({
      "backgroundColor": MpColors.bg,
      "body": new Stack({
        "children": [
          new ListView({
            "children": body
          }),
          new Positioned({
            "left": 0,
            "right": 0,
            "bottom": 0,
            "child": new _AskBar({
              "vm": vm
            })
          })
        ]
      })
    });
  }
}

// 组件 _AskBar
export class _AskBar extends StatelessWidget {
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
        "value": 0x00FFFFFF
      }))),
      "padding": (this.__k1 || (this.__k1 = EdgeInsets.fromLTRB({
        "bottom": 12,
        "left": 10,
        "right": 10,
        "top": 0
      }))),
      "child": new Row({
        "children": [
          new InkWell({
            "onTap": () => AppNavigator.toast("酒店小助手：可以先看看「住就送·20元券包」"),
            "child": new Container({
              "padding": (this.__k2 || (this.__k2 = EdgeInsets.symmetric({
                "horizontal": 12,
                "vertical": 8
              }))),
              "decoration": new BoxDecoration({
                "color": (this.__k3 || (this.__k3 = new Color({
                  "value": 0xFF2B2B2B
                }))),
                "borderRadius": BorderRadius.circular({
                  "radius": 18
                })
              }),
              "child": (this.__k4 || (this.__k4 = new Row({
                "children": [
                  new Text({
                    "style": new TextStyle({
                      "fontSize": 12
                    }),
                    "data": "💬"
                  }),
                  new SizedBox({
                    "width": 4
                  }),
                  new Text({
                    "style": new TextStyle({
                      "fontSize": 12,
                      "color": new Color({
                        "value": 0xFFFFFFFF
                      })
                    }),
                    "data": "问一问"
                  })
                ]
              })))
            })
          }),
          (this.__k5 || (this.__k5 = new Spacer({})))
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
    this.index = (args && args.index !== undefined) ? args.index : 0;
  }
  _tag(text) {
    return new Padding({
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.only({
        "right": 4,
        "top": 4
      }))),
      "child": new Container({
        "padding": (this.__k1 || (this.__k1 = EdgeInsets.symmetric({
          "horizontal": 4,
          "vertical": 1
        }))),
        "decoration": new BoxDecoration({
          "color": (this.__k2 || (this.__k2 = new Color({
            "value": 0xFFF4F7FF
          }))),
          "borderRadius": BorderRadius.circular({
            "radius": 3
          })
        }),
        "child": new Text({
          "style": (this.__k3 || (this.__k3 = new TextStyle({
            "color": new Color({
              "value": 0xFF5B7CB8
            }),
            "fontSize": 9.5
          }))),
          "data": text
        })
      })
    });
  }
  build(context) {
    const item = this.vm.roomList[this.index];
    const tags = item["tags"];
    const tagViews = [];
    if ((__nn(tags) != null)) {
      for (let t = 0; (t < tags.length); (t++)) {
        tagViews.add(this._tag("" + tags[t]));
      }
    }
    return new Container({
      "margin": (this.__k4 || (this.__k4 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 8,
        "right": 8,
        "top": 8
      }))),
      "padding": (this.__k5 || (this.__k5 = EdgeInsets.all({
        "value": 10
      }))),
      "decoration": new BoxDecoration({
        "color": (this.__k6 || (this.__k6 = new Color({
          "value": 0xFFFFFFFF
        }))),
        "borderRadius": BorderRadius.circular({
          "radius": 10
        })
      }),
      "child": new Column({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          ...((this.index === 0) ? [new Padding({
              "padding": (this.__k7 || (this.__k7 = EdgeInsets.only({
                "bottom": 8
              }))),
              "child": new Text({
                "style": (this.__k8 || (this.__k8 = new TextStyle({
                  "color": new Color({
                    "value": 0xFF9A7A2A
                  }),
                  "fontSize": 11
                }))),
                "data": "猜你喜欢 · " + item["hint"]
              })
            })] : []),
          new Row({
            "crossAxisAlignment": CrossAxisAlignment.start,
            "children": [
              new MpThumb({
                "image": "" + item["image"],
                "width": 92,
                "height": 92,
                "radius": 6
              }),
              (this.__k9 || (this.__k9 = new SizedBox({
                "width": 9
              }))),
              new Expanded({
                "child": new Column({
                  "crossAxisAlignment": CrossAxisAlignment.start,
                  "children": [
                    new Row({
                      "children": [
                        new Text({
                          "style": (this.__k10 || (this.__k10 = new TextStyle({
                            "color": new Color({
                              "value": 0xFF111111
                            }),
                            "fontSize": 14,
                            "fontWeight": FontWeight.w700
                          }))),
                          "data": "" + item["name"]
                        }),
                        (this.__k11 || (this.__k11 = new Padding({
                          "child": new Icon({
                            "size": 15,
                            "icon": Icons.chevron_right_rounded
                          }),
                          "padding": EdgeInsets.only({
                            "left": 2
                          })
                        }))),
                        (this.__k12 || (this.__k12 = new Spacer({}))),
                        ...((__nn(item["left"]) != null) ? [new Text({
                            "style": (this.__k13 || (this.__k13 = new TextStyle({
                              "color": new Color({
                                "value": 0xFFE23A1E
                              }),
                              "fontSize": 10
                            }))),
                            "data": "仅" + item["left"] + "间"
                          })] : [])
                      ]
                    }),
                    (this.__k14 || (this.__k14 = new SizedBox({
                      "height": 3
                    }))),
                    new Text({
                      "style": (this.__k15 || (this.__k15 = new TextStyle({
                        "color": new Color({
                          "value": 0xFF666666
                        }),
                        "fontSize": 10.5
                      }))),
                      "data": "" + item["desc"]
                    }),
                    (this.__k14 || (this.__k14 = new SizedBox({
                      "height": 3
                    }))),
                    new Text({
                      "style": (this.__k16 || (this.__k16 = new TextStyle({
                        "color": new Color({
                          "value": 0xFF999999
                        }),
                        "fontSize": 10.5
                      }))),
                      "data": "" + item["policy"]
                    }),
                    new Wrap({
                      "children": tagViews
                    }),
                    (this.__k17 || (this.__k17 = new SizedBox({
                      "height": 6
                    }))),
                    new Row({
                      "crossAxisAlignment": CrossAxisAlignment.end,
                      "children": [
                        (this.__k12 || (this.__k12 = new Spacer({}))),
                        (this.__k18 || (this.__k18 = new Text({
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
                          "style": (this.__k19 || (this.__k19 = new TextStyle({
                            "color": new Color({
                              "value": 0xFFE23A1E
                            }),
                            "fontSize": 18,
                            "fontWeight": FontWeight.w700,
                            "height": 1.1
                          }))),
                          "data": "" + item["price"]
                        }),
                        (this.__k20 || (this.__k20 = new SizedBox({
                          "width": 6
                        }))),
                        new InkWell({
                          "onTap": () => { return this.vm.bookRoom(this.index); },
                          "child": new Container({
                            "width": 54,
                            "padding": (this.__k21 || (this.__k21 = EdgeInsets.symmetric({
                              "vertical": 6
                            }))),
                            "decoration": new BoxDecoration({
                              "color": MpColors.yellow,
                              "borderRadius": BorderRadius.circular({
                                "radius": 15
                              })
                            }),
                            "alignment": Alignment.center,
                            "child": (this.__k22 || (this.__k22 = new Text({
                              "data": "抢",
                              "style": new TextStyle({
                                "fontSize": 13,
                                "fontWeight": FontWeight.w700,
                                "color": new Color({
                                  "value": 0xFF111111
                                })
                              })
                            })))
                          })
                        })
                      ]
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

// 组件 _QuickChips
export class _QuickChips extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
  }
  _chip(label, hot) {
    return new Container({
      "margin": (this.__k0 || (this.__k0 = EdgeInsets.only({
        "right": 8
      }))),
      "padding": (this.__k1 || (this.__k1 = EdgeInsets.symmetric({
        "horizontal": 11,
        "vertical": 6
      }))),
      "decoration": new BoxDecoration({
        "color": (this.__k2 || (this.__k2 = new Color({
          "value": 0xFFFFFFFF
        }))),
        "borderRadius": BorderRadius.circular({
          "radius": 14
        }),
        "border": Border.all({
          "color": (this.__k3 || (this.__k3 = new Color({
            "value": 0xFFEAEAEA
          }))),
          "width": 0.6
        })
      }),
      "child": new Row({
        "mainAxisSize": MainAxisSize.min,
        "children": [
          ...(hot ? [(this.__k4 || (this.__k4 = new Padding({
              "child": new Text({
                "style": new TextStyle({
                  "fontSize": 9
                }),
                "data": "⭐"
              }),
              "padding": EdgeInsets.only({
                "right": 2
              })
            })))] : []),
          new Text({
            "style": (this.__k5 || (this.__k5 = new TextStyle({
              "color": new Color({
                "value": 0xFF444444
              }),
              "fontSize": 11.5
            }))),
            "data": label
          })
        ]
      })
    });
  }
  build(context) {
    const doc = this.vm.hotelDoc;
    const chips = doc["quickChips"];
    const rows = [];
    if ((__nn(chips) != null)) {
      for (let i = 0; (i < chips.length); (i++)) {
        rows.add(this._chip("" + chips[i], (i === 1)));
      }
    }
    rows.add(this._chip("筛选", false));
    return new SingleChildScrollView({
      "scrollDirection": Axis.horizontal,
      "padding": (this.__k6 || (this.__k6 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 8,
        "right": 8,
        "top": 8
      }))),
      "child": new Row({
        "children": rows
      })
    });
  }
}

// 组件 _BookingCard
export class _BookingCard extends StatelessWidget {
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
    return new Container({
      "margin": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 8,
        "right": 8,
        "top": 8
      }))),
      "padding": (this.__k1 || (this.__k1 = EdgeInsets.fromLTRB({
        "bottom": 12,
        "left": 12,
        "right": 12,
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
              (this.__k3 || (this.__k3 = new Text({
                "data": "看低价? 切换日期试试",
                "style": new TextStyle({
                  "fontSize": 10.5,
                  "color": new Color({
                    "value": 0xFFFF6B00
                  })
                })
              }))),
              (this.__k4 || (this.__k4 = new Spacer({}))),
              new Text({
                "style": (this.__k5 || (this.__k5 = new TextStyle({
                  "color": new Color({
                    "value": 0xFF666666
                  }),
                  "fontSize": 11
                }))),
                "data": "" + date["rooms"]
              })
            ]
          }),
          (this.__k6 || (this.__k6 = new SizedBox({
            "height": 8
          }))),
          new Row({
            "crossAxisAlignment": CrossAxisAlignment.center,
            "children": [
              new Column({
                "crossAxisAlignment": CrossAxisAlignment.start,
                "children": [
                  new Text({
                    "style": (this.__k7 || (this.__k7 = new TextStyle({
                      "color": new Color({
                        "value": 0xFF111111
                      }),
                      "fontSize": 17,
                      "fontWeight": FontWeight.w700
                    }))),
                    "data": "" + date["checkIn"]
                  }),
                  new Text({
                    "style": (this.__k8 || (this.__k8 = new TextStyle({
                      "color": new Color({
                        "value": 0xFF888888
                      }),
                      "fontSize": 10
                    }))),
                    "data": "" + date["inLabel"]
                  })
                ]
              }),
              (this.__k9 || (this.__k9 = new SizedBox({
                "width": 12
              }))),
              new Expanded({
                "child": new Column({
                  "children": [
                    new Text({
                      "style": (this.__k10 || (this.__k10 = new TextStyle({
                        "color": new Color({
                          "value": 0xFF999999
                        }),
                        "fontSize": 10
                      }))),
                      "data": "" + date["nights"]
                    }),
                    (this.__k11 || (this.__k11 = new SizedBox({
                      "height": 2
                    }))),
                    new Container({
                      "height": 1,
                      "color": (this.__k12 || (this.__k12 = new Color({
                        "value": 0xFFEEEEEE
                      })))
                    })
                  ]
                })
              }),
              (this.__k9 || (this.__k9 = new SizedBox({
                "width": 12
              }))),
              new Column({
                "crossAxisAlignment": CrossAxisAlignment.end,
                "children": [
                  new Text({
                    "style": (this.__k7 || (this.__k7 = new TextStyle({
                      "color": new Color({
                        "value": 0xFF111111
                      }),
                      "fontSize": 17,
                      "fontWeight": FontWeight.w700
                    }))),
                    "data": "" + date["checkOut"]
                  }),
                  new Text({
                    "style": (this.__k8 || (this.__k8 = new TextStyle({
                      "color": new Color({
                        "value": 0xFF888888
                      }),
                      "fontSize": 10
                    }))),
                    "data": "" + date["outLabel"]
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

// 组件 _DetailTabs
export class _DetailTabs extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
  }
  build(context) {
    const doc = this.vm.hotelDoc;
    const tabs = doc["tabs"];
    const rows = [];
    if ((__nn(tabs) != null)) {
      for (let i = 0; (i < tabs.length); (i++)) {
        const index = i;
        const tabItem = tabs[i];
        const on = (index === this.vm.detailTab);
        let label = "" + tabItem;
        if ((index === 1)) {
          label = "评价(" + doc["reviews"] + ")";
        }
        rows.add(new Expanded({
          "child": new InkWell({
            "onTap": () => { return this.vm.pickDetailTab(index); },
            "child": new Container({
              "padding": (this.__k0 || (this.__k0 = EdgeInsets.symmetric({
                "vertical": 9
              }))),
              "child": new Column({
                "children": [
                  new Text({
                    "style": new TextStyle({
                      "fontSize": on ? 13 : 12.5,
                      "fontWeight": on ? FontWeight.w700 : FontWeight.w400,
                      "color": on ? (this.__k1 || (this.__k1 = new Color({
                        "value": 0xFF111111
                      }))) : (this.__k2 || (this.__k2 = new Color({
                        "value": 0xFF777777
                      })))
                    }),
                    "data": label
                  }),
                  (this.__k3 || (this.__k3 = new SizedBox({
                    "height": 3
                  }))),
                  new Container({
                    "width": on ? 18 : 0,
                    "height": 3,
                    "decoration": new BoxDecoration({
                      "color": MpColors.yellow,
                      "borderRadius": BorderRadius.circular({
                        "radius": 2
                      })
                    })
                  })
                ]
              })
            })
          })
        }));
      }
    }
    return new Container({
      "margin": (this.__k4 || (this.__k4 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 8,
        "right": 8,
        "top": 8
      }))),
      "decoration": new BoxDecoration({
        "color": (this.__k5 || (this.__k5 = new Color({
          "value": 0xFFFFFFFF
        }))),
        "borderRadius": BorderRadius.circular({
          "radius": 10
        })
      }),
      "child": new Column({
        "children": [
          new Row({
            "children": rows
          }),
          (this.__k6 || (this.__k6 = new Divider({
            "color": new Color({
              "value": 0xFFF2F2F2
            }),
            "height": 1
          })))
        ]
      })
    });
  }
}

// 组件 _CouponRow
export class _CouponRow extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
  }
  _coupon(text) {
    const raw = "" + text;
    return new Container({
      "width": 74,
      "margin": (this.__k0 || (this.__k0 = EdgeInsets.only({
        "right": 6
      }))),
      "padding": (this.__k1 || (this.__k1 = EdgeInsets.symmetric({
        "vertical": 6
      }))),
      "decoration": new BoxDecoration({
        "color": (this.__k2 || (this.__k2 = new Color({
          "value": 0xFFFFF4EC
        }))),
        "borderRadius": BorderRadius.circular({
          "radius": 6
        }),
        "border": Border.all({
          "color": (this.__k3 || (this.__k3 = new Color({
            "value": 0xFFFFD9C2
          }))),
          "width": 0.6
        })
      }),
      "child": new Column({
        "children": [
          new Text({
            "maxLines": 1,
            "overflow": TextOverflow.ellipsis,
            "style": (this.__k4 || (this.__k4 = new TextStyle({
              "color": new Color({
                "value": 0xFFE23A1E
              }),
              "fontSize": 9
            }))),
            "data": raw
          }),
          (this.__k5 || (this.__k5 = new SizedBox({
            "height": 3
          }))),
          new Container({
            "padding": (this.__k6 || (this.__k6 = EdgeInsets.symmetric({
              "horizontal": 7,
              "vertical": 1
            }))),
            "decoration": new BoxDecoration({
              "color": (this.__k7 || (this.__k7 = new Color({
                "value": 0xFFE23A1E
              }))),
              "borderRadius": BorderRadius.circular({
                "radius": 6
              })
            }),
            "child": (this.__k8 || (this.__k8 = new Text({
              "data": "领取",
              "style": new TextStyle({
                "fontSize": 9,
                "color": new Color({
                  "value": 0xFFFFFFFF
                }),
                "fontWeight": FontWeight.w600
              })
            })))
          })
        ]
      })
    });
  }
  build(context) {
    const coupons = this.vm.detailCoupons;
    const rows = [];
    if ((__nn(coupons) != null)) {
      for (let i = 0; (i < coupons.length); (i++)) {
        rows.add(this._coupon(coupons[i]));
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
        "bottom": 8,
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
      "child": new Row({
        "children": [
          new Expanded({
            "child": new SingleChildScrollView({
              "scrollDirection": Axis.horizontal,
              "child": new Row({
                "children": rows
              })
            })
          }),
          (this.__k12 || (this.__k12 = new Padding({
            "child": new Text({
              "style": new TextStyle({
                "fontSize": 10.5,
                "color": new Color({
                  "value": 0xFF888888
                })
              }),
              "data": "全部 ›"
            }),
            "padding": EdgeInsets.only({
              "left": 4
            })
          })))
        ]
      })
    });
  }
}

// 组件 _RatingCard
export class _RatingCard extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
  }
  build(context) {
    const doc = this.vm.hotelDoc;
    return new Container({
      "margin": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 8,
        "right": 8,
        "top": 8
      }))),
      "padding": (this.__k1 || (this.__k1 = EdgeInsets.all({
        "value": 10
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
            "crossAxisAlignment": CrossAxisAlignment.center,
            "children": [
              new Text({
                "style": (this.__k3 || (this.__k3 = new TextStyle({
                  "color": new Color({
                    "value": 0xFFFF6B00
                  }),
                  "fontSize": 20,
                  "fontWeight": FontWeight.w700
                }))),
                "data": "" + this.vm.hotelDoc["rating"]
              }),
              (this.__k4 || (this.__k4 = new SizedBox({
                "width": 4
              }))),
              new Text({
                "style": (this.__k5 || (this.__k5 = new TextStyle({
                  "color": new Color({
                    "value": 0xFFFF6B00
                  }),
                  "fontSize": 12,
                  "fontWeight": FontWeight.w600
                }))),
                "data": "" + this.vm.hotelDoc["ratingWord"]
              }),
              (this.__k6 || (this.__k6 = new SizedBox({
                "width": 6
              }))),
              new Text({
                "style": (this.__k7 || (this.__k7 = new TextStyle({
                  "color": new Color({
                    "value": 0xFF888888
                  }),
                  "fontSize": 11
                }))),
                "data": "" + this.vm.hotelDoc["reviews"]
              }),
              (this.__k8 || (this.__k8 = new Spacer({}))),
              new Container({
                "padding": (this.__k9 || (this.__k9 = EdgeInsets.symmetric({
                  "horizontal": 8,
                  "vertical": 3
                }))),
                "decoration": new BoxDecoration({
                  "color": (this.__k10 || (this.__k10 = new Color({
                    "value": 0xFFF3F6FF
                  }))),
                  "borderRadius": BorderRadius.circular({
                    "radius": 10
                  })
                }),
                "child": (this.__k11 || (this.__k11 = new Text({
                  "data": "地图",
                  "style": new TextStyle({
                    "fontSize": 10.5,
                    "color": new Color({
                      "value": 0xFF3355AA
                    })
                  })
                })))
              })
            ]
          }),
          (this.__k12 || (this.__k12 = new SizedBox({
            "height": 6
          }))),
          new Text({
            "style": (this.__k13 || (this.__k13 = new TextStyle({
              "color": new Color({
                "value": 0xFF555555
              }),
              "fontSize": 11.5
            }))),
            "data": "" + this.vm.hotelDoc["quote"]
          }),
          (this.__k14 || (this.__k14 = new SizedBox({
            "height": 4
          }))),
          new Row({
            "children": [
              (this.__k15 || (this.__k15 = new Icon({
                "color": new Color({
                  "value": 0xFF888888
                }),
                "icon": Icons.place_outlined,
                "size": 12
              }))),
              (this.__k16 || (this.__k16 = new SizedBox({
                "width": 2
              }))),
              new Expanded({
                "child": new Text({
                  "style": (this.__k17 || (this.__k17 = new TextStyle({
                    "color": new Color({
                      "value": 0xFF888888
                    }),
                    "fontSize": 10.5
                  }))),
                  "data": "" + this.vm.hotelDoc["distance"]
                })
              })
            ]
          })
        ]
      })
    });
  }
}

// 组件 _HotelInfo
export class _HotelInfo extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
  }
  _stat(value, label) {
    return new Row({
      "crossAxisAlignment": CrossAxisAlignment.end,
      "children": [
        new Text({
          "style": (this.__k0 || (this.__k0 = new TextStyle({
            "color": new Color({
              "value": 0xFF111111
            }),
            "fontSize": 12,
            "fontWeight": FontWeight.w700
          }))),
          "data": value
        }),
        ...((label !== "") ? [new Padding({
            "padding": (this.__k1 || (this.__k1 = EdgeInsets.only({
              "bottom": 1,
              "left": 2
            }))),
            "child": new Text({
              "style": (this.__k2 || (this.__k2 = new TextStyle({
                "color": new Color({
                  "value": 0xFF888888
                }),
                "fontSize": 10
              }))),
              "data": label
            })
          })] : [])
      ]
    });
  }
  build(context) {
    const doc = this.vm.hotelDoc;
    const amenities = doc["amenities"];
    const amenityChips = [];
    if ((__nn(amenities) != null)) {
      for (let i = 0; (i < amenities.length); (i++)) {
        const amenity = amenities[i];
        const icon = "" + amenity["icon"];
        const label = "" + amenity["label"];
        amenityChips.add(new Padding({
          "padding": (this.__k3 || (this.__k3 = EdgeInsets.only({
            "right": 6
          }))),
          "child": new Row({
            "mainAxisSize": MainAxisSize.min,
            "children": [
              new Text({
                "style": (this.__k4 || (this.__k4 = new TextStyle({
                  "fontSize": 10
                }))),
                "data": icon
              }),
              (this.__k5 || (this.__k5 = new SizedBox({
                "width": 2
              }))),
              new Text({
                "style": (this.__k6 || (this.__k6 = new TextStyle({
                  "color": new Color({
                    "value": 0xFF666666
                  }),
                  "fontSize": 10.5
                }))),
                "data": label
              })
            ]
          })
        }));
      }
    }
    return new Container({
      "color": (this.__k7 || (this.__k7 = new Color({
        "value": 0xFFFFFFFF
      }))),
      "padding": (this.__k8 || (this.__k8 = EdgeInsets.fromLTRB({
        "bottom": 10,
        "left": 12,
        "right": 12,
        "top": 12
      }))),
      "child": new Column({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          new Row({
            "children": [
              new Expanded({
                "child": new Text({
                  "style": (this.__k9 || (this.__k9 = new TextStyle({
                    "color": new Color({
                      "value": 0xFF111111
                    }),
                    "fontSize": 17,
                    "fontWeight": FontWeight.w700,
                    "height": 1.25
                  }))),
                  "data": "" + this.vm.hotelDoc["name"]
                })
              })
            ]
          }),
          (this.__k10 || (this.__k10 = new SizedBox({
            "height": 5
          }))),
          new Row({
            "children": [
              new Text({
                "style": (this.__k11 || (this.__k11 = new TextStyle({
                  "color": new Color({
                    "value": 0xFF888888
                  }),
                  "fontSize": 11
                }))),
                "data": "" + this.vm.hotelDoc["type"]
              }),
              (this.__k12 || (this.__k12 = new SizedBox({
                "width": 6
              }))),
              new Text({
                "style": (this.__k11 || (this.__k11 = new TextStyle({
                  "color": new Color({
                    "value": 0xFF888888
                  }),
                  "fontSize": 11
                }))),
                "data": "" + this.vm.hotelDoc["opened"]
              }),
              (this.__k12 || (this.__k12 = new SizedBox({
                "width": 6
              }))),
              new Text({
                "style": (this.__k13 || (this.__k13 = new TextStyle({
                  "color": new Color({
                    "value": 0xFF3355AA
                  }),
                  "fontSize": 11
                }))),
                "data": this.vm.hotelDoc["brand"] + " ›"
              })
            ]
          }),
          (this.__k14 || (this.__k14 = new SizedBox({
            "height": 8
          }))),
          new Row({
            "children": [
              this._stat("" + this.vm.hotelDoc["sales"], "" + this.vm.hotelDoc["salesLabel"]),
              (this.__k15 || (this.__k15 = new Padding({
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
              this._stat("" + this.vm.hotelDoc["latest"], "" + this.vm.hotelDoc["latestLabel"]),
              (this.__k16 || (this.__k16 = new Spacer({}))),
              (this.__k17 || (this.__k17 = new Text({
                "data": "亮点设施 ›",
                "style": new TextStyle({
                  "fontSize": 11,
                  "color": new Color({
                    "value": 0xFF3355AA
                  })
                })
              })))
            ]
          }),
          (this.__k18 || (this.__k18 = new SizedBox({
            "height": 6
          }))),
          new Wrap({
            "children": amenityChips
          })
        ]
      })
    });
  }
}

// 组件 _Gallery
export class _Gallery extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
  }
  _tab(i, item) {
    const on = (i === this.vm.galleryTab);
    return new InkWell({
      "onTap": () => { return this.vm.pickGallery(i); },
      "child": new Padding({
        "padding": (this.__k0 || (this.__k0 = EdgeInsets.only({
          "right": 14
        }))),
        "child": new Column({
          "mainAxisSize": MainAxisSize.min,
          "children": [
            new Text({
              "style": new TextStyle({
                "fontSize": on ? 12.5 : 11.5,
                "color": (this.__k1 || (this.__k1 = new Color({
                  "value": 0xFFFFFFFF
                }))),
                "fontWeight": on ? FontWeight.w700 : FontWeight.w400
              }),
              "data": "" + item["tab"]
            }),
            (this.__k2 || (this.__k2 = new SizedBox({
              "height": 2
            }))),
            new Container({
              "width": on ? 16 : 0,
              "height": 2,
              "color": (this.__k1 || (this.__k1 = new Color({
                "value": 0xFFFFFFFF
              })))
            })
          ]
        })
      })
    });
  }
  build(context) {
    const gallery = this.vm.gallery;
    const current = ((__nn(gallery) == null) ? null : gallery[this.vm.galleryTab]);
    const image = ((__nn(current) == null) ? "assets/cabin.jpg" : "" + current["image"]);
    const tabs = [];
    if ((__nn(gallery) != null)) {
      for (let i = 0; (i < gallery.length); (i++)) {
        tabs.add(this._tab(i, gallery[i]));
      }
    }
    return new SizedBox({
      "height": 250,
      "child": new Stack({
        "children": [
          Positioned.fill({
            "child": Image.asset({
              "fit": BoxFit.cover,
              "name": image
            })
          }),
          Positioned.fill({
            "child": new DecoratedBox({
              "decoration": new BoxDecoration({
                "gradient": new LinearGradient({
                  "begin": Alignment.topCenter,
                  "end": Alignment.bottomCenter,
                  "colors": [
                    new Color({
                      "value": 0x66000000
                    }),
                    new Color({
                      "value": 0x00000000
                    }),
                    new Color({
                      "value": 0x88000000
                    })
                  ]
                })
              })
            })
          }),
          new Positioned({
            "left": 4,
            "right": 8,
            "top": 0,
            "child": new SafeArea({
              "bottom": false,
              "child": new Row({
                "children": [
                  new IconButton({
                    "onPressed": () => AppNavigator.back(),
                    "icon": (this.__k3 || (this.__k3 = new Icon({
                      "color": new Color({
                        "value": 0xFFFFFFFF
                      }),
                      "icon": Icons.chevron_left_rounded,
                      "size": 28
                    })))
                  }),
                  (this.__k4 || (this.__k4 = new Spacer({}))),
                  (this.__k5 || (this.__k5 = new Padding({
                    "child": new Icon({
                      "size": 21,
                      "color": new Color({
                        "value": 0xFFFFFFFF
                      }),
                      "icon": Icons.favorite_border_rounded
                    }),
                    "padding": EdgeInsets.only({
                      "right": 6
                    })
                  }))),
                  (this.__k6 || (this.__k6 = new Padding({
                    "child": new Icon({
                      "size": 20,
                      "color": new Color({
                        "value": 0xFFFFFFFF
                      }),
                      "icon": Icons.ios_share_rounded
                    }),
                    "padding": EdgeInsets.only({
                      "right": 6
                    })
                  }))),
                  (this.__k7 || (this.__k7 = new Icon({
                    "color": new Color({
                      "value": 0xFFFFFFFF
                    }),
                    "icon": Icons.more_horiz_rounded,
                    "size": 22
                  })))
                ]
              })
            })
          }),
          new Positioned({
            "left": 8,
            "top": 44,
            "child": new Container({
              "padding": (this.__k8 || (this.__k8 = EdgeInsets.fromLTRB({
                "bottom": 2,
                "left": 2,
                "right": 8,
                "top": 2
              }))),
              "decoration": new BoxDecoration({
                "color": (this.__k9 || (this.__k9 = new Color({
                  "value": 0x99000000
                }))),
                "borderRadius": BorderRadius.circular({
                  "radius": 14
                })
              }),
              "child": new Row({
                "children": [
                  new Container({
                    "width": 22,
                    "height": 22,
                    "decoration": (this.__k10 || (this.__k10 = new BoxDecoration({
                      "color": new Color({
                        "value": 0xFFFFD400
                      }),
                      "shape": BoxShape.circle
                    }))),
                    "alignment": Alignment.center,
                    "child": (this.__k11 || (this.__k11 = new Text({
                      "data": "🏨",
                      "style": new TextStyle({
                        "fontSize": 11
                      })
                    })))
                  }),
                  (this.__k12 || (this.__k12 = new SizedBox({
                    "width": 4
                  }))),
                  (this.__k13 || (this.__k13 = new Text({
                    "data": "直播中",
                    "style": new TextStyle({
                      "fontSize": 10,
                      "color": new Color({
                        "value": 0xFFFFFFFF
                      })
                    })
                  })))
                ]
              })
            })
          }),
          new Positioned({
            "left": 12,
            "bottom": 10,
            "child": new Row({
              "children": tabs
            })
          })
        ]
      })
    });
  }
}

