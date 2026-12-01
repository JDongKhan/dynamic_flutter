// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/pages/travel_page.dart 自动生成
// 重新生成：dart run build_runner build

import { TravelVm } from '../viewmodels/travel_vm.js';
import { MpColors } from '../widgets/mp_ui.js';
import { AppNavigator } from '../base/app_navigator.js';
import { MpSubNav } from '../widgets/mp_ui.js';
import { MpThumb } from '../widgets/mp_ui.js';
import { Alignment, Axis, Border, BorderRadius, BoxDecoration, BoxFit, Clip, ClipRRect, Color, Colors, Column, Container, CrossAxisAlignment, CustomPaint, CustomPainter, DecoratedBox, Divider, EdgeInsets, Expanded, Flexible, FontWeight, Icon, IconButton, Icons, Image, InkWell, IntrinsicHeight, LinearGradient, ListView, MainAxisAlignment, MainAxisSize, Offset, Padding, Paint, Path, PathOperation, Positioned, RRect, Radius, Rect, Row, SafeArea, Scaffold, SingleChildScrollView, SizedBox, Spacer, Stack, StatelessWidget, Text, TextOverflow, TextSpan, TextStyle, double } from '../../flutter.js';
import { ChangeNotifierProvider } from '../../packages/provider.js';

// 模型 _TabSilhouettePainter
export class _TabSilhouettePainter extends CustomPainter {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.active = (args && args.active !== undefined) ? args.active : false;
    this.ear = (args && args.ear !== undefined) ? args.ear : 0;
  }
  paint(canvas, size) {
    if ((!this.active)) {
      return;
    }
    const w = size.width;
    const h = size.height;
    const e = this.ear;
    const body = (() => { const _t = new Path(); _t.addRRect(RRect.fromRectAndCorners({rect: Rect.fromLTWH({left: e, top: 0, width: (w - (2 * e)), height: h}), topLeft: Radius.circular({radius: 14}), topRight: Radius.circular({radius: 14})})); return _t; })();
    const leftEar = Path.combine(PathOperation.difference, (() => { const _t = new Path(); _t.addRect(Rect.fromLTWH({left: 0, top: (h - e), width: e, height: e})); return _t; })(), (() => { const _t = new Path(); _t.addOval(Rect.fromCircle({center: new Offset({dx: 0, dy: (h - e)}), radius: e})); return _t; })());
    const rightEar = Path.combine(PathOperation.difference, (() => { const _t = new Path(); _t.addRect(Rect.fromLTWH({left: (w - e), top: (h - e), width: e, height: e})); return _t; })(), (() => { const _t = new Path(); _t.addOval(Rect.fromCircle({center: new Offset({dx: w, dy: (h - e)}), radius: e})); return _t; })());
    const silhouette = Path.combine(PathOperation.union, Path.combine(PathOperation.union, body, leftEar), rightEar);
    const fill = (() => { const _t = new Paint(); _t.color = new Color({value: 0xFFFFFFFF}); _t.isAntiAlias = true; return _t; })();
    canvas.drawPath(silhouette, fill);
  }
  shouldRepaint(oldDelegate) {
    return ((oldDelegate.active !== this.active) || (oldDelegate.ear !== this.ear));
  }
}

// 组件 TravelPage
export class TravelPage extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.tab = (args && args.tab !== undefined) ? args.tab : 0;
  }
  build(context) {
    return new ChangeNotifierProvider({
      "create": (_) => { return new TravelVm({initialTab: this.tab}); },
      "child": (this.__k0 || (this.__k0 = new _TravelView({}))),
      "typeArguments": {"T": "TravelVm"}
    });
  }
}

// 组件 _TravelView
export class _TravelView extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    const vm = context.watch({ typeArguments: {"T": "TravelVm"} });
    const tab = vm.tab;
    const panelTopLeft = Radius.circular({radius: ((tab === 0) ? 0 : 18)});
    const panelTopRight = Radius.circular({radius: ((tab === 3) ? 0 : 18)});
    return new Scaffold({
      "backgroundColor": (this.__k0 || (this.__k0 = new Color({
        "value": 0xFFFFFFFF
      }))),
      "body": new Column({
        "children": [
          new _TravelHeader({
            "tab": tab,
            "onTap": (i) => { return vm.selectTab(i); }
          }),
          new Expanded({
            "child": new Stack({
              "children": [
                (this.__k1 || (this.__k1 = Positioned.fill({
                  "child": new DecoratedBox({
                    "decoration": new BoxDecoration({
                      "gradient": new LinearGradient({
                        "begin": Alignment.topLeft,
                        "end": Alignment.topRight,
                        "colors": [
                          new Color({
                            "value": 0xFF1B4B96
                          }),
                          new Color({
                            "value": 0xFF3E7CCB
                          })
                        ]
                      })
                    })
                  })
                }))),
                Positioned.fill({
                  "child": new ClipRRect({
                    "borderRadius": BorderRadius.only({
                      "topLeft": panelTopLeft,
                      "topRight": panelTopRight
                    }),
                    "child": new Container({
                      "color": (this.__k0 || (this.__k0 = new Color({
                        "value": 0xFFFFFFFF
                      }))),
                      "child": new Column({
                        "children": [
                          new Container({
                            "height": _TravelTab.earSize,
                            "color": (this.__k0 || (this.__k0 = new Color({
                              "value": 0xFFFFFFFF
                            })))
                          }),
                          new Expanded({
                            "child": new ListView({
                              "padding": (this.__k2 || (this.__k2 = EdgeInsets.only({
                                "bottom": 10
                              }))),
                              "children": [
                                (() => { switch (tab) {
                                    case 0: return new _HotelPanel({
                                      "vm": vm,
                                      "segs": vm.hotelSegs,
                                      "tiles": vm.hotelTiles,
                                      "images": vm.hotelImages
                                    });
                                    case 1: return new _FlightPanel({
                                      "vm": vm,
                                      "segs": vm.flightSegs,
                                      "modes": vm.flightModes,
                                      "prices": vm.flightPrices
                                    });
                                    case 2: return new _ScenicPanel({
                                      "deals": vm.scenicDeals,
                                      "ranks": vm.scenicRanks,
                                      "images": vm.scenicImages
                                    });
                                    default: return new _TourPanel({
                                      "tiles": vm.tourTiles,
                                      "nearby": vm.tourNearby,
                                      "routes": vm.tourRoutes,
                                      "images": vm.tourImages
                                    });
                                  } })(),
                                (this.__k3 || (this.__k3 = new SizedBox({
                                  "height": 8
                                })))
                              ]
                            })
                          })
                        ]
                      })
                    })
                  })
                })
              ]
            })
          }),
          (this.__k4 || (this.__k4 = new MpSubNav({
            "active": 0,
            "items": [
              "🏨|酒店旅行",
              "⭐|收藏浏览",
              "✦|旅行助手",
              "📋|行程订单",
              "🙂|我的"
            ],
            "targets": [
              "/travel",
              "/travel/favorites?cat=favorites",
              "/travel/assistant?cat=assistant",
              "/orders",
              "/mine"
            ]
          })))
        ]
      })
    });
  }
}

