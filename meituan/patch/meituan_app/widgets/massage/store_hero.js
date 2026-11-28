// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/widgets/massage/store_hero.dart 自动生成
// 重新生成：dart run build_runner build

import { MassageVm } from '../../viewmodels/massage_vm.js';
import { AppNavigator } from '../../base/app_navigator.js';
import { Alignment, BorderRadius, BoxDecoration, BoxFit, BoxShape, Center, Color, Colors, Column, Container, CrossAxisAlignment, EdgeInsets, Expanded, FontWeight, GestureDetector, Icon, Icons, Image, LinearGradient, Positioned, Radius, Row, SizedBox, Spacer, Stack, StatelessWidget, Text, TextOverflow, TextStyle } from '../../../flutter.js';

// 组件 StoreHero
export class StoreHero extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
  }
  _circle(icon, tip) {
    return new GestureDetector({
      "onTap": () => AppNavigator.toast(tip),
      "child": new Container({
        "width": 32,
        "height": 32,
        "margin": (this.__k0 || (this.__k0 = EdgeInsets.only({
          "left": 8
        }))),
        "decoration": new BoxDecoration({
          "color": (this.__k1 || (this.__k1 = new Color({
            "value": 0x55000000
          }))),
          "shape": BoxShape.circle
        }),
        "alignment": Alignment.center,
        "child": new Icon({
          "size": 17,
          "color": Colors.white,
          "icon": icon
        })
      })
    });
  }
  _pill(text) {
    return new Container({
      "margin": (this.__k2 || (this.__k2 = EdgeInsets.only({
        "right": 6
      }))),
      "padding": (this.__k3 || (this.__k3 = EdgeInsets.symmetric({
        "horizontal": 5,
        "vertical": 2
      }))),
      "decoration": new BoxDecoration({
        "color": (this.__k4 || (this.__k4 = new Color({
          "value": 0x33FFFFFF
        }))),
        "borderRadius": BorderRadius.circular({
          "radius": 4
        })
      }),
      "child": new Text({
        "style": (this.__k5 || (this.__k5 = new TextStyle({
          "color": new Color({
            "value": 0xFFEFE2D8
          }),
          "fontSize": 10
        }))),
        "data": text
      })
    });
  }
  build(context) {
    return new Column({
      "children": [
        new SizedBox({
          "height": 330,
          "child": new Stack({
            "children": [
              Positioned.fill({
                "child": Image.asset({
                  "fit": BoxFit.cover,
                  "name": this.vm.shop.cover
                })
              }),
              Positioned.fill({
                "child": new Container({
                  "decoration": (this.__k6 || (this.__k6 = new BoxDecoration({
                    "gradient": new LinearGradient({
                      "begin": Alignment.topCenter,
                      "end": Alignment.bottomCenter,
                      "colors": [
                        new Color({
                          "value": 0x99000000
                        }),
                        new Color({
                          "value": 0x00000000
                        }),
                        new Color({
                          "value": 0xCC1A0E08
                        })
                      ],
                      "stops": [
                        0.0,
                        0.45,
                        1.0
                      ]
                    })
                  })))
                })
              }),
              new Positioned({
                "left": 6,
                "top": 40,
                "child": new GestureDetector({
                  "onTap": () => AppNavigator.back(),
                  "child": new Container({
                    "width": 32,
                    "height": 32,
                    "margin": (this.__k0 || (this.__k0 = EdgeInsets.only({
                      "left": 8
                    }))),
                    "decoration": new BoxDecoration({
                      "color": (this.__k1 || (this.__k1 = new Color({
                        "value": 0x55000000
                      }))),
                      "shape": BoxShape.circle
                    }),
                    "alignment": Alignment.center,
                    "child": (this.__k7 || (this.__k7 = new Icon({
                      "color": Colors.white,
                      "icon": Icons.arrow_back_ios_new_rounded,
                      "size": 17
                    })))
                  })
                })
              }),
              new Positioned({
                "right": 6,
                "top": 40,
                "child": new Row({
                  "children": [
                    this._circle(Icons.star_border_rounded, "已收藏"),
                    this._circle(Icons.ios_share_rounded, "分享给好友"),
                    this._circle(Icons.more_horiz, "更多操作")
                  ]
                })
              }),
              new Positioned({
                "left": 12,
                "bottom": 44,
                "child": new Container({
                  "padding": (this.__k8 || (this.__k8 = EdgeInsets.fromLTRB({
                    "bottom": 4,
                    "left": 8,
                    "right": 6,
                    "top": 4
                  }))),
                  "decoration": new BoxDecoration({
                    "color": (this.__k9 || (this.__k9 = new Color({
                      "value": 0xEEFFFFFF
                    }))),
                    "borderRadius": BorderRadius.circular({
                      "radius": 14
                    })
                  }),
                  "child": (this.__k10 || (this.__k10 = new Row({
                    "children": [
                      new Text({
                        "style": new TextStyle({
                          "fontSize": 11,
                          "fontWeight": FontWeight.w700,
                          "color": new Color({
                            "value": 0xFF333333
                          })
                        }),
                        "data": "封面"
                      }),
                      new SizedBox({
                        "width": 8
                      }),
                      new Text({
                        "style": new TextStyle({
                          "fontSize": 11,
                          "color": new Color({
                            "value": 0xFF666666
                          })
                        }),
                        "data": "视频"
                      }),
                      new SizedBox({
                        "width": 6
                      }),
                      new Text({
                        "style": new TextStyle({
                          "fontSize": 10,
                          "color": new Color({
                            "value": 0xFFCFCFCF
                          })
                        }),
                        "data": "|"
                      }),
                      new SizedBox({
                        "width": 6
                      }),
                      new Text({
                        "style": new TextStyle({
                          "fontSize": 11,
                          "color": new Color({
                            "value": 0xFF666666
                          })
                        }),
                        "data": "相册"
                      }),
                      new Icon({
                        "size": 12,
                        "color": new Color({
                          "value": 0xFF666666
                        }),
                        "icon": Icons.chevron_right
                      })
                    ]
                  })))
                })
              }),
              new Positioned({
                "left": 0,
                "right": 0,
                "bottom": 150,
                "child": new Center({
                  "child": new Container({
                    "padding": (this.__k11 || (this.__k11 = EdgeInsets.symmetric({
                      "horizontal": 10,
                      "vertical": 4
                    }))),
                    "decoration": new BoxDecoration({
                      "color": (this.__k12 || (this.__k12 = new Color({
                        "value": 0x44000000
                      }))),
                      "borderRadius": BorderRadius.circular({
                        "radius": 12
                      })
                    }),
                    "child": new Text({
                      "style": (this.__k13 || (this.__k13 = new TextStyle({
                        "color": new Color({
                          "value": 0xFFF0E4DA
                        }),
                        "fontSize": 10.5
                      }))),
                      "data": this.vm.servedTip
                    })
                  })
                })
              }),
              new Positioned({
                "left": 0,
                "right": 0,
                "bottom": 96,
                "child": new Center({
                  "child": new Text({
                    "style": (this.__k14 || (this.__k14 = new TextStyle({
                      "color": Colors.white,
                      "fontSize": 26,
                      "fontWeight": FontWeight.w800,
                      "letterSpacing": 2
                    }))),
                    "data": this.vm.brandLine
                  })
                })
              })
            ]
          })
        }),
        new Container({
          "padding": (this.__k15 || (this.__k15 = EdgeInsets.fromLTRB({
            "bottom": 14,
            "left": 14,
            "right": 14,
            "top": 16
          }))),
          "decoration": (this.__k16 || (this.__k16 = new BoxDecoration({
            "borderRadius": BorderRadius.vertical({
              "top": Radius.circular({
                "radius": 18
              })
            }),
            "gradient": new LinearGradient({
              "begin": Alignment.topCenter,
              "end": Alignment.bottomCenter,
              "colors": [
                new Color({
                  "value": 0xFF3A2318
                }),
                new Color({
                  "value": 0xFF2A1810
                })
              ]
            })
          }))),
          "child": new Column({
            "crossAxisAlignment": CrossAxisAlignment.start,
            "children": [
              new Row({
                "children": [
                  new Expanded({
                    "child": new Text({
                      "maxLines": 1,
                      "overflow": TextOverflow.ellipsis,
                      "style": (this.__k17 || (this.__k17 = new TextStyle({
                        "color": Colors.white,
                        "fontSize": 17.5,
                        "fontWeight": FontWeight.w800
                      }))),
                      "data": this.vm.shop.name
                    })
                  }),
                  new GestureDetector({
                    "onTap": () => AppNavigator.toast("查看全部团购"),
                    "child": new Row({
                      "children": [
                        new Text({
                          "style": (this.__k18 || (this.__k18 = new TextStyle({
                            "color": new Color({
                              "value": 0xFFD9C2B0
                            }),
                            "fontSize": 11.5
                          }))),
                          "data": this.vm.shop.cat
                        }),
                        (this.__k19 || (this.__k19 = new Icon({
                          "color": new Color({
                            "value": 0xFFD9C2B0
                          }),
                          "icon": Icons.chevron_right,
                          "size": 13
                        })))
                      ]
                    })
                  })
                ]
              }),
              (this.__k20 || (this.__k20 = new SizedBox({
                "height": 8
              }))),
              new Row({
                "children": [
                  new Container({
                    "padding": (this.__k21 || (this.__k21 = EdgeInsets.fromLTRB({
                      "bottom": 2,
                      "left": 5,
                      "right": 4,
                      "top": 2
                    }))),
                    "decoration": new BoxDecoration({
                      "color": (this.__k4 || (this.__k4 = new Color({
                        "value": 0x33FFFFFF
                      }))),
                      "borderRadius": BorderRadius.circular({
                        "radius": 4
                      })
                    }),
                    "child": new Text({
                      "style": (this.__k22 || (this.__k22 = new TextStyle({
                        "color": Colors.white,
                        "fontSize": 12,
                        "fontWeight": FontWeight.w800
                      }))),
                      "data": this.vm.shop.score
                    })
                  }),
                  (this.__k23 || (this.__k23 = new SizedBox({
                    "width": 4
                  }))),
                  (this.__k24 || (this.__k24 = new Icon({
                    "color": new Color({
                      "value": 0xFFFFC24D
                    }),
                    "icon": Icons.star,
                    "size": 12
                  }))),
                  (this.__k24 || (this.__k24 = new Icon({
                    "color": new Color({
                      "value": 0xFFFFC24D
                    }),
                    "icon": Icons.star,
                    "size": 12
                  }))),
                  (this.__k24 || (this.__k24 = new Icon({
                    "color": new Color({
                      "value": 0xFFFFC24D
                    }),
                    "icon": Icons.star,
                    "size": 12
                  }))),
                  (this.__k24 || (this.__k24 = new Icon({
                    "color": new Color({
                      "value": 0xFFFFC24D
                    }),
                    "icon": Icons.star,
                    "size": 12
                  }))),
                  (this.__k25 || (this.__k25 = new Icon({
                    "color": new Color({
                      "value": 0x66FFC24D
                    }),
                    "icon": Icons.star_half,
                    "size": 12
                  }))),
                  (this.__k26 || (this.__k26 = new SizedBox({
                    "width": 6
                  }))),
                  new GestureDetector({
                    "onTap": () => { this.vm.pickTab(1); },
                    "child": new Row({
                      "children": [
                        new Text({
                          "style": (this.__k18 || (this.__k18 = new TextStyle({
                            "color": new Color({
                              "value": 0xFFD9C2B0
                            }),
                            "fontSize": 11.5
                          }))),
                          "data": this.vm.shop.reviews
                        }),
                        (this.__k27 || (this.__k27 = new Icon({
                          "color": new Color({
                            "value": 0xFFD9C2B0
                          }),
                          "icon": Icons.chevron_right,
                          "size": 12
                        })))
                      ]
                    })
                  }),
                  (this.__k28 || (this.__k28 = new Spacer({})))
                ]
              }),
              (this.__k29 || (this.__k29 = new SizedBox({
                "height": 12
              }))),
              new Row({
                "children": [
                  (this.__k30 || (this.__k30 = new Text({
                    "data": "营业中",
                    "style": new TextStyle({
                      "fontSize": 12,
                      "fontWeight": FontWeight.w600,
                      "color": new Color({
                        "value": 0xFF7FD9A6
                      })
                    })
                  }))),
                  (this.__k26 || (this.__k26 = new SizedBox({
                    "width": 6
                  }))),
                  (this.__k31 || (this.__k31 = new Text({
                    "data": "08:00-24:00",
                    "style": new TextStyle({
                      "fontSize": 12,
                      "color": Colors.white
                    })
                  }))),
                  (this.__k32 || (this.__k32 = new SizedBox({
                    "width": 8
                  }))),
                  this._pill(this.vm.rooms),
                  this._pill(this.vm.park),
                  this._pill(this.vm.shower),
                  (this.__k28 || (this.__k28 = new Spacer({}))),
                  (this.__k33 || (this.__k33 = new Icon({
                    "color": new Color({
                      "value": 0xFFBFA595
                    }),
                    "icon": Icons.chevron_right,
                    "size": 14
                  })))
                ]
              }),
              (this.__k29 || (this.__k29 = new SizedBox({
                "height": 12
              }))),
              new GestureDetector({
                "onTap": () => AppNavigator.toast("已为你规划到店路线"),
                "child": new Row({
                  "children": [
                    new Expanded({
                      "child": new Text({
                        "maxLines": 1,
                        "overflow": TextOverflow.ellipsis,
                        "style": (this.__k34 || (this.__k34 = new TextStyle({
                          "color": Colors.white,
                          "fontSize": 13
                        }))),
                        "data": this.vm.address
                      })
                    }),
                    (this.__k33 || (this.__k33 = new Icon({
                      "color": new Color({
                        "value": 0xFFBFA595
                      }),
                      "icon": Icons.chevron_right,
                      "size": 14
                    })))
                  ]
                })
              }),
              (this.__k35 || (this.__k35 = new SizedBox({
                "height": 10
              }))),
              new Row({
                "children": [
                  new Expanded({
                    "child": new Text({
                      "maxLines": 1,
                      "overflow": TextOverflow.ellipsis,
                      "style": (this.__k36 || (this.__k36 = new TextStyle({
                        "color": new Color({
                          "value": 0xFFBFA595
                        }),
                        "fontSize": 11
                      }))),
                      "data": this.vm.drive
                    })
                  }),
                  new Column({
                    "children": [
                      new Container({
                        "width": 34,
                        "height": 34,
                        "decoration": new BoxDecoration({
                          "color": (this.__k4 || (this.__k4 = new Color({
                            "value": 0x33FFFFFF
                          }))),
                          "shape": BoxShape.circle
                        }),
                        "alignment": Alignment.center,
                        "child": (this.__k37 || (this.__k37 = new Icon({
                          "color": Colors.white,
                          "icon": Icons.local_taxi_outlined,
                          "size": 17
                        })))
                      }),
                      (this.__k38 || (this.__k38 = new SizedBox({
                        "height": 2
                      }))),
                      (this.__k39 || (this.__k39 = new Text({
                        "data": "打车",
                        "style": new TextStyle({
                          "fontSize": 9,
                          "color": new Color({
                            "value": 0xFFD9C2B0
                          })
                        })
                      })))
                    ]
                  }),
                  (this.__k40 || (this.__k40 = new SizedBox({
                    "width": 12
                  }))),
                  new Column({
                    "children": [
                      new Container({
                        "width": 34,
                        "height": 34,
                        "decoration": new BoxDecoration({
                          "color": (this.__k4 || (this.__k4 = new Color({
                            "value": 0x33FFFFFF
                          }))),
                          "shape": BoxShape.circle
                        }),
                        "alignment": Alignment.center,
                        "child": (this.__k41 || (this.__k41 = new Icon({
                          "color": Colors.white,
                          "icon": Icons.call_outlined,
                          "size": 17
                        })))
                      }),
                      (this.__k38 || (this.__k38 = new SizedBox({
                        "height": 2
                      }))),
                      (this.__k42 || (this.__k42 = new Text({
                        "data": "电话",
                        "style": new TextStyle({
                          "fontSize": 9,
                          "color": new Color({
                            "value": 0xFFD9C2B0
                          })
                        })
                      })))
                    ]
                  })
                ]
              }),
              (this.__k29 || (this.__k29 = new SizedBox({
                "height": 12
              }))),
              new GestureDetector({
                "onTap": () => AppNavigator.toast("找店指引待接入"),
                "child": new Row({
                  "children": [
                    (this.__k43 || (this.__k43 = new Icon({
                      "color": new Color({
                        "value": 0xFFD9C2B0
                      }),
                      "icon": Icons.directions_walk,
                      "size": 13
                    }))),
                    (this.__k23 || (this.__k23 = new SizedBox({
                      "width": 4
                    }))),
                    (this.__k44 || (this.__k44 = new Text({
                      "data": "找店指引",
                      "style": new TextStyle({
                        "fontSize": 11.5,
                        "color": new Color({
                          "value": 0xFFD9C2B0
                        })
                      })
                    }))),
                    (this.__k27 || (this.__k27 = new Icon({
                      "color": new Color({
                        "value": 0xFFD9C2B0
                      }),
                      "icon": Icons.chevron_right,
                      "size": 12
                    })))
                  ]
                })
              })
            ]
          })
        })
      ]
    });
  }
}

