// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/widgets/flash_store/store_nav.dart 自动生成
// 重新生成：dart run build_runner build

import { FlashStoreVm } from '../../viewmodels/flash_store_vm.js';
import { Alignment, BorderRadius, BoxDecoration, BoxFit, BoxShape, ClipRRect, Color, Colors, Column, Container, CrossAxisAlignment, EdgeInsets, Expanded, FontWeight, Image, InkWell, LinearGradient, MainAxisAlignment, Padding, Row, SizedBox, StatelessWidget, Text, TextOverflow, TextStyle } from '../../../flutter.js';

// 组件 ShopTabs
export class ShopTabs extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
  }
  _cells() {
    const out = [];
    for (let i = 0; (i < this.vm.tabs.length); (i++)) {
      const pos = i;
      const active = (pos === this.vm.tabIndex);
      const label = this.vm.tabs[pos];
      out.add(new Padding({
        "padding": (this.__k0 || (this.__k0 = EdgeInsets.only({
          "right": 18
        }))),
        "child": new InkWell({
          "onTap": () => { return this.vm.pickTab(pos); },
          "child": new Column({
            "crossAxisAlignment": CrossAxisAlignment.start,
            "children": [
              new Text({
                "style": new TextStyle({
                  "fontSize": 16,
                  "fontWeight": active ? FontWeight.w800 : FontWeight.w400,
                  "color": active ? (this.__k1 || (this.__k1 = new Color({
                    "value": 0xFF111111
                  }))) : (this.__k2 || (this.__k2 = new Color({
                    "value": 0xFF7A7A7A
                  })))
                }),
                "data": label
              }),
              (this.__k3 || (this.__k3 = new SizedBox({
                "height": 3
              }))),
              new Container({
                "width": 16,
                "height": 3,
                "decoration": new BoxDecoration({
                  "color": active ? (this.__k4 || (this.__k4 = new Color({
                    "value": 0xFFFFD400
                  }))) : (this.__k5 || (this.__k5 = new Color({
                    "value": 0x00000000
                  }))),
                  "borderRadius": BorderRadius.circular({
                    "radius": 2
                  })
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
      "color": Colors.white,
      "padding": (this.__k6 || (this.__k6 = EdgeInsets.fromLTRB({
        "bottom": 2,
        "left": 12,
        "right": 12,
        "top": 10
      }))),
      "child": new Row({
        "children": this._cells()
      })
    });
  }
}

// 组件 CatGrid
export class CatGrid extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.items = (args && args.items !== undefined) ? args.items : [];
  }
  _row(start) {
    const out = [];
    for (let i = start; (i < (start + 5)); (i++)) {
      if ((i >= this.items.length)) {
        break;
      }
      const cell = this.items[i];
      out.add(new Expanded({
        "child": new CatCell({
          "data": cell
        })
      }));
    }
    return out;
  }
  build(context) {
    return new Container({
      "color": Colors.white,
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
        "bottom": 8,
        "left": 6,
        "right": 6,
        "top": 10
      }))),
      "child": new Column({
        "children": [
          new Row({
            "crossAxisAlignment": CrossAxisAlignment.start,
            "children": this._row(0)
          }),
          (this.__k1 || (this.__k1 = new SizedBox({
            "height": 10
          }))),
          new Row({
            "crossAxisAlignment": CrossAxisAlignment.start,
            "children": this._row(5)
          }),
          (this.__k2 || (this.__k2 = new SizedBox({
            "height": 6
          }))),
          new Row({
            "mainAxisAlignment": MainAxisAlignment.center,
            "children": [
              new Container({
                "width": 14,
                "height": 3,
                "decoration": new BoxDecoration({
                  "color": (this.__k3 || (this.__k3 = new Color({
                    "value": 0xFFFFD400
                  }))),
                  "borderRadius": BorderRadius.circular({
                    "radius": 2
                  })
                })
              }),
              (this.__k4 || (this.__k4 = new SizedBox({
                "width": 4
              }))),
              new Container({
                "width": 8,
                "height": 3,
                "decoration": new BoxDecoration({
                  "color": (this.__k5 || (this.__k5 = new Color({
                    "value": 0xFFE3E3E3
                  }))),
                  "borderRadius": BorderRadius.circular({
                    "radius": 2
                  })
                })
              })
            ]
          })
        ]
      })
    });
  }
}

// 组件 CatCell
export class CatCell extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.data = (args && args.data !== undefined) ? args.data : new Map();
  }
  build(context) {
    const emoji = "" + __nn(__idx(this.data, "emoji"));
    const label = "" + __nn(__idx(this.data, "label"));
    const color = __nn(__idx(this.data, "color"));
    const bg = new Color({value: color});
    return new Column({
      "children": [
        new Container({
          "width": 54,
          "height": 54,
          "decoration": new BoxDecoration({
            "color": bg,
            "shape": BoxShape.circle
          }),
          "alignment": Alignment.center,
          "child": new Text({
            "style": (this.__k0 || (this.__k0 = new TextStyle({
              "fontSize": 26
            }))),
            "data": emoji
          })
        }),
        (this.__k1 || (this.__k1 = new SizedBox({
          "height": 5
        }))),
        new Text({
          "maxLines": 1,
          "overflow": TextOverflow.ellipsis,
          "style": (this.__k2 || (this.__k2 = new TextStyle({
            "color": new Color({
              "value": 0xFF333333
            }),
            "fontSize": 10.5
          }))),
          "data": label
        })
      ]
    });
  }
}

// 组件 ShopBanner
export class ShopBanner extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
  }
  build(context) {
    return new Container({
      "height": 108,
      "margin": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 8,
        "right": 8,
        "top": 8
      }))),
      "decoration": new BoxDecoration({
        "borderRadius": BorderRadius.circular({
          "radius": 12
        }),
        "color": Colors.white
      }),
      "child": new ClipRRect({
        "borderRadius": BorderRadius.circular({
          "radius": 12
        }),
        "child": new Row({
          "children": [
            new Expanded({
              "child": new Container({
                "padding": (this.__k1 || (this.__k1 = EdgeInsets.fromLTRB({
                  "bottom": 10,
                  "left": 12,
                  "right": 6,
                  "top": 10
                }))),
                "decoration": (this.__k2 || (this.__k2 = new BoxDecoration({
                  "gradient": new LinearGradient({
                    "colors": [
                      new Color({
                        "value": 0xFFE8F2FF
                      }),
                      new Color({
                        "value": 0xFFF7FBFF
                      })
                    ],
                    "begin": Alignment.topLeft,
                    "end": Alignment.bottomRight
                  })
                }))),
                "child": new Column({
                  "crossAxisAlignment": CrossAxisAlignment.start,
                  "mainAxisAlignment": MainAxisAlignment.center,
                  "children": [
                    new Row({
                      "children": [
                        new Container({
                          "padding": (this.__k3 || (this.__k3 = EdgeInsets.symmetric({
                            "horizontal": 4,
                            "vertical": 1
                          }))),
                          "decoration": new BoxDecoration({
                            "color": (this.__k4 || (this.__k4 = new Color({
                              "value": 0xFFFFD400
                            }))),
                            "borderRadius": BorderRadius.circular({
                              "radius": 3
                            })
                          }),
                          "child": (this.__k5 || (this.__k5 = new Text({
                            "data": "美团",
                            "style": new TextStyle({
                              "fontSize": 8,
                              "fontWeight": FontWeight.w700,
                              "color": new Color({
                                "value": 0xFF4A3700
                              })
                            })
                          })))
                        }),
                        (this.__k6 || (this.__k6 = new SizedBox({
                          "width": 4
                        }))),
                        new Container({
                          "padding": (this.__k3 || (this.__k3 = EdgeInsets.symmetric({
                            "horizontal": 4,
                            "vertical": 1
                          }))),
                          "decoration": new BoxDecoration({
                            "color": (this.__k7 || (this.__k7 = new Color({
                              "value": 0xFF2FB344
                            }))),
                            "borderRadius": BorderRadius.circular({
                              "radius": 3
                            })
                          }),
                          "child": (this.__k8 || (this.__k8 = new Text({
                            "data": "小象超市",
                            "style": new TextStyle({
                              "fontSize": 8,
                              "fontWeight": FontWeight.w700,
                              "color": Colors.white
                            })
                          })))
                        })
                      ]
                    }),
                    (this.__k9 || (this.__k9 = new SizedBox({
                      "height": 5
                    }))),
                    new Text({
                      "style": (this.__k10 || (this.__k10 = new TextStyle({
                        "color": new Color({
                          "value": 0xFF1B4E8C
                        }),
                        "fontSize": 17,
                        "fontWeight": FontWeight.w800
                      }))),
                      "data": this.vm.bannerTitle
                    }),
                    (this.__k11 || (this.__k11 = new SizedBox({
                      "height": 2
                    }))),
                    new Text({
                      "style": (this.__k12 || (this.__k12 = new TextStyle({
                        "color": new Color({
                          "value": 0xFF5A7FA8
                        }),
                        "fontSize": 10
                      }))),
                      "data": this.vm.bannerSub
                    }),
                    (this.__k13 || (this.__k13 = new SizedBox({
                      "height": 6
                    }))),
                    new Container({
                      "padding": (this.__k14 || (this.__k14 = EdgeInsets.symmetric({
                        "horizontal": 8,
                        "vertical": 3
                      }))),
                      "decoration": new BoxDecoration({
                        "color": (this.__k7 || (this.__k7 = new Color({
                          "value": 0xFF2FB344
                        }))),
                        "borderRadius": BorderRadius.circular({
                          "radius": 10
                        })
                      }),
                      "child": (this.__k15 || (this.__k15 = new Text({
                        "data": "立即抢购 ›",
                        "style": new TextStyle({
                          "fontSize": 9.5,
                          "fontWeight": FontWeight.w600,
                          "color": Colors.white
                        })
                      })))
                    })
                  ]
                })
              })
            }),
            new SizedBox({
              "width": 150,
              "child": Image.asset({
                "height": 108,
                "fit": BoxFit.cover,
                "name": this.vm.bannerImage
              })
            })
          ]
        })
      })
    });
  }
}

