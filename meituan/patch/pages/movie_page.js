// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/pages/movie_page.dart 自动生成
// 重新生成：dart run build_runner build

import { MpColors } from '../widgets/mp_ui.js';
import { AppNavigator } from '../base/app_navigator.js';
import { MpSubNav } from '../widgets/mp_ui.js';
import { MpThumb } from '../widgets/mp_ui.js';
import { MpSection } from '../widgets/mp_ui.js';
import { Alignment, AspectRatio, BorderRadius, BoxDecoration, BoxFit, BoxShape, ClipRRect, Color, Colors, Column, Container, CrossAxisAlignment, EdgeInsets, Expanded, FontWeight, Icon, IconButton, Icons, Image, LinearGradient, ListView, Padding, Positioned, Row, SafeArea, Scaffold, SizedBox, Spacer, Stack, StatelessWidget, Text, TextOverflow, TextStyle, double } from '../flutter.js';

// 模型 _PosterData
export class _PosterData {
  constructor(args) {
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.image = (args && args.image !== undefined) ? args.image : '';
    this.tag = (args && args.tag !== undefined) ? args.tag : '';
    this.title = (args && args.title !== undefined) ? args.title : '';
    this.rating = (args && args.rating !== undefined) ? args.rating : '';
  }
}

// 组件 MoviePage
export class MoviePage extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return new Scaffold({
      "backgroundColor": MpColors.bg,
      "body": new Column({
        "children": [
          (this.__k0 || (this.__k0 = new _MovieHeader({}))),
          new Expanded({
            "child": new ListView({
              "padding": (this.__k1 || (this.__k1 = EdgeInsets.only({
                "bottom": 10
              }))),
              "children": [
                new _MovieCats({}),
                new _MovieDuo({}),
                new _SectionTitle({
                  "title": "热门电影演出",
                  "more": "查看全部"
                }),
                new _PosterGrid({
                  "posters": [
                    new _PosterData({
                      "image": "assets/poster1.jpg",
                      "tag": "IMAX 2D",
                      "title": "饥饿游戏: 鸣…",
                      "rating": "暂无评分"
                    }),
                    new _PosterData({
                      "image": "assets/poster2.jpg",
                      "tag": "中国巨幕",
                      "title": "神探之痕迹",
                      "rating": "猫眼评分 9.6"
                    }),
                    new _PosterData({
                      "image": "assets/poster3.jpg",
                      "tag": "IMAX 2D",
                      "title": "生化危机：终…",
                      "rating": "暂无评分"
                    }),
                    new _PosterData({
                      "image": "assets/poster4.jpg",
                      "tag": "CINITY",
                      "title": "什么夫妇",
                      "rating": "猫眼评分 9.1"
                    })
                  ]
                }),
                new _SectionTitle({
                  "title": "待映电影",
                  "more": "即将上映 · 全部124部"
                }),
                new _WaitingRow({}),
                new SizedBox({
                  "height": 8
                })
              ]
            })
          }),
          (this.__k2 || (this.__k2 = new MpSubNav({
            "active": 0,
            "items": [
              "🎬|首页",
              "📽️|电影/影院",
              "🎤|演出",
              "🙂|我的"
            ]
          })))
        ]
      })
    });
  }
}

// 组件 _WaitingRow
export class _WaitingRow extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return (this.__k0 || (this.__k0 = new Padding({
      "child": new Row({
        "children": [
          new Expanded({
            "child": new _WaitingPoster({
              "image": "assets/poster3.jpg",
              "count": "86.1万想看"
            })
          }),
          new SizedBox({
            "width": 8
          }),
          new Expanded({
            "child": new _WaitingPoster({
              "image": "assets/poster1.jpg",
              "count": "1.2万想看"
            })
          }),
          new SizedBox({
            "width": 8
          }),
          new Expanded({
            "child": new _WaitingPoster({
              "image": "assets/poster4.jpg",
              "count": "3.5万想看"
            })
          }),
          new SizedBox({
            "width": 8
          }),
          new Expanded({
            "child": new _WaitingPoster({
              "image": "assets/poster2.jpg",
              "count": "613想看"
            })
          })
        ]
      }),
      "padding": EdgeInsets.symmetric({
        "horizontal": 10
      })
    })));
  }
}