// 组件 _TravelTab
export class _TravelTab extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.icon = (args && args.icon !== undefined) ? args.icon : null;
    this.label = (args && args.label !== undefined) ? args.label : '';
    this.active = (args && args.active !== undefined) ? args.active : false;
    this.onTap = (args && args.onTap !== undefined) ? args.onTap : null;
    this.badge = (args && args.badge !== undefined) ? args.badge : null;
  }
  build(context) {
    return new Stack({
      "clipBehavior": Clip.none,
      "children": [
        new Positioned({
          "left": (-_TravelTab.earSize),
          "right": (-_TravelTab.earSize),
          "top": 0,
          "bottom": 0,
          "child": new CustomPaint({
            "painter": new _TabSilhouettePainter({
              "active": this.active,
              "ear": _TravelTab.earSize
            })
          })
        }),
        new InkWell({
          "onTap": this.onTap,
          "child": new Container({
            "height": 42,
            "padding": (this.__k0 || (this.__k0 = EdgeInsets.symmetric({
              "horizontal": 8
            }))),
            "child": new Row({
              "mainAxisSize": MainAxisSize.min,
              "children": [
                new Icon({
                  "size": 15,
                  "color": this.active ? (this.__k1 || (this.__k1 = new Color({
                    "value": 0xFF2F7BFF
                  }))) : (this.__k2 || (this.__k2 = new Color({
                    "value": 0xE6FFFFFF
                  }))),
                  "icon": this.icon
                }),
                (this.__k3 || (this.__k3 = new SizedBox({
                  "width": 3
                }))),
                new Text({
                  "style": new TextStyle({
                    "fontSize": 12,
                    "fontWeight": this.active ? FontWeight.w700 : FontWeight.w400,
                    "color": this.active ? (this.__k4 || (this.__k4 = new Color({
                      "value": 0xFF111111
                    }))) : (this.__k2 || (this.__k2 = new Color({
                      "value": 0xE6FFFFFF
                    })))
                  }),
                  "data": this.label
                })
              ]
            })
          })
        }),
        ...((__nn(this.badge) != null) ? [new Positioned({
            "left": 2,
            "top": (-9),
            "child": new Container({
              "padding": (this.__k5 || (this.__k5 = EdgeInsets.symmetric({
                "horizontal": 4,
                "vertical": 1
              }))),
              "decoration": new BoxDecoration({
                "color": (this.__k6 || (this.__k6 = new Color({
                  "value": 0xFFFF3B30
                }))),
                "borderRadius": BorderRadius.circular({
                  "radius": 4
                })
              }),
              "child": new Text({
                "style": (this.__k7 || (this.__k7 = new TextStyle({
                  "color": Colors.white,
                  "fontSize": 8,
                  "fontWeight": FontWeight.w600
                }))),
                "data": this.badge
              })
            })
          })] : [])
      ]
    });
  }
}
_TravelTab.earSize = 14;

// 组件 _TourPanel
export class _TourPanel extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.tiles = (args && args.tiles !== undefined) ? args.tiles : [];
    this.nearby = (args && args.nearby !== undefined) ? args.nearby : [];
    this.routes = (args && args.routes !== undefined) ? args.routes : [];
    this.images = (args && args.images !== undefined) ? args.images : [];
  }
  build(context) {
    return new Column({
      "children": [
        new _FormCard({
          "child": (this.__k0 || (this.__k0 = new _CitySearch({
            "city": "南京",
            "hint": "杭州",
            "prefix": "出发"
          })))
        }),
        (this.__k1 || (this.__k1 = new _Btn({
          "label": "找套餐"
        }))),
        new _MiniTileRow({
          "items": this.tiles
        }),
        new Padding({
          "padding": (this.__k2 || (this.__k2 = EdgeInsets.fromLTRB({
            "bottom": 0,
            "left": 12,
            "right": 12,
            "top": 10
          }))),
          "child": new Row({
            "crossAxisAlignment": CrossAxisAlignment.start,
            "children": [
              new Expanded({
                "child": new _ColCard({
                  "title": "周边游 🚗",
                  "child": new _MiniItemList({
                    "items": this.nearby
                  })
                })
              }),
              (this.__k3 || (this.__k3 = new SizedBox({
                "width": 8
              }))),
              new Expanded({
                "child": new _ColCard({
                  "title": "热门路线 🗺️",
                  "child": new _MiniItemList({
                    "items": this.routes
                  })
                })
              })
            ]
          })
        }),
        new _ImageCards({
          "items": this.images
        })
      ]
    });
  }
}

// 组件 _ImageCards
export class _ImageCards extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.items = (args && args.items !== undefined) ? args.items : [];
  }
  _cards() {
    const out = [];
    for (let i = 0; (i < this.items.length); (i++)) {
      if ((i > 0)) {
        out.add((this.__k0 || (this.__k0 = new SizedBox({
          "width": 8
        }))));
      }
      const cell527 = this.items[i];
      out.add(new Expanded({
        "child": new _ImageCard({
          "data": cell527
        })
      }));
    }
    return out;
  }
  build(context) {
    return new Padding({
      "padding": (this.__k1 || (this.__k1 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 12,
        "right": 12,
        "top": 10
      }))),
      "child": new Row({
        "children": this._cards()
      })
    });
  }
}

// 组件 _ImageCard
export class _ImageCard extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.data = (args && args.data !== undefined) ? args.data : new Map();
  }
  build(context) {
    const image = "" + __nn(__idx(this.data, "image"));
    const cap = "" + __nn(__idx(this.data, "cap"));
    return new ClipRRect({
      "borderRadius": BorderRadius.circular({
        "radius": 10
      }),
      "child": new Stack({
        "children": [
          Image.asset({
            "width": double.infinity,
            "height": 100,
            "fit": BoxFit.cover,
            "name": image
          }),
          new Positioned({
            "left": 0,
            "right": 0,
            "bottom": 0,
            "child": new Container({
              "padding": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
                "bottom": 6,
                "left": 8,
                "right": 8,
                "top": 14
              }))),
              "decoration": (this.__k1 || (this.__k1 = new BoxDecoration({
                "gradient": new LinearGradient({
                  "begin": Alignment.topCenter,
                  "end": Alignment.bottomCenter,
                  "colors": [
                    new Color({
                      "value": 0x00000000
                    }),
                    new Color({
                      "value": 0xB3000000
                    })
                  ]
                })
              }))),
              "child": new Text({
                "maxLines": 1,
                "overflow": TextOverflow.ellipsis,
                "style": (this.__k2 || (this.__k2 = new TextStyle({
                  "color": Colors.white,
                  "fontSize": 9.5
                }))),
                "data": cap
              })
            })
          })
        ]
      })
    });
  }
}

