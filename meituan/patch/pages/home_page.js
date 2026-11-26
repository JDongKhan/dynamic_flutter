// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/pages/home_page.dart 自动生成
// 重新生成：dart run build_runner build

import { MpApi } from '../base/api_client.js';
import { AppNavigator } from '../base/app_navigator.js';
import { Alignment, Border, BorderRadius, BoxDecoration, BoxFit, Center, Clip, ClipRRect, Color, Column, Container, CrossAxisAlignment, EdgeInsets, Expanded, FontWeight, Icon, Icons, Image, InkWell, LinearGradient, ListView, MainAxisAlignment, MainAxisSize, Padding, Positioned, Radius, Row, SafeArea, Scaffold, SizedBox, Spacer, Stack, StatefulWidget, StatelessWidget, Text, TextOverflow, TextStyle, double } from '../flutter.js';

// 组件 HomePage
export class HomePage extends StatefulWidget {
  constructor(args) {
    super(args);
    this._data = null;
    this._failed = false;
    this._address = 0;
    this._filter = 0;
  }
  initState() {
    super.initState();
    this._load();
  }
  async _load() {
    const data = await MpApi.get("/api/home");
    if ((!!this.__unmounted)) {
      return;
    }
    this.setState(() => {
      this._data = data;
      this._failed = (__nn(data) == null);
      this._address = 0;
      this._filter = 0;
    });
  }
  async _pickAddress() {
    const addresses = this._data["addresses"];
    const labels = [];
    for (let i = 0; (i < addresses.length); (i++)) {
      labels.add(addresses[i]["name"] + " · " + addresses[i]["detail"]);
    }
    const picked = await AppNavigator.showOptionSheet("选择收货地址", labels);
    if (((__nn(picked) == null) || (!!this.__unmounted))) {
      return;
    }
    this.setState(() => {
      this._address = picked;
    });
  }
  _sortedFeed(feed) {
    const out = [];
    for (let i = 0; (i < feed.length); (i++)) {
      out.add(feed[i]);
    }
    if ((this._filter === 1)) {
      for (let i = 0; (i < out.length); (i++)) {
        for (let j = (i + 1); (j < out.length); (j++)) {
          if ((out[j]["distanceKm"] < out[i]["distanceKm"])) {
            const tmp = out[i];
            out[i] = out[j];
            out[j] = tmp;
          }
        }
      }
    } else {
      if ((this._filter === 2)) {
        for (let i = 0; (i < out.length); (i++)) {
          for (let j = (i + 1); (j < out.length); (j++)) {
            if ((out[j]["sales"] > out[i]["sales"])) {
              const tmp = out[i];
              out[i] = out[j];
              out[j] = tmp;
            }
          }
        }
      }
    }
    return out;
  }
  _feedCard(item) {
    const type = item["type"];
    if ((type === "elephant")) {
      return (this.__k0 || (this.__k0 = new _ElephantCard({})));
    }
    if ((type === "live")) {
      return new _LiveCard({
        "data": item
      });
    }
    if ((type === "food")) {
      return new _FoodCard({
        "data": item
      });
    }
    return new _CutCard({
      "data": item
    });
  }
  build(context) {
    if ((__nn(this._data) == null)) {
      return new Scaffold({
        "backgroundColor": (this.__k1 || (this.__k1 = new Color({
          "value": 0xFFF5F5F5
        }))),
        "body": new Center({
          "child": this._failed ? new InkWell({
            "onTap": () => this._load(),
            "child": (this.__k2 || (this.__k2 = new Padding({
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
          }) : (this.__k3 || (this.__k3 = new Text({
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
    const addresses = this._data["addresses"];
    const feed = this._sortedFeed(this._data["feed"]);
    const left = [];
    const right = [];
    for (let i = 0; (i < feed.length); (i++)) {
      const card = this._feedCard(feed[i]);
      if ((__mod(i, 2) === 0)) {
        left.add(card);
      } else {
        right.add(card);
      }
    }
    return new Scaffold({
      "backgroundColor": (this.__k1 || (this.__k1 = new Color({
        "value": 0xFFF5F5F5
      }))),
      "body": new Column({
        "children": [
          new _HomeHeader({
            "addressName": "" + addresses[this._address]["name"],
            "onTapAddress": () => this._pickAddress(),
            "cats": this._data["cats"]
          }),
          new Expanded({
            "child": new ListView({
              "padding": (this.__k4 || (this.__k4 = EdgeInsets.only({
                "bottom": 10
              }))),
              "children": [
                new _HomeFilters({
                  "labels": this._data["filters"],
                  "active": this._filter,
                  "onTap": (i) => { this.setState(() => {
                      this._filter = i;
                    }); }
                }),
                new Padding({
                  "padding": (this.__k5 || (this.__k5 = EdgeInsets.fromLTRB({
                    "bottom": 0,
                    "left": 8,
                    "right": 8,
                    "top": 4
                  }))),
                  "child": new Row({
                    "crossAxisAlignment": CrossAxisAlignment.start,
                    "children": [
                      new Expanded({
                        "child": new Column({
                          "children": left
                        })
                      }),
                      (this.__k6 || (this.__k6 = new SizedBox({
                        "width": 8
                      }))),
                      new Expanded({
                        "child": new Column({
                          "children": right
                        })
                      })
                    ]
                  })
                }),
                (this.__k7 || (this.__k7 = new SizedBox({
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

// 组件 _HomeFilters
export class _HomeFilters extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.labels = (args && args.labels !== undefined) ? args.labels : null;
    this.active = (args && args.active !== undefined) ? args.active : 0;
    this.onTap = (args && args.onTap !== undefined) ? args.onTap : null;
  }
  build(context) {
    return new Padding({
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
        "bottom": 2,
        "left": 8,
        "right": 8,
        "top": 4
      }))),
      "child": new Row({
        "children": [
          ...(() => { var out = []; for (let i = 0; (i < this.labels.length); (i++)) { out.push.apply(out, [new Padding({
                  "padding": (this.__k1 || (this.__k1 = EdgeInsets.only({
                    "right": 8
                  }))),
                  "child": new InkWell({
                    "onTap": () => this.onTap(i),
                    "borderRadius": BorderRadius.circular({
                      "radius": 14
                    }),
                    "child": new Container({
                      "padding": (this.__k2 || (this.__k2 = EdgeInsets.symmetric({
                        "horizontal": 12,
                        "vertical": 6
                      }))),
                      "decoration": new BoxDecoration({
                        "color": (__nn(i) === __nn(this.active)) ? (this.__k3 || (this.__k3 = new Color({
                          "value": 0xFFFFD400
                        }))) : (this.__k4 || (this.__k4 = new Color({
                          "value": 0xFFFFFFFF
                        }))),
                        "borderRadius": BorderRadius.circular({
                          "radius": 14
                        })
                      }),
                      "child": new Text({
                        "style": new TextStyle({
                          "fontSize": 12,
                          "fontWeight": (__nn(i) === __nn(this.active)) ? FontWeight.w700 : FontWeight.w400,
                          "color": (__nn(i) === __nn(this.active)) ? (this.__k5 || (this.__k5 = new Color({
                            "value": 0xFF3D2F00
                          }))) : (this.__k6 || (this.__k6 = new Color({
                            "value": 0xFF666666
                          })))
                        }),
                        "data": "" + this.labels[i]
                      })
                    })
                  })
                })]); } return out; })()
        ]
      })
    });
  }
}

// 组件 _HomeHeader
export class _HomeHeader extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.addressName = (args && args.addressName !== undefined) ? args.addressName : '';
    this.onTapAddress = (args && args.onTapAddress !== undefined) ? args.onTapAddress : null;
    this.cats = (args && args.cats !== undefined) ? args.cats : null;
  }
  build(context) {
    return new Container({
      "decoration": (this.__k0 || (this.__k0 = new BoxDecoration({
        "gradient": new LinearGradient({
          "begin": Alignment.topCenter,
          "end": Alignment.bottomCenter,
          "colors": [
            new Color({
              "value": 0xFFFFE45C
            }),
            new Color({
              "value": 0xFFFFDD45
            }),
            new Color({
              "value": 0xFFFFF7D9
            }),
            new Color({
              "value": 0xFFF5F5F5
            })
          ],
          "stops": [
            0.0,
            0.58,
            0.88,
            1.0
          ]
        })
      }))),
      "child": new SafeArea({
        "bottom": false,
        "child": new Column({
          "children": [
            new Padding({
              "padding": (this.__k1 || (this.__k1 = EdgeInsets.fromLTRB({
                "bottom": 10,
                "left": 16,
                "right": 12,
                "top": 8
              }))),
              "child": new Row({
                "children": [
                  new InkWell({
                    "onTap": this.onTapAddress,
                    "borderRadius": BorderRadius.circular({
                      "radius": 8
                    }),
                    "child": new Padding({
                      "padding": (this.__k2 || (this.__k2 = EdgeInsets.symmetric({
                        "vertical": 2
                      }))),
                      "child": new Row({
                        "mainAxisSize": MainAxisSize.min,
                        "children": [
                          (this.__k3 || (this.__k3 = new Icon({
                            "color": new Color({
                              "value": 0xFF333333
                            }),
                            "icon": Icons.location_on,
                            "size": 16
                          }))),
                          (this.__k4 || (this.__k4 = new SizedBox({
                            "width": 3
                          }))),
                          new Text({
                            "style": (this.__k5 || (this.__k5 = new TextStyle({
                              "fontSize": 15,
                              "fontWeight": FontWeight.w600
                            }))),
                            "data": this.addressName
                          }),
                          (this.__k6 || (this.__k6 = new Icon({
                            "color": new Color({
                              "value": 0xFF333333
                            }),
                            "icon": Icons.chevron_right,
                            "size": 18
                          })))
                        ]
                      })
                    })
                  }),
                  (this.__k7 || (this.__k7 = new Spacer({}))),
                  new InkWell({
                    "onTap": () => AppNavigator.openRouteModePanel(),
                    "borderRadius": BorderRadius.circular({
                      "radius": 14
                    }),
                    "child": new Container({
                      "padding": (this.__k8 || (this.__k8 = EdgeInsets.symmetric({
                        "horizontal": 9,
                        "vertical": 5
                      }))),
                      "decoration": new BoxDecoration({
                        "color": (this.__k9 || (this.__k9 = new Color({
                          "value": 0x66FFFFFF
                        }))),
                        "borderRadius": BorderRadius.circular({
                          "radius": 14
                        })
                      }),
                      "child": (this.__k10 || (this.__k10 = new Row({
                        "children": [
                          new Icon({
                            "size": 13,
                            "color": new Color({
                              "value": 0xFF4A3B00
                            }),
                            "icon": Icons.tune_rounded
                          }),
                          new SizedBox({
                            "width": 3
                          }),
                          new Text({
                            "style": new TextStyle({
                              "fontSize": 10.5,
                              "color": new Color({
                                "value": 0xFF4A3B00
                              })
                            }),
                            "data": "路由模式"
                          })
                        ]
                      })))
                    })
                  })
                ]
              })
            }),
            new Padding({
              "padding": (this.__k11 || (this.__k11 = EdgeInsets.fromLTRB({
                "bottom": 12,
                "left": 12,
                "right": 12,
                "top": 0
              }))),
              "child": new Row({
                "children": [
                  new Expanded({
                    "child": new Container({
                      "height": 40,
                      "padding": (this.__k12 || (this.__k12 = EdgeInsets.only({
                        "left": 14,
                        "right": 4
                      }))),
                      "decoration": new BoxDecoration({
                        "color": (this.__k13 || (this.__k13 = new Color({
                          "value": 0xFFFFFFFF
                        }))),
                        "borderRadius": BorderRadius.circular({
                          "radius": 20
                        })
                      }),
                      "child": new Row({
                        "children": [
                          (this.__k14 || (this.__k14 = new Expanded({
                            "child": new Text({
                              "style": new TextStyle({
                                "fontSize": 13.5,
                                "color": new Color({
                                  "value": 0xFF9A9A9A
                                })
                              }),
                              "data": "欢乐牧场自助餐厅"
                            })
                          }))),
                          new Container({
                            "height": 32,
                            "padding": (this.__k15 || (this.__k15 = EdgeInsets.symmetric({
                              "horizontal": 15
                            }))),
                            "decoration": new BoxDecoration({
                              "color": (this.__k16 || (this.__k16 = new Color({
                                "value": 0xFFFFD400
                              }))),
                              "borderRadius": BorderRadius.circular({
                                "radius": 16
                              })
                            }),
                            "alignment": Alignment.center,
                            "child": (this.__k17 || (this.__k17 = new Text({
                              "data": "搜索",
                              "style": new TextStyle({
                                "fontSize": 12.5,
                                "fontWeight": FontWeight.w600,
                                "color": new Color({
                                  "value": 0xFF3D2F00
                                })
                              })
                            })))
                          })
                        ]
                      })
                    })
                  }),
                  (this.__k18 || (this.__k18 = new SizedBox({
                    "width": 6
                  }))),
                  (this.__k19 || (this.__k19 = new Icon({
                    "color": new Color({
                      "value": 0xFF222222
                    }),
                    "icon": Icons.qr_code_scanner_rounded,
                    "size": 24
                  })))
                ]
              })
            }),
            new _HomeCats({
              "cats": this.cats
            }),
            (this.__k20 || (this.__k20 = new SizedBox({
              "height": 4
            }))),
            new Row({
              "mainAxisAlignment": MainAxisAlignment.center,
              "children": [
                new Container({
                  "width": 12,
                  "height": 3,
                  "decoration": new BoxDecoration({
                    "color": (this.__k21 || (this.__k21 = new Color({
                      "value": 0xFF8A7A2E
                    }))),
                    "borderRadius": BorderRadius.circular({
                      "radius": 2
                    })
                  })
                }),
                (this.__k22 || (this.__k22 = new SizedBox({
                  "width": 4
                }))),
                new Container({
                  "width": 12,
                  "height": 3,
                  "decoration": new BoxDecoration({
                    "color": (this.__k23 || (this.__k23 = new Color({
                      "value": 0xFFE3D8A8
                    }))),
                    "borderRadius": BorderRadius.circular({
                      "radius": 2
                    })
                  })
                })
              ]
            }),
            (this.__k24 || (this.__k24 = new SizedBox({
              "height": 6
            })))
          ]
        })
      })
    });
  }
}

// 组件 _HomeCats
export class _HomeCats extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.cats = (args && args.cats !== undefined) ? args.cats : null;
  }
  build(context) {
    return new Column({
      "children": [
        ...(() => { var out = []; for (let r = 0; (r < 3); (r++)) { out.push.apply(out, [new Padding({
                "padding": EdgeInsets.only({
                  "bottom": (r === 2) ? 0 : 8
                }),
                "child": new Padding({
                  "padding": (this.__k0 || (this.__k0 = EdgeInsets.symmetric({
                    "horizontal": 6
                  }))),
                  "child": new Row({
                    "children": [
                      ...(() => { var out = []; for (let c = 0; (c < 5); (c++)) { out.push.apply(out, [new Expanded({
                              "child": new _HomeCat({
                                "data": this.cats[((r * 5) + c)],
                                "bg": _HomeCats._bgs[((r * 5) + c)]
                              })
                            })]); } return out; })()
                    ]
                  })
                })
              })]); } return out; })()
      ]
    });
  }
}
_HomeCats._bgs = [0xFFFFF3B0, 0xFFFFF6CC, 0xFFE8F1FF, 0xFFFFF1D6, 0xFFFFF0E6, 0xFFEAFBF1, 0xFFFFECEC, 0xFFF3E9FF, 0xFFE8F4FF, 0xFFFFEDF3, 0xFFFDE9F2, 0xFFE7F2FF, 0xFFFFF6DC, 0xFFEAF8E7, 0xFFE6F7FA];

// 组件 _HomeCat
export class _HomeCat extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.data = (args && args.data !== undefined) ? args.data : null;
    this.bg = (args && args.bg !== undefined) ? args.bg : 0;
  }
  _open() {
    const route = this.data["route"];
    if ((route !== "")) {
      AppNavigator.openPage(route);
    }
  }
  build(context) {
    const badge = "" + (this.data["badge"] ?? "");
    return new InkWell({
      "onTap": () => this._open(),
      "child": new Padding({
        "padding": (this.__k0 || (this.__k0 = EdgeInsets.symmetric({
          "vertical": 4
        }))),
        "child": new Column({
          "children": [
            new Stack({
              "clipBehavior": Clip.none,
              "children": [
                new Container({
                  "width": 46,
                  "height": 46,
                  "decoration": new BoxDecoration({
                    "color": new Color({
                      "value": this.bg
                    }),
                    "borderRadius": BorderRadius.circular({
                      "radius": 14
                    })
                  }),
                  "alignment": Alignment.center,
                  "child": new Text({
                    "style": (this.__k1 || (this.__k1 = new TextStyle({
                      "fontSize": 25
                    }))),
                    "data": "" + this.data["emoji"]
                  })
                }),
                ...((badge !== "") ? [new Positioned({
                    "top": (-7),
                    "right": (-8),
                    "child": new Container({
                      "padding": (this.__k2 || (this.__k2 = EdgeInsets.symmetric({
                        "horizontal": 3,
                        "vertical": 1
                      }))),
                      "decoration": new BoxDecoration({
                        "color": (this.__k3 || (this.__k3 = new Color({
                          "value": 0xFFFF4B2B
                        }))),
                        "borderRadius": BorderRadius.circular({
                          "radius": 4
                        })
                      }),
                      "child": new Text({
                        "style": (this.__k4 || (this.__k4 = new TextStyle({
                          "color": new Color({
                            "value": 0xFFFFFFFF
                          }),
                          "fontSize": 8
                        }))),
                        "data": badge
                      })
                    })
                  })] : [])
              ]
            }),
            (this.__k5 || (this.__k5 = new SizedBox({
              "height": 5
            }))),
            new Text({
              "style": (this.__k6 || (this.__k6 = new TextStyle({
                "color": new Color({
                  "value": 0xFF2A2A2A
                }),
                "fontSize": 11
              }))),
              "data": "" + this.data["label"]
            })
          ]
        })
      })
    });
  }
}

// 组件 _CutCard
export class _CutCard extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.data = (args && args.data !== undefined) ? args.data : null;
  }
  build(context) {
    return new Container({
      "decoration": new BoxDecoration({
        "color": (this.__k0 || (this.__k0 = new Color({
          "value": 0xFFFFFFFF
        }))),
        "borderRadius": BorderRadius.circular({
          "radius": 12
        })
      }),
      "clipBehavior": Clip.antiAlias,
      "child": new Column({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          Image.asset({
            "width": double.infinity,
            "height": 120,
            "fit": BoxFit.cover,
            "name": this.data["image"]
          }),
          new Padding({
            "padding": (this.__k1 || (this.__k1 = EdgeInsets.fromLTRB({
              "bottom": 10,
              "left": 9,
              "right": 9,
              "top": 8
            }))),
            "child": new Column({
              "crossAxisAlignment": CrossAxisAlignment.start,
              "children": [
                new Text({
                  "style": (this.__k2 || (this.__k2 = new TextStyle({
                    "color": new Color({
                      "value": 0xFF0B9A58
                    }),
                    "fontSize": 13.5,
                    "fontWeight": FontWeight.w600,
                    "height": 1.35
                  }))),
                  "data": "" + this.data["title"]
                }),
                (this.__k3 || (this.__k3 = new SizedBox({
                  "height": 5
                }))),
                new Text({
                  "style": (this.__k4 || (this.__k4 = new TextStyle({
                    "color": new Color({
                      "value": 0xFFFF8A00
                    }),
                    "fontSize": 10
                  }))),
                  "data": "" + this.data["subtitle"]
                })
              ]
            })
          })
        ]
      })
    });
  }
}

// 组件 _FoodCard
export class _FoodCard extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.data = (args && args.data !== undefined) ? args.data : null;
  }
  build(context) {
    return new Container({
      "decoration": new BoxDecoration({
        "color": (this.__k0 || (this.__k0 = new Color({
          "value": 0xFFFFFFFF
        }))),
        "borderRadius": BorderRadius.circular({
          "radius": 12
        })
      }),
      "clipBehavior": Clip.antiAlias,
      "child": new Column({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          Image.asset({
            "width": double.infinity,
            "height": 128,
            "fit": BoxFit.cover,
            "name": this.data["image"]
          }),
          new Padding({
            "padding": (this.__k1 || (this.__k1 = EdgeInsets.fromLTRB({
              "bottom": 10,
              "left": 9,
              "right": 9,
              "top": 8
            }))),
            "child": new Column({
              "crossAxisAlignment": CrossAxisAlignment.start,
              "children": [
                new Row({
                  "children": [
                    new _HomeTag({
                      "text": "" + this.data["tag"]
                    }),
                    (this.__k2 || (this.__k2 = new SizedBox({
                      "width": 4
                    }))),
                    new Text({
                      "style": (this.__k3 || (this.__k3 = new TextStyle({
                        "color": new Color({
                          "value": 0xFF888888
                        }),
                        "fontSize": 10
                      }))),
                      "data": "" + this.data["distance"]
                    })
                  ]
                }),
                (this.__k4 || (this.__k4 = new SizedBox({
                  "height": 4
                }))),
                new Text({
                  "maxLines": 2,
                  "overflow": TextOverflow.ellipsis,
                  "style": (this.__k5 || (this.__k5 = new TextStyle({
                    "fontSize": 13.5,
                    "fontWeight": FontWeight.w600,
                    "height": 1.3
                  }))),
                  "data": "" + this.data["title"]
                }),
                (this.__k6 || (this.__k6 = new SizedBox({
                  "height": 3
                }))),
                new Text({
                  "style": (this.__k7 || (this.__k7 = new TextStyle({
                    "color": new Color({
                      "value": 0xFF999999
                    }),
                    "fontSize": 10
                  }))),
                  "data": "" + this.data["desc"]
                }),
                (this.__k8 || (this.__k8 = new SizedBox({
                  "height": 5
                }))),
                new Row({
                  "crossAxisAlignment": CrossAxisAlignment.end,
                  "children": [
                    (this.__k9 || (this.__k9 = new Text({
                      "data": "¥",
                      "style": new TextStyle({
                        "fontSize": 11,
                        "color": new Color({
                          "value": 0xFFFF3B2F
                        }),
                        "fontWeight": FontWeight.w700
                      })
                    }))),
                    new Text({
                      "style": (this.__k10 || (this.__k10 = new TextStyle({
                        "color": new Color({
                          "value": 0xFFFF3B2F
                        }),
                        "fontSize": 18,
                        "fontWeight": FontWeight.w700
                      }))),
                      "data": "" + this.data["price"]
                    }),
                    (this.__k2 || (this.__k2 = new SizedBox({
                      "width": 4
                    }))),
                    new Text({
                      "style": (this.__k11 || (this.__k11 = new TextStyle({
                        "color": new Color({
                          "value": 0xFFFF8A00
                        }),
                        "fontSize": 10
                      }))),
                      "data": "" + this.data["cut"]
                    })
                  ]
                })
              ]
            })
          })
        ]
      })
    });
  }
}

// 组件 _HomeTag
export class _HomeTag extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.text = (args && args.text !== undefined) ? args.text : '';
  }
  build(context) {
    return new Container({
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.symmetric({
        "horizontal": 5,
        "vertical": 1
      }))),
      "decoration": new BoxDecoration({
        "color": (this.__k1 || (this.__k1 = new Color({
          "value": 0xFFFFF1E6
        }))),
        "borderRadius": BorderRadius.circular({
          "radius": 4
        })
      }),
      "child": new Text({
        "style": (this.__k2 || (this.__k2 = new TextStyle({
          "color": new Color({
            "value": 0xFFFF6B00
          }),
          "fontSize": 10
        }))),
        "data": this.text
      })
    });
  }
}

// 组件 _LiveCard
export class _LiveCard extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.data = (args && args.data !== undefined) ? args.data : null;
  }
  build(context) {
    return new Container({
      "decoration": new BoxDecoration({
        "color": (this.__k0 || (this.__k0 = new Color({
          "value": 0xFFFFFFFF
        }))),
        "borderRadius": BorderRadius.circular({
          "radius": 12
        })
      }),
      "child": new Column({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          new Padding({
            "padding": (this.__k1 || (this.__k1 = EdgeInsets.fromLTRB({
              "bottom": 4,
              "left": 9,
              "right": 9,
              "top": 9
            }))),
            "child": new Row({
              "children": [
                (this.__k2 || (this.__k2 = new Text({
                  "data": "美团直播",
                  "style": new TextStyle({
                    "fontSize": 13,
                    "fontWeight": FontWeight.w700
                  })
                }))),
                (this.__k3 || (this.__k3 = new SizedBox({
                  "width": 4
                }))),
                new Container({
                  "padding": (this.__k4 || (this.__k4 = EdgeInsets.symmetric({
                    "horizontal": 4,
                    "vertical": 1
                  }))),
                  "decoration": new BoxDecoration({
                    "color": (this.__k5 || (this.__k5 = new Color({
                      "value": 0xFFFF2D55
                    }))),
                    "borderRadius": BorderRadius.circular({
                      "radius": 4
                    })
                  }),
                  "child": (this.__k6 || (this.__k6 = new Text({
                    "data": "LIVE",
                    "style": new TextStyle({
                      "fontSize": 8,
                      "color": new Color({
                        "value": 0xFFFFFFFF
                      })
                    })
                  })))
                }),
                (this.__k7 || (this.__k7 = new Spacer({}))),
                new Text({
                  "style": (this.__k8 || (this.__k8 = new TextStyle({
                    "color": new Color({
                      "value": 0xFF999999
                    }),
                    "fontSize": 9.5
                  }))),
                  "data": "" + this.data["audience"]
                }),
                (this.__k9 || (this.__k9 = new Icon({
                  "color": new Color({
                    "value": 0xFF999999
                  }),
                  "icon": Icons.chevron_right,
                  "size": 13
                })))
              ]
            })
          }),
          new ClipRRect({
            "borderRadius": BorderRadius.circular({
              "radius": 8
            }),
            "child": Image.asset({
              "width": double.infinity,
              "height": 128,
              "fit": BoxFit.cover,
              "name": this.data["image"]
            })
          }),
          new Padding({
            "padding": (this.__k10 || (this.__k10 = EdgeInsets.fromLTRB({
              "bottom": 10,
              "left": 9,
              "right": 9,
              "top": 6
            }))),
            "child": new Column({
              "crossAxisAlignment": CrossAxisAlignment.start,
              "children": [
                new _HomeTag({
                  "text": "" + this.data["tag"]
                }),
                (this.__k11 || (this.__k11 = new SizedBox({
                  "height": 4
                }))),
                new Text({
                  "maxLines": 1,
                  "overflow": TextOverflow.ellipsis,
                  "style": (this.__k12 || (this.__k12 = new TextStyle({
                    "fontSize": 13,
                    "fontWeight": FontWeight.w600
                  }))),
                  "data": "" + this.data["title"]
                })
              ]
            })
          })
        ]
      })
    });
  }
}

// 组件 _ElephantCard
export class _ElephantCard extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return new Container({
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 12,
        "right": 12,
        "top": 16
      }))),
      "decoration": new BoxDecoration({
        "gradient": (this.__k1 || (this.__k1 = new LinearGradient({
          "begin": Alignment.topCenter,
          "colors": [
            new Color({
              "value": 0xFF12C074
            }),
            new Color({
              "value": 0xFF0EA65F
            }),
            new Color({
              "value": 0xFF0A8E51
            })
          ],
          "end": Alignment.bottomCenter
        }))),
        "borderRadius": BorderRadius.circular({
          "radius": 12
        })
      }),
      "child": new Column({
        "children": [
          (this.__k2 || (this.__k2 = new Text({
            "data": "🐘",
            "style": new TextStyle({
              "fontSize": 48
            })
          }))),
          (this.__k3 || (this.__k3 = new SizedBox({
            "height": 4
          }))),
          (this.__k4 || (this.__k4 = new Text({
            "data": "小象超市",
            "style": new TextStyle({
              "fontSize": 22,
              "letterSpacing": 2,
              "fontWeight": FontWeight.w800,
              "color": new Color({
                "value": 0xFFFFFFFF
              })
            })
          }))),
          (this.__k5 || (this.__k5 = new SizedBox({
            "height": 3
          }))),
          (this.__k6 || (this.__k6 = new Text({
            "data": "美 团 自 营",
            "style": new TextStyle({
              "fontSize": 10,
              "letterSpacing": 4,
              "color": new Color({
                "value": 0xE6FFFFFF
              })
            })
          }))),
          (this.__k7 || (this.__k7 = new SizedBox({
            "height": 14
          }))),
          new Container({
            "width": double.infinity,
            "padding": (this.__k8 || (this.__k8 = EdgeInsets.symmetric({
              "vertical": 8
            }))),
            "decoration": (this.__k9 || (this.__k9 = new BoxDecoration({
              "borderRadius": BorderRadius.vertical({
                "top": Radius.circular({
                  "radius": 8
                })
              }),
              "color": new Color({
                "value": 0xFFFFFFFF
              })
            }))),
            "alignment": Alignment.center,
            "child": (this.__k10 || (this.__k10 = new Text({
              "data": "生鲜零食百货一站购",
              "style": new TextStyle({
                "fontSize": 12,
                "fontWeight": FontWeight.w700,
                "color": new Color({
                  "value": 0xFF0B9A58
                })
              })
            })))
          }),
          new Container({
            "width": double.infinity,
            "padding": (this.__k11 || (this.__k11 = EdgeInsets.fromLTRB({
              "bottom": 10,
              "left": 8,
              "right": 8,
              "top": 0
            }))),
            "decoration": (this.__k12 || (this.__k12 = new BoxDecoration({
              "borderRadius": BorderRadius.vertical({
                "bottom": Radius.circular({
                  "radius": 8
                })
              }),
              "color": new Color({
                "value": 0xFFFFFFFF
              })
            }))),
            "child": (this.__k13 || (this.__k13 = new Row({
              "children": [
                new _MiniTag({
                  "text": "小象超市"
                }),
                new SizedBox({
                  "width": 4
                }),
                new _MiniTag({
                  "text": "最快30分钟"
                })
              ],
              "mainAxisAlignment": MainAxisAlignment.center
            })))
          })
        ]
      })
    });
  }
}

// 组件 _MiniTag
export class _MiniTag extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.text = (args && args.text !== undefined) ? args.text : '';
  }
  build(context) {
    return new Container({
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.symmetric({
        "horizontal": 6,
        "vertical": 2
      }))),
      "decoration": new BoxDecoration({
        "color": (this.__k1 || (this.__k1 = new Color({
          "value": 0xFFE8F8EF
        }))),
        "borderRadius": BorderRadius.circular({
          "radius": 7
        }),
        "border": Border.all({
          "color": (this.__k2 || (this.__k2 = new Color({
            "value": 0xFFBFEAD3
          }))),
          "width": 0.5
        })
      }),
      "child": new Text({
        "style": (this.__k3 || (this.__k3 = new TextStyle({
          "color": new Color({
            "value": 0xFF0B9A58
          }),
          "fontSize": 9
        }))),
        "data": this.text
      })
    });
  }
}