// 组件 _WaitingPoster
export class _WaitingPoster extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.image = (args && args.image !== undefined) ? args.image : '';
    this.count = (args && args.count !== undefined) ? args.count : '';
  }
  build(context) {
    return new ClipRRect({
      "borderRadius": BorderRadius.circular({
        "radius": 8
      }),
      "child": new Stack({
        "children": [
          new AspectRatio({
            "aspectRatio": 0.72,
            "child": Image.asset({
              "fit": BoxFit.cover,
              "name": this.image
            })
          }),
          new Positioned({
            "left": 4,
            "right": 4,
            "bottom": 4,
            "child": new Container({
              "padding": (this.__k0 || (this.__k0 = EdgeInsets.symmetric({
                "vertical": 2
              }))),
              "alignment": Alignment.center,
              "decoration": new BoxDecoration({
                "color": (this.__k1 || (this.__k1 = new Color({
                  "value": 0xAA000000
                }))),
                "borderRadius": BorderRadius.circular({
                  "radius": 4
                })
              }),
              "child": new Text({
                "style": (this.__k2 || (this.__k2 = new TextStyle({
                  "color": Colors.white,
                  "fontSize": 7.5
                }))),
                "data": this.count
              })
            })
          })
        ]
      })
    });
  }
}

// 组件 _PosterGrid
export class _PosterGrid extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.posters = (args && args.posters !== undefined) ? args.posters : [];
  }
  build(context) {
    return new Padding({
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.symmetric({
        "horizontal": 10
      }))),
      "child": new Row({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          ...(() => { var out = []; for (let i = 0; (i < this.posters.length); (i++)) { out.push.apply(out, [...((i > 0) ? [(this.__k1 || (this.__k1 = new SizedBox({
                    "width": 8
                  })))] : []), new Expanded({
                  "child": new _PosterItem({
                    "data": this.posters[i]
                  })
                })]); } return out; })()
        ]
      })
    });
  }
}

// 组件 _PosterItem
export class _PosterItem extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.data = (args && args.data !== undefined) ? args.data : null;
  }
  build(context) {
    return new Column({
      "crossAxisAlignment": CrossAxisAlignment.start,
      "children": [
        new ClipRRect({
          "borderRadius": BorderRadius.circular({
            "radius": 8
          }),
          "child": new Stack({
            "children": [
              new AspectRatio({
                "aspectRatio": 0.72,
                "child": Image.asset({
                  "fit": BoxFit.cover,
                  "name": this.data.image
                })
              }),
              new Positioned({
                "left": 4,
                "top": 4,
                "child": new Container({
                  "padding": (this.__k0 || (this.__k0 = EdgeInsets.symmetric({
                    "horizontal": 3,
                    "vertical": 1
                  }))),
                  "decoration": new BoxDecoration({
                    "color": (this.__k1 || (this.__k1 = new Color({
                      "value": 0xAA000000
                    }))),
                    "borderRadius": BorderRadius.circular({
                      "radius": 3
                    })
                  }),
                  "child": new Text({
                    "style": (this.__k2 || (this.__k2 = new TextStyle({
                      "color": Colors.white,
                      "fontSize": 7
                    }))),
                    "data": this.data.tag
                  })
                })
              })
            ]
          })
        }),
        (this.__k3 || (this.__k3 = new SizedBox({
          "height": 5
        }))),
        new Text({
          "maxLines": 1,
          "overflow": TextOverflow.ellipsis,
          "style": (this.__k4 || (this.__k4 = new TextStyle({
            "fontSize": 10,
            "fontWeight": FontWeight.w600
          }))),
          "data": this.data.title
        }),
        (this.__k5 || (this.__k5 = new SizedBox({
          "height": 2
        }))),
        new Text({
          "maxLines": 1,
          "style": (this.__k6 || (this.__k6 = new TextStyle({
            "color": new Color({
              "value": 0xFF999999
            }),
            "fontSize": 8.5
          }))),
          "data": this.data.rating
        }),
        (this.__k7 || (this.__k7 = new SizedBox({
          "height": 4
        }))),
        new Container({
          "padding": (this.__k8 || (this.__k8 = EdgeInsets.symmetric({
            "vertical": 3
          }))),
          "alignment": Alignment.center,
          "decoration": new BoxDecoration({
            "color": MpColors.yellow,
            "borderRadius": BorderRadius.circular({
              "radius": 9
            })
          }),
          "child": (this.__k9 || (this.__k9 = new Text({
            "data": "购票",
            "style": new TextStyle({
              "fontSize": 9,
              "fontWeight": FontWeight.w600,
              "color": new Color({
                "value": 0xFF3A2D00
              })
            })
          })))
        })
      ]
    });
  }
}

