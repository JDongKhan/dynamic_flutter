// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/widgets/flash_market/market_top_bar.dart 自动生成
// 重新生成：dart run build_runner build

import { FlashStoreVm } from '../../viewmodels/flash_store_vm.js';
import { MarketCat } from '../../viewmodels/flash_store_vm.js';
import { AppNavigator } from '../../base/app_navigator.js';
import { Alignment, Axis, Border, BorderRadius, BoxDecoration, BoxShape, Clip, Color, Colors, Column, Container, EdgeInsets, Expanded, FontWeight, GestureDetector, HitTestBehavior, Icon, Icons, InkWell, LinearGradient, ListView, MainAxisAlignment, Padding, Positioned, Row, SafeArea, SizedBox, Stack, StatelessWidget, Text, TextOverflow, TextStyle } from '../../../flutter.js';

// 组件 MarketTopBar
export class MarketTopBar extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
  }
  _cats(vm) {
    const out = [];
    for (let i = 0; (i < vm.marketCats.length); (i++)) {
      const idx = i;
      const cat = vm.marketCats[i];
      const on = (vm.marketNavIndex === idx);
      out.add(new GestureDetector({
        "onTap": () => { return vm.pickMarketNav(idx); },
        "behavior": HitTestBehavior.opaque,
        "child": new Container({
          "width": 62,
          "margin": (this.__k0 || (this.__k0 = EdgeInsets.only({
            "right": 4
          }))),
          "child": new Column({
            "children": [
              new Container({
                "width": 54,
                "height": 54,
                "decoration": new BoxDecoration({
                  "color": (this.__k1 || (this.__k1 = new Color({
                    "value": 0xFFF2F8F0
                  }))),
                  "shape": BoxShape.circle,
                  "border": Border.all({
                    "color": on ? (this.__k2 || (this.__k2 = new Color({
                      "value": 0xFF2FA34A
                    }))) : (this.__k3 || (this.__k3 = new Color({
                      "value": 0x00000000
                    }))),
                    "width": 2
                  })
                }),
                "alignment": Alignment.center,
                "child": new Text({
                  "style": (this.__k4 || (this.__k4 = new TextStyle({
                    "fontSize": 26
                  }))),
                  "data": cat.emoji
                })
              }),
              (this.__k5 || (this.__k5 = new SizedBox({
                "height": 4
              }))),
              new Container({
                "padding": (this.__k6 || (this.__k6 = EdgeInsets.symmetric({
                  "horizontal": 4,
                  "vertical": 1
                }))),
                "decoration": on ? new BoxDecoration({
                  "color": (this.__k2 || (this.__k2 = new Color({
                    "value": 0xFF2FA34A
                  }))),
                  "borderRadius": BorderRadius.circular({
                    "radius": 6
                  })
                }) : null,
                "child": new Text({
                  "maxLines": 1,
                  "overflow": TextOverflow.ellipsis,
                  "style": new TextStyle({
                    "fontSize": 10.5,
                    "fontWeight": on ? FontWeight.w700 : FontWeight.w500,
                    "color": on ? Colors.white : (this.__k7 || (this.__k7 = new Color({
                      "value": 0xFF333333
                    })))
                  }),
                  "data": cat.label
                })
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
              "value": 0xFFE9F6E7
            }),
            new Color({
              "value": 0xFFF6FBF4
            }),
            new Color({
              "value": 0xFFFFFFFF
            })
          ]
        })
      }))),
      "padding": (this.__k9 || (this.__k9 = EdgeInsets.fromLTRB({
        "bottom": 6,
        "left": 10,
        "right": 8,
        "top": 6
      }))),
      "child": new SafeArea({
        "bottom": false,
        "left": false,
        "right": false,
        "child": new Column({
          "children": [
            new Row({
              "children": [
                new InkWell({
                  "onTap": () => AppNavigator.back(),
                  "child": (this.__k10 || (this.__k10 = new Padding({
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
                (this.__k11 || (this.__k11 = new SizedBox({
                  "width": 4
                }))),
                new Expanded({
                  "child": new Container({
                    "height": 40,
                    "padding": (this.__k12 || (this.__k12 = EdgeInsets.fromLTRB({
                      "bottom": 0,
                      "left": 12,
                      "right": 4,
                      "top": 0
                    }))),
                    "decoration": new BoxDecoration({
                      "color": Colors.white,
                      "borderRadius": BorderRadius.circular({
                        "radius": 20
                      })
                    }),
                    "child": new Row({
                      "children": [
                        (this.__k13 || (this.__k13 = new Icon({
                          "color": new Color({
                            "value": 0xFF9B9B9B
                          }),
                          "icon": Icons.search,
                          "size": 16
                        }))),
                        (this.__k14 || (this.__k14 = new SizedBox({
                          "width": 6
                        }))),
                        new Expanded({
                          "child": new Text({
                            "maxLines": 1,
                            "overflow": TextOverflow.ellipsis,
                            "style": (this.__k15 || (this.__k15 = new TextStyle({
                              "color": new Color({
                                "value": 0xFF9B9B9B
                              }),
                              "fontSize": 13
                            }))),
                            "data": this.vm.marketHint
                          })
                        }),
                        (this.__k14 || (this.__k14 = new SizedBox({
                          "width": 6
                        }))),
                        (this.__k16 || (this.__k16 = new Text({
                          "data": "搜索",
                          "style": new TextStyle({
                            "fontSize": 14,
                            "fontWeight": FontWeight.w700,
                            "color": new Color({
                              "value": 0xFF2FA34A
                            })
                          })
                        }))),
                        (this.__k14 || (this.__k14 = new SizedBox({
                          "width": 6
                        })))
                      ]
                    })
                  })
                }),
                (this.__k17 || (this.__k17 = new SizedBox({
                  "width": 10
                }))),
                new GestureDetector({
                  "onTap": () => { return this.vm.openCartPage(); },
                  "behavior": HitTestBehavior.opaque,
                  "child": new Stack({
                    "clipBehavior": Clip.none,
                    "children": [
                      (this.__k18 || (this.__k18 = new Icon({
                        "color": new Color({
                          "value": 0xFF222222
                        }),
                        "icon": Icons.shopping_cart_outlined,
                        "size": 24
                      }))),
                      new Positioned({
                        "right": (-6),
                        "top": (-4),
                        "child": new Container({
                          "padding": (this.__k19 || (this.__k19 = EdgeInsets.symmetric({
                            "horizontal": 4,
                            "vertical": 0
                          }))),
                          "decoration": new BoxDecoration({
                            "color": (this.__k20 || (this.__k20 = new Color({
                              "value": 0xFFFF3B2F
                            }))),
                            "borderRadius": BorderRadius.circular({
                              "radius": 8
                            })
                          }),
                          "child": new Text({
                            "style": (this.__k21 || (this.__k21 = new TextStyle({
                              "color": Colors.white,
                              "fontSize": 9
                            }))),
                            "data": this.vm.checkedCountText
                          })
                        })
                      })
                    ]
                  })
                })
              ]
            }),
            (this.__k22 || (this.__k22 = new SizedBox({
              "height": 8
            }))),
            new SizedBox({
              "height": 78,
              "child": new Row({
                "children": [
                  new Expanded({
                    "child": new ListView({
                      "scrollDirection": Axis.horizontal,
                      "children": this._cats(this.vm)
                    })
                  }),
                  (this.__k11 || (this.__k11 = new SizedBox({
                    "width": 4
                  }))),
                  (this.__k23 || (this.__k23 = new SizedBox({
                    "child": new Column({
                      "mainAxisAlignment": MainAxisAlignment.center,
                      "children": [
                        new Icon({
                          "size": 16,
                          "color": new Color({
                            "value": 0xFF666666
                          }),
                          "icon": Icons.unfold_more
                        }),
                        new Text({
                          "style": new TextStyle({
                            "fontSize": 9,
                            "color": new Color({
                              "value": 0xFF666666
                            })
                          }),
                          "data": "展开"
                        })
                      ]
                    }),
                    "width": 24
                  })))
                ]
              })
            })
          ]
        })
      })
    });
  }
}