// 组件 _MiniItemList
export class _MiniItemList extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.items = (args && args.items !== undefined) ? args.items : [];
  }
  build(context) {
    return new Column({
      "children": [
        ...(() => { var out = []; for (let i = 0; (i < this.items.length); (i++)) { out.push.apply(out, [new _MiniItem({
                "data": this.items[i]
              })]); } return out; })()
      ]
    });
  }
}

// 组件 _MiniItem
export class _MiniItem extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.data = (args && args.data !== undefined) ? args.data : new Map();
  }
  build(context) {
    const image = "" + __nn(__idx(this.data, "image"));
    const corner = __nn(__idx(this.data, "corner"));
    const cornerText = ((__nn(corner) == null) ? null : "" + corner);
    const title = "" + __nn(__idx(this.data, "title"));
    const sub = __nn(__idx(this.data, "sub"));
    const subText = ((__nn(sub) == null) ? null : "" + sub);
    const price = __nn(__idx(this.data, "price"));
    const priceText = ((__nn(price) == null) ? null : "" + price);
    return new Padding({
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.symmetric({
        "vertical": 4
      }))),
      "child": new Row({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          new Stack({
            "children": [
              new MpThumb({
                "image": image,
                "width": 48,
                "height": 48,
                "radius": 7
              }),
              ...((__nn(cornerText) != null) ? [new Positioned({
                  "left": 0,
                  "bottom": 0,
                  "child": new Container({
                    "padding": (this.__k1 || (this.__k1 = EdgeInsets.symmetric({
                      "horizontal": 3,
                      "vertical": 1
                    }))),
                    "decoration": (this.__k2 || (this.__k2 = new BoxDecoration({
                      "borderRadius": BorderRadius.only({
                        "bottomLeft": Radius.circular({
                          "radius": 7
                        })
                      }),
                      "color": new Color({
                        "value": 0x99000000
                      })
                    }))),
                    "child": new Text({
                      "style": (this.__k3 || (this.__k3 = new TextStyle({
                        "color": Colors.white,
                        "fontSize": 7.5
                      }))),
                      "data": cornerText
                    })
                  })
                })] : [])
            ]
          }),
          (this.__k4 || (this.__k4 = new SizedBox({
            "width": 7
          }))),
          new Expanded({
            "child": new Column({
              "crossAxisAlignment": CrossAxisAlignment.start,
              "children": [
                new Text({
                  "maxLines": 2,
                  "overflow": TextOverflow.ellipsis,
                  "style": (this.__k5 || (this.__k5 = new TextStyle({
                    "fontSize": 10.5,
                    "fontWeight": FontWeight.w500,
                    "height": 1.25
                  }))),
                  "data": title
                }),
                ...((__nn(subText) != null) ? [new Padding({
                    "padding": (this.__k6 || (this.__k6 = EdgeInsets.only({
                      "top": 2
                    }))),
                    "child": new Text({
                      "style": (this.__k7 || (this.__k7 = new TextStyle({
                        "color": new Color({
                          "value": 0xFFB08200
                        }),
                        "fontSize": 8.5
                      }))),
                      "data": subText
                    })
                  })] : []),
                ...((__nn(priceText) != null) ? [Text.rich({
                    "style": (this.__k10 || (this.__k10 = new TextStyle({
                      "color": new Color({
                        "value": 0xFFFF3B2F
                      }),
                      "fontSize": 12.5,
                      "fontWeight": FontWeight.w700
                    }))),
                    "textSpan": new TextSpan({
                      "children": [
                        (this.__k8 || (this.__k8 = new TextSpan({
                          "style": new TextStyle({
                            "fontSize": 8.5
                          }),
                          "text": "¥"
                        }))),
                        new TextSpan({
                          "text": priceText
                        }),
                        (this.__k9 || (this.__k9 = new TextSpan({
                          "style": new TextStyle({
                            "fontSize": 8
                          }),
                          "text": "起"
                        })))
                      ]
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

// 组件 _ColCard
export class _ColCard extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.title = (args && args.title !== undefined) ? args.title : '';
    this.child = (args && args.child !== undefined) ? args.child : null;
  }
  build(context) {
    return new Container({
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.all({
        "value": 10
      }))),
      "decoration": new BoxDecoration({
        "color": (this.__k1 || (this.__k1 = new Color({
          "value": 0xFFFFFFFF
        }))),
        "borderRadius": BorderRadius.circular({
          "radius": 12
        }),
        "border": Border.all({
          "color": (this.__k2 || (this.__k2 = new Color({
            "value": 0xFFEFEFEF
          })))
        })
      }),
      "child": new Column({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          new Row({
            "children": [
              new Text({
                "style": (this.__k3 || (this.__k3 = new TextStyle({
                  "fontSize": 13.5,
                  "fontWeight": FontWeight.w700
                }))),
                "data": this.title
              }),
              (this.__k4 || (this.__k4 = new Spacer({}))),
              (this.__k5 || (this.__k5 = new Text({
                "data": "更多 ›",
                "style": new TextStyle({
                  "fontSize": 9,
                  "color": new Color({
                    "value": 0xFF999999
                  })
                })
              })))
            ]
          }),
          (this.__k6 || (this.__k6 = new SizedBox({
            "height": 2
          }))),
          this.child
        ]
      })
    });
  }
}

// 组件 _MiniTileRow
export class _MiniTileRow extends StatelessWidget {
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
          "width": 8
        }))));
      }
      const cell751 = this.items[i];
      out.add(new Expanded({
        "child": new _MiniTile({
          "data": cell751
        })
      }));
    }
    return out;
  }
  build(context) {
    return new Padding({
      "padding": (this.__k1 || (this.__k1 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 12,
        "right": 12,
        "top": 10
      }))),
      "child": new Row({
        "children": this._cells()
      })
    });
  }
}