// 组件 _SectionTitle
export class _SectionTitle extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.title = (args && args.title !== undefined) ? args.title : '';
    this.more = (args && args.more !== undefined) ? args.more : '';
  }
  build(context) {
    return new Padding({
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
        "bottom": 8,
        "left": 12,
        "right": 12,
        "top": 14
      }))),
      "child": new Row({
        "children": [
          new Text({
            "style": (this.__k1 || (this.__k1 = new TextStyle({
              "fontSize": 16,
              "fontWeight": FontWeight.w700
            }))),
            "data": this.title
          }),
          (this.__k2 || (this.__k2 = new Spacer({}))),
          new Text({
            "style": (this.__k3 || (this.__k3 = new TextStyle({
              "color": new Color({
                "value": 0xFF999999
              }),
              "fontSize": 9.5
            }))),
            "data": this.more
          }),
          (this.__k4 || (this.__k4 = new Icon({
            "color": new Color({
              "value": 0xFF999999
            }),
            "icon": Icons.chevron_right,
            "size": 13
          })))
        ]
      })
    });
  }
}

// 组件 _MovieDuo
export class _MovieDuo extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return (this.__k0 || (this.__k0 = new Padding({
      "child": new Row({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          new Expanded({
            "child": new _DuoCard({
              "title": "🎫 抢票播报站",
              "more": "薛之谦杭州",
              "image": "assets/poster3.jpg",
              "name": "2026 欧阳娜娜「Playli…",
              "tip": "正在热抢 ⚡"
            })
          }),
          new SizedBox({
            "width": 8
          }),
          new Expanded({
            "child": new _DuoCard({
              "title": "🛍️ 爆款周边",
              "more": "MmmGoods",
              "image": "assets/poster1.jpg",
              "name": "复仇者联盟 5 新品热卖",
              "tip": "官方正版 🎁"
            })
          })
        ]
      }),
      "padding": EdgeInsets.fromLTRB({
        "left": 8,
        "top": 8,
        "right": 8,
        "bottom": 0
      })
    })));
  }
}

