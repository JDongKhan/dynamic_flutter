// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/pages/travel_hotel_list_page.dart 自动生成
// 重新生成：dart run build_runner build

import { TravelVm } from '../viewmodels/travel_vm.js';
import { TravelStore } from '../viewmodels/travel_vm.js';
import { MpColors } from '../widgets/mp_ui.js';
import { AppNavigator } from '../base/app_navigator.js';
import { MpThumb } from '../widgets/mp_ui.js';
import { Axis, Border, BorderRadius, BoxConstraints, BoxDecoration, Center, Color, Column, Container, CrossAxisAlignment, EdgeInsets, Expanded, FontWeight, Icon, IconButton, Icons, InkWell, ListView, MainAxisAlignment, MainAxisSize, Padding, Positioned, Row, SafeArea, Scaffold, SingleChildScrollView, SizedBox, Stack, StatelessWidget, Text, TextAlign, TextDecoration, TextOverflow, TextStyle, Wrap } from '../../flutter.js';
import { ChangeNotifierProvider } from '../../packages/provider.js';

// 组件 TravelHotelListPage
export class TravelHotelListPage extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return ChangeNotifierProvider.value({
      "value": TravelStore.vm,
      "child": (this.__k0 || (this.__k0 = new _HotelListView({}))),
      "typeArguments": {"T": "TravelVm"}
    });
  }
}

// 组件 _HotelListView
export class _HotelListView extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    const vm = context.watch({ typeArguments: {"T": "TravelVm"} });
    if ((vm.hotels == null)) {
      return new Scaffold({
        "backgroundColor": MpColors.bg,
        "body": new Center({
          "child": new InkWell({
            "onTap": () => { return vm.load(); },
            "child": (this.__k0 || (this.__k0 = new Padding({
              "child": new Text({
                "style": new TextStyle({
                  "fontSize": 13,
                  "color": new Color({
                    "value": 0xFF888888
                  })
                }),
                "data": "数据加载失败，点此重试"
              }),
              "padding": EdgeInsets.all({
                "value": 16
              })
            })))
          })
        })
      });
    }
    const items = vm.hotels;
    const cards = [];
    if ((__nn(items) != null)) {
      for (let i = 0; (i < items.length); (i++)) {
        const index = i;
        cards.add(new _HotelCard({
          "vm": vm,
          "index": index
        }));
      }
    }
    cards.add((this.__k1 || (this.__k1 = new Padding({
      "child": new Text({
        "style": new TextStyle({
          "fontSize": 11,
          "color": new Color({
            "value": 0xFF999999
          })
        }),
        "textAlign": TextAlign.center,
        "data": "筛完这波酒店，换个日期还能更便宜"
      }),
      "padding": EdgeInsets.fromLTRB({
        "left": 12,
        "top": 12,
        "right": 12,
        "bottom": 0
      })
    }))));
    return new Scaffold({
      "backgroundColor": MpColors.bg,
      "body": new Column({
        "children": [
          new _HotelListHeader({
            "vm": vm
          }),
          new _HotelSortBar({
            "vm": vm
          }),
          new Expanded({
            "child": new ListView({
              "padding": (this.__k2 || (this.__k2 = EdgeInsets.only({
                "bottom": 16
              }))),
              "children": [
                new _HotelChips({
                  "vm": vm
                }),
                new Column({
                  "children": cards
                })
              ]
            })
          })
        ]
      })
    });
  }
}