// 组件 _MiniTile
export class _MiniTile extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.data = (args && args.data !== undefined) ? args.data : new Map();
  }
  build(context) {
    const icon = "" + __nn(__idx(this.data, "icon"));
    const title = "" + __nn(__idx(this.data, "title"));
    const sub = "" + __nn(__idx(this.data, "sub"));
    return new Container({
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.all({
        "value": 9
      }))),
      "decoration": new BoxDecoration({
        "color": (this.__k1 || (this.__k1 = new Color({
          "value": 0xFFFFFFFF
        }))),
        "borderRadius": BorderRadius.circular({
          "radius": 10
        }),
        "border": Border.all({
          "color": (this.__k2 || (this.__k2 = new Color({
            "value": 0xFFEFEFEF
          })))
        })
      }),
      "child": new Column({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          new Row({
            "children": [
              new Text({
                "style": (this.__k3 || (this.__k3 = new TextStyle({
                  "fontSize": 13
                }))),
                "data": icon
              }),
              (this.__k4 || (this.__k4 = new SizedBox({
                "width": 3
              }))),
              new Flexible({
                "child": new Text({
                  "maxLines": 1,
                  "overflow": TextOverflow.ellipsis,
                  "style": (this.__k5 || (this.__k5 = new TextStyle({
                    "fontSize": 12,
                    "fontWeight": FontWeight.w600
                  }))),
                  "data": title
                })
              })
            ]
          }),
          (this.__k6 || (this.__k6 = new SizedBox({
            "height": 3
          }))),
          new Text({
            "maxLines": 1,
            "overflow": TextOverflow.ellipsis,
            "style": (this.__k7 || (this.__k7 = new TextStyle({
              "color": new Color({
                "value": 0xFF999999
              }),
              "fontSize": 9
            }))),
            "data": sub
          })
        ]
      })
    });
  }
}

// 组件 _Btn
export class _Btn extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.label = (args && args.label !== undefined) ? args.label : '';
  }
  build(context) {
    return new Container({
      "margin": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 12,
        "right": 12,
        "top": 12
      }))),
      "height": 44,
      "alignment": Alignment.center,
      "decoration": new BoxDecoration({
        "color": MpColors.yellow,
        "borderRadius": BorderRadius.circular({
          "radius": 22
        })
      }),
      "child": new Text({
        "style": (this.__k1 || (this.__k1 = new TextStyle({
          "color": new Color({
            "value": 0xFF3A2D00
          }),
          "fontSize": 15,
          "fontWeight": FontWeight.w700
        }))),
        "data": this.label
      })
    });
  }
}

// 组件 _CitySearch
export class _CitySearch extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.city = (args && args.city !== undefined) ? args.city : '';
    this.hint = (args && args.hint !== undefined) ? args.hint : '';
    this.prefix = (args && args.prefix !== undefined) ? args.prefix : null;
  }
  build(context) {
    return new Row({
      "children": [
        new Text({
          "style": (this.__k0 || (this.__k0 = new TextStyle({
            "fontSize": 18,
            "fontWeight": FontWeight.w700
          }))),
          "data": this.city
        }),
        ...((__nn(this.prefix) != null) ? [new Padding({
            "padding": (this.__k1 || (this.__k1 = EdgeInsets.only({
              "left": 3
            }))),
            "child": new Text({
              "style": (this.__k2 || (this.__k2 = new TextStyle({
                "color": new Color({
                  "value": 0xFF999999
                }),
                "fontSize": 10.5
              }))),
              "data": this.prefix
            })
          })] : []),
        (this.__k3 || (this.__k3 = new Icon({
          "color": new Color({
            "value": 0xFF777777
          }),
          "icon": Icons.chevron_right,
          "size": 16
        }))),
        (this.__k4 || (this.__k4 = new SizedBox({
          "width": 12
        }))),
        (this.__k5 || (this.__k5 = new Text({
          "data": "🔍",
          "style": new TextStyle({
            "fontSize": 12
          })
        }))),
        (this.__k6 || (this.__k6 = new SizedBox({
          "width": 4
        }))),
        new Expanded({
          "child": new Text({
            "maxLines": 1,
            "overflow": TextOverflow.ellipsis,
            "style": (this.__k7 || (this.__k7 = new TextStyle({
              "color": new Color({
                "value": 0xFFB0B0B0
              }),
              "fontSize": 12.5
            }))),
            "data": this.hint
          })
        }),
        (this.__k8 || (this.__k8 = new Icon({
          "color": new Color({
            "value": 0xFF2F7BFF
          }),
          "icon": Icons.my_location,
          "size": 16
        })))
      ]
    });
  }
}

// 组件 _FormCard
export class _FormCard extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.child = (args && args.child !== undefined) ? args.child : null;
  }
  build(context) {
    return new Container({
      "margin": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 12,
        "right": 12,
        "top": 10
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
        }),
        "border": Border.all({
          "color": (this.__k3 || (this.__k3 = new Color({
            "value": 0xFFEFEFEF
          })))
        })
      }),
      "child": this.child
    });
  }
}

// 组件 _ScenicPanel
export class _ScenicPanel extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.deals = (args && args.deals !== undefined) ? args.deals : [];
    this.ranks = (args && args.ranks !== undefined) ? args.ranks : [];
    this.images = (args && args.images !== undefined) ? args.images : [];
  }
  build(context) {
    return new Column({
      "children": [
        new _FormCard({
          "child": (this.__k0 || (this.__k0 = new _CitySearch({
            "city": "南京",
            "hint": "热门景点"
          })))
        }),
        (this.__k1 || (this.__k1 = new _Btn({
          "label": "找景点"
        }))),
        new Padding({
          "padding": (this.__k2 || (this.__k2 = EdgeInsets.fromLTRB({
            "bottom": 0,
            "left": 12,
            "right": 12,
            "top": 10
          }))),
          "child": new Row({
            "crossAxisAlignment": CrossAxisAlignment.start,
            "children": [
              new Expanded({
                "child": new _ColCard({
                  "title": "天天特价 🔥",
                  "child": new _MiniItemList({
                    "items": this.deals
                  })
                })
              }),
              (this.__k3 || (this.__k3 = new SizedBox({
                "width": 8
              }))),
              new Expanded({
                "child": new _ColCard({
                  "title": "游玩榜单 🏆",
                  "child": new _MiniItemList({
                    "items": this.ranks
                  })
                })
              })
            ]
          })
        }),
        new _ImageCards({
          "items": this.images
        })
      ]
    });
  }
}

