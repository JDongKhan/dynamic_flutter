// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/widgets/medicine/medicine_deal_row.dart 自动生成
// 重新生成：dart run build_runner build

import { MedicineVm } from '../../viewmodels/medicine_vm.js';
import { MedicineDeal } from '../../viewmodels/medicine_vm.js';
import { BorderRadius, BoxDecoration, BoxFit, ClipRRect, Color, Colors, Column, Container, CrossAxisAlignment, EdgeInsets, Expanded, FontWeight, GestureDetector, HitTestBehavior, Image, IntrinsicHeight, MainAxisAlignment, Padding, Positioned, Row, SizedBox, Stack, StatelessWidget, Text, TextDecoration, TextOverflow, TextStyle } from '../../../flutter.js';

// 组件 MedicineDealRow
export class MedicineDealRow extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
  }
  _deals(vm) {
    const out = [];
    for (let i = 0; (i < vm.deals.length); (i++)) {
      const idx = i;
      const deal = vm.deals[i];
      const oldText = "¥" + deal.old.toStringAsFixed(1);
      const priceText = "¥" + deal.price.toStringAsFixed(1);
      if ((i > 0)) {
        out.add((this.__k0 || (this.__k0 = new SizedBox({
          "height": 10
        }))));
      }
      out.add(new GestureDetector({
        "onTap": () => { vm.openDeal(idx); },
        "behavior": HitTestBehavior.opaque,
        "child": new Row({
          "children": [
            new ClipRRect({
              "borderRadius": BorderRadius.circular({
                "radius": 6
              }),
              "child": Image.asset({
                "width": 40,
                "height": 40,
                "fit": BoxFit.cover,
                "name": deal.image
              })
            }),
            (this.__k1 || (this.__k1 = new SizedBox({
              "width": 8
            }))),
            new Expanded({
              "child": new Column({
                "crossAxisAlignment": CrossAxisAlignment.start,
                "children": [
                  new Text({
                    "maxLines": 1,
                    "overflow": TextOverflow.ellipsis,
                    "style": (this.__k2 || (this.__k2 = new TextStyle({
                      "color": new Color({
                        "value": 0xFF333333
                      }),
                      "fontSize": 12.5
                    }))),
                    "data": deal.title
                  }),
                  (this.__k3 || (this.__k3 = new SizedBox({
                    "height": 2
                  }))),
                  new Text({
                    "style": (this.__k4 || (this.__k4 = new TextStyle({
                      "color": new Color({
                        "value": 0xFFB0B0B0
                      }),
                      "decoration": TextDecoration.lineThrough,
                      "fontSize": 10
                    }))),
                    "data": oldText
                  })
                ]
              })
            }),
            (this.__k5 || (this.__k5 = new SizedBox({
              "width": 6
            }))),
            new Container({
              "padding": (this.__k6 || (this.__k6 = EdgeInsets.symmetric({
                "horizontal": 8,
                "vertical": 5
              }))),
              "decoration": new BoxDecoration({
                "color": (this.__k7 || (this.__k7 = new Color({
                  "value": 0xFFFFF0F3
                }))),
                "borderRadius": BorderRadius.circular({
                  "radius": 12
                })
              }),
              "child": new Text({
                "style": (this.__k8 || (this.__k8 = new TextStyle({
                  "color": new Color({
                    "value": 0xFFFF3B57
                  }),
                  "fontSize": 15,
                  "fontWeight": FontWeight.w800
                }))),
                "data": priceText
              })
            })
          ]
        })
      }));
    }
    return out;
  }
  build(context) {
    return new Padding({
      "padding": (this.__k9 || (this.__k9 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 10,
        "right": 10,
        "top": 10
      }))),
      "child": new IntrinsicHeight({
        "child": new Row({
          "crossAxisAlignment": CrossAxisAlignment.stretch,
          "children": [
            new Expanded({
              "flex": 5,
              "child": new Container({
                "padding": (this.__k10 || (this.__k10 = EdgeInsets.fromLTRB({
                  "bottom": 10,
                  "left": 10,
                  "right": 10,
                  "top": 10
                }))),
                "decoration": new BoxDecoration({
                  "color": Colors.white,
                  "borderRadius": BorderRadius.circular({
                    "radius": 14
                  })
                }),
                "child": new Column({
                  "crossAxisAlignment": CrossAxisAlignment.start,
                  "children": [
                    new Row({
                      "children": [
                        (this.__k11 || (this.__k11 = new Text({
                          "data": "美团补贴",
                          "style": new TextStyle({
                            "fontSize": 15,
                            "fontWeight": FontWeight.w800,
                            "color": new Color({
                              "value": 0xFF222222
                            })
                          })
                        }))),
                        (this.__k5 || (this.__k5 = new SizedBox({
                          "width": 6
                        }))),
                        new Container({
                          "padding": (this.__k12 || (this.__k12 = EdgeInsets.symmetric({
                            "horizontal": 6,
                            "vertical": 2
                          }))),
                          "decoration": new BoxDecoration({
                            "color": (this.__k13 || (this.__k13 = new Color({
                              "value": 0xFFFF3B2F
                            }))),
                            "borderRadius": BorderRadius.circular({
                              "radius": 8
                            })
                          }),
                          "child": (this.__k14 || (this.__k14 = new Text({
                            "data": "抢大额券",
                            "style": new TextStyle({
                              "fontSize": 9,
                              "color": Colors.white
                            })
                          })))
                        })
                      ]
                    }),
                    (this.__k15 || (this.__k15 = new SizedBox({
                      "height": 8
                    }))),
                    new Column({
                      "children": this._deals(this.vm)
                    })
                  ]
                })
              })
            }),
            (this.__k1 || (this.__k1 = new SizedBox({
              "width": 8
            }))),
            new Expanded({
              "flex": 5,
              "child": new ClipRRect({
                "borderRadius": BorderRadius.circular({
                  "radius": 14
                }),
                "child": new Stack({
                  "children": [
                    Positioned.fill({
                      "child": Image.asset({
                        "fit": BoxFit.cover,
                        "name": this.vm.bannerImage
                      })
                    }),
                    new Positioned({
                      "left": 0,
                      "right": 0,
                      "bottom": 8,
                      "child": new Row({
                        "mainAxisAlignment": MainAxisAlignment.center,
                        "children": [
                          new Container({
                            "width": 12,
                            "height": 3,
                            "decoration": new BoxDecoration({
                              "color": Colors.white,
                              "borderRadius": BorderRadius.circular({
                                "radius": 2
                              })
                            })
                          }),
                          (this.__k16 || (this.__k16 = new SizedBox({
                            "width": 4
                          }))),
                          new Container({
                            "width": 4,
                            "height": 3,
                            "decoration": new BoxDecoration({
                              "color": (this.__k17 || (this.__k17 = new Color({
                                "value": 0x99FFFFFF
                              }))),
                              "borderRadius": BorderRadius.circular({
                                "radius": 2
                              })
                            })
                          }),
                          (this.__k16 || (this.__k16 = new SizedBox({
                            "width": 4
                          }))),
                          new Container({
                            "width": 4,
                            "height": 3,
                            "decoration": new BoxDecoration({
                              "color": (this.__k17 || (this.__k17 = new Color({
                                "value": 0x99FFFFFF
                              }))),
                              "borderRadius": BorderRadius.circular({
                                "radius": 2
                              })
                            })
                          })
                        ]
                      })
                    })
                  ]
                })
              })
            })
          ]
        })
      })
    });
  }
}

