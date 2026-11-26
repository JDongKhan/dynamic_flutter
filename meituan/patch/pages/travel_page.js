// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/pages/travel_page.dart 自动生成
// 重新生成：dart run build_runner build

import { MpColors } from '../widgets/mp_ui.js';
import { AppNavigator } from '../base/app_navigator.js';
import { MpSubNav } from '../widgets/mp_ui.js';
import { MpThumb } from '../widgets/mp_ui.js';
import { Alignment, Axis, BorderRadius, BoxDecoration, BoxFit, Clip, ClipPath, ClipRRect, Color, Colors, Column, Container, CrossAxisAlignment, CustomClipper, Divider, EdgeInsets, Expanded, Flexible, FontWeight, Icon, IconButton, Icons, Image, InkWell, LinearGradient, ListView, MainAxisAlignment, MainAxisSize, Offset, Padding, Path, PathOperation, Positioned, Radius, Rect, Row, SafeArea, Scaffold, SingleChildScrollView, SizedBox, Spacer, Stack, StatefulWidget, StatelessWidget, Text, TextOverflow, TextSpan, TextStyle, double } from '../flutter.js';

// 模型 _EarClipper
export class _EarClipper extends CustomClipper {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.left = (args && args.left !== undefined) ? args.left : false;
  }
  getClip(size) {
    const square = (() => { const _t = new Path(); _t.addRect(Rect.fromLTWH({left: 0, top: 0, width: size.width, height: size.height})); return _t; })();
    const cut = (() => { const _t = new Path(); _t.addOval(Rect.fromCircle({center: (this.left ? Offset.zero : new Offset({dx: size.width, dy: 0})), radius: size.width})); return _t; })();
    return Path.combine(PathOperation.difference, square, cut);
  }
  shouldReclip(oldClipper) {
    return (oldClipper.left !== this.left);
  }
}