// 组件 _FlightPanel
export class _FlightPanel extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
    this.segs = (args && args.segs !== undefined) ? args.segs : [];
    this.modes = (args && args.modes !== undefined) ? args.modes : [];
    this.prices = (args && args.prices !== undefined) ? args.prices : [];
  }
  build(context) {
    return new Column({
      "children": [
        new _Seg({
          "labels": this.segs
        }),
        new _Seg({
          "labels": this.modes
        }),
        new _FormCard({
          "child": new Column({
            "children": [
              (this.__k0 || (this.__k0 = new Row({
                "children": [
                  new Text({
                    "style": new TextStyle({
                      "fontSize": 18,
                      "fontWeight": FontWeight.w700
                    }),
                    "data": "南京"
                  }),
                  new SizedBox({
                    "width": 12
                  }),
                  new Text({
                    "style": new TextStyle({
                      "fontSize": 14
                    }),
                    "data": "✈️"
                  }),
                  new SizedBox({
                    "width": 12
                  }),
                  new Text({
                    "style": new TextStyle({
                      "fontSize": 18,
                      "fontWeight": FontWeight.w700
                    }),
                    "data": "绍兴"
                  }),
                  new Spacer({}),
                  new Icon({
                    "size": 18,
                    "color": new Color({
                      "value": 0xFF2F7BFF
                    }),
                    "icon": Icons.swap_horiz
                  })
                ]
              }))),
              (this.__k1 || (this.__k1 = new SizedBox({
                "height": 8
              }))),
              (this.__k2 || (this.__k2 = new Divider({
                "color": new Color({
                  "value": 0xFFF2F2F2
                }),
                "height": 1
              }))),
              (this.__k1 || (this.__k1 = new SizedBox({
                "height": 8
              }))),
              (this.__k3 || (this.__k3 = new Row({
                "children": [
                  new Text({
                    "style": new TextStyle({
                      "fontSize": 16,
                      "fontWeight": FontWeight.w700
                    }),
                    "data": "11月25日"
                  }),
                  new SizedBox({
                    "width": 6
                  }),
                  new Text({
                    "style": new TextStyle({
                      "fontSize": 10.5,
                      "color": new Color({
                        "value": 0xFF999999
                      })
                    }),
                    "data": "今天"
                  }),
                  new Spacer({}),
                  new Icon({
                    "size": 16,
                    "color": new Color({
                      "value": 0xFF777777
                    }),
                    "icon": Icons.chevron_right
                  })
                ]
              }))),
              (this.__k1 || (this.__k1 = new SizedBox({
                "height": 8
              }))),
              new Row({
                "children": [
                  new Container({
                    "padding": (this.__k4 || (this.__k4 = EdgeInsets.symmetric({
                      "horizontal": 9,
                      "vertical": 4
                    }))),
                    "decoration": new BoxDecoration({
                      "color": (this.__k5 || (this.__k5 = new Color({
                        "value": 0xFFF4F6FF
                      }))),
                      "borderRadius": BorderRadius.circular({
                        "radius": 6
                      })
                    }),
                    "child": (this.__k6 || (this.__k6 = new Text({
                      "data": "经济舱",
                      "style": new TextStyle({
                        "fontSize": 10.5,
                        "color": new Color({
                          "value": 0xFF2F7BFF
                        })
                      })
                    })))
                  }),
                  (this.__k7 || (this.__k7 = new SizedBox({
                    "width": 8
                  }))),
                  (this.__k8 || (this.__k8 = new Text({
                    "data": "公务/头等舱",
                    "style": new TextStyle({
                      "fontSize": 10.5,
                      "color": new Color({
                        "value": 0xFF999999
                      })
                    })
                  }))),
                  (this.__k9 || (this.__k9 = new Spacer({}))),
                  (this.__k10 || (this.__k10 = new Text({
                    "data": "1成人 · 0儿童 · 0婴儿",
                    "style": new TextStyle({
                      "fontSize": 10,
                      "color": new Color({
                        "value": 0xFF999999
                      })
                    })
                  }))),
                  (this.__k11 || (this.__k11 = new Icon({
                    "color": new Color({
                      "value": 0xFF777777
                    }),
                    "icon": Icons.chevron_right,
                    "size": 16
                  })))
                ]
              })
            ]
          })
        }),
        new InkWell({
          "onTap": () => { return this.vm.openTrainList(); },
          "child": (this.__k12 || (this.__k12 = new _Btn({
            "label": "找机票"
          })))
        }),
        (this.__k13 || (this.__k13 = new Padding({
          "child": new Row({
            "mainAxisAlignment": MainAxisAlignment.center,
            "children": [
              new Text({
                "style": new TextStyle({
                  "fontSize": 10,
                  "color": new Color({
                    "value": 0xFF2F7BFF
                  })
                }),
                "data": "单单返现金  内测模式邀请你进入，出差返百元"
              }),
              new Icon({
                "size": 12,
                "color": new Color({
                  "value": 0xFF2F7BFF
                }),
                "icon": Icons.chevron_right
              })
            ]
          }),
          "padding": EdgeInsets.only({
            "top": 10
          })
        }))),
        new Padding({
          "padding": (this.__k14 || (this.__k14 = EdgeInsets.fromLTRB({
            "bottom": 0,
            "left": 12,
            "right": 12,
            "top": 10
          }))),
          "child": new IntrinsicHeight({
            "child": new Row({
              "crossAxisAlignment": CrossAxisAlignment.stretch,
              "children": [
                new Expanded({
                  "flex": 5,
                  "child": new _ColCard({
                    "title": "特价机票 ✈️",
                    "child": new Column({
                      "children": [
                        ...(() => { var out = []; for (let i = 0; (i < this.prices.length); (i++)) { out.push.apply(out, [new _PriceRow({
                                "data": this.prices[i]
                              })]); } return out; })()
                      ]
                    })
                  })
                }),
                (this.__k7 || (this.__k7 = new SizedBox({
                  "width": 8
                }))),
                (this.__k15 || (this.__k15 = new Expanded({
                  "child": new _RightsCard({}),
                  "flex": 4
                })))
              ]
            })
          })
        }),
        (this.__k16 || (this.__k16 = new _WideBanner({
          "image": "assets/lake.jpg",
          "sub": "演出门票 + 机票一站式预订",
          "title": "观演专享 领出行好礼"
        })))
      ]
    });
  }
}