// 组件 _HotelChips
export class _HotelChips extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
  }
  build(context) {
    const chips = this.vm.hotelChips;
    const rows = [];
    if ((__nn(chips) != null)) {
      for (let i = 0; (i < chips.length); (i++)) {
        const index = i;
        const chipItem = chips[i];
        const on = (index === this.vm.chipIndex);
        const hot = (index === 0);
        const bg = (on ? new Color({value: 0xFFFFE2D2}) : new Color({value: 0xFFFFFFFF}));
        const fg = ((on || hot) ? new Color({value: 0xFFE23A1E}) : new Color({value: 0xFF444444}));
        rows.add(new InkWell({
          "onTap": () => { return this.vm.pickChip(index); },
          "borderRadius": BorderRadius.circular({
            "radius": 14
          }),
          "child": new Container({
            "margin": (this.__k0 || (this.__k0 = EdgeInsets.only({
              "right": 8
            }))),
            "padding": (this.__k1 || (this.__k1 = EdgeInsets.symmetric({
              "horizontal": 11,
              "vertical": 6
            }))),
            "decoration": new BoxDecoration({
              "color": bg,
              "borderRadius": BorderRadius.circular({
                "radius": 14
              }),
              "border": Border.all({
                "color": (on || hot) ? (this.__k2 || (this.__k2 = new Color({
                  "value": 0xFFFFB79C
                }))) : (this.__k3 || (this.__k3 = new Color({
                  "value": 0xFFEAEAEA
                }))),
                "width": 0.6
              })
            }),
            "child": new Text({
              "style": new TextStyle({
                "fontSize": 11.5,
                "color": fg,
                "fontWeight": ((on || hot)) ? FontWeight.w600 : FontWeight.w400
              }),
              "data": "" + chipItem
            })
          })
        }));
      }
    }
    return new Container({
      "color": MpColors.bg,
      "child": new SingleChildScrollView({
        "scrollDirection": Axis.horizontal,
        "padding": (this.__k4 || (this.__k4 = EdgeInsets.fromLTRB({
          "bottom": 4,
          "left": 8,
          "right": 8,
          "top": 8
        }))),
        "child": new Row({
          "children": rows
        })
      })
    });
  }
}

// 组件 _HotelSortBar
export class _HotelSortBar extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
  }
  build(context) {
    const sorts = this.vm.sortLabels;
    const rows = [];
    if ((__nn(sorts) != null)) {
      for (let i = 0; (i < sorts.length); (i++)) {
        const index = i;
        const sortItem = sorts[i];
        const on = (index === this.vm.sortIndex);
        rows.add(new Expanded({
          "child": new InkWell({
            "onTap": () => { return this.vm.pickSort(index); },
            "child": new Row({
              "mainAxisAlignment": MainAxisAlignment.center,
              "children": [
                new Text({
                  "style": new TextStyle({
                    "fontSize": 12.5,
                    "color": on ? (this.__k0 || (this.__k0 = new Color({
                      "value": 0xFF111111
                    }))) : (this.__k1 || (this.__k1 = new Color({
                      "value": 0xFF666666
                    }))),
                    "fontWeight": on ? FontWeight.w700 : FontWeight.w400
                  }),
                  "data": "" + sortItem
                }),
                (this.__k2 || (this.__k2 = new Icon({
                  "icon": Icons.keyboard_arrow_down_rounded,
                  "size": 13
                })))
              ]
            })
          })
        }));
      }
    }
    return new Container({
      "color": (this.__k3 || (this.__k3 = new Color({
        "value": 0xFFFFFFFF
      }))),
      "padding": (this.__k4 || (this.__k4 = EdgeInsets.symmetric({
        "vertical": 9
      }))),
      "child": new Row({
        "children": rows
      })
    });
  }
}

