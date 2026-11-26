// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/pages/home_page.dart 自动生成
// 重新生成：dart run build_runner build

import { MpApi } from '../base/api_client.js';
import { AppNavigator } from '../base/app_navigator.js';
import { Alignment, Border, BorderRadius, BoxDecoration, BoxFit, BoxShadow, Center, Clip, ClipRRect, Color, Column, Container, CrossAxisAlignment, CustomScrollView, EdgeInsets, Expanded, Flexible, FontWeight, Icon, Icons, Image, InkWell, LinearGradient, MainAxisAlignment, MainAxisSize, Offset, Padding, PageView, Positioned, Radius, Row, SafeArea, Scaffold, SizedBox, SliverToBoxAdapter, Spacer, Stack, StatefulWidget, StatelessWidget, Text, TextOverflow, TextStyle, double } from '../flutter.js';

// 模型 _HomeCats
export class _HomeCats {
  constructor() {
  }
  // 命名构造 _HomeCats._
  static _(args) {
    const __o = new _HomeCats(args);
    return __o;
  }
}
_HomeCats.gradients = [[0xFFFFF3B0, 0xFFFFD84D], [0xFFFFF6CC, 0xFFFFE066], [0xFFE8F1FF, 0xFFBBD6FF], [0xFFFFF1D6, 0xFFFFD98A], [0xFFFFF0E6, 0xFFFFD2B3], [0xFFEAFBF1, 0xFFBDEBD1], [0xFFFFECEC, 0xFFFFC3B8], [0xFFF3E9FF, 0xFFD3BDFF], [0xFFE8F4FF, 0xFFAFD8FF], [0xFFFFEDF3, 0xFFFFC2D5], [0xFFFDE9F2, 0xFFF8BBD5], [0xFFE7F2FF, 0xFFB4D3FF], [0xFFFFF6DC, 0xFFFFE08A], [0xFFEAF8E7, 0xFFBCE7B0], [0xFFE6F7FA, 0xFFA9E2EA]];

