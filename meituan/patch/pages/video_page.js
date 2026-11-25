// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/pages/video_page.dart 自动生成
// 重新生成：dart run build_runner build

import { MpRoutes } from '../base/app_navigator.js';
import { AppNavigator } from '../base/app_navigator.js';
import { MpTabBar } from '../widgets/mp_tab_bar.js';
import { Align, Alignment, BorderRadius, BoxDecoration, BoxFit, Clip, Color, Column, Container, CrossAxisAlignment, DecoratedBox, EdgeInsets, Expanded, FontWeight, Icon, Icons, Image, InkWell, LinearGradient, Padding, Positioned, Row, SafeArea, Scaffold, SizedBox, Spacer, Stack, StatelessWidget, Text, TextStyle } from '../flutter.js';

// 组件 VideoPage
export class VideoPage extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return new Scaffold({
      "backgroundColor": (this.__k0 || (this.__k0 = new Color({
        "value": 0xFF000000
      }))),
      "body": new Stack({
        "children": [
          Positioned.fill({
            "child": Image.asset({
              "fit": BoxFit.cover,
              "name": "assets/cabin.jpg"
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
                      "value": 0xB3000000
                    }),
                    new Color({
                      "value": 0x00000000
                    }),
                    new Color({
                      "value": 0x00000000
                    }),
                    new Color({
                      "value": 0xD9000000
                    })
                  ],
                  "stops": [
                    0.0,
                    0.24,
                    0.56,
                    1.0
                  ]
                })
              })
            })
          }),
          (this.__k1 || (this.__k1 = new _VideoTop({}))),
          (this.__k2 || (this.__k2 = new Align({
            "alignment": new Alignment({
              "x": 0.0,
              "y": 0.06
            }),
            "child": new Text({
              "style": new TextStyle({
                "fontSize": 25,
                "fontWeight": FontWeight.w800,
                "letterSpacing": 1,
                "color": new Color({
                  "value": 0xFFFFFFFF
                })
              }),
              "data": "先生你干嘛请自重"
            })
          }))),
          (this.__k3 || (this.__k3 = new Positioned({
            "bottom": 84,
            "child": new _VideoBottom({}),
            "left": 14,
            "right": 14
          }))),
          (this.__k4 || (this.__k4 = new Positioned({
            "bottom": 0,
            "child": new MpTabBar({
              "active": MpRoutes.video,
              "dark": true
            }),
            "left": 0,
            "right": 0
          })))
        ]
      })
    });
  }
}

// 组件 _VideoBottom
export class _VideoBottom extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return new Column({
      "crossAxisAlignment": CrossAxisAlignment.start,
      "children": [
        new Row({
          "children": [
            new Container({
              "width": 20,
              "height": 20,
              "decoration": new BoxDecoration({
                "color": (this.__k0 || (this.__k0 = new Color({
                  "value": 0x38FFFFFF
                }))),
                "borderRadius": BorderRadius.circular({
                  "radius": 5
                })
              }),
              "alignment": Alignment.center,
              "child": (this.__k1 || (this.__k1 = new Icon({
                "color": new Color({
                  "value": 0xFFFFFFFF
                }),
                "icon": Icons.play_arrow_rounded,
                "size": 14
              })))
            }),
            (this.__k2 || (this.__k2 = new SizedBox({
              "width": 6
            }))),
            (this.__k3 || (this.__k3 = new Text({
              "data": "误把神药当成登徒子",
              "style": new TextStyle({
                "fontSize": 15,
                "fontWeight": FontWeight.w700,
                "color": new Color({
                  "value": 0xFFFFFFFF
                })
              })
            }))),
            (this.__k2 || (this.__k2 = new SizedBox({
              "width": 6
            }))),
            (this.__k4 || (this.__k4 = new _VideoTag({
              "text": "现代"
            }))),
            (this.__k5 || (this.__k5 = new SizedBox({
              "width": 4
            }))),
            (this.__k6 || (this.__k6 = new _VideoTag({
              "text": "爱情"
            }))),
            (this.__k5 || (this.__k5 = new SizedBox({
              "width": 4
            }))),
            (this.__k7 || (this.__k7 = new _VideoTag({
              "text": "神医"
            })))
          ]
        }),
        (this.__k8 || (this.__k8 = new SizedBox({
          "height": 8
        }))),
        (this.__k9 || (this.__k9 = new Text({
          "data": "第1集 | 误把神药当成登徒子-第1集",
          "style": new TextStyle({
            "fontSize": 12,
            "color": new Color({
              "value": 0xD9FFFFFF
            })
          })
        }))),
        (this.__k10 || (this.__k10 = new SizedBox({
          "height": 10
        }))),
        new Container({
          "padding": (this.__k11 || (this.__k11 = EdgeInsets.symmetric({
            "horizontal": 12,
            "vertical": 10
          }))),
          "decoration": new BoxDecoration({
            "color": (this.__k12 || (this.__k12 = new Color({
              "value": 0x22FFFFFF
            }))),
            "borderRadius": BorderRadius.circular({
              "radius": 10
            })
          }),
          "child": new Row({
            "children": [
              (this.__k13 || (this.__k13 = new Expanded({
                "child": new Text({
                  "style": new TextStyle({
                    "fontSize": 13,
                    "color": new Color({
                      "value": 0xFFFFFFFF
                    })
                  }),
                  "data": "点击观看完整短剧"
                })
              }))),
              new Container({
                "padding": (this.__k14 || (this.__k14 = EdgeInsets.symmetric({
                  "horizontal": 12,
                  "vertical": 5
                }))),
                "decoration": new BoxDecoration({
                  "color": (this.__k0 || (this.__k0 = new Color({
                    "value": 0x38FFFFFF
                  }))),
                  "borderRadius": BorderRadius.circular({
                    "radius": 14
                  })
                }),
                "child": (this.__k15 || (this.__k15 = new Text({
                  "data": "看全集",
                  "style": new TextStyle({
                    "fontSize": 12,
                    "color": new Color({
                      "value": 0xFFFFFFFF
                    })
                  })
                })))
              })
            ]
          })
        })
      ]
    });
  }
}