// 组件 _HotelListHeader
export class _HotelListHeader extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
  }
  _iconEntry(icon, label) {
    return new Padding({
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.only({
        "left": 10
      }))),
      "child": new Column({
        "mainAxisSize": MainAxisSize.min,
        "children": [
          new Icon({
            "size": 18,
            "color": (this.__k1 || (this.__k1 = new Color({
              "value": 0xFF222222
            }))),
            "icon": icon
          }),
          (this.__k2 || (this.__k2 = new SizedBox({
            "height": 2
          }))),
          new Text({
            "style": (this.__k3 || (this.__k3 = new TextStyle({
              "color": new Color({
                "value": 0xFF444444
              }),
              "fontSize": 9.5
            }))),
            "data": label
          })
        ]
      })
    });
  }
  build(context) {
    return new Container({
      "color": (this.__k4 || (this.__k4 = new Color({
        "value": 0xFFFFF7DC
      }))),
      "child": new SafeArea({
        "bottom": false,
        "child": new Padding({
          "padding": (this.__k5 || (this.__k5 = EdgeInsets.fromLTRB({
            "bottom": 8,
            "left": 2,
            "right": 8,
            "top": 14
          }))),
          "child": new Row({
            "crossAxisAlignment": CrossAxisAlignment.center,
            "children": [
              new IconButton({
                "padding": EdgeInsets.zero,
                "constraints": (this.__k6 || (this.__k6 = new BoxConstraints({
                  "minWidth": 30
                }))),
                "onPressed": () => AppNavigator.back(),
                "icon": (this.__k7 || (this.__k7 = new Icon({
                  "icon": Icons.chevron_left_rounded,
                  "size": 26
                })))
              }),
              new Expanded({
                "child": new Container({
                  "height": 44,
                  "decoration": new BoxDecoration({
                    "color": (this.__k8 || (this.__k8 = new Color({
                      "value": 0xFFFFFFFF
                    }))),
                    "borderRadius": BorderRadius.circular({
                      "radius": 22
                    })
                  }),
                  "child": new Row({
                    "children": [
                      (this.__k9 || (this.__k9 = new SizedBox({
                        "width": 12
                      }))),
                      new Row({
                        "mainAxisSize": MainAxisSize.min,
                        "children": [
                          new Text({
                            "style": (this.__k10 || (this.__k10 = new TextStyle({
                              "color": new Color({
                                "value": 0xFF111111
                              }),
                              "fontSize": 15,
                              "fontWeight": FontWeight.w700
                            }))),
                            "data": this.vm.hotelCity
                          }),
                          (this.__k11 || (this.__k11 = new Icon({
                            "color": new Color({
                              "value": 0xFF111111
                            }),
                            "icon": Icons.keyboard_arrow_down_rounded,
                            "size": 15
                          })))
                        ]
                      }),
                      (this.__k12 || (this.__k12 = new SizedBox({
                        "width": 7
                      }))),
                      new Column({
                        "mainAxisAlignment": MainAxisAlignment.center,
                        "crossAxisAlignment": CrossAxisAlignment.start,
                        "children": [
                          new Text({
                            "style": (this.__k13 || (this.__k13 = new TextStyle({
                              "color": new Color({
                                "value": 0xFF555555
                              }),
                              "fontSize": 9.5
                            }))),
                            "data": this.vm.checkInText
                          }),
                          new Text({
                            "style": (this.__k13 || (this.__k13 = new TextStyle({
                              "color": new Color({
                                "value": 0xFF555555
                              }),
                              "fontSize": 9.5
                            }))),
                            "data": this.vm.checkOutText
                          })
                        ]
                      }),
                      new Container({
                        "width": 0.7,
                        "height": 24,
                        "margin": (this.__k14 || (this.__k14 = EdgeInsets.fromLTRB({
                          "bottom": 0,
                          "left": 8,
                          "right": 8,
                          "top": 0
                        }))),
                        "color": (this.__k15 || (this.__k15 = new Color({
                          "value": 0xFFEDEDED
                        })))
                      }),
                      (this.__k16 || (this.__k16 = new Icon({
                        "color": new Color({
                          "value": 0xFF9A9A9A
                        }),
                        "icon": Icons.search_rounded,
                        "size": 16
                      }))),
                      (this.__k17 || (this.__k17 = new SizedBox({
                        "width": 4
                      }))),
                      new Expanded({
                        "child": new Text({
                          "maxLines": 1,
                          "overflow": TextOverflow.ellipsis,
                          "style": (this.__k18 || (this.__k18 = new TextStyle({
                            "color": new Color({
                              "value": 0xFF333333
                            }),
                            "fontSize": 13
                          }))),
                          "data": this.vm.hotelKeyword
                        })
                      }),
                      (this.__k19 || (this.__k19 = new SizedBox({
                        "width": 8
                      })))
                    ]
                  })
                })
              }),
              this._iconEntry(Icons.menu_book_outlined, "攻略"),
              this._iconEntry(Icons.map_outlined, "地图")
            ]
          })
        })
      })
    });
  }
}

