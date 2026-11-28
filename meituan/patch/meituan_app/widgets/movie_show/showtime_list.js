// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/widgets/movie_show/showtime_list.dart 自动生成
// 重新生成：dart run build_runner build

import { MovieShowVm } from '../../viewmodels/movie_show_vm.js';
import { ShowTime } from '../../viewmodels/movie_show_vm.js';
import { AppNavigator } from '../../base/app_navigator.js';
import { Border, BorderRadius, BorderSide, BoxDecoration, Color, Colors, Column, Container, CrossAxisAlignment, EdgeInsets, Expanded, FontWeight, GestureDetector, Icon, Icons, Padding, Row, SizedBox, StatelessWidget, Text, TextOverflow, TextStyle } from '../../../flutter.js';

// 组件 ShowtimeList
export class ShowtimeList extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
  }
  _dates(vm) {
    const out = [];
    const labels = ["今天11月28日", "明天11月29日", "后天11月30日"];
    for (let i = 0; (i < labels.length); (i++)) {
      const idx = i;
      const label = labels[i];
      const on = (vm.dateIndex === idx);
      out.add(new GestureDetector({
        "onTap": () => { return vm.pickDate(idx); },
        "child": new Container({
          "margin": (this.__k0 || (this.__k0 = EdgeInsets.only({
            "right": 24
          }))),
          "padding": (this.__k1 || (this.__k1 = EdgeInsets.only({
            "bottom": 6
          }))),
          "decoration": on ? (this.__k2 || (this.__k2 = new BoxDecoration({
            "border": new Border({
              "bottom": new BorderSide({
                "color": new Color({
                  "value": 0xFFE23A2E
                }),
                "width": 2
              })
            })
          }))) : null,
          "child": new Text({
            "style": new TextStyle({
              "fontSize": 14,
              "fontWeight": on ? FontWeight.w700 : FontWeight.w500,
              "color": on ? (this.__k3 || (this.__k3 = new Color({
                "value": 0xFFE23A2E
              }))) : (this.__k4 || (this.__k4 = new Color({
                "value": 0xFF555555
              })))
            }),
            "data": label
          })
        })
      }));
    }
    return out;
  }
  _shows(vm) {
    const out = [];
    for (let i = 0; (i < vm.showTimes.length); (i++)) {
      const idx = i;
      const show = vm.showTimes[i];
      const priceText = "¥" + show.price.toStringAsFixed(1) + "起";
      out.add(new Container({
        "padding": (this.__k5 || (this.__k5 = EdgeInsets.fromLTRB({
          "bottom": 14,
          "left": 12,
          "right": 12,
          "top": 14
        }))),
        "decoration": (this.__k6 || (this.__k6 = new BoxDecoration({
          "border": new Border({
            "bottom": new BorderSide({
              "color": new Color({
                "value": 0xFFF4F4F4
              })
            })
          })
        }))),
        "child": new Row({
          "children": [
            new SizedBox({
              "width": 96,
              "child": new Column({
                "crossAxisAlignment": CrossAxisAlignment.start,
                "children": [
                  new Text({
                    "style": (this.__k7 || (this.__k7 = new TextStyle({
                      "color": new Color({
                        "value": 0xFF222222
                      }),
                      "fontSize": 22,
                      "fontWeight": FontWeight.w600
                    }))),
                    "data": show.time
                  }),
                  (this.__k8 || (this.__k8 = new SizedBox({
                    "height": 2
                  }))),
                  new Text({
                    "style": (this.__k9 || (this.__k9 = new TextStyle({
                      "color": new Color({
                        "value": 0xFF999999
                      }),
                      "fontSize": 11
                    }))),
                    "data": show.end
                  })
                ]
              })
            }),
            new Expanded({
              "child": new Column({
                "crossAxisAlignment": CrossAxisAlignment.start,
                "children": [
                  new Text({
                    "style": (this.__k10 || (this.__k10 = new TextStyle({
                      "color": new Color({
                        "value": 0xFF222222
                      }),
                      "fontSize": 14
                    }))),
                    "data": show.lang
                  }),
                  (this.__k8 || (this.__k8 = new SizedBox({
                    "height": 2
                  }))),
                  new Text({
                    "style": (this.__k9 || (this.__k9 = new TextStyle({
                      "color": new Color({
                        "value": 0xFF999999
                      }),
                      "fontSize": 11
                    }))),
                    "data": show.hall
                  })
                ]
              })
            }),
            new Column({
              "crossAxisAlignment": CrossAxisAlignment.end,
              "children": [
                new Text({
                  "style": (this.__k11 || (this.__k11 = new TextStyle({
                    "color": new Color({
                      "value": 0xFFE23A2E
                    }),
                    "fontSize": 14,
                    "fontWeight": FontWeight.w600
                  }))),
                  "data": priceText
                }),
                (this.__k12 || (this.__k12 = new SizedBox({
                  "height": 6
                }))),
                new GestureDetector({
                  "onTap": () => { return vm.buyShow(idx); },
                  "child": new Container({
                    "padding": (this.__k13 || (this.__k13 = EdgeInsets.symmetric({
                      "horizontal": 18,
                      "vertical": 5
                    }))),
                    "decoration": new BoxDecoration({
                      "border": Border.all({
                        "color": (this.__k3 || (this.__k3 = new Color({
                          "value": 0xFFE23A2E
                        })))
                      }),
                      "borderRadius": BorderRadius.circular({
                        "radius": 14
                      })
                    }),
                    "child": (this.__k14 || (this.__k14 = new Text({
                      "data": "购票",
                      "style": new TextStyle({
                        "fontSize": 12.5,
                        "color": new Color({
                          "value": 0xFFE23A2E
                        })
                      })
                    })))
                  })
                })
              ]
            })
          ]
        })
      }));
    }
    return out;
  }
  build(context) {
    return new Column({
      "children": [
        new Container({
          "color": Colors.white,
          "padding": (this.__k15 || (this.__k15 = EdgeInsets.fromLTRB({
            "bottom": 0,
            "left": 12,
            "right": 12,
            "top": 10
          }))),
          "child": new Row({
            "children": this._dates(this.vm)
          })
        }),
        new Container({
          "color": Colors.white,
          "padding": (this.__k16 || (this.__k16 = EdgeInsets.fromLTRB({
            "bottom": 10,
            "left": 12,
            "right": 12,
            "top": 10
          }))),
          "child": new Column({
            "children": [
              new Row({
                "children": [
                  new Container({
                    "padding": (this.__k17 || (this.__k17 = EdgeInsets.symmetric({
                      "horizontal": 5,
                      "vertical": 2
                    }))),
                    "decoration": new BoxDecoration({
                      "color": (this.__k18 || (this.__k18 = new Color({
                        "value": 0xFFBBD3F2
                      }))),
                      "borderRadius": BorderRadius.circular({
                        "radius": 3
                      })
                    }),
                    "child": (this.__k19 || (this.__k19 = new Text({
                      "data": "活动",
                      "style": new TextStyle({
                        "fontSize": 9.5,
                        "color": new Color({
                          "value": 0xFF2F5FA0
                        })
                      })
                    })))
                  }),
                  (this.__k20 || (this.__k20 = new SizedBox({
                    "width": 8
                  }))),
                  new Expanded({
                    "child": new Text({
                      "maxLines": 1,
                      "overflow": TextOverflow.ellipsis,
                      "style": (this.__k21 || (this.__k21 = new TextStyle({
                        "color": new Color({
                          "value": 0xFF666666
                        }),
                        "fontSize": 11.5
                      }))),
                      "data": this.vm.activityText
                    })
                  }),
                  new Text({
                    "style": (this.__k9 || (this.__k9 = new TextStyle({
                      "color": new Color({
                        "value": 0xFF999999
                      }),
                      "fontSize": 11
                    }))),
                    "data": this.vm.activityMore
                  }),
                  (this.__k22 || (this.__k22 = new Icon({
                    "color": new Color({
                      "value": 0xFF999999
                    }),
                    "icon": Icons.chevron_right,
                    "size": 12
                  })))
                ]
              }),
              (this.__k23 || (this.__k23 = new SizedBox({
                "height": 10
              }))),
              new Row({
                "children": [
                  new Container({
                    "padding": (this.__k17 || (this.__k17 = EdgeInsets.symmetric({
                      "horizontal": 5,
                      "vertical": 2
                    }))),
                    "decoration": new BoxDecoration({
                      "color": (this.__k24 || (this.__k24 = new Color({
                        "value": 0xFFF7D7CF
                      }))),
                      "borderRadius": BorderRadius.circular({
                        "radius": 3
                      })
                    }),
                    "child": (this.__k25 || (this.__k25 = new Text({
                      "data": "领券",
                      "style": new TextStyle({
                        "fontSize": 9.5,
                        "color": new Color({
                          "value": 0xFFB4522B
                        })
                      })
                    })))
                  }),
                  (this.__k20 || (this.__k20 = new SizedBox({
                    "width": 8
                  }))),
                  (this.__k26 || (this.__k26 = new Expanded({
                    "child": new Text({
                      "maxLines": 1,
                      "overflow": TextOverflow.ellipsis,
                      "style": new TextStyle({
                        "fontSize": 11.5,
                        "color": new Color({
                          "value": 0xFFE23A2E
                        })
                      }),
                      "data": "限时领券，即领即用，买票更优惠"
                    })
                  }))),
                  new Text({
                    "style": (this.__k9 || (this.__k9 = new TextStyle({
                      "color": new Color({
                        "value": 0xFF999999
                      }),
                      "fontSize": 11
                    }))),
                    "data": this.vm.couponCount
                  }),
                  (this.__k22 || (this.__k22 = new Icon({
                    "color": new Color({
                      "value": 0xFF999999
                    }),
                    "icon": Icons.chevron_right,
                    "size": 12
                  })))
                ]
              })
            ]
          })
        }),
        new Container({
          "color": Colors.white,
          "child": new Column({
            "children": this._shows(this.vm)
          })
        }),
        (this.__k12 || (this.__k12 = new SizedBox({
          "height": 6
        }))),
        new Padding({
          "padding": (this.__k27 || (this.__k27 = EdgeInsets.only({
            "bottom": 10
          }))),
          "child": new GestureDetector({
            "onTap": () => AppNavigator.toast("已展开更多场次"),
            "child": (this.__k28 || (this.__k28 = new Text({
              "data": "查看更多场次",
              "style": new TextStyle({
                "fontSize": 11.5,
                "color": new Color({
                  "value": 0xFF999999
                })
              })
            })))
          })
        })
      ]
    });
  }
}