// 组件 _DuoCard
export class _DuoCard extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.title = (args && args.title !== undefined) ? args.title : '';
    this.more = (args && args.more !== undefined) ? args.more : '';
    this.image = (args && args.image !== undefined) ? args.image : '';
    this.name = (args && args.name !== undefined) ? args.name : '';
    this.tip = (args && args.tip !== undefined) ? args.tip : '';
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
                  "fontSize": 12,
                  "fontWeight": FontWeight.w700
                }))),
                "data": this.title
              }),
              (this.__k3 || (this.__k3 = new Spacer({}))),
              new Text({
                "style": (this.__k4 || (this.__k4 = new TextStyle({
                  "color": new Color({
                    "value": 0xFF999999
                  }),
                  "fontSize": 9
                }))),
                "data": this.more
              })
            ]
          }),
          (this.__k5 || (this.__k5 = new SizedBox({
            "height": 8
          }))),
          new Row({
            "children": [
              new MpThumb({
                "image": this.image,
                "width": 34,
                "height": 34,
                "radius": 6
              }),
              (this.__k6 || (this.__k6 = new SizedBox({
                "width": 7
              }))),
              new Expanded({
                "child": new Column({
                  "crossAxisAlignment": CrossAxisAlignment.start,
                  "children": [
                    new Text({
                      "maxLines": 2,
                      "overflow": TextOverflow.ellipsis,
                      "style": (this.__k7 || (this.__k7 = new TextStyle({
                        "fontSize": 10.5,
                        "height": 1.25
                      }))),
                      "data": this.name
                    }),
                    (this.__k8 || (this.__k8 = new SizedBox({
                      "height": 3
                    }))),
                    new Text({
                      "style": (this.__k9 || (this.__k9 = new TextStyle({
                        "color": new Color({
                          "value": 0xFFFF4B2B
                        }),
                        "fontSize": 9
                      }))),
                      "data": this.tip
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

// 组件 _MovieCats
export class _MovieCats extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return new MpSection({
      "margin": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 8,
        "right": 8,
        "top": 8
      }))),
      "padding": (this.__k1 || (this.__k1 = EdgeInsets.symmetric({
        "horizontal": 4,
        "vertical": 12
      }))),
      "child": (this.__k2 || (this.__k2 = new Row({
        "children": [
          new Expanded({
            "child": new _MovieCat({
              "emoji": "🎬",
              "label": "电影/影院",
              "c1": new Color({
                "value": 0xFFFFD9A8
              }),
              "c2": new Color({
                "value": 0xFFFFB560
              })
            })
          }),
          new Expanded({
            "child": new _MovieCat({
              "emoji": "🎤",
              "label": "演唱会",
              "c1": new Color({
                "value": 0xFFFFC2D2
              }),
              "c2": new Color({
                "value": 0xFFFF8FAE
              })
            })
          }),
          new Expanded({
            "child": new _MovieCat({
              "emoji": "🎭",
              "label": "演出",
              "c1": new Color({
                "value": 0xFFD6C6FF
              }),
              "c2": new Color({
                "value": 0xFFB096FF
              })
            })
          }),
          new Expanded({
            "child": new _MovieCat({
              "emoji": "🎙️",
              "label": "喜剧脱口秀",
              "c1": new Color({
                "value": 0xFFFFB9C9
              }),
              "c2": new Color({
                "value": 0xFFFF7C9C
              })
            })
          }),
          new Expanded({
            "child": new _MovieCat({
              "emoji": "🖼️",
              "label": "休闲展览",
              "c1": new Color({
                "value": 0xFFC9C0FF
              }),
              "c2": new Color({
                "value": 0xFF8E7DFF
              })
            })
          }),
          new Expanded({
            "child": new _MovieCat({
              "emoji": "🎪",
              "label": "爆款",
              "c1": new Color({
                "value": 0xFFFFC8B0
              }),
              "c2": new Color({
                "value": 0xFFFF8F66
              })
            })
          })
        ]
      })))
    });
  }
}

// 组件 _MovieCat
export class _MovieCat extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.emoji = (args && args.emoji !== undefined) ? args.emoji : '';
    this.label = (args && args.label !== undefined) ? args.label : '';
    this.c1 = (args && args.c1 !== undefined) ? args.c1 : null;
    this.c2 = (args && args.c2 !== undefined) ? args.c2 : null;
  }
  build(context) {
    return new Column({
      "children": [
        new Container({
          "width": 40,
          "height": 40,
          "decoration": new BoxDecoration({
            "gradient": new LinearGradient({
              "begin": Alignment.topLeft,
              "end": Alignment.bottomRight,
              "colors": [
                this.c1,
                this.c2
              ]
            }),
            "shape": BoxShape.circle
          }),
          "alignment": Alignment.center,
          "child": new Text({
            "style": (this.__k0 || (this.__k0 = new TextStyle({
              "fontSize": 19
            }))),
            "data": this.emoji
          })
        }),
        (this.__k1 || (this.__k1 = new SizedBox({
          "height": 5
        }))),
        new Text({
          "maxLines": 1,
          "style": (this.__k2 || (this.__k2 = new TextStyle({
            "color": new Color({
              "value": 0xFF444444
            }),
            "fontSize": 9
          }))),
          "data": this.label
        })
      ]
    });
  }
}

// 组件 _MovieHeader
export class _MovieHeader extends StatelessWidget {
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
        "child": new Column({
          "children": [
            new Padding({
              "padding": (this.__k1 || (this.__k1 = EdgeInsets.fromLTRB({
                "bottom": 0,
                "left": 4,
                "right": 12,
                "top": 4
              }))),
              "child": new Row({
                "children": [
                  new IconButton({
                    "onPressed": () => AppNavigator.back(),
                    "icon": (this.__k2 || (this.__k2 = new Icon({
                      "color": new Color({
                        "value": 0xFF111111
                      }),
                      "icon": Icons.chevron_left_rounded,
                      "size": 28
                    })))
                  }),
                  new Expanded({
                    "child": new Container({
                      "height": 36,
                      "padding": (this.__k3 || (this.__k3 = EdgeInsets.symmetric({
                        "horizontal": 12
                      }))),
                      "decoration": new BoxDecoration({
                        "color": (this.__k4 || (this.__k4 = new Color({
                          "value": 0xFFF5F5F5
                        }))),
                        "borderRadius": BorderRadius.circular({
                          "radius": 18
                        })
                      }),
                      "child": new Row({
                        "children": [
                          (this.__k5 || (this.__k5 = new Text({
                            "data": "🔍",
                            "style": new TextStyle({
                              "fontSize": 13
                            })
                          }))),
                          (this.__k6 || (this.__k6 = new SizedBox({
                            "width": 6
                          }))),
                          (this.__k7 || (this.__k7 = new Text({
                            "data": "跨年演唱会",
                            "style": new TextStyle({
                              "fontSize": 13,
                              "color": new Color({
                                "value": 0xFF999999
                              })
                            })
                          }))),
                          (this.__k6 || (this.__k6 = new SizedBox({
                            "width": 6
                          }))),
                          new Container({
                            "padding": (this.__k8 || (this.__k8 = EdgeInsets.symmetric({
                              "horizontal": 4,
                              "vertical": 1
                            }))),
                            "decoration": new BoxDecoration({
                              "color": (this.__k9 || (this.__k9 = new Color({
                                "value": 0xFFFF3B2F
                              }))),
                              "borderRadius": BorderRadius.circular({
                                "radius": 4
                              })
                            }),
                            "child": (this.__k10 || (this.__k10 = new Text({
                              "data": "HOT",
                              "style": new TextStyle({
                                "fontSize": 8,
                                "color": Colors.white
                              })
                            })))
                          })
                        ]
                      })
                    })
                  }),
                  (this.__k11 || (this.__k11 = new SizedBox({
                    "width": 10
                  }))),
                  (this.__k12 || (this.__k12 = new Icon({
                    "color": new Color({
                      "value": 0xFF444444
                    }),
                    "icon": Icons.location_on,
                    "size": 17
                  })))
                ]
              })
            }),
            new Padding({
              "padding": (this.__k13 || (this.__k13 = EdgeInsets.fromLTRB({
                "bottom": 10,
                "left": 12,
                "right": 12,
                "top": 8
              }))),
              "child": new ClipRRect({
                "borderRadius": BorderRadius.circular({
                  "radius": 10
                }),
                "child": Image.asset({
                  "width": double.infinity,
                  "height": 108,
                  "fit": BoxFit.cover,
                  "name": "assets/movie_banner.jpg"
                })
              })
            })
          ]
        })
      })
    });
  }
}