// 组件 TravelPage
export class TravelPage extends StatefulWidget {
  constructor(args) {
    super(args);
    this._tab = 0;
  }
  build(context) {
    return new Scaffold({
      "backgroundColor": MpColors.bg,
      "body": new Column({
        "children": [
          new _TravelHeader({
            "tab": this._tab,
            "onTap": (i) => { this.setState(() => {
                this._tab = i;
              }); }
          }),
          new Expanded({
            "child": new Container({
              "color": MpColors.bg,
              "child": new Column({
                "children": [
                  new Container({
                    "height": _TravelTab.earSize,
                    "decoration": (this.__k0 || (this.__k0 = new BoxDecoration({
                      "borderRadius": BorderRadius.only({
                        "topRight": Radius.circular({
                          "radius": 16
                        })
                      }),
                      "color": new Color({
                        "value": 0xFFFFFFFF
                      })
                    })))
                  }),
                  new Expanded({
                    "child": new ListView({
                      "padding": (this.__k1 || (this.__k1 = EdgeInsets.only({
                        "bottom": 10
                      }))),
                      "children": [
                        (() => { switch (this._tab) {
                            case 0: return (this.__k2 || (this.__k2 = new _HotelPanel({})));
                            case 1: return (this.__k3 || (this.__k3 = new _FlightPanel({})));
                            case 2: return (this.__k4 || (this.__k4 = new _ScenicPanel({})));
                            default: return (this.__k5 || (this.__k5 = new _TourPanel({})));
                          } })(),
                        (this.__k6 || (this.__k6 = new SizedBox({
                          "height": 8
                        })))
                      ]
                    })
                  })
                ]
              })
            })
          }),
          (this.__k7 || (this.__k7 = new MpSubNav({
            "active": 0,
            "items": [
              "🏨|酒店旅行",
              "⭐|收藏浏览",
              "✦|旅行助手",
              "📋|行程订单",
              "🙂|我的"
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
        new InkWell({
          "onTap": this.onTap,
          "borderRadius": (this.__k0 || (this.__k0 = BorderRadius.vertical({
            "top": Radius.circular({
              "radius": 14
            })
          }))),
          "child": new Container({
            "height": 42,
            "padding": (this.__k1 || (this.__k1 = EdgeInsets.symmetric({
              "horizontal": 8
            }))),
            "decoration": new BoxDecoration({
              "color": this.active ? (this.__k2 || (this.__k2 = new Color({
                "value": 0xFFFFFFFF
              }))) : (this.__k3 || (this.__k3 = new Color({
                "value": 0x00000000
              }))),
              "borderRadius": (this.__k0 || (this.__k0 = BorderRadius.vertical({
                "top": Radius.circular({
                  "radius": 14
                })
              })))
            }),
            "child": new Row({
              "mainAxisSize": MainAxisSize.min,
              "children": [
                new Icon({
                  "size": 15,
                  "color": this.active ? (this.__k4 || (this.__k4 = new Color({
                    "value": 0xFF2F7BFF
                  }))) : (this.__k5 || (this.__k5 = new Color({
                    "value": 0xE6FFFFFF
                  }))),
                  "icon": this.icon
                }),
                (this.__k6 || (this.__k6 = new SizedBox({
                  "width": 3
                }))),
                new Text({
                  "style": new TextStyle({
                    "fontSize": 12,
                    "fontWeight": this.active ? FontWeight.w700 : FontWeight.w400,
                    "color": this.active ? (this.__k7 || (this.__k7 = new Color({
                      "value": 0xFF111111
                    }))) : (this.__k5 || (this.__k5 = new Color({
                      "value": 0xE6FFFFFF
                    })))
                  }),
                  "data": this.label
                })
              ]
            })
          })
        }),
        ...(this.active ? [new Positioned({
            "left": (-_TravelTab.earSize),
            "bottom": 0,
            "child": (this.__k8 || (this.__k8 = new _TabEar({
              "left": true
            })))
          })] : []),
        ...(this.active ? [new Positioned({
            "right": (-_TravelTab.earSize),
            "bottom": 0,
            "child": (this.__k9 || (this.__k9 = new _TabEar({
              "left": false
            })))
          })] : []),
        ...((__nn(this.badge) != null) ? [new Positioned({
            "left": 2,
            "top": (-9),
            "child": new Container({
              "padding": (this.__k10 || (this.__k10 = EdgeInsets.symmetric({
                "horizontal": 4,
                "vertical": 1
              }))),
              "decoration": new BoxDecoration({
                "color": (this.__k11 || (this.__k11 = new Color({
                  "value": 0xFFFF3B30
                }))),
                "borderRadius": BorderRadius.circular({
                  "radius": 4
                })
              }),
              "child": new Text({
                "style": (this.__k12 || (this.__k12 = new TextStyle({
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

// 组件 _TabEar
export class _TabEar extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.left = (args && args.left !== undefined) ? args.left : false;
  }
  build(context) {
    return new SizedBox({
      "width": _TravelTab.earSize,
      "height": _TravelTab.earSize,
      "child": new ClipPath({
        "clipper": new _EarClipper({
          "left": this.left
        }),
        "child": new Container({
          "color": (this.__k0 || (this.__k0 = new Color({
            "value": 0xFFFFFFFF
          })))
        })
      })
    });
  }
}

// 组件 _TourPanel
export class _TourPanel extends StatelessWidget {
  constructor(args) {
    super(args);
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
        (this.__k2 || (this.__k2 = new Padding({
          "child": new Row({
            "children": [
              new Expanded({
                "child": new _MiniTile({
                  "icon": "👥",
                  "title": "跟团游",
                  "sub": "小团更省心"
                })
              }),
              new SizedBox({
                "width": 8
              }),
              new Expanded({
                "child": new _MiniTile({
                  "icon": "🚌",
                  "title": "一日游",
                  "sub": "周边说走就走"
                })
              }),
              new SizedBox({
                "width": 8
              }),
              new Expanded({
                "child": new _MiniTile({
                  "icon": "🚗",
                  "title": "租车自驾",
                  "sub": "自由安排"
                })
              }),
              new SizedBox({
                "width": 8
              }),
              new Expanded({
                "child": new _MiniTile({
                  "icon": "🎫",
                  "title": "亲子",
                  "sub": "乐园套餐"
                })
              })
            ]
          }),
          "padding": EdgeInsets.fromLTRB({
            "left": 12,
            "top": 10,
            "right": 12,
            "bottom": 0
          })
        }))),
        (this.__k3 || (this.__k3 = new Padding({
          "child": new Row({
            "crossAxisAlignment": CrossAxisAlignment.start,
            "children": [
              new Expanded({
                "child": new _ColCard({
                  "title": "周边游 🚗",
                  "child": new Column({
                    "children": [
                      new _MiniItem({
                        "image": "assets/lake.jpg",
                        "title": "太湖龙之梦大马戏套餐",
                        "sub": "2天1晚",
                        "price": "693",
                        "corner": "杭州"
                      }),
                      new _MiniItem({
                        "image": "assets/museum.jpg",
                        "title": "游园林拙政园·寒山寺",
                        "sub": "11.26 周四",
                        "price": "63",
                        "corner": "苏州"
                      })
                    ]
                  })
                })
              }),
              new SizedBox({
                "width": 8
              }),
              new Expanded({
                "child": new _ColCard({
                  "title": "热门路线 🗺️",
                  "child": new Column({
                    "children": [
                      new _MiniItem({
                        "image": "assets/poster1.jpg",
                        "title": "故宫博物院·逛胡同听京剧",
                        "sub": "5天4晚",
                        "price": "1035",
                        "corner": "北京"
                      }),
                      new _MiniItem({
                        "image": "assets/lake.jpg",
                        "title": "奔赴帕米尔·邂逅白沙湖",
                        "sub": "3天2晚",
                        "price": "1001",
                        "corner": "喀什"
                      })
                    ]
                  })
                })
              })
            ]
          }),
          "padding": EdgeInsets.fromLTRB({
            "left": 12,
            "top": 10,
            "right": 12,
            "bottom": 0
          })
        }))),
        (this.__k4 || (this.__k4 = new _ImageCards({
          "caps": [
            "小团游 · 美团好品",
            "经典大团 · 故宫深度游"
          ],
          "images": [
            "assets/lake.jpg",
            "assets/poster2.jpg"
          ]
        })))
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
    this.images = (args && args.images !== undefined) ? args.images : [];
    this.caps = (args && args.caps !== undefined) ? args.caps : [];
  }
  build(context) {
    return new Padding({
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 12,
        "right": 12,
        "top": 10
      }))),
      "child": new Row({
        "children": [
          ...(() => { var out = []; for (let i = 0; (i < this.images.length); (i++)) { out.push.apply(out, [...((i > 0) ? [(this.__k1 || (this.__k1 = new SizedBox({
                    "width": 8
                  })))] : []), new Expanded({
                  "child": new ClipRRect({
                    "borderRadius": BorderRadius.circular({
                      "radius": 10
                    }),
                    "child": new Stack({
                      "children": [
                        Image.asset({
                          "width": double.infinity,
                          "height": 100,
                          "fit": BoxFit.cover,
                          "name": this.images[i]
                        }),
                        new Positioned({
                          "left": 0,
                          "right": 0,
                          "bottom": 0,
                          "child": new Container({
                            "padding": (this.__k2 || (this.__k2 = EdgeInsets.fromLTRB({
                              "bottom": 6,
                              "left": 8,
                              "right": 8,
                              "top": 14
                            }))),
                            "decoration": (this.__k3 || (this.__k3 = new BoxDecoration({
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
                              "style": (this.__k4 || (this.__k4 = new TextStyle({
                                "color": Colors.white,
                                "fontSize": 9.5
                              }))),
                              "data": this.caps[i]
                            })
                          })
                        })
                      ]
                    })
                  })
                })]); } return out; })()
        ]
      })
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
    this.image = (args && args.image !== undefined) ? args.image : '';
    this.title = (args && args.title !== undefined) ? args.title : '';
    this.sub = (args && args.sub !== undefined) ? args.sub : null;
    this.price = (args && args.price !== undefined) ? args.price : null;
    this.corner = (args && args.corner !== undefined) ? args.corner : null;
  }
  build(context) {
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
                "image": this.image,
                "width": 48,
                "height": 48,
                "radius": 7
              }),
              ...((__nn(this.corner) != null) ? [new Positioned({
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
                      "data": this.corner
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
                  "data": this.title
                }),
                ...((__nn(this.sub) != null) ? [new Padding({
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
                      "data": this.sub
                    })
                  })] : []),
                ...((__nn(this.price) != null) ? [Text.rich({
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
                          "text": this.price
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
        })
      }),
      "child": new Column({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          new Row({
            "children": [
              new Text({
                "style": (this.__k2 || (this.__k2 = new TextStyle({
                  "fontSize": 13.5,
                  "fontWeight": FontWeight.w700
                }))),
                "data": this.title
              }),
              (this.__k3 || (this.__k3 = new Spacer({}))),
              (this.__k4 || (this.__k4 = new Text({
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
          (this.__k5 || (this.__k5 = new SizedBox({
            "height": 2
          }))),
          this.child
        ]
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
    this.icon = (args && args.icon !== undefined) ? args.icon : '';
    this.title = (args && args.title !== undefined) ? args.title : '';
    this.sub = (args && args.sub !== undefined) ? args.sub : '';
  }
  build(context) {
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
        })
      }),
      "child": new Column({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          new Row({
            "children": [
              new Text({
                "style": (this.__k2 || (this.__k2 = new TextStyle({
                  "fontSize": 13
                }))),
                "data": this.icon
              }),
              (this.__k3 || (this.__k3 = new SizedBox({
                "width": 3
              }))),
              new Flexible({
                "child": new Text({
                  "maxLines": 1,
                  "overflow": TextOverflow.ellipsis,
                  "style": (this.__k4 || (this.__k4 = new TextStyle({
                    "fontSize": 12,
                    "fontWeight": FontWeight.w600
                  }))),
                  "data": this.title
                })
              })
            ]
          }),
          (this.__k5 || (this.__k5 = new SizedBox({
            "height": 3
          }))),
          new Text({
            "maxLines": 1,
            "overflow": TextOverflow.ellipsis,
            "style": (this.__k6 || (this.__k6 = new TextStyle({
              "color": new Color({
                "value": 0xFF999999
              }),
              "fontSize": 9
            }))),
            "data": this.sub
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
        (this.__k2 || (this.__k2 = new Padding({
          "child": new Row({
            "crossAxisAlignment": CrossAxisAlignment.start,
            "children": [
              new Expanded({
                "child": new _ColCard({
                  "title": "天天特价 🔥",
                  "child": new Column({
                    "children": [
                      new _MiniItem({
                        "image": "assets/lake.jpg",
                        "title": "南京欢乐谷【秋假专享】",
                        "price": "97"
                      }),
                      new _MiniItem({
                        "image": "assets/museum.jpg",
                        "title": "大报恩寺遗址景区",
                        "price": "163"
                      })
                    ]
                  })
                })
              }),
              new SizedBox({
                "width": 8
              }),
              new Expanded({
                "child": new _ColCard({
                  "title": "游玩榜单 🏆",
                  "child": new Column({
                    "children": [
                      new _MiniItem({
                        "image": "assets/lake.jpg",
                        "title": "南京欢乐谷大摆锤",
                        "sub": "必玩乐园 TOP1"
                      }),
                      new _MiniItem({
                        "image": "assets/guesthouse.jpg",
                        "title": "红山森林动物园",
                        "sub": "周末遛娃 TOP1"
                      })
                    ]
                  })
                })
              })
            ]
          }),
          "padding": EdgeInsets.fromLTRB({
            "left": 12,
            "top": 10,
            "right": 12,
            "bottom": 0
          })
        }))),
        (this.__k3 || (this.__k3 = new _ImageCards({
          "caps": [
            "金秋出发看世界",
            "科举博物馆 · ¥49起"
          ],
          "images": [
            "assets/lake.jpg",
            "assets/museum.jpg"
          ]
        })))
      ]
    });
  }
}

// 组件 _FlightPanel
export class _FlightPanel extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return new Column({
      "children": [
        (this.__k0 || (this.__k0 = new _Seg({
          "labels": [
            "机票",
            "火车票",
            "汽车票"
          ]
        }))),
        (this.__k1 || (this.__k1 = new _Seg({
          "labels": [
            "单程",
            "往返"
          ]
        }))),
        new _FormCard({
          "child": new Column({
            "children": [
              (this.__k2 || (this.__k2 = new Row({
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
              (this.__k3 || (this.__k3 = new SizedBox({
                "height": 8
              }))),
              (this.__k4 || (this.__k4 = new Divider({
                "color": new Color({
                  "value": 0xFFF2F2F2
                }),
                "height": 1
              }))),
              (this.__k3 || (this.__k3 = new SizedBox({
                "height": 8
              }))),
              (this.__k5 || (this.__k5 = new Row({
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
              (this.__k3 || (this.__k3 = new SizedBox({
                "height": 8
              }))),
              new Row({
                "children": [
                  new Container({
                    "padding": (this.__k6 || (this.__k6 = EdgeInsets.symmetric({
                      "horizontal": 9,
                      "vertical": 4
                    }))),
                    "decoration": new BoxDecoration({
                      "color": (this.__k7 || (this.__k7 = new Color({
                        "value": 0xFFF4F6FF
                      }))),
                      "borderRadius": BorderRadius.circular({
                        "radius": 6
                      })
                    }),
                    "child": (this.__k8 || (this.__k8 = new Text({
                      "data": "经济舱",
                      "style": new TextStyle({
                        "fontSize": 10.5,
                        "color": new Color({
                          "value": 0xFF2F7BFF
                        })
                      })
                    })))
                  }),
                  (this.__k9 || (this.__k9 = new SizedBox({
                    "width": 8
                  }))),
                  (this.__k10 || (this.__k10 = new Text({
                    "data": "公务/头等舱",
                    "style": new TextStyle({
                      "fontSize": 10.5,
                      "color": new Color({
                        "value": 0xFF999999
                      })
                    })
                  }))),
                  (this.__k11 || (this.__k11 = new Spacer({}))),
                  (this.__k12 || (this.__k12 = new Icon({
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
        (this.__k13 || (this.__k13 = new _Btn({
          "label": "找机票"
        }))),
        (this.__k14 || (this.__k14 = new Padding({
          "child": new Text({
            "style": new TextStyle({
              "fontSize": 10,
              "color": new Color({
                "value": 0xFF2F7BFF
              })
            }),
            "data": "单单返现金 · 出差返百元"
          }),
          "padding": EdgeInsets.only({
            "top": 10
          })
        }))),
        (this.__k15 || (this.__k15 = new Padding({
          "child": new _ColCard({
            "title": "特价机票 ✈️",
            "child": new Column({
              "children": [
                new _PriceRow({
                  "label": "南京 → 大连",
                  "price": "150"
                }),
                new _PriceRow({
                  "label": "南京 → 揭阳",
                  "price": "184"
                })
              ]
            })
          }),
          "padding": EdgeInsets.fromLTRB({
            "left": 12,
            "top": 10,
            "right": 12,
            "bottom": 0
          })
        }))),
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

// 组件 _PriceRow
export class _PriceRow extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.label = (args && args.label !== undefined) ? args.label : '';
    this.price = (args && args.price !== undefined) ? args.price : '';
  }
  build(context) {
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
              "data": this.label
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
                  "text": this.price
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
          "value": 0xFFF2F2F2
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
                      })
                    }),
                    "child": new Text({
                      "style": new TextStyle({
                        "fontSize": 12.5,
                        "color": (i === 0) ? (this.__k6 || (this.__k6 = new Color({
                          "value": 0xFF111111
                        }))) : (this.__k7 || (this.__k7 = new Color({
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
  }
  build(context) {
    return new Column({
      "children": [
        (this.__k0 || (this.__k0 = new _Seg({
          "labels": [
            "国内",
            "民宿",
            "钟点房"
          ]
        }))),
        new _FormCard({
          "child": new Column({
            "children": [
              (this.__k1 || (this.__k1 = new _CitySearch({
                "city": "绍兴",
                "hint": "位置/品牌/酒店"
              }))),
              (this.__k2 || (this.__k2 = new SizedBox({
                "height": 8
              }))),
              new Container({
                "padding": (this.__k3 || (this.__k3 = EdgeInsets.symmetric({
                  "horizontal": 9,
                  "vertical": 7
                }))),
                "decoration": new BoxDecoration({
                  "color": (this.__k4 || (this.__k4 = new Color({
                    "value": 0xFFFFF9E6
                  }))),
                  "borderRadius": BorderRadius.circular({
                    "radius": 8
                  })
                }),
                "child": new Row({
                  "children": [
                    (this.__k5 || (this.__k5 = new Expanded({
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
                      "padding": (this.__k6 || (this.__k6 = EdgeInsets.symmetric({
                        "horizontal": 8,
                        "vertical": 2
                      }))),
                      "decoration": new BoxDecoration({
                        "color": MpColors.yellow,
                        "borderRadius": BorderRadius.circular({
                          "radius": 10
                        })
                      }),
                      "child": (this.__k7 || (this.__k7 = new Text({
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
                    (this.__k8 || (this.__k8 = new SizedBox({
                      "width": 5
                    }))),
                    (this.__k9 || (this.__k9 = new Text({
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
              (this.__k2 || (this.__k2 = new SizedBox({
                "height": 8
              }))),
              (this.__k10 || (this.__k10 = new Row({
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
              (this.__k11 || (this.__k11 = new SizedBox({
                "height": 4
              }))),
              (this.__k12 || (this.__k12 = new Row({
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
        (this.__k13 || (this.__k13 = new _Btn({
          "label": "找酒店"
        }))),
        (this.__k14 || (this.__k14 = new Padding({
          "child": new Row({
            "children": [
              new Expanded({
                "child": new _MiniTile({
                  "icon": "🏷️",
                  "title": "特价酒店",
                  "sub": "好酒店 真便宜"
                })
              }),
              new SizedBox({
                "width": 8
              }),
              new Expanded({
                "child": new _MiniTile({
                  "icon": "🎟️",
                  "title": "酒店团购",
                  "sub": "全国通兑百元起"
                })
              }),
              new SizedBox({
                "width": 8
              }),
              new Expanded({
                "child": new _MiniTile({
                  "icon": "🧭",
                  "title": "旅行攻略",
                  "sub": "美团官方精选"
                })
              })
            ]
          }),
          "padding": EdgeInsets.fromLTRB({
            "left": 12,
            "top": 10,
            "right": 12,
            "bottom": 0
          })
        }))),
        (this.__k15 || (this.__k15 = new _ImageCards({
          "caps": [
            "🏨 酒店 · 仓桥直街",
            "🏠 民宿 · 鲁迅故居"
          ],
          "images": [
            "assets/hotel_room.jpg",
            "assets/guesthouse.jpg"
          ]
        })))
      ]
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