// 组件 HomePage
export class HomePage extends StatefulWidget {
  constructor(args) {
    super(args);
    this._address = null;
    this._cats = null;
    this._floors = null;
    this._feed = null;
    this._failed = false;
    this._addressIndex = 0;
    this._filter = 0;
  }
  initState() {
    super.initState();
    this._load();
  }
  async _load() {
    const address = await MpApi.get("assets/api/home/address.json");
    const cats = await MpApi.get("assets/api/home/cats.json");
    const floors = await MpApi.get("assets/api/home/floors.json");
    const feed = await MpApi.get("assets/api/home/feed.json");
    if ((!!this.__unmounted)) {
      return;
    }
    this.setState(() => {
      this._address = address;
      this._cats = cats;
      this._floors = floors;
      this._feed = feed;
      this._failed = ((((__nn(address) == null) || (__nn(cats) == null)) || (__nn(floors) == null)) || (__nn(feed) == null));
      this._addressIndex = 0;
      this._filter = 0;
    });
  }
  async _scan() {
    const code = await AppNavigator.scanQrCode();
    if (((__nn(code) == null) || (!!this.__unmounted))) {
      return;
    }
    await AppNavigator.toast("扫码结果：" + code);
  }
  async _openAddressSheet() {
    const picked = await AppNavigator.openAddressSheet(this._address["addresses"], this._addressIndex);
    if (((__nn(picked) == null) || (!!this.__unmounted))) {
      return;
    }
    this.setState(() => {
      this._addressIndex = picked;
    });
  }
  _sortedFeed(items) {
    const out = [];
    for (let i = 0; (i < items.length); (i++)) {
      out.add(items[i]);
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
    if (((((__nn(this._address) == null) || (__nn(this._cats) == null)) || (__nn(this._floors) == null)) || (__nn(this._feed) == null))) {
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
                "data": "数据加载失败，点此重试"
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
    const addresses = this._address["addresses"];
    const floors = this._floors["floors"];
    const feed = this._sortedFeed(this._feed["items"]);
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
      "backgroundColor": (this.__k0 || (this.__k0 = new Color({
        "value": 0xFFF5F5F5
      }))),
      "body": new CustomScrollView({
        "slivers": [
          new SliverToBoxAdapter({
            "child": new _HomeHeader({
              "addressName": "" + addresses[this._addressIndex]["name"],
              "onTapAddress": () => { return this._openAddressSheet(); },
              "onTapScan": () => { return this._scan(); },
              "cats": this._cats["items"],
              "pageSize": this._cats["pageSize"]
            })
          }),
          new SliverToBoxAdapter({
            "child": new _HomeFilters({
              "labels": this._feed["filters"],
              "active": this._filter,
              "onTap": (i) => { this.setState(() => {
                  this._filter = i;
                }); }
            })
          }),
          ...(() => { var out = []; for (let i = 0; (i < floors.length); (i++)) { out.push.apply(out, [new SliverToBoxAdapter({
                  "child": new _Floor({
                    "data": floors[i]
                  })
                })]); } return out; })(),
          new SliverToBoxAdapter({
            "child": new Padding({
              "padding": (this.__k3 || (this.__k3 = EdgeInsets.fromLTRB({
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
                  (this.__k4 || (this.__k4 = new SizedBox({
                    "width": 8
                  }))),
                  new Expanded({
                    "child": new Column({
                      "children": right
                    })
                  })
                ]
              })
            })
          }),
          (this.__k5 || (this.__k5 = new SliverToBoxAdapter({
            "child": new SizedBox({
              "height": 12
            })
          })))
        ]
      })
    });
  }
}

// 组件 _Floor
export class _Floor extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.data = (args && args.data !== undefined) ? args.data : null;
  }
  build(context) {
    const type = this.data["type"];
    if ((type === "elephant")) {
      return (this.__k0 || (this.__k0 = new Padding({
        "child": new _ElephantCard({}),
        "padding": EdgeInsets.fromLTRB({
          "left": 8,
          "top": 8,
          "right": 8,
          "bottom": 0
        })
      })));
    }
    if ((type === "live")) {
      return new Padding({
        "padding": (this.__k1 || (this.__k1 = EdgeInsets.fromLTRB({
          "bottom": 0,
          "left": 8,
          "right": 8,
          "top": 8
        }))),
        "child": new _WideFloor({
          "title": "" + this.data["title"],
          "subtitle": "" + this.data["audience"],
          "tag": "" + this.data["tag"],
          "image": this.data["image"]
        })
      });
    }
    return new Padding({
      "padding": (this.__k1 || (this.__k1 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 8,
        "right": 8,
        "top": 8
      }))),
      "child": new _WideFloor({
        "title": "" + this.data["title"],
        "subtitle": "" + this.data["subtitle"],
        "tag": "活动",
        "image": this.data["image"]
      })
    });
  }
}