// 组件 _WideBanner
export class _WideBanner extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.image = (args && args.image !== undefined) ? args.image : '';
    this.title = (args && args.title !== undefined) ? args.title : '';
    this.sub = (args && args.sub !== undefined) ? args.sub : '';
  }
  build(context) {
    return new Padding({
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 12,
        "right": 12,
        "top": 10
      }))),
      "child": new ClipRRect({
        "borderRadius": BorderRadius.circular({
          "radius": 12
        }),
        "child": new Stack({
          "children": [
            Image.asset({
              "width": double.infinity,
              "height": 96,
              "fit": BoxFit.cover,
              "name": this.image
            }),
            Positioned.fill({
              "child": new Container({
                "padding": (this.__k1 || (this.__k1 = EdgeInsets.symmetric({
                  "horizontal": 16
                }))),
                "alignment": Alignment.centerLeft,
                "color": (this.__k2 || (this.__k2 = new Color({
                  "value": 0x33000000
                }))),
                "child": new Column({
                  "mainAxisAlignment": MainAxisAlignment.center,
                  "crossAxisAlignment": CrossAxisAlignment.start,
                  "children": [
                    new Text({
                      "style": (this.__k3 || (this.__k3 = new TextStyle({
                        "color": Colors.white,
                        "fontSize": 15,
                        "fontWeight": FontWeight.w800
                      }))),
                      "data": this.title
                    }),
                    (this.__k4 || (this.__k4 = new SizedBox({
                      "height": 4
                    }))),
                    new Text({
                      "style": (this.__k5 || (this.__k5 = new TextStyle({
                        "color": new Color({
                          "value": 0xCCFFFFFF
                        }),
                        "fontSize": 10
                      }))),
                      "data": this.sub
                    })
                  ]
                })
              })
            })
          ]
        })
      })
    });
  }
}

// 组件 _RightsCard
export class _RightsCard extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return new Container({
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
        "bottom": 8,
        "left": 10,
        "right": 10,
        "top": 10
      }))),
      "decoration": new BoxDecoration({
        "color": (this.__k1 || (this.__k1 = new Color({
          "value": 0xFFFFFFFF
        }))),
        "borderRadius": BorderRadius.circular({
          "radius": 12
        }),
        "border": Border.all({
          "color": (this.__k2 || (this.__k2 = new Color({
            "value": 0xFFEFEFEF
          })))
        })
      }),
      "child": new Column({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          (this.__k3 || (this.__k3 = new Row({
            "children": [
              new Text({
                "style": new TextStyle({
                  "fontSize": 13.5,
                  "fontWeight": FontWeight.w700
                }),
                "data": "权益卡"
              }),
              new SizedBox({
                "width": 3
              }),
              new Text({
                "style": new TextStyle({
                  "fontSize": 12
                }),
                "data": "🎫"
              })
            ]
          }))),
          (this.__k4 || (this.__k4 = new SizedBox({
            "height": 7
          }))),
          new Row({
            "children": [
              new Expanded({
                "child": new Container({
                  "height": 40,
                  "alignment": Alignment.center,
                  "decoration": new BoxDecoration({
                    "color": (this.__k5 || (this.__k5 = new Color({
                      "value": 0xFFF2F5FF
                    }))),
                    "borderRadius": BorderRadius.circular({
                      "radius": 7
                    })
                  }),
                  "child": (this.__k6 || (this.__k6 = new Column({
                    "children": [
                      new Text({
                        "style": new TextStyle({
                          "fontSize": 10,
                          "color": new Color({
                            "value": 0xFF2F7BFF
                          }),
                          "fontWeight": FontWeight.w600
                        }),
                        "data": "超多航线"
                      }),
                      new Text({
                        "style": new TextStyle({
                          "fontSize": 9,
                          "color": new Color({
                            "value": 0xFF5B8DEF
                          })
                        }),
                        "data": "随时可退"
                      })
                    ],
                    "mainAxisAlignment": MainAxisAlignment.center
                  })))
                })
              }),
              (this.__k7 || (this.__k7 = new SizedBox({
                "width": 6
              }))),
              new Expanded({
                "child": new Container({
                  "height": 40,
                  "alignment": Alignment.center,
                  "decoration": new BoxDecoration({
                    "color": (this.__k8 || (this.__k8 = new Color({
                      "value": 0xFFEAF7EF
                    }))),
                    "borderRadius": BorderRadius.circular({
                      "radius": 7
                    })
                  }),
                  "child": (this.__k9 || (this.__k9 = new Column({
                    "children": [
                      new Text({
                        "style": new TextStyle({
                          "fontSize": 10,
                          "color": new Color({
                            "value": 0xFF00A45A
                          }),
                          "fontWeight": FontWeight.w600
                        }),
                        "data": "青春省飞"
                      })
                    ],
                    "mainAxisAlignment": MainAxisAlignment.center
                  })))
                })
              })
            ]
          }),
          (this.__k10 || (this.__k10 = new SizedBox({
            "height": 5
          }))),
          (this.__k11 || (this.__k11 = new Row({
            "children": [
              new Text({
                "style": new TextStyle({
                  "fontSize": 9,
                  "color": new Color({
                    "value": 0xFF999999
                  })
                }),
                "data": "权益卡次卡"
              }),
              new Spacer({}),
              new Text({
                "style": new TextStyle({
                  "fontSize": 9,
                  "color": new Color({
                    "value": 0xFF999999
                  })
                }),
                "data": "青年权益卡"
              })
            ]
          })))
        ]
      })
    });
  }
}

// 组件 _PriceRow
export class _PriceRow extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.data = (args && args.data !== undefined) ? args.data : new Map();
  }
  build(context) {
    const label = "" + __nn(__idx(this.data, "label"));
    const price = "" + __nn(__idx(this.data, "price"));
    return new Padding({
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.symmetric({
        "vertical": 5
      }))),
      "child": new Row({
        "children": [
          new Expanded({
            "child": new Text({
              "style": (this.__k1 || (this.__k1 = new TextStyle({
                "fontSize": 11
              }))),
              "data": label
            })
          }),
          Text.rich({
            "style": (this.__k4 || (this.__k4 = new TextStyle({
              "color": new Color({
                "value": 0xFFFF3B2F
              }),
              "fontSize": 12.5,
              "fontWeight": FontWeight.w700
            }))),
            "textSpan": new TextSpan({
              "children": [
                (this.__k2 || (this.__k2 = new TextSpan({
                  "text": "¥"
                }))),
                new TextSpan({
                  "text": price
                }),
                (this.__k3 || (this.__k3 = new TextSpan({
                  "style": new TextStyle({
                    "fontSize": 8.5
                  }),
                  "text": "起"
                })))
              ]
            })
          })
        ]
      })
    });
  }
}

