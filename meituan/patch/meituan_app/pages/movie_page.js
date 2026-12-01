// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/pages/movie_page.dart 自动生成
// 重新生成：dart run build_runner build

import { MovieVm } from '../viewmodels/movie_vm.js';
import { MpColors } from '../widgets/mp_ui.js';
import { AppNavigator } from '../base/app_navigator.js';
import { MovieShowStore } from '../viewmodels/movie_show_vm.js';
import { MpSubNav } from '../widgets/mp_ui.js';
import { MpThumb } from '../widgets/mp_ui.js';
import { MpSection } from '../widgets/mp_ui.js';
import { Alignment, AspectRatio, Axis, BorderRadius, BoxDecoration, BoxFit, BoxShape, ClipRRect, Color, Colors, Column, Container, CrossAxisAlignment, EdgeInsets, Expanded, FontWeight, GestureDetector, Icon, IconButton, Icons, Image, LinearGradient, ListView, Padding, Positioned, Row, SafeArea, Scaffold, SingleChildScrollView, SizedBox, Spacer, Stack, StatelessWidget, Text, TextOverflow, TextStyle, double } from '../../flutter.js';
import { ChangeNotifierProvider } from '../../packages/provider.js';

// 组件 MoviePage
export class MoviePage extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return new ChangeNotifierProvider({
      "create": (_) => { return new MovieVm(); },
      "child": (this.__k0 || (this.__k0 = new _MovieView({}))),
      "typeArguments": {"T": "MovieVm"}
    });
  }
}

