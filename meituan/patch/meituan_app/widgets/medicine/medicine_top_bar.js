// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/widgets/medicine/medicine_top_bar.dart 自动生成
// 重新生成：dart run build_runner build

import { MedicineVm } from '../../viewmodels/medicine_vm.js';
import { AppNavigator } from '../../base/app_navigator.js';
import { Alignment, Axis, BorderRadius, BoxDecoration, BoxShape, Color, Column, Container, EdgeInsets, FontWeight, GestureDetector, Icon, Icons, InkWell, LinearGradient, ListView, Padding, Row, SafeArea, SizedBox, Spacer, StatelessWidget, Text, TextStyle } from '../../../flutter.js';

// 组件 MedicineTopBar
export class MedicineTopBar extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
  }
  _tabs(vm) {
    const out = [];
    for (let i = 0; (i < vm.tabs.length); (i++)) {
      const idx = i;
      const label = vm.tabs[i];
      const on = (vm.tab === idx);
      out.add(new GestureDetector({
        "onTap": () => { return vm.pickTab(idx); },
        "child": new Container({
          "margin": (this.__k0 || (this.__k0 = EdgeInsets.only({
            "right": 8
          }))),
          "padding": (this.__k1 || (this.__k1 = EdgeInsets.symmetric({
            "horizontal": 12,
            "vertical": 5
          }))),
          "decoration": on ? new BoxDecoration({
            "color": (this.__k2 || (this.__k2 = new Color({
              "value": 0xFFFFFFFF
            }))),
            "borderRadius": BorderRadius.circular({
              "radius": 16
            })
          }) : null,
          "child": new Row({
            "children": [
              ...(on ? [new Container({
                  "width": 16,
                  "height": 16,
                  "decoration": (this.__k3 || (this.__k3 = new BoxDecoration({
                    "color": new Color({
                      "value": 0xFFFFC93C
                    }),
                    "shape": BoxShape.circle
                  }))),
                  "alignment": Alignment.center,
                  "child": (this.__k4 || (this.__k4 = new Text({
                    "data": "😊",
                    "style": new TextStyle({
                      "fontSize": 9
                    })
                  })))
                })] : []),
              ...(on ? [(this.__k5 || (this.__k5 = new SizedBox({
                  "width": 4
                })))] : []),
              new Text({
                "style": new TextStyle({
                  "fontSize": 14,
                  "fontWeight": on ? FontWeight.w700 : FontWeight.w500,
                  "color": on ? (this.__k6 || (this.__k6 = new Color({
                    "value": 0xFF222222
                  }))) : (this.__k7 || (this.__k7 = new Color({
                    "value": 0xFF6B5A20
                  })))
                }),
                "data": label
              })
            ]
          })
        })
      }));
    }
    return out;
  }
  build(context) {
    return new Container({
      "decoration": (this.__k8 || (this.__k8 = new BoxDecoration({
        "gradient": new LinearGradient({
          "begin": Alignment.topCenter,
          "end": Alignment.bottomCenter,
          "colors": [
            new Color({
              "value": 0xFFFFE257
            }),
            new Color({
              "value": 0xFFFFF3C4
            }),
            new Color({
              "value": 0xFFFDF8E3
            })
          ]
        })
      }))),
      "padding": (this.__k9 || (this.__k9 = EdgeInsets.fromLTRB({
        "bottom": 8,
        "left": 12,
        "right": 12,
        "top": 0
      }))),
      "child": new SafeArea({
        "bottom": false,
        "left": false,
        "right": false,
        "child": new Padding({
          "padding": (this.__k10 || (this.__k10 = EdgeInsets.only({
            "top": 8
          }))),
          "child": new Column({
            "children": [
              new Row({
                "children": [
                  new InkWell({
                    "onTap": () => AppNavigator.back(),
                    "child": (this.__k11 || (this.__k11 = new Padding({
                      "child": new Icon({
                        "size": 20,
                        "color": new Color({
                          "value": 0xFF222222
                        }),
                        "icon": Icons.arrow_back_ios_new_rounded
                      }),
                      "padding": EdgeInsets.all({
                        "value": 2
                      })
                    })))
                  }),
                  (this.__k5 || (this.__k5 = new SizedBox({
                    "width": 4
                  }))),
                  (this.__k12 || (this.__k12 = new Text({
                    "data": "看病买药",
                    "style": new TextStyle({
                      "fontSize": 20,
                      "fontWeight": FontWeight.w800,
                      "color": new Color({
                        "value": 0xFF1F1F1F
                      })
                    })
                  }))),
                  (this.__k13 || (this.__k13 = new SizedBox({
                    "width": 6
                  }))),
                  (this.__k14 || (this.__k14 = new Icon({
                    "color": new Color({
                      "value": 0xFF4A4A4A
                    }),
                    "icon": Icons.location_on_outlined,
                    "size": 13
                  }))),
                  (this.__k15 || (this.__k15 = new Text({
                    "data": "跃新园小区",
                    "style": new TextStyle({
                      "fontSize": 12,
                      "color": new Color({
                        "value": 0xFF4A4A4A
                      })
                    })
                  }))),
                  (this.__k16 || (this.__k16 = new Icon({
                    "color": new Color({
                      "value": 0xFF4A4A4A
                    }),
                    "icon": Icons.chevron_right,
                    "size": 13
                  }))),
                  (this.__k17 || (this.__k17 = new Spacer({}))),
                  (this.__k18 || (this.__k18 = new Icon({
                    "color": new Color({
                      "value": 0xFF222222
                    }),
                    "icon": Icons.shopping_cart_outlined,
                    "size": 22
                  })))
                ]
              }),
              (this.__k19 || (this.__k19 = new SizedBox({
                "height": 8
              }))),
              new Container({
                "height": 40,
                "padding": (this.__k20 || (this.__k20 = EdgeInsets.fromLTRB({
                  "bottom": 0,
                  "left": 12,
                  "right": 6,
                  "top": 0
                }))),
                "decoration": new BoxDecoration({
                  "color": (this.__k2 || (this.__k2 = new Color({
                    "value": 0xFFFFFFFF
                  }))),
                  "borderRadius": BorderRadius.circular({
                    "radius": 20
                  })
                }),
                "child": new Row({
                  "children": [
                    (this.__k21 || (this.__k21 = new Icon({
                      "color": new Color({
                        "value": 0xFF9B9B9B
                      }),
                      "icon": Icons.search,
                      "size": 16
                    }))),
                    (this.__k13 || (this.__k13 = new SizedBox({
                      "width": 6
                    }))),
                    (this.__k22 || (this.__k22 = new Text({
                      "data": "布洛芬",
                      "style": new TextStyle({
                        "fontSize": 14,
                        "color": new Color({
                          "value": 0xFF9B9B9B
                        })
                      })
                    }))),
                    (this.__k5 || (this.__k5 = new SizedBox({
                      "width": 4
                    }))),
                    (this.__k23 || (this.__k23 = new Text({
                      "data": "🔥",
                      "style": new TextStyle({
                        "fontSize": 12
                      })
                    }))),
                    (this.__k17 || (this.__k17 = new Spacer({}))),
                    (this.__k24 || (this.__k24 = new Icon({
                      "color": new Color({
                        "value": 0xFF6F6F6F
                      }),
                      "icon": Icons.photo_camera_outlined,
                      "size": 18
                    }))),
                    (this.__k25 || (this.__k25 = new SizedBox({
                      "width": 8
                    }))),
                    (this.__k26 || (this.__k26 = new Text({
                      "data": "|",
                      "style": new TextStyle({
                        "fontSize": 12,
                        "color": new Color({
                          "value": 0xFFD5D5D5
                        })
                      })
                    }))),
                    (this.__k25 || (this.__k25 = new SizedBox({
                      "width": 8
                    }))),
                    (this.__k27 || (this.__k27 = new Text({
                      "data": "搜索",
                      "style": new TextStyle({
                        "fontSize": 15,
                        "fontWeight": FontWeight.w700,
                        "color": new Color({
                          "value": 0xFF222222
                        })
                      })
                    }))),
                    (this.__k5 || (this.__k5 = new SizedBox({
                      "width": 4
                    })))
                  ]
                })
              }),
              (this.__k28 || (this.__k28 = new SizedBox({
                "height": 10
              }))),
              new SizedBox({
                "height": 28,
                "child": new ListView({
                  "scrollDirection": Axis.horizontal,
                  "children": this._tabs(this.vm)
                })
              })
            ]
          })
        })
      })
    });
  }
}