// 组件 _Seg
export class _Seg extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.labels = (args && args.labels !== undefined) ? args.labels : [];
  }
  build(context) {
    return new Container({
      "margin": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 12,
        "right": 12,
        "top": 10
      }))),
      "padding": (this.__k1 || (this.__k1 = EdgeInsets.all({
        "value": 3
      }))),
      "decoration": new BoxDecoration({
        "color": (this.__k2 || (this.__k2 = new Color({
          "value": 0xFFF5F5F5
        }))),
        "borderRadius": BorderRadius.circular({
          "radius": 18
        })
      }),
      "child": new Row({
        "children": [
          ...(() => { var out = []; for (let i = 0; (i < this.labels.length); (i++)) { out.push.apply(out, [new Expanded({
                  "child": new Container({
                    "padding": (this.__k3 || (this.__k3 = EdgeInsets.symmetric({
                      "vertical": 7
                    }))),
                    "alignment": Alignment.center,
                    "decoration": new BoxDecoration({
                      "color": (i === 0) ? (this.__k4 || (this.__k4 = new Color({
                        "value": 0xFFFFFFFF
                      }))) : (this.__k5 || (this.__k5 = new Color({
                        "value": 0x00000000
                      }))),
                      "borderRadius": BorderRadius.circular({
                        "radius": 15
                      }),
                      "border": Border.all({
                        "color": (i === 0) ? (this.__k6 || (this.__k6 = new Color({
                          "value": 0xFFEFEFEF
                        }))) : (this.__k5 || (this.__k5 = new Color({
                          "value": 0x00000000
                        })))
                      })
                    }),
                    "child": new Text({
                      "style": new TextStyle({
                        "fontSize": 12.5,
                        "color": (i === 0) ? (this.__k7 || (this.__k7 = new Color({
                          "value": 0xFF111111
                        }))) : (this.__k8 || (this.__k8 = new Color({
                          "value": 0xFF666666
                        }))),
                        "fontWeight": (i === 0) ? FontWeight.w600 : FontWeight.w400
                      }),
                      "data": this.labels[i]
                    })
                  })
                })]); } return out; })()
        ]
      })
    });
  }
}

// 组件 _HotelPanel
export class _HotelPanel extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
    this.segs = (args && args.segs !== undefined) ? args.segs : [];
    this.tiles = (args && args.tiles !== undefined) ? args.tiles : [];
    this.images = (args && args.images !== undefined) ? args.images : [];
  }
  build(context) {
    return new Column({
      "children": [
        new _Seg({
          "labels": this.segs
        }),
        new _FormCard({
          "child": new Column({
            "children": [
              (this.__k0 || (this.__k0 = new _CitySearch({
                "city": "绍兴",
                "hint": "位置/品牌/酒店"
              }))),
              (this.__k1 || (this.__k1 = new SizedBox({
                "height": 8
              }))),
              new Container({
                "padding": (this.__k2 || (this.__k2 = EdgeInsets.symmetric({
                  "horizontal": 9,
                  "vertical": 7
                }))),
                "decoration": new BoxDecoration({
                  "color": (this.__k3 || (this.__k3 = new Color({
                    "value": 0xFFFFF9E6
                  }))),
                  "borderRadius": BorderRadius.circular({
                    "radius": 8
                  })
                }),
                "child": new Row({
                  "children": [
                    (this.__k4 || (this.__k4 = new Expanded({
                      "child": new Text({
                        "maxLines": 1,
                        "overflow": TextOverflow.ellipsis,
                        "style": new TextStyle({
                          "fontSize": 10.5,
                          "color": new Color({
                            "value": 0xFF8A6D00
                          })
                        }),
                        "data": "您是否想去“南京，跃新园小区”"
                      })
                    }))),
                    new Container({
                      "padding": (this.__k5 || (this.__k5 = EdgeInsets.symmetric({
                        "horizontal": 8,
                        "vertical": 2
                      }))),
                      "decoration": new BoxDecoration({
                        "color": MpColors.yellow,
                        "borderRadius": BorderRadius.circular({
                          "radius": 10
                        })
                      }),
                      "child": (this.__k6 || (this.__k6 = new Text({
                        "data": "立即切换",
                        "style": new TextStyle({
                          "fontSize": 10,
                          "fontWeight": FontWeight.w600,
                          "color": new Color({
                            "value": 0xFF4A3700
                          })
                        })
                      })))
                    }),
                    (this.__k7 || (this.__k7 = new SizedBox({
                      "width": 5
                    }))),
                    (this.__k8 || (this.__k8 = new Text({
                      "data": "✕",
                      "style": new TextStyle({
                        "fontSize": 10,
                        "color": new Color({
                          "value": 0xFFB9A25A
                        })
                      })
                    })))
                  ]
                })
              }),
              (this.__k1 || (this.__k1 = new SizedBox({
                "height": 8
              }))),
              (this.__k9 || (this.__k9 = new Row({
                "children": [
                  new Text({
                    "style": new TextStyle({
                      "fontSize": 17,
                      "fontWeight": FontWeight.w700
                    }),
                    "data": "11.25"
                  }),
                  new SizedBox({
                    "width": 4
                  }),
                  new Text({
                    "style": new TextStyle({
                      "fontSize": 12
                    }),
                    "data": "住"
                  }),
                  new Text({
                    "style": new TextStyle({
                      "color": new Color({
                        "value": 0xFFBBBBBB
                      })
                    }),
                    "data": " — "
                  }),
                  new Text({
                    "style": new TextStyle({
                      "fontSize": 17,
                      "fontWeight": FontWeight.w700
                    }),
                    "data": "11.26"
                  }),
                  new SizedBox({
                    "width": 4
                  }),
                  new Text({
                    "style": new TextStyle({
                      "fontSize": 12
                    }),
                    "data": "离"
                  }),
                  new SizedBox({
                    "width": 8
                  }),
                  new Text({
                    "style": new TextStyle({
                      "fontSize": 10.5,
                      "color": new Color({
                        "value": 0xFF999999
                      })
                    }),
                    "data": "共1晚"
                  }),
                  new Spacer({}),
                  new Icon({
                    "size": 16,
                    "color": new Color({
                      "value": 0xFF777777
                    }),
                    "icon": Icons.chevron_right
                  })
                ]
              }))),
              (this.__k10 || (this.__k10 = new SizedBox({
                "height": 4
              }))),
              (this.__k11 || (this.__k11 = new Row({
                "children": [
                  new Text({
                    "style": new TextStyle({
                      "fontSize": 10.5,
                      "color": new Color({
                        "value": 0xFF999999
                      })
                    }),
                    "data": "1间 · 1成人 · 0儿童"
                  }),
                  new Icon({
                    "size": 16,
                    "color": new Color({
                      "value": 0xFF777777
                    }),
                    "icon": Icons.chevron_right
                  })
                ],
                "mainAxisAlignment": MainAxisAlignment.end
              })))
            ]
          })
        }),
        new InkWell({
          "onTap": () => { return this.vm.openHotelList(); },
          "child": (this.__k12 || (this.__k12 = new _Btn({
            "label": "找酒店"
          })))
        }),
        (this.__k13 || (this.__k13 = new _MemberBar({}))),
        new _MiniTileRow({
          "items": this.tiles
        }),
        (this.__k14 || (this.__k14 = new _CouponBanner({}))),
        new _ImageCards({
          "items": this.images
        })
      ]
    });
  }
}