// 组件 _MovieView
export class _MovieView extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  _children(vm) {
    const out = [];
    out.add(new _MovieCats({
      "items": vm.cats
    }));
    out.add(new _MovieDuo({
      "items": vm.duos
    }));
    out.add((this.__k0 || (this.__k0 = new _SectionTitle({
      "more": "查看全部",
      "title": "热门电影演出"
    }))));
    out.add(new _PosterGrid({
      "posters": vm.posters
    }));
    out.add((this.__k1 || (this.__k1 = new _SectionTitle({
      "more": "即将上映 · 全部124部",
      "title": "待映电影"
    }))));
    out.add(new _WaitingRow({
      "items": vm.waiting
    }));
    out.add((this.__k2 || (this.__k2 = new SizedBox({
      "height": 8
    }))));
    return out;
  }
  build(context) {
    const vm = context.watch({ typeArguments: {"T": "MovieVm"} });
    return new Scaffold({
      "backgroundColor": MpColors.bg,
      "body": new Column({
        "children": [
          (this.__k3 || (this.__k3 = new _MovieHeader({}))),
          new Expanded({
            "child": new ListView({
              "padding": (this.__k4 || (this.__k4 = EdgeInsets.only({
                "bottom": 10
              }))),
              "children": this._children(vm)
            })
          }),
          (this.__k5 || (this.__k5 = new MpSubNav({
            "active": 0,
            "items": [
              "🎬|首页",
              "📽️|电影/影院",
              "🎤|演出",
              "🙂|我的"
            ],
            "targets": [
              "/movie",
              "/movie",
              "/movie/shows?cat=shows",
              "/mine"
            ]
          })))
        ]
      })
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

// 组件 _WaitingRow
export class _WaitingRow extends StatelessWidget {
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
      const cell355 = this.items[i];
      out.add(new SizedBox({
        "width": 92,
        "child": new _WaitingPoster({
          "data": cell355
        })
      }));
    }
    return out;
  }
  build(context) {
    return new SingleChildScrollView({
      "scrollDirection": Axis.horizontal,
      "padding": (this.__k1 || (this.__k1 = EdgeInsets.symmetric({
        "horizontal": 10
      }))),
      "child": new Row({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": this._cells()
      })
    });
  }
}

// 组件 _WaitingPoster
export class _WaitingPoster extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.data = (args && args.data !== undefined) ? args.data : new Map();
  }
  build(context) {
    const image = "" + __nn(__idx(this.data, "image"));
    const count = "" + __nn(__idx(this.data, "count"));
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
              "name": image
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
                "data": count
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
  _cells() {
    const out = [];
    for (let i = 0; (i < this.posters.length); (i++)) {
      if ((i > 0)) {
        out.add((this.__k0 || (this.__k0 = new SizedBox({
          "width": 8
        }))));
      }
      const cell281 = this.posters[i];
      const idx = i;
      out.add(new SizedBox({
        "width": 92,
        "child": new _PosterItem({
          "data": cell281,
          "index": idx
        })
      }));
    }
    return out;
  }
  build(context) {
    return new SingleChildScrollView({
      "scrollDirection": Axis.horizontal,
      "padding": (this.__k1 || (this.__k1 = EdgeInsets.symmetric({
        "horizontal": 10
      }))),
      "child": new Row({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": this._cells()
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
    this.data = (args && args.data !== undefined) ? args.data : new Map();
    this.index = (args && args.index !== undefined) ? args.index : 0;
  }
  build(context) {
    const image = "" + __nn(__idx(this.data, "image"));
    const tag = "" + __nn(__idx(this.data, "tag"));
    const title = "" + __nn(__idx(this.data, "title"));
    const rating = "" + __nn(__idx(this.data, "rating"));
    return new GestureDetector({
      "onTap": () => { return MovieShowStore.vm.openDetail(this.index); },
      "child": new Column({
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
                    "name": image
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
                      "data": tag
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
            "data": title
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
            "data": rating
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
      })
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
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.items = (args && args.items !== undefined) ? args.items : [];
  }
  build(context) {
    return new Padding({
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 8,
        "right": 8,
        "top": 8
      }))),
      "child": new Row({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          new Expanded({
            "child": new _DuoCard({
              "data": this.items[0]
            })
          }),
          (this.__k1 || (this.__k1 = new SizedBox({
            "width": 8
          }))),
          new Expanded({
            "child": new _DuoCard({
              "data": this.items[1]
            })
          })
        ]
      })
    });
  }
}

// 组件 _DuoCard
export class _DuoCard extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.data = (args && args.data !== undefined) ? args.data : new Map();
  }
  build(context) {
    const title = "" + __nn(__idx(this.data, "title"));
    const more = "" + __nn(__idx(this.data, "more"));
    const image = "" + __nn(__idx(this.data, "image"));
    const name = "" + __nn(__idx(this.data, "name"));
    const tip = "" + __nn(__idx(this.data, "tip"));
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
                "data": title
              }),
              (this.__k3 || (this.__k3 = new Spacer({}))),
              new Text({
                "style": (this.__k4 || (this.__k4 = new TextStyle({
                  "color": new Color({
                    "value": 0xFF999999
                  }),
                  "fontSize": 9
                }))),
                "data": more
              })
            ]
          }),
          (this.__k5 || (this.__k5 = new SizedBox({
            "height": 8
          }))),
          new Row({
            "children": [
              new MpThumb({
                "image": image,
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
                      "data": name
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
                      "data": tip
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
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.items = (args && args.items !== undefined) ? args.items : [];
  }
  _cells() {
    const out = [];
    for (let i = 0; (i < this.items.length); (i++)) {
      const cell129 = this.items[i];
      out.add(new Expanded({
        "child": new _MovieCat({
          "data": cell129
        })
      }));
    }
    return out;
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
      "child": new Row({
        "children": this._cells()
      })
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
    this.data = (args && args.data !== undefined) ? args.data : new Map();
  }
  build(context) {
    const c1Value = __nn(__idx(this.data, "c1"));
    const c2Value = __nn(__idx(this.data, "c2"));
    const c1 = new Color({value: c1Value});
    const c2 = new Color({value: c2Value});
    const emoji = "" + __nn(__idx(this.data, "emoji"));
    const label = "" + __nn(__idx(this.data, "label"));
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
                c1,
                c2
              ]
            }),
            "shape": BoxShape.circle
          }),
          "alignment": Alignment.center,
          "child": new Text({
            "style": (this.__k0 || (this.__k0 = new TextStyle({
              "fontSize": 19
            }))),
            "data": emoji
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
          "data": label
        })
      ]
    });
  }
}