// 组件 _WideFloor
export class _WideFloor extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.title = (args && args.title !== undefined) ? args.title : '';
    this.subtitle = (args && args.subtitle !== undefined) ? args.subtitle : '';
    this.tag = (args && args.tag !== undefined) ? args.tag : '';
    this.image = (args && args.image !== undefined) ? args.image : null;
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
          new ClipRRect({
            "borderRadius": BorderRadius.circular({
              "radius": 10
            }),
            "child": Image.asset({
              "width": double.infinity,
              "height": 118,
              "fit": BoxFit.cover,
              "name": this.image
            })
          }),
          new Padding({
            "padding": (this.__k1 || (this.__k1 = EdgeInsets.fromLTRB({
              "bottom": 10,
              "left": 9,
              "right": 9,
              "top": 7
            }))),
            "child": new Row({
              "children": [
                new _HomeTag({
                  "text": this.tag
                }),
                (this.__k2 || (this.__k2 = new SizedBox({
                  "width": 6
                }))),
                new Expanded({
                  "child": new Text({
                    "maxLines": 1,
                    "overflow": TextOverflow.ellipsis,
                    "style": (this.__k3 || (this.__k3 = new TextStyle({
                      "fontSize": 13,
                      "fontWeight": FontWeight.w600
                    }))),
                    "data": this.title
                  })
                }),
                new Text({
                  "style": (this.__k4 || (this.__k4 = new TextStyle({
                    "color": new Color({
                      "value": 0xFF999999
                    }),
                    "fontSize": 9.5
                  }))),
                  "data": this.subtitle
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
      "child": new Row({
        "children": [
          (this.__k2 || (this.__k2 = new Text({
            "data": "🐘",
            "style": new TextStyle({
              "fontSize": 54
            })
          }))),
          (this.__k3 || (this.__k3 = new SizedBox({
            "width": 14
          }))),
          new Expanded({
            "child": new Column({
              "crossAxisAlignment": CrossAxisAlignment.start,
              "children": [
                (this.__k4 || (this.__k4 = new Text({
                  "data": "小象超市",
                  "style": new TextStyle({
                    "fontSize": 21,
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
                  "data": "美 团 自 营 · 最快30分钟达",
                  "style": new TextStyle({
                    "fontSize": 10,
                    "letterSpacing": 1,
                    "color": new Color({
                      "value": 0xE6FFFFFF
                    })
                  })
                }))),
                (this.__k7 || (this.__k7 = new SizedBox({
                  "height": 10
                }))),
                new Container({
                  "padding": (this.__k8 || (this.__k8 = EdgeInsets.symmetric({
                    "horizontal": 10,
                    "vertical": 6
                  }))),
                  "decoration": new BoxDecoration({
                    "color": (this.__k9 || (this.__k9 = new Color({
                      "value": 0xFFFFFFFF
                    }))),
                    "borderRadius": BorderRadius.circular({
                      "radius": 8
                    })
                  }),
                  "child": (this.__k10 || (this.__k10 = new Text({
                    "data": "生鲜零食百货一站购 ›",
                    "style": new TextStyle({
                      "fontSize": 11,
                      "fontWeight": FontWeight.w700,
                      "color": new Color({
                        "value": 0xFF0B9A58
                      })
                    })
                  })))
                })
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
        "top": 8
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
                })]); } return out; })(),
          (this.__k7 || (this.__k7 = new Spacer({}))),
          new InkWell({
            "onTap": () => AppNavigator.openRouteModePanel(),
            "borderRadius": BorderRadius.circular({
              "radius": 12
            }),
            "child": new Container({
              "padding": (this.__k8 || (this.__k8 = EdgeInsets.symmetric({
                "horizontal": 8,
                "vertical": 5
              }))),
              "decoration": new BoxDecoration({
                "color": (this.__k4 || (this.__k4 = new Color({
                  "value": 0xFFFFFFFF
                }))),
                "borderRadius": BorderRadius.circular({
                  "radius": 12
                }),
                "border": Border.all({
                  "color": (this.__k9 || (this.__k9 = new Color({
                    "value": 0xFFE9E9E9
                  }))),
                  "width": 0.6
                })
              }),
              "child": (this.__k10 || (this.__k10 = new Row({
                "children": [
                  new Icon({
                    "size": 12,
                    "color": new Color({
                      "value": 0xFF666666
                    }),
                    "icon": Icons.tune_rounded
                  }),
                  new SizedBox({
                    "width": 3
                  }),
                  new Text({
                    "style": new TextStyle({
                      "fontSize": 10,
                      "color": new Color({
                        "value": 0xFF666666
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
    this.onTapScan = (args && args.onTapScan !== undefined) ? args.onTapScan : null;
    this.cats = (args && args.cats !== undefined) ? args.cats : null;
    this.pageSize = (args && args.pageSize !== undefined) ? args.pageSize : null;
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
                  })
                ]
              })
            }),
            new Padding({
              "padding": (this.__k7 || (this.__k7 = EdgeInsets.fromLTRB({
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
                      "padding": (this.__k8 || (this.__k8 = EdgeInsets.only({
                        "left": 14,
                        "right": 4
                      }))),
                      "decoration": new BoxDecoration({
                        "color": (this.__k9 || (this.__k9 = new Color({
                          "value": 0xFFFFFFFF
                        }))),
                        "borderRadius": BorderRadius.circular({
                          "radius": 20
                        })
                      }),
                      "child": new Row({
                        "children": [
                          (this.__k10 || (this.__k10 = new Expanded({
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
                            "padding": (this.__k11 || (this.__k11 = EdgeInsets.symmetric({
                              "horizontal": 15
                            }))),
                            "decoration": new BoxDecoration({
                              "color": (this.__k12 || (this.__k12 = new Color({
                                "value": 0xFFFFD400
                              }))),
                              "borderRadius": BorderRadius.circular({
                                "radius": 16
                              })
                            }),
                            "alignment": Alignment.center,
                            "child": (this.__k13 || (this.__k13 = new Text({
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
                  (this.__k14 || (this.__k14 = new SizedBox({
                    "width": 10
                  }))),
                  new InkWell({
                    "onTap": this.onTapScan,
                    "borderRadius": BorderRadius.circular({
                      "radius": 8
                    }),
                    "child": (this.__k15 || (this.__k15 = new Padding({
                      "child": new Icon({
                        "size": 24,
                        "color": new Color({
                          "value": 0xFF222222
                        }),
                        "icon": Icons.qr_code_scanner_rounded
                      }),
                      "padding": EdgeInsets.all({
                        "value": 2
                      })
                    })))
                  })
                ]
              })
            }),
            new _CatsPager({
              "items": this.cats,
              "pageSize": this.pageSize
            })
          ]
        })
      })
    });
  }
}

// 组件 _CatsPager
export class _CatsPager extends StatefulWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
    this._page = 0;
  }
  __applyProps(args) {
    this.items = (args && args.items !== undefined) ? args.items : null;
    this.pageSize = (args && args.pageSize !== undefined) ? args.pageSize : null;
  }
  _pageCount() {
    const size = this.pageSize;
    const total = this.items.length;
    if ((size <= 0)) {
      return 1;
    }
    return Math.trunc((((total + size) - 1)) / size);
  }
  build(context) {
    const size = this.pageSize;
    const pages = this._pageCount();
    return new Container({
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.only({
        "bottom": 4
      }))),
      "child": new Column({
        "children": [
          new SizedBox({
            "height": 276,
            "child": new PageView({
              "onPageChanged": (i) => { this.setState(() => {
                  this._page = i;
                }); },
              "children": [
                ...(() => { var out = []; for (let p = 0; (p < pages); (p++)) { out.push.apply(out, [new _CatPage({
                        "items": this.items,
                        "start": (p * this.pageSize),
                        "count": this.pageSize
                      })]); } return out; })()
              ]
            })
          }),
          new Row({
            "mainAxisAlignment": MainAxisAlignment.center,
            "children": [
              ...(() => { var out = []; for (let p = 0; (p < pages); (p++)) { out.push.apply(out, [new Container({
                      "width": 12,
                      "height": 3,
                      "margin": (this.__k1 || (this.__k1 = EdgeInsets.symmetric({
                        "horizontal": 2
                      }))),
                      "decoration": new BoxDecoration({
                        "color": (__nn(this._page) === __nn(p)) ? (this.__k2 || (this.__k2 = new Color({
                          "value": 0xFF8A7A2E
                        }))) : (this.__k3 || (this.__k3 = new Color({
                          "value": 0xFFE3D8A8
                        }))),
                        "borderRadius": BorderRadius.circular({
                          "radius": 2
                        })
                      })
                    })]); } return out; })()
            ]
          })
        ]
      })
    });
  }
}

// 组件 _CatPage
export class _CatPage extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.items = (args && args.items !== undefined) ? args.items : null;
    this.start = (args && args.start !== undefined) ? args.start : 0;
    this.count = (args && args.count !== undefined) ? args.count : 0;
  }
  build(context) {
    return new Padding({
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 6,
        "right": 6,
        "top": 6
      }))),
      "child": new Column({
        "children": [
          ...(() => { var out = []; for (let r = 0; (r < 3); (r++)) { out.push.apply(out, [new Padding({
                  "padding": EdgeInsets.only({
                    "bottom": (r === 2) ? 0 : 14
                  }),
                  "child": new Row({
                    "children": [
                      ...(() => { var out = []; for (let c = 0; (c < 5); (c++)) { out.push.apply(out, [new Expanded({
                              "child": this._catCell(((r * 5) + c))
                            })]); } return out; })()
                    ]
                  })
                })]); } return out; })()
        ]
      })
    });
  }
  _catCell(offset) {
    const index = (this.start + offset);
    if ((index >= this.items.length)) {
      return (this.__k1 || (this.__k1 = new SizedBox({})));
    }
    return new _HomeCat({
      "data": this.items[index],
      "index": __mod(offset, 15)
    });
  }
}

// 组件 _HomeCat
export class _HomeCat extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.data = (args && args.data !== undefined) ? args.data : null;
    this.index = (args && args.index !== undefined) ? args.index : 0;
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
                  "width": 48,
                  "height": 48,
                  "decoration": new BoxDecoration({
                    "gradient": new LinearGradient({
                      "begin": Alignment.topLeft,
                      "end": Alignment.bottomRight,
                      "colors": [
                        new Color({
                          "value": _HomeCats.gradients[this.index][0]
                        }),
                        new Color({
                          "value": _HomeCats.gradients[this.index][1]
                        })
                      ]
                    }),
                    "borderRadius": BorderRadius.circular({
                      "radius": 15
                    }),
                    "boxShadow": [
                      new BoxShadow({
                        "color": new Color({
                          "value": 0x1A966E00
                        }),
                        "blurRadius": 9,
                        "offset": new Offset({
                          "dx": 0,
                          "dy": 3
                        })
                      })
                    ]
                  }),
                  "alignment": Alignment.center,
                  "child": new Text({
                    "style": (this.__k1 || (this.__k1 = new TextStyle({
                      "fontSize": 27
                    }))),
                    "data": "" + this.data["emoji"]
                  })
                }),
                ...((badge !== "") ? [new Positioned({
                    "top": (-7),
                    "right": 2,
                    "child": new Container({
                      "padding": (this.__k2 || (this.__k2 = EdgeInsets.symmetric({
                        "horizontal": 4,
                        "vertical": 1
                      }))),
                      "decoration": (this.__k3 || (this.__k3 = new BoxDecoration({
                        "borderRadius": BorderRadius.only({
                          "topLeft": Radius.circular({
                            "radius": 6
                          }),
                          "topRight": Radius.circular({
                            "radius": 6
                          }),
                          "bottomRight": Radius.circular({
                            "radius": 6
                          })
                        }),
                        "color": new Color({
                          "value": 0xFFFF4B2B
                        })
                      }))),
                      "child": new Text({
                        "style": (this.__k4 || (this.__k4 = new TextStyle({
                          "color": new Color({
                            "value": 0xFFFFFFFF
                          }),
                          "fontSize": 8.5
                        }))),
                        "data": badge
                      })
                    })
                  })] : [])
              ]
            }),
            (this.__k5 || (this.__k5 = new SizedBox({
              "height": 6
            }))),
            new Text({
              "maxLines": 1,
              "overflow": TextOverflow.ellipsis,
              "style": (this.__k6 || (this.__k6 = new TextStyle({
                "color": new Color({
                  "value": 0xFF2A2A2A
                }),
                "fontSize": 11.5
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
      "margin": (this.__k0 || (this.__k0 = EdgeInsets.only({
        "bottom": 8
      }))),
      "decoration": new BoxDecoration({
        "color": (this.__k1 || (this.__k1 = new Color({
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
            "padding": (this.__k2 || (this.__k2 = EdgeInsets.fromLTRB({
              "bottom": 10,
              "left": 9,
              "right": 9,
              "top": 8
            }))),
            "child": new Column({
              "crossAxisAlignment": CrossAxisAlignment.start,
              "children": [
                new Text({
                  "style": (this.__k3 || (this.__k3 = new TextStyle({
                    "color": new Color({
                      "value": 0xFF0B9A58
                    }),
                    "fontSize": 13.5,
                    "fontWeight": FontWeight.w600,
                    "height": 1.35
                  }))),
                  "data": "" + this.data["title"]
                }),
                (this.__k4 || (this.__k4 = new SizedBox({
                  "height": 5
                }))),
                new Text({
                  "style": (this.__k5 || (this.__k5 = new TextStyle({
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
      "margin": (this.__k0 || (this.__k0 = EdgeInsets.only({
        "bottom": 8
      }))),
      "decoration": new BoxDecoration({
        "color": (this.__k1 || (this.__k1 = new Color({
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
            "padding": (this.__k2 || (this.__k2 = EdgeInsets.fromLTRB({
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
                    (this.__k3 || (this.__k3 = new SizedBox({
                      "width": 4
                    }))),
                    new Text({
                      "style": (this.__k4 || (this.__k4 = new TextStyle({
                        "color": new Color({
                          "value": 0xFF888888
                        }),
                        "fontSize": 10
                      }))),
                      "data": "" + this.data["distance"]
                    })
                  ]
                }),
                (this.__k5 || (this.__k5 = new SizedBox({
                  "height": 4
                }))),
                new Text({
                  "maxLines": 2,
                  "overflow": TextOverflow.ellipsis,
                  "style": (this.__k6 || (this.__k6 = new TextStyle({
                    "fontSize": 13.5,
                    "fontWeight": FontWeight.w600,
                    "height": 1.3
                  }))),
                  "data": "" + this.data["title"]
                }),
                (this.__k7 || (this.__k7 = new SizedBox({
                  "height": 3
                }))),
                new Text({
                  "maxLines": 1,
                  "overflow": TextOverflow.ellipsis,
                  "style": (this.__k8 || (this.__k8 = new TextStyle({
                    "color": new Color({
                      "value": 0xFF999999
                    }),
                    "fontSize": 10
                  }))),
                  "data": "" + this.data["desc"]
                }),
                (this.__k9 || (this.__k9 = new SizedBox({
                  "height": 5
                }))),
                new Row({
                  "crossAxisAlignment": CrossAxisAlignment.end,
                  "children": [
                    (this.__k10 || (this.__k10 = new Text({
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
                      "style": (this.__k11 || (this.__k11 = new TextStyle({
                        "color": new Color({
                          "value": 0xFFFF3B2F
                        }),
                        "fontSize": 18,
                        "fontWeight": FontWeight.w700
                      }))),
                      "data": "" + this.data["price"]
                    }),
                    (this.__k3 || (this.__k3 = new SizedBox({
                      "width": 4
                    }))),
                    new Flexible({
                      "child": new Text({
                        "maxLines": 1,
                        "overflow": TextOverflow.ellipsis,
                        "style": (this.__k12 || (this.__k12 = new TextStyle({
                          "color": new Color({
                            "value": 0xFFFF8A00
                          }),
                          "fontSize": 10
                        }))),
                        "data": "" + this.data["cut"]
                      })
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
      "margin": (this.__k0 || (this.__k0 = EdgeInsets.only({
        "bottom": 8
      }))),
      "decoration": new BoxDecoration({
        "color": (this.__k1 || (this.__k1 = new Color({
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
            "padding": (this.__k2 || (this.__k2 = EdgeInsets.fromLTRB({
              "bottom": 4,
              "left": 9,
              "right": 9,
              "top": 9
            }))),
            "child": new Row({
              "children": [
                (this.__k3 || (this.__k3 = new Text({
                  "data": "美团直播",
                  "style": new TextStyle({
                    "fontSize": 13,
                    "fontWeight": FontWeight.w700
                  })
                }))),
                (this.__k4 || (this.__k4 = new SizedBox({
                  "width": 4
                }))),
                new Container({
                  "padding": (this.__k5 || (this.__k5 = EdgeInsets.symmetric({
                    "horizontal": 4,
                    "vertical": 1
                  }))),
                  "decoration": new BoxDecoration({
                    "color": (this.__k6 || (this.__k6 = new Color({
                      "value": 0xFFFF2D55
                    }))),
                    "borderRadius": BorderRadius.circular({
                      "radius": 4
                    })
                  }),
                  "child": (this.__k7 || (this.__k7 = new Text({
                    "data": "LIVE",
                    "style": new TextStyle({
                      "fontSize": 8,
                      "color": new Color({
                        "value": 0xFFFFFFFF
                      })
                    })
                  })))
                }),
                (this.__k8 || (this.__k8 = new Spacer({}))),
                new Text({
                  "style": (this.__k9 || (this.__k9 = new TextStyle({
                    "color": new Color({
                      "value": 0xFF999999
                    }),
                    "fontSize": 9.5
                  }))),
                  "data": "" + this.data["audience"]
                })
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

