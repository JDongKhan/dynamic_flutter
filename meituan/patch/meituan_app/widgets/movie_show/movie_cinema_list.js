// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/widgets/movie_show/movie_cinema_list.dart 自动生成
// 重新生成：dart run build_runner build

import { MovieShowVm } from '../../viewmodels/movie_show_vm.js';
import { MovieCinema } from '../../viewmodels/movie_show_vm.js';
import { AppNavigator } from '../../base/app_navigator.js';
import { Axis, Border, BorderRadius, BorderSide, BoxDecoration, Color, Colors, Column, Container, CrossAxisAlignment, EdgeInsets, Expanded, FontWeight, GestureDetector, HitTestBehavior, Icon, Icons, ListView, Radius, Row, SizedBox, Spacer, StatelessWidget, Text, TextOverflow, TextStyle, Wrap } from '../../../flutter.js';

// 组件 MovieCinemaList
export class MovieCinemaList extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
  }
  _dates(vm) {
    const out = [];
    for (let i = 0; (i < vm.dates.length); (i++)) {
      const idx = i;
      const label = vm.dates[i];
      const on = (vm.dateIndex === idx);
      out.add(new GestureDetector({
        "onTap": () => { return vm.pickDate(idx); },
        "child": new Container({
          "margin": (this.__k0 || (this.__k0 = EdgeInsets.only({
            "right": 20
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
                "value": 0xFF222222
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
  _tagChip(text) {
    let warm = (((text === "小吃") || (text === "可领2元券")) || (text === "券包2折起"));
    return new Container({
      "margin": (this.__k5 || (this.__k5 = EdgeInsets.only({
        "bottom": 2,
        "right": 4
      }))),
      "padding": (this.__k6 || (this.__k6 = EdgeInsets.symmetric({
        "horizontal": 4,
        "vertical": 1
      }))),
      "decoration": new BoxDecoration({
        "border": Border.all({
          "color": warm ? (this.__k7 || (this.__k7 = new Color({
            "value": 0xFFF2C79B
          }))) : (this.__k8 || (this.__k8 = new Color({
            "value": 0xFFBBD3F2
          })))
        }),
        "borderRadius": BorderRadius.circular({
          "radius": 3
        })
      }),
      "child": new Text({
        "style": new TextStyle({
          "fontSize": 9,
          "color": warm ? (this.__k9 || (this.__k9 = new Color({
            "value": 0xFFB57327
          }))) : (this.__k10 || (this.__k10 = new Color({
            "value": 0xFF4A7DBF
          })))
        }),
        "data": text
      })
    });
  }
  _tags(cinema) {
    const out = [];
    for (let i = 0; (i < cinema.tags.length); (i++)) {
      out.add(this._tagChip(cinema.tags[i]));
    }
    return out;
  }
  _showsText(cinema) {
    let text = "近期场次：";
    for (let i = 0; (i < cinema.shows.length); (i++)) {
      if ((i > 0)) {
        text = text + "  |  ";
      }
      text = text + cinema.shows[i];
    }
    return text;
  }
  _cinema(vm, index) {
    const cinema = vm.cinemas[index];
    const priceText = "¥" + cinema.price.toStringAsFixed(1) + "起";
    const showsText = this._showsText(cinema);
    return new GestureDetector({
      "onTap": () => { return vm.openCinema(index); },
      "behavior": HitTestBehavior.opaque,
      "child": new Container({
        "padding": (this.__k11 || (this.__k11 = EdgeInsets.fromLTRB({
          "bottom": 12,
          "left": 12,
          "right": 12,
          "top": 12
        }))),
        "decoration": (this.__k12 || (this.__k12 = new BoxDecoration({
          "border": new Border({
            "bottom": new BorderSide({
              "color": new Color({
                "value": 0xFFF2F2F2
              })
            })
          }),
          "color": Colors.white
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
                    "style": (this.__k13 || (this.__k13 = new TextStyle({
                      "color": new Color({
                        "value": 0xFF222222
                      }),
                      "fontSize": 15,
                      "fontWeight": FontWeight.w700
                    }))),
                    "data": cinema.name
                  })
                }),
                (this.__k14 || (this.__k14 = new SizedBox({
                  "width": 8
                }))),
                new Text({
                  "style": (this.__k15 || (this.__k15 = new TextStyle({
                    "color": new Color({
                      "value": 0xFFE23A2E
                    }),
                    "fontSize": 14,
                    "fontWeight": FontWeight.w800
                  }))),
                  "data": priceText
                })
              ]
            }),
            (this.__k16 || (this.__k16 = new SizedBox({
              "height": 5
            }))),
            new Row({
              "children": [
                new Expanded({
                  "child": new Text({
                    "maxLines": 1,
                    "overflow": TextOverflow.ellipsis,
                    "style": (this.__k17 || (this.__k17 = new TextStyle({
                      "color": new Color({
                        "value": 0xFF888888
                      }),
                      "fontSize": 11
                    }))),
                    "data": cinema.address
                  })
                }),
                (this.__k14 || (this.__k14 = new SizedBox({
                  "width": 8
                }))),
                new Text({
                  "style": (this.__k17 || (this.__k17 = new TextStyle({
                    "color": new Color({
                      "value": 0xFF888888
                    }),
                    "fontSize": 11
                  }))),
                  "data": cinema.distance
                })
              ]
            }),
            (this.__k18 || (this.__k18 = new SizedBox({
              "height": 6
            }))),
            new Wrap({
              "children": this._tags(cinema)
            }),
            (this.__k18 || (this.__k18 = new SizedBox({
              "height": 6
            }))),
            new Text({
              "style": (this.__k19 || (this.__k19 = new TextStyle({
                "color": new Color({
                  "value": 0xFF666666
                }),
                "fontSize": 11
              }))),
              "data": showsText
            })
          ]
        })
      })
    });
  }
  _cinemas(vm) {
    const out = [];
    for (let i = 0; (i < vm.cinemas.length); (i++)) {
      const idx = i;
      out.add(this._cinema(vm, idx));
    }
    return out;
  }
  build(context) {
    return new Container({
      "decoration": (this.__k20 || (this.__k20 = new BoxDecoration({
        "borderRadius": BorderRadius.vertical({
          "top": Radius.circular({
            "radius": 14
          })
        }),
        "color": Colors.white
      }))),
      "child": new Column({
        "children": [
          new SizedBox({
            "height": 52,
            "child": new ListView({
              "scrollDirection": Axis.horizontal,
              "padding": (this.__k21 || (this.__k21 = EdgeInsets.fromLTRB({
                "bottom": 0,
                "left": 12,
                "right": 12,
                "top": 12
              }))),
              "children": this._dates(this.vm)
            })
          }),
          new Container({
            "padding": (this.__k22 || (this.__k22 = EdgeInsets.fromLTRB({
              "bottom": 8,
              "left": 12,
              "right": 12,
              "top": 4
            }))),
            "decoration": (this.__k23 || (this.__k23 = new BoxDecoration({
              "border": new Border({
                "bottom": new BorderSide({
                  "color": new Color({
                    "value": 0xFFEDEDED
                  })
                }),
                "top": new BorderSide({
                  "color": new Color({
                    "value": 0xFFF4F4F4
                  })
                })
              })
            }))),
            "child": new Row({
              "children": [
                (this.__k24 || (this.__k24 = new Text({
                  "data": "南京全城",
                  "style": new TextStyle({
                    "fontSize": 12,
                    "color": new Color({
                      "value": 0xFF333333
                    })
                  })
                }))),
                (this.__k25 || (this.__k25 = new Icon({
                  "color": new Color({
                    "value": 0xFF333333
                  }),
                  "icon": Icons.arrow_drop_down,
                  "size": 14
                }))),
                (this.__k26 || (this.__k26 = new SizedBox({
                  "width": 16
                }))),
                (this.__k27 || (this.__k27 = new Text({
                  "data": "推荐排序",
                  "style": new TextStyle({
                    "fontSize": 12,
                    "color": new Color({
                      "value": 0xFF333333
                    })
                  })
                }))),
                (this.__k25 || (this.__k25 = new Icon({
                  "color": new Color({
                    "value": 0xFF333333
                  }),
                  "icon": Icons.arrow_drop_down,
                  "size": 14
                }))),
                (this.__k26 || (this.__k26 = new SizedBox({
                  "width": 16
                }))),
                (this.__k28 || (this.__k28 = new Text({
                  "data": "品牌",
                  "style": new TextStyle({
                    "fontSize": 12,
                    "color": new Color({
                      "value": 0xFF333333
                    })
                  })
                }))),
                (this.__k25 || (this.__k25 = new Icon({
                  "color": new Color({
                    "value": 0xFF333333
                  }),
                  "icon": Icons.arrow_drop_down,
                  "size": 14
                }))),
                (this.__k26 || (this.__k26 = new SizedBox({
                  "width": 16
                }))),
                (this.__k29 || (this.__k29 = new Text({
                  "data": "筛选",
                  "style": new TextStyle({
                    "fontSize": 12,
                    "color": new Color({
                      "value": 0xFF333333
                    })
                  })
                }))),
                (this.__k25 || (this.__k25 = new Icon({
                  "color": new Color({
                    "value": 0xFF333333
                  }),
                  "icon": Icons.arrow_drop_down,
                  "size": 14
                }))),
                (this.__k30 || (this.__k30 = new Spacer({}))),
                new GestureDetector({
                  "onTap": () => AppNavigator.toast("搜索影院待接入"),
                  "child": (this.__k31 || (this.__k31 = new Icon({
                    "color": new Color({
                      "value": 0xFF333333
                    }),
                    "icon": Icons.search,
                    "size": 18
                  })))
                })
              ]
            })
          }),
          new Column({
            "children": this._cinemas(this.vm)
          }),
          (this.__k18 || (this.__k18 = new SizedBox({
            "height": 6
          })))
        ]
      })
    });
  }
}