// 组件 _CouponBanner
export class _CouponBanner extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return new Container({
      "height": 38,
      "margin": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 12,
        "right": 12,
        "top": 10
      }))),
      "padding": (this.__k1 || (this.__k1 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 12,
        "right": 8,
        "top": 0
      }))),
      "decoration": new BoxDecoration({
        "gradient": (this.__k2 || (this.__k2 = new LinearGradient({
          "colors": [
            new Color({
              "value": 0xFFFF7A3D
            }),
            new Color({
              "value": 0xFFF5333F
            })
          ]
        }))),
        "borderRadius": BorderRadius.circular({
          "radius": 8
        })
      }),
      "child": new Row({
        "children": [
          (this.__k3 || (this.__k3 = new Text({
            "data": "🐘",
            "style": new TextStyle({
              "fontSize": 12
            })
          }))),
          (this.__k4 || (this.__k4 = new SizedBox({
            "width": 7
          }))),
          (this.__k5 || (this.__k5 = new Expanded({
            "child": new Text({
              "maxLines": 1,
              "overflow": TextOverflow.ellipsis,
              "style": new TextStyle({
                "fontSize": 12,
                "fontWeight": FontWeight.w600,
                "color": Colors.white
              }),
              "data": "跟着小象去旅游 抢1000元券包"
            })
          }))),
          new Container({
            "height": 20,
            "padding": (this.__k6 || (this.__k6 = EdgeInsets.symmetric({
              "horizontal": 12
            }))),
            "alignment": Alignment.center,
            "decoration": new BoxDecoration({
              "color": MpColors.yellow,
              "borderRadius": BorderRadius.circular({
                "radius": 10
              })
            }),
            "child": (this.__k7 || (this.__k7 = new Text({
              "data": "抢",
              "style": new TextStyle({
                "fontSize": 10.5,
                "fontWeight": FontWeight.w700,
                "color": new Color({
                  "value": 0xFF3A2D00
                })
              })
            })))
          })
        ]
      })
    });
  }
}

// 组件 _MemberBar
export class _MemberBar extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return new Padding({
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
        "bottom": 1,
        "left": 12,
        "right": 12,
        "top": 9
      }))),
      "child": new Row({
        "mainAxisAlignment": MainAxisAlignment.center,
        "children": [
          (this.__k1 || (this.__k1 = new Text({
            "data": "👑",
            "style": new TextStyle({
              "fontSize": 10
            })
          }))),
          (this.__k2 || (this.__k2 = new SizedBox({
            "width": 4
          }))),
          (this.__k3 || (this.__k3 = new Text({
            "data": "黄金会员",
            "style": new TextStyle({
              "fontSize": 10.5,
              "fontWeight": FontWeight.w700,
              "color": new Color({
                "value": 0xFFB08200
              })
            })
          }))),
          (this.__k4 || (this.__k4 = new SizedBox({
            "width": 5
          }))),
          (this.__k5 || (this.__k5 = new Text({
            "data": "享预订 9 折起、免费升房等 8 项权益",
            "style": new TextStyle({
              "fontSize": 10,
              "color": new Color({
                "value": 0xFF999999
              })
            })
          }))),
          (this.__k6 || (this.__k6 = new Icon({
            "color": new Color({
              "value": 0xFFBBBBBB
            }),
            "icon": Icons.chevron_right,
            "size": 12
          })))
        ]
      })
    });
  }
}

// 组件 _TravelHeader
export class _TravelHeader extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.tab = (args && args.tab !== undefined) ? args.tab : 0;
    this.onTap = (args && args.onTap !== undefined) ? args.onTap : null;
  }
  build(context) {
    return new Container({
      "decoration": (this.__k0 || (this.__k0 = new BoxDecoration({
        "gradient": new LinearGradient({
          "begin": Alignment.topLeft,
          "end": Alignment.bottomRight,
          "colors": [
            new Color({
              "value": 0xFF0E2C63
            }),
            new Color({
              "value": 0xFF1B4B96
            }),
            new Color({
              "value": 0xFF3E7CCB
            })
          ]
        })
      }))),
      "child": new SafeArea({
        "bottom": false,
        "child": new Column({
          "children": [
            new Padding({
              "padding": (this.__k1 || (this.__k1 = EdgeInsets.fromLTRB({
                "bottom": 0,
                "left": 8,
                "right": 14,
                "top": 4
              }))),
              "child": new Row({
                "children": [
                  new IconButton({
                    "onPressed": () => AppNavigator.back(),
                    "icon": (this.__k2 || (this.__k2 = new Icon({
                      "color": Colors.white,
                      "icon": Icons.chevron_left_rounded,
                      "size": 28
                    })))
                  }),
                  (this.__k3 || (this.__k3 = new Text({
                    "data": "酒店旅行",
                    "style": new TextStyle({
                      "fontSize": 18,
                      "fontWeight": FontWeight.w700,
                      "color": Colors.white
                    })
                  }))),
                  (this.__k4 || (this.__k4 = new Spacer({}))),
                  (this.__k5 || (this.__k5 = new Text({
                    "data": "🌃",
                    "style": new TextStyle({
                      "fontSize": 24
                    })
                  })))
                ]
              })
            }),
            new SingleChildScrollView({
              "scrollDirection": Axis.horizontal,
              "padding": (this.__k6 || (this.__k6 = EdgeInsets.fromLTRB({
                "bottom": 0,
                "left": 14,
                "right": 14,
                "top": 10
              }))),
              "child": new Row({
                "mainAxisSize": MainAxisSize.min,
                "children": [
                  new _TravelTab({
                    "icon": Icons.hotel_rounded,
                    "label": "酒店民宿",
                    "badge": "230减18",
                    "active": (this.tab === 0),
                    "onTap": () => this.onTap(0)
                  }),
                  (this.__k7 || (this.__k7 = new SizedBox({
                    "width": 6
                  }))),
                  new _TravelTab({
                    "icon": Icons.flight_rounded,
                    "label": "机票火车票",
                    "active": (this.tab === 1),
                    "onTap": () => this.onTap(1)
                  }),
                  (this.__k7 || (this.__k7 = new SizedBox({
                    "width": 6
                  }))),
                  new _TravelTab({
                    "icon": Icons.landscape_rounded,
                    "label": "景点游玩",
                    "active": (this.tab === 2),
                    "onTap": () => this.onTap(2)
                  }),
                  (this.__k7 || (this.__k7 = new SizedBox({
                    "width": 6
                  }))),
                  new _TravelTab({
                    "icon": Icons.beach_access_rounded,
                    "label": "旅游度假",
                    "active": (this.tab === 3),
                    "onTap": () => this.onTap(3)
                  })
                ]
              })
            })
          ]
        })
      })
    });
  }
}

