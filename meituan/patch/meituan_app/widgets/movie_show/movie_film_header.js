// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/widgets/movie_show/movie_film_header.dart 自动生成
// 重新生成：dart run build_runner build

import { MovieShowVm } from '../../viewmodels/movie_show_vm.js';
import { AppNavigator } from '../../base/app_navigator.js';
import { Alignment, Border, BorderRadius, BoxDecoration, BoxFit, BoxShape, Center, ClipRRect, Color, Colors, Column, Container, CrossAxisAlignment, EdgeInsets, Expanded, FontWeight, GestureDetector, Icon, Icons, Image, InkWell, MainAxisAlignment, Padding, Positioned, Row, SafeArea, SizedBox, Spacer, Stack, StatelessWidget, Text, TextOverflow, TextStyle } from '../../../flutter.js';

// 组件 MovieFilmHeader
export class MovieFilmHeader extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
  }
  _tag(text) {
    return new Container({
      "margin": (this.__k0 || (this.__k0 = EdgeInsets.only({
        "right": 6
      }))),
      "padding": (this.__k1 || (this.__k1 = EdgeInsets.symmetric({
        "horizontal": 5,
        "vertical": 1
      }))),
      "decoration": new BoxDecoration({
        "color": (this.__k2 || (this.__k2 = new Color({
          "value": 0x33FFFFFF
        }))),
        "borderRadius": BorderRadius.circular({
          "radius": 3
        })
      }),
      "child": new Text({
        "style": (this.__k3 || (this.__k3 = new TextStyle({
          "color": new Color({
            "value": 0xFFB9C8BF
          }),
          "fontSize": 10
        }))),
        "data": text
      })
    });
  }
  build(context) {
    return new Container({
      "padding": (this.__k4 || (this.__k4 = EdgeInsets.fromLTRB({
        "bottom": 12,
        "left": 10,
        "right": 10,
        "top": 6
      }))),
      "child": new SafeArea({
        "bottom": false,
        "child": new Column({
          "crossAxisAlignment": CrossAxisAlignment.start,
          "children": [
            new Row({
              "children": [
                new InkWell({
                  "onTap": () => AppNavigator.back(),
                  "child": (this.__k5 || (this.__k5 = new Padding({
                    "child": new Icon({
                      "size": 20,
                      "color": Colors.white,
                      "icon": Icons.arrow_back_ios_new_rounded
                    }),
                    "padding": EdgeInsets.all({
                      "value": 2
                    })
                  })))
                }),
                (this.__k6 || (this.__k6 = new Spacer({}))),
                new GestureDetector({
                  "onTap": () => AppNavigator.toast("已刷新排期"),
                  "child": (this.__k7 || (this.__k7 = new Icon({
                    "color": Colors.white,
                    "icon": Icons.refresh,
                    "size": 20
                  })))
                })
              ]
            }),
            (this.__k8 || (this.__k8 = new SizedBox({
              "height": 6
            }))),
            new Container({
              "margin": (this.__k9 || (this.__k9 = EdgeInsets.fromLTRB({
                "bottom": 0,
                "left": 2,
                "right": 2,
                "top": 0
              }))),
              "padding": (this.__k10 || (this.__k10 = EdgeInsets.fromLTRB({
                "bottom": 10,
                "left": 4,
                "right": 10,
                "top": 10
              }))),
              "decoration": new BoxDecoration({
                "color": Colors.white,
                "borderRadius": BorderRadius.circular({
                  "radius": 10
                }),
                "border": Border.all({
                  "color": (this.__k11 || (this.__k11 = new Color({
                    "value": 0xFFF06A8A
                  }))),
                  "width": 3
                })
              }),
              "child": new Row({
                "children": [
                  new Container({
                    "margin": (this.__k0 || (this.__k0 = EdgeInsets.only({
                      "right": 6
                    }))),
                    "padding": (this.__k12 || (this.__k12 = EdgeInsets.symmetric({
                      "horizontal": 5,
                      "vertical": 2
                    }))),
                    "decoration": new BoxDecoration({
                      "color": (this.__k13 || (this.__k13 = new Color({
                        "value": 0xFFE23A5A
                      }))),
                      "borderRadius": BorderRadius.circular({
                        "radius": 4
                      })
                    }),
                    "child": (this.__k14 || (this.__k14 = new Text({
                      "data": "限时红包",
                      "style": new TextStyle({
                        "fontSize": 9,
                        "color": Colors.white
                      })
                    })))
                  }),
                  new Container({
                    "width": 34,
                    "height": 34,
                    "decoration": new BoxDecoration({
                      "color": (this.__k15 || (this.__k15 = new Color({
                        "value": 0xFFF0554A
                      }))),
                      "borderRadius": BorderRadius.circular({
                        "radius": 8
                      })
                    }),
                    "alignment": Alignment.center,
                    "child": (this.__k16 || (this.__k16 = new Text({
                      "data": "¥",
                      "style": new TextStyle({
                        "fontSize": 16,
                        "fontWeight": FontWeight.w800,
                        "color": Colors.white
                      })
                    })))
                  }),
                  (this.__k17 || (this.__k17 = new SizedBox({
                    "width": 8
                  }))),
                  new Expanded({
                    "child": new Column({
                      "crossAxisAlignment": CrossAxisAlignment.start,
                      "children": [
                        new Text({
                          "style": (this.__k18 || (this.__k18 = new TextStyle({
                            "color": new Color({
                              "value": 0xFF333333
                            }),
                            "fontSize": 14,
                            "fontWeight": FontWeight.w700
                          }))),
                          "data": this.vm.redPacketTitle
                        }),
                        (this.__k19 || (this.__k19 = new SizedBox({
                          "height": 2
                        }))),
                        new Text({
                          "style": (this.__k20 || (this.__k20 = new TextStyle({
                            "color": new Color({
                              "value": 0xFF999999
                            }),
                            "fontSize": 10.5
                          }))),
                          "data": this.vm.redPacketSub
                        })
                      ]
                    })
                  })
                ]
              })
            }),
            (this.__k21 || (this.__k21 = new SizedBox({
              "height": 12
            }))),
            new Row({
              "crossAxisAlignment": CrossAxisAlignment.start,
              "children": [
                new SizedBox({
                  "width": 132,
                  "height": 196,
                  "child": new Stack({
                    "children": [
                      Positioned.fill({
                        "child": new ClipRRect({
                          "borderRadius": BorderRadius.circular({
                            "radius": 8
                          }),
                          "child": Image.asset({
                            "fit": BoxFit.cover,
                            "name": this.vm.film.poster
                          })
                        })
                      }),
                      Positioned.fill({
                        "child": new Center({
                          "child": new Container({
                            "width": 34,
                            "height": 34,
                            "decoration": (this.__k22 || (this.__k22 = new BoxDecoration({
                              "color": new Color({
                                "value": 0x66000000
                              }),
                              "shape": BoxShape.circle
                            }))),
                            "alignment": Alignment.center,
                            "child": (this.__k23 || (this.__k23 = new Icon({
                              "color": Colors.white,
                              "icon": Icons.play_arrow_rounded,
                              "size": 20
                            })))
                          })
                        })
                      })
                    ]
                  })
                }),
                (this.__k24 || (this.__k24 = new SizedBox({
                  "width": 12
                }))),
                new Expanded({
                  "child": new Column({
                    "crossAxisAlignment": CrossAxisAlignment.start,
                    "children": [
                      new Text({
                        "style": (this.__k25 || (this.__k25 = new TextStyle({
                          "color": Colors.white,
                          "fontSize": 21,
                          "fontWeight": FontWeight.w800
                        }))),
                        "data": this.vm.film.title
                      }),
                      (this.__k19 || (this.__k19 = new SizedBox({
                        "height": 2
                      }))),
                      new Text({
                        "style": (this.__k26 || (this.__k26 = new TextStyle({
                          "color": new Color({
                            "value": 0xFF9FB3A6
                          }),
                          "fontSize": 10.5,
                          "letterSpacing": 0.5
                        }))),
                        "data": this.vm.film.en
                      }),
                      (this.__k27 || (this.__k27 = new SizedBox({
                        "height": 8
                      }))),
                      new Row({
                        "children": [
                          this._tag(this.vm.film.tags[0]),
                          this._tag(this.vm.film.tags[1]),
                          this._tag(this.vm.film.tags[2])
                        ]
                      }),
                      (this.__k27 || (this.__k27 = new SizedBox({
                        "height": 8
                      }))),
                      new Text({
                        "maxLines": 2,
                        "overflow": TextOverflow.ellipsis,
                        "style": (this.__k28 || (this.__k28 = new TextStyle({
                          "color": new Color({
                            "value": 0xFF9FB3A6
                          }),
                          "fontSize": 11,
                          "height": 1.4
                        }))),
                        "data": this.vm.film.release
                      }),
                      (this.__k8 || (this.__k8 = new SizedBox({
                        "height": 6
                      }))),
                      new Row({
                        "children": [
                          new Text({
                            "style": (this.__k29 || (this.__k29 = new TextStyle({
                              "color": new Color({
                                "value": 0xFFF5B33C
                              }),
                              "fontSize": 17,
                              "fontWeight": FontWeight.w800
                            }))),
                            "data": this.vm.film.score
                          }),
                          (this.__k30 || (this.__k30 = new SizedBox({
                            "width": 3
                          }))),
                          (this.__k31 || (this.__k31 = new Text({
                            "data": "分",
                            "style": new TextStyle({
                              "fontSize": 10,
                              "color": new Color({
                                "value": 0xFFF5B33C
                              })
                            })
                          }))),
                          (this.__k32 || (this.__k32 = new SizedBox({
                            "width": 6
                          }))),
                          (this.__k33 || (this.__k33 = new Text({
                            "data": "猫眼购票评分",
                            "style": new TextStyle({
                              "fontSize": 10,
                              "color": new Color({
                                "value": 0xFF9FB3A6
                              })
                            })
                          })))
                        ]
                      }),
                      (this.__k34 || (this.__k34 = new SizedBox({
                        "height": 10
                      }))),
                      new GestureDetector({
                        "onTap": () => { return this.vm.wantSee(); },
                        "child": new Container({
                          "height": 32,
                          "padding": (this.__k35 || (this.__k35 = EdgeInsets.symmetric({
                            "horizontal": 4
                          }))),
                          "decoration": new BoxDecoration({
                            "color": (this.__k2 || (this.__k2 = new Color({
                              "value": 0x33FFFFFF
                            }))),
                            "borderRadius": BorderRadius.circular({
                              "radius": 6
                            })
                          }),
                          "child": (this.__k36 || (this.__k36 = new Row({
                            "children": [
                              new Icon({
                                "size": 14,
                                "color": new Color({
                                  "value": 0xFFE8EFEA
                                }),
                                "icon": Icons.favorite_border
                              }),
                              new SizedBox({
                                "width": 4
                              }),
                              new Text({
                                "style": new TextStyle({
                                  "fontSize": 12.5,
                                  "color": new Color({
                                    "value": 0xFFE8EFEA
                                  })
                                }),
                                "data": "想看"
                              })
                            ],
                            "mainAxisAlignment": MainAxisAlignment.center
                          })))
                        })
                      })
                    ]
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

