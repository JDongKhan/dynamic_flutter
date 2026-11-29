// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/widgets/movie_show/cinema_header.dart 自动生成
// 重新生成：dart run build_runner build

import { MovieShowVm } from '../../viewmodels/movie_show_vm.js';
import { MovieFilm } from '../../viewmodels/movie_show_vm.js';
import { AppNavigator } from '../../base/app_navigator.js';
import { Alignment, Axis, Border, BorderRadius, BoxDecoration, BoxFit, Clip, ClipRRect, Color, Colors, Column, Container, CrossAxisAlignment, EdgeInsets, Expanded, FontWeight, GestureDetector, Icon, Icons, Image, InkWell, ListView, MainAxisAlignment, Padding, Positioned, Row, SafeArea, SizedBox, Stack, StatelessWidget, Text, TextOverflow, TextStyle } from '../../../flutter.js';

// 组件 CinemaHeader
export class CinemaHeader extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
  }
  _posters(vm) {
    const out = [];
    for (let i = 0; (i < vm.films.length); (i++)) {
      const idx = i;
      const film = vm.films[i];
      const on = (vm.filmIndex === idx);
      out.add(new GestureDetector({
        "onTap": () => { return vm.pickFilm(idx); },
        "child": new Container({
          "width": 104,
          "margin": (this.__k0 || (this.__k0 = EdgeInsets.only({
            "right": 8
          }))),
          "child": new Column({
            "children": [
              new Container({
                "padding": (this.__k1 || (this.__k1 = EdgeInsets.all({
                  "value": 2
                }))),
                "decoration": new BoxDecoration({
                  "border": Border.all({
                    "color": on ? Colors.white : (this.__k2 || (this.__k2 = new Color({
                      "value": 0x00000000
                    }))),
                    "width": 2
                  }),
                  "borderRadius": BorderRadius.circular({
                    "radius": 6
                  })
                }),
                "child": new ClipRRect({
                  "borderRadius": BorderRadius.circular({
                    "radius": 4
                  }),
                  "child": Image.asset({
                    "width": 96,
                    "height": 128,
                    "fit": BoxFit.cover,
                    "name": film.poster
                  })
                })
              }),
              ...(on ? [(this.__k3 || (this.__k3 = new Padding({
                  "child": new Icon({
                    "size": 14,
                    "color": Colors.white,
                    "icon": Icons.arrow_drop_up
                  }),
                  "padding": EdgeInsets.only({
                    "top": 2
                  })
                })))] : [])
            ]
          })
        })
      }));
    }
    return out;
  }
  build(context) {
    const film = this.vm.films[this.vm.filmIndex];
    return new Container({
      "color": Colors.white,
      "child": new SafeArea({
        "bottom": false,
        "child": new Column({
          "children": [
            new Padding({
              "padding": (this.__k4 || (this.__k4 = EdgeInsets.fromLTRB({
                "bottom": 8,
                "left": 10,
                "right": 10,
                "top": 8
              }))),
              "child": new Row({
                "children": [
                  new InkWell({
                    "onTap": () => AppNavigator.back(),
                    "child": (this.__k5 || (this.__k5 = new Padding({
                      "child": new Icon({
                        "size": 20,
                        "color": new Color({
                          "value": 0xFFE23A2E
                        }),
                        "icon": Icons.arrow_back_ios_new_rounded
                      }),
                      "padding": EdgeInsets.all({
                        "value": 2
                      })
                    })))
                  }),
                  (this.__k6 || (this.__k6 = new SizedBox({
                    "width": 6
                  }))),
                  (this.__k7 || (this.__k7 = new Expanded({
                    "child": new Text({
                      "maxLines": 1,
                      "overflow": TextOverflow.ellipsis,
                      "style": new TextStyle({
                        "fontSize": 15,
                        "fontWeight": FontWeight.w700,
                        "color": new Color({
                          "value": 0xFF222222
                        })
                      }),
                      "data": "幸福蓝海国际影城（玄武花园…"
                    })
                  }))),
                  new GestureDetector({
                    "onTap": () => AppNavigator.toast("已收藏"),
                    "child": (this.__k8 || (this.__k8 = new Icon({
                      "color": new Color({
                        "value": 0xFFE23A2E
                      }),
                      "icon": Icons.star_border_rounded,
                      "size": 22
                    })))
                  }),
                  (this.__k9 || (this.__k9 = new SizedBox({
                    "width": 10
                  }))),
                  new GestureDetector({
                    "onTap": () => AppNavigator.toast("已刷新排期"),
                    "child": (this.__k10 || (this.__k10 = new Icon({
                      "color": new Color({
                        "value": 0xFFE23A2E
                      }),
                      "icon": Icons.refresh,
                      "size": 20
                    })))
                  })
                ]
              })
            }),
            new Padding({
              "padding": (this.__k11 || (this.__k11 = EdgeInsets.fromLTRB({
                "bottom": 0,
                "left": 14,
                "right": 14,
                "top": 2
              }))),
              "child": new Row({
                "crossAxisAlignment": CrossAxisAlignment.start,
                "children": [
                  new Expanded({
                    "child": new Column({
                      "crossAxisAlignment": CrossAxisAlignment.start,
                      "children": [
                        new Row({
                          "children": [
                            new Expanded({
                              "child": new Text({
                                "maxLines": 1,
                                "overflow": TextOverflow.ellipsis,
                                "style": (this.__k12 || (this.__k12 = new TextStyle({
                                  "color": new Color({
                                    "value": 0xFF222222
                                  }),
                                  "fontSize": 16,
                                  "fontWeight": FontWeight.w700
                                }))),
                                "data": this.vm.cinema.name
                              })
                            }),
                            (this.__k13 || (this.__k13 = new Icon({
                              "color": new Color({
                                "value": 0xFF9A9A9A
                              }),
                              "icon": Icons.chevron_right,
                              "size": 16
                            })))
                          ]
                        }),
                        (this.__k14 || (this.__k14 = new SizedBox({
                          "height": 4
                        }))),
                        new Text({
                          "maxLines": 2,
                          "overflow": TextOverflow.ellipsis,
                          "style": (this.__k15 || (this.__k15 = new TextStyle({
                            "color": new Color({
                              "value": 0xFF999999
                            }),
                            "fontSize": 11.5,
                            "height": 1.4
                          }))),
                          "data": this.vm.cinema.address
                        })
                      ]
                    })
                  }),
                  (this.__k9 || (this.__k9 = new SizedBox({
                    "width": 10
                  }))),
                  new Container({
                    "width": 44,
                    "height": 44,
                    "decoration": new BoxDecoration({
                      "color": (this.__k16 || (this.__k16 = new Color({
                        "value": 0xFFF2F5FB
                      }))),
                      "borderRadius": BorderRadius.circular({
                        "radius": 22
                      })
                    }),
                    "alignment": Alignment.center,
                    "child": (this.__k17 || (this.__k17 = new Icon({
                      "color": new Color({
                        "value": 0xFF4A7DBF
                      }),
                      "icon": Icons.location_on,
                      "size": 22
                    })))
                  })
                ]
              })
            }),
            new Padding({
              "padding": (this.__k18 || (this.__k18 = EdgeInsets.fromLTRB({
                "bottom": 10,
                "left": 14,
                "right": 14,
                "top": 10
              }))),
              "child": new Row({
                "children": [
                  new Expanded({
                    "child": new Stack({
                      "clipBehavior": Clip.none,
                      "children": [
                        new Container({
                          "margin": (this.__k19 || (this.__k19 = EdgeInsets.only({
                            "top": 6
                          }))),
                          "padding": (this.__k20 || (this.__k20 = EdgeInsets.fromLTRB({
                            "bottom": 10,
                            "left": 10,
                            "right": 10,
                            "top": 10
                          }))),
                          "decoration": new BoxDecoration({
                            "color": (this.__k21 || (this.__k21 = new Color({
                              "value": 0xFFFFF4F1
                            }))),
                            "borderRadius": BorderRadius.circular({
                              "radius": 8
                            })
                          }),
                          "child": new Row({
                            "children": [
                              new Expanded({
                                "child": new Column({
                                  "crossAxisAlignment": CrossAxisAlignment.start,
                                  "children": [
                                    new Text({
                                      "style": (this.__k22 || (this.__k22 = new TextStyle({
                                        "color": new Color({
                                          "value": 0xFFB4522B
                                        }),
                                        "fontSize": 13,
                                        "fontWeight": FontWeight.w700
                                      }))),
                                      "data": this.vm.packageTitle
                                    }),
                                    (this.__k23 || (this.__k23 = new SizedBox({
                                      "height": 3
                                    }))),
                                    new Text({
                                      "style": (this.__k24 || (this.__k24 = new TextStyle({
                                        "color": new Color({
                                          "value": 0xFFB4522B
                                        }),
                                        "fontSize": 10.5
                                      }))),
                                      "data": this.vm.packageSub
                                    })
                                  ]
                                })
                              }),
                              (this.__k25 || (this.__k25 = new Icon({
                                "color": new Color({
                                  "value": 0xFFE8A08A
                                }),
                                "icon": Icons.local_mall_outlined,
                                "size": 20
                              })))
                            ]
                          })
                        }),
                        new Positioned({
                          "right": 6,
                          "top": (-6),
                          "child": new Container({
                            "padding": (this.__k26 || (this.__k26 = EdgeInsets.symmetric({
                              "horizontal": 5,
                              "vertical": 1
                            }))),
                            "decoration": new BoxDecoration({
                              "color": (this.__k27 || (this.__k27 = new Color({
                                "value": 0xFFE23A2E
                              }))),
                              "borderRadius": BorderRadius.circular({
                                "radius": 4
                              })
                            }),
                            "child": (this.__k28 || (this.__k28 = new Text({
                              "data": "2元券可领",
                              "style": new TextStyle({
                                "fontSize": 8.5,
                                "color": Colors.white
                              })
                            })))
                          })
                        })
                      ]
                    })
                  }),
                  (this.__k29 || (this.__k29 = new SizedBox({
                    "width": 8
                  }))),
                  new Expanded({
                    "child": new Container({
                      "margin": (this.__k19 || (this.__k19 = EdgeInsets.only({
                        "top": 6
                      }))),
                      "padding": (this.__k20 || (this.__k20 = EdgeInsets.fromLTRB({
                        "bottom": 10,
                        "left": 10,
                        "right": 10,
                        "top": 10
                      }))),
                      "decoration": new BoxDecoration({
                        "color": (this.__k30 || (this.__k30 = new Color({
                          "value": 0xFFF0F8F6
                        }))),
                        "borderRadius": BorderRadius.circular({
                          "radius": 8
                        })
                      }),
                      "child": new Row({
                        "children": [
                          new Expanded({
                            "child": new Column({
                              "crossAxisAlignment": CrossAxisAlignment.start,
                              "children": [
                                new Text({
                                  "style": (this.__k31 || (this.__k31 = new TextStyle({
                                    "color": new Color({
                                      "value": 0xFF2E8B6E
                                    }),
                                    "fontSize": 13,
                                    "fontWeight": FontWeight.w700
                                  }))),
                                  "data": this.vm.couponTitle
                                }),
                                (this.__k23 || (this.__k23 = new SizedBox({
                                  "height": 3
                                }))),
                                new Text({
                                  "style": (this.__k32 || (this.__k32 = new TextStyle({
                                    "color": new Color({
                                      "value": 0xFF2E8B6E
                                    }),
                                    "fontSize": 10.5
                                  }))),
                                  "data": this.vm.couponSub
                                })
                              ]
                            })
                          }),
                          (this.__k33 || (this.__k33 = new Icon({
                            "color": new Color({
                              "value": 0xFF8FC7B6
                            }),
                            "icon": Icons.confirmation_number_outlined,
                            "size": 20
                          })))
                        ]
                      })
                    })
                  })
                ]
              })
            }),
            new Container({
              "color": (this.__k34 || (this.__k34 = new Color({
                "value": 0xFF1A1A1A
              }))),
              "padding": (this.__k20 || (this.__k20 = EdgeInsets.fromLTRB({
                "bottom": 10,
                "left": 10,
                "right": 10,
                "top": 10
              }))),
              "child": new SizedBox({
                "height": 138,
                "child": new ListView({
                  "scrollDirection": Axis.horizontal,
                  "children": this._posters(this.vm)
                })
              })
            }),
            new Container({
              "color": Colors.white,
              "padding": (this.__k35 || (this.__k35 = EdgeInsets.fromLTRB({
                "bottom": 10,
                "left": 12,
                "right": 12,
                "top": 12
              }))),
              "child": new Column({
                "children": [
                  new Row({
                    "mainAxisAlignment": MainAxisAlignment.center,
                    "crossAxisAlignment": CrossAxisAlignment.end,
                    "children": [
                      new Text({
                        "style": (this.__k36 || (this.__k36 = new TextStyle({
                          "color": new Color({
                            "value": 0xFF222222
                          }),
                          "fontSize": 17,
                          "fontWeight": FontWeight.w700
                        }))),
                        "data": film.title
                      }),
                      (this.__k6 || (this.__k6 = new SizedBox({
                        "width": 6
                      }))),
                      new Text({
                        "style": (this.__k37 || (this.__k37 = new TextStyle({
                          "color": new Color({
                            "value": 0xFFF5A22B
                          }),
                          "fontSize": 15,
                          "fontWeight": FontWeight.w800
                        }))),
                        "data": film.score
                      }),
                      (this.__k38 || (this.__k38 = new SizedBox({
                        "width": 2
                      }))),
                      (this.__k39 || (this.__k39 = new Text({
                        "data": "电影评分",
                        "style": new TextStyle({
                          "fontSize": 10,
                          "color": new Color({
                            "value": 0xFFF5A22B
                          })
                        })
                      })))
                    ]
                  }),
                  (this.__k14 || (this.__k14 = new SizedBox({
                    "height": 4
                  }))),
                  new Text({
                    "maxLines": 1,
                    "overflow": TextOverflow.ellipsis,
                    "style": (this.__k40 || (this.__k40 = new TextStyle({
                      "color": new Color({
                        "value": 0xFF999999
                      }),
                      "fontSize": 11
                    }))),
                    "data": "140分钟 | " + film.tags[0] + " | " + film.stars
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