// 组件 _HotelCard
export class _HotelCard extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
    this.index = (args && args.index !== undefined) ? args.index : 0;
  }
  _badge(text, kind) {
    let bg = new Color({value: 0xFFFFF0B0});
    let fg = new Color({value: 0xFF7A5B00});
    if ((kind === "live")) {
      bg = new Color({value: 0xFFFF3B2F});
      fg = new Color({value: 0xFFFFFFFF});
    } else {
      if ((kind === "member")) {
        bg = new Color({value: 0xFFF0E4FF});
        fg = new Color({value: 0xFF7A3DE2});
      }
    }
    return new Container({
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.symmetric({
        "horizontal": 4,
        "vertical": 1
      }))),
      "decoration": new BoxDecoration({
        "color": bg,
        "borderRadius": BorderRadius.circular({
          "radius": 3
        })
      }),
      "child": new Row({
        "mainAxisSize": MainAxisSize.min,
        "children": [
          new Text({
            "style": new TextStyle({
              "fontSize": 9,
              "color": fg,
              "fontWeight": FontWeight.w600
            }),
            "data": text
          })
        ]
      })
    });
  }
  _tag(text) {
    return new Padding({
      "padding": (this.__k1 || (this.__k1 = EdgeInsets.only({
        "bottom": 3,
        "right": 4
      }))),
      "child": new Container({
        "padding": (this.__k2 || (this.__k2 = EdgeInsets.symmetric({
          "horizontal": 3,
          "vertical": 1
        }))),
        "decoration": new BoxDecoration({
          "color": (this.__k3 || (this.__k3 = new Color({
            "value": 0xFFF4F7FF
          }))),
          "borderRadius": BorderRadius.circular({
            "radius": 3
          })
        }),
        "child": new Text({
          "style": (this.__k4 || (this.__k4 = new TextStyle({
            "color": new Color({
              "value": 0xFF5B7CB8
            }),
            "fontSize": 9
          }))),
          "data": text
        })
      })
    });
  }
  build(context) {
    const item = this.vm.hotels[this.index];
    const tags = item["tags"];
    const tagViews = [];
    if ((__nn(tags) != null)) {
      for (let t = 0; (t < tags.length); (t++)) {
        tagViews.add(this._tag("" + tags[t]));
      }
    }
    const stat = "" + item["stat"];
    const good = ("" + item["statKind"] === "good");
    const sales = "" + item["sales"];
    const low = ((__nn(item["low"]) == null) ? "" : "" + item["low"]);
    const hasCorner = ("" + item["badgeKind"] !== "live");
    const thumbStack = [new MpThumb({
        "image": "" + item["image"],
        "width": 98,
        "height": 98,
        "radius": 6
      })];
    if (hasCorner) {
      thumbStack.add(new Positioned({
        "left": 3,
        "top": 3,
        "child": this._badge("" + item["badge"], "" + item["badgeKind"])
      }));
    }
    const thumb = new Stack({
      "children": thumbStack
    });
    const info = new Column({
      "crossAxisAlignment": CrossAxisAlignment.start,
      "children": [
        new Row({
          "crossAxisAlignment": CrossAxisAlignment.start,
          "children": [
            ...(("" + item["badgeKind"] === "live") ? [new Container({
                "margin": (this.__k5 || (this.__k5 = EdgeInsets.only({
                  "right": 4,
                  "top": 2
                }))),
                "padding": (this.__k2 || (this.__k2 = EdgeInsets.symmetric({
                  "horizontal": 3,
                  "vertical": 1
                }))),
                "decoration": new BoxDecoration({
                  "color": (this.__k6 || (this.__k6 = new Color({
                    "value": 0xFFFFF1F0
                  }))),
                  "border": Border.all({
                    "color": (this.__k7 || (this.__k7 = new Color({
                      "value": 0xFFFF3B2F
                    }))),
                    "width": 0.6
                  }),
                  "borderRadius": BorderRadius.circular({
                    "radius": 3
                  })
                }),
                "child": (this.__k8 || (this.__k8 = new Row({
                  "children": [
                    new Icon({
                      "size": 5,
                      "color": new Color({
                        "value": 0xFFFF3B2F
                      }),
                      "icon": Icons.circle
                    }),
                    new SizedBox({
                      "width": 2
                    }),
                    new Text({
                      "style": new TextStyle({
                        "fontSize": 9,
                        "color": new Color({
                          "value": 0xFFFF3B2F
                        })
                      }),
                      "data": "直播中"
                    })
                  ],
                  "mainAxisSize": MainAxisSize.min
                })))
              })] : []),
            new Expanded({
              "child": new Text({
                "maxLines": 2,
                "overflow": TextOverflow.ellipsis,
                "style": (this.__k9 || (this.__k9 = new TextStyle({
                  "color": new Color({
                    "value": 0xFF111111
                  }),
                  "fontSize": 13.5,
                  "fontWeight": FontWeight.w700,
                  "height": 1.25
                }))),
                "data": "" + item["name"]
              })
            }),
            (this.__k10 || (this.__k10 = new SizedBox({
              "width": 4
            }))),
            new Container({
              "padding": (this.__k2 || (this.__k2 = EdgeInsets.symmetric({
                "horizontal": 3,
                "vertical": 1
              }))),
              "decoration": new BoxDecoration({
                "color": (this.__k11 || (this.__k11 = new Color({
                  "value": 0xFFFFF6E0
                }))),
                "borderRadius": BorderRadius.circular({
                  "radius": 3
                })
              }),
              "child": new Text({
                "style": (this.__k12 || (this.__k12 = new TextStyle({
                  "color": new Color({
                    "value": 0xFF9C7B22
                  }),
                  "fontSize": 9.5
                }))),
                "data": "" + item["type"]
              })
            })
          ]
        }),
        (this.__k13 || (this.__k13 = new SizedBox({
          "height": 3
        }))),
        new Row({
          "children": [
            new Text({
              "style": (this.__k14 || (this.__k14 = new TextStyle({
                "color": new Color({
                  "value": 0xFFFF6B00
                }),
                "fontSize": 12.5,
                "fontWeight": FontWeight.w700
              }))),
              "data": "" + item["rating"]
            }),
            (this.__k15 || (this.__k15 = new SizedBox({
              "width": 3
            }))),
            new Text({
              "style": (this.__k16 || (this.__k16 = new TextStyle({
                "color": new Color({
                  "value": 0xFFFF6B00
                }),
                "fontSize": 11
              }))),
              "data": "" + item["ratingWord"]
            }),
            (this.__k17 || (this.__k17 = new SizedBox({
              "width": 5
            }))),
            new Expanded({
              "child": new Text({
                "maxLines": 1,
                "overflow": TextOverflow.ellipsis,
                "style": (this.__k18 || (this.__k18 = new TextStyle({
                  "color": new Color({
                    "value": 0xFF888888
                  }),
                  "fontSize": 10.5
                }))),
                "data": "" + item["quote"]
              })
            })
          ]
        }),
        (this.__k19 || (this.__k19 = new SizedBox({
          "height": 2
        }))),
        new Text({
          "maxLines": 1,
          "overflow": TextOverflow.ellipsis,
          "style": (this.__k20 || (this.__k20 = new TextStyle({
            "color": new Color({
              "value": 0xFF999999
            }),
            "fontSize": 10.5
          }))),
          "data": "" + item["where"]
        }),
        (this.__k21 || (this.__k21 = new SizedBox({
          "height": 4
        }))),
        new Wrap({
          "children": tagViews
        }),
        ...((low !== "") ? [new Padding({
            "padding": (this.__k22 || (this.__k22 = EdgeInsets.only({
              "bottom": 2
            }))),
            "child": new Text({
              "style": (this.__k23 || (this.__k23 = new TextStyle({
                "color": new Color({
                  "value": 0xFFE23A1E
                }),
                "fontSize": 10
              }))),
              "data": low
            })
          })] : []),
        new Row({
          "children": [
            new Text({
              "style": new TextStyle({
                "fontSize": 10.5,
                "color": good ? (this.__k24 || (this.__k24 = new Color({
                  "value": 0xFFFF6B00
                }))) : (this.__k25 || (this.__k25 = new Color({
                  "value": 0xFF888888
                })))
              }),
              "data": stat
            }),
            ...((sales !== "") ? [new Padding({
                "padding": (this.__k26 || (this.__k26 = EdgeInsets.only({
                  "left": 6
                }))),
                "child": new Text({
                  "style": (this.__k18 || (this.__k18 = new TextStyle({
                    "color": new Color({
                      "value": 0xFF888888
                    }),
                    "fontSize": 10.5
                  }))),
                  "data": sales
                })
              })] : [])
          ]
        })
      ]
    });
    return new Container({
      "margin": (this.__k27 || (this.__k27 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 8,
        "right": 8,
        "top": 8
      }))),
      "padding": (this.__k28 || (this.__k28 = EdgeInsets.all({
        "value": 9
      }))),
      "decoration": new BoxDecoration({
        "color": (this.__k29 || (this.__k29 = new Color({
          "value": 0xFFFFFFFF
        }))),
        "borderRadius": BorderRadius.circular({
          "radius": 8
        })
      }),
      "child": new InkWell({
        "onTap": () => { return this.vm.openHotel(this.index); },
        "child": new Row({
          "crossAxisAlignment": CrossAxisAlignment.start,
          "children": [
            thumb,
            (this.__k30 || (this.__k30 = new SizedBox({
              "width": 9
            }))),
            new Expanded({
              "child": info
            }),
            (this.__k31 || (this.__k31 = new SizedBox({
              "width": 6
            }))),
            new Column({
              "crossAxisAlignment": CrossAxisAlignment.end,
              "children": [
                new Row({
                  "mainAxisSize": MainAxisSize.min,
                  "crossAxisAlignment": CrossAxisAlignment.end,
                  "children": [
                    ...(("" + item["origin"] !== "0") ? [new Padding({
                        "padding": (this.__k32 || (this.__k32 = EdgeInsets.only({
                          "bottom": 2,
                          "right": 3
                        }))),
                        "child": new Text({
                          "style": (this.__k33 || (this.__k33 = new TextStyle({
                            "color": new Color({
                              "value": 0xFFAAAAAA
                            }),
                            "decoration": TextDecoration.lineThrough,
                            "fontSize": 10
                          }))),
                          "data": "¥" + item["origin"]
                        })
                      })] : []),
                    new Text({
                      "style": (this.__k34 || (this.__k34 = new TextStyle({
                        "color": new Color({
                          "value": 0xFFE23A1E
                        }),
                        "fontSize": 16,
                        "fontWeight": FontWeight.w700
                      }))),
                      "data": "¥" + item["price"]
                    }),
                    (this.__k35 || (this.__k35 = new Padding({
                      "child": new Text({
                        "style": new TextStyle({
                          "fontSize": 9.5,
                          "color": new Color({
                            "value": 0xFF555555
                          })
                        }),
                        "data": "起"
                      }),
                      "padding": EdgeInsets.only({
                        "left": 1,
                        "bottom": 2
                      })
                    })))
                  ]
                }),
                (this.__k21 || (this.__k21 = new SizedBox({
                  "height": 4
                }))),
                new Container({
                  "padding": (this.__k2 || (this.__k2 = EdgeInsets.symmetric({
                    "horizontal": 3,
                    "vertical": 1
                  }))),
                  "decoration": new BoxDecoration({
                    "border": Border.all({
                      "color": (this.__k36 || (this.__k36 = new Color({
                        "value": 0xFFFFC4B0
                      }))),
                      "width": 0.6
                    }),
                    "borderRadius": BorderRadius.circular({
                      "radius": 3
                    })
                  }),
                  "child": new Text({
                    "style": (this.__k37 || (this.__k37 = new TextStyle({
                      "color": new Color({
                        "value": 0xFFE23A1E
                      }),
                      "fontSize": 9
                    }))),
                    "data": item["coupon"] + "|" + item["cut"]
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