// 组件 _VideoTag
export class _VideoTag extends StatelessWidget {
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
        "horizontal": 7,
        "vertical": 2
      }))),
      "decoration": new BoxDecoration({
        "color": (this.__k1 || (this.__k1 = new Color({
          "value": 0x28FFFFFF
        }))),
        "borderRadius": BorderRadius.circular({
          "radius": 10
        })
      }),
      "child": new Text({
        "style": (this.__k2 || (this.__k2 = new TextStyle({
          "color": new Color({
            "value": 0xE6FFFFFF
          }),
          "fontSize": 10
        }))),
        "data": this.text
      })
    });
  }
}

// 组件 _VideoTop
export class _VideoTop extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return new SafeArea({
      "bottom": false,
      "child": new Column({
        "children": [
          new Padding({
            "padding": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
              "bottom": 0,
              "left": 12,
              "right": 14,
              "top": 4
            }))),
            "child": new Row({
              "children": [
                new InkWell({
                  "onTap": () => AppNavigator.openTab(MpRoutes.home),
                  "child": new Stack({
                    "clipBehavior": Clip.none,
                    "children": [
                      (this.__k1 || (this.__k1 = new Icon({
                        "color": new Color({
                          "value": 0xFFFFFFFF
                        }),
                        "icon": Icons.chevron_left_rounded,
                        "size": 28
                      }))),
                      new Positioned({
                        "top": (-4),
                        "right": (-6),
                        "child": new Container({
                          "padding": (this.__k2 || (this.__k2 = EdgeInsets.symmetric({
                            "horizontal": 4
                          }))),
                          "height": 14,
                          "decoration": new BoxDecoration({
                            "color": (this.__k3 || (this.__k3 = new Color({
                              "value": 0xFFFF3B2F
                            }))),
                            "borderRadius": BorderRadius.circular({
                              "radius": 7
                            })
                          }),
                          "alignment": Alignment.center,
                          "child": (this.__k4 || (this.__k4 = new Text({
                            "data": "1",
                            "style": new TextStyle({
                              "fontSize": 9,
                              "color": new Color({
                                "value": 0xFFFFFFFF
                              }),
                              "height": 1
                            })
                          })))
                        })
                      })
                    ]
                  })
                }),
                (this.__k5 || (this.__k5 = new SizedBox({
                  "width": 14
                }))),
                (this.__k6 || (this.__k6 = new Text({
                  "data": "畅听",
                  "style": new TextStyle({
                    "fontSize": 14,
                    "color": new Color({
                      "value": 0xBFFFFFFF
                    })
                  })
                }))),
                (this.__k7 || (this.__k7 = new SizedBox({
                  "width": 16
                }))),
                (this.__k8 || (this.__k8 = new Text({
                  "data": "小说",
                  "style": new TextStyle({
                    "fontSize": 14,
                    "color": new Color({
                      "value": 0xBFFFFFFF
                    })
                  })
                }))),
                (this.__k7 || (this.__k7 = new SizedBox({
                  "width": 16
                }))),
                (this.__k9 || (this.__k9 = new Text({
                  "data": "游戏",
                  "style": new TextStyle({
                    "fontSize": 14,
                    "color": new Color({
                      "value": 0xBFFFFFFF
                    })
                  })
                }))),
                (this.__k7 || (this.__k7 = new SizedBox({
                  "width": 16
                }))),
                (this.__k10 || (this.__k10 = new Text({
                  "data": "短剧",
                  "style": new TextStyle({
                    "fontSize": 14,
                    "color": new Color({
                      "value": 0xBFFFFFFF
                    })
                  })
                }))),
                (this.__k7 || (this.__k7 = new SizedBox({
                  "width": 16
                }))),
                (this.__k11 || (this.__k11 = new Column({
                  "children": [
                    new Text({
                      "style": new TextStyle({
                        "fontSize": 16,
                        "fontWeight": FontWeight.w700,
                        "color": new Color({
                          "value": 0xFFFFFFFF
                        })
                      }),
                      "data": "推荐"
                    }),
                    new SizedBox({
                      "height": 2
                    }),
                    new SizedBox({
                      "width": 18,
                      "height": 3,
                      "child": new DecoratedBox({
                        "decoration": new BoxDecoration({
                          "color": new Color({
                            "value": 0xFFFFFFFF
                          })
                        })
                      })
                    })
                  ]
                }))),
                (this.__k12 || (this.__k12 = new Spacer({}))),
                (this.__k13 || (this.__k13 = new Icon({
                  "color": new Color({
                    "value": 0xFFFFFFFF
                  }),
                  "icon": Icons.search_rounded,
                  "size": 23
                })))
              ]
            })
          })
        ]
      })
    });
  }
}

