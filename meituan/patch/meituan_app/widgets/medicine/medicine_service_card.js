// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/widgets/medicine/medicine_service_card.dart 自动生成
// 重新生成：dart run build_runner build

import { MedicineVm } from '../../viewmodels/medicine_vm.js';
import { MedicineService } from '../../viewmodels/medicine_vm.js';
import { Alignment, BorderRadius, BoxDecoration, Clip, Color, Colors, Column, Container, EdgeInsets, Expanded, FontWeight, GestureDetector, HitTestBehavior, Icon, Icons, MainAxisAlignment, Positioned, Row, SizedBox, Spacer, Stack, StatelessWidget, Text, TextStyle } from '../../../flutter.js';

// 组件 MedicineServiceCard
export class MedicineServiceCard extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
  }
  _cell(vm, index) {
    const svc = vm.services[index];
    const hot = (svc.badge === "甲乙流");
    return new Expanded({
      "child": new GestureDetector({
        "onTap": () => { vm.openCat(index); },
        "behavior": HitTestBehavior.opaque,
        "child": new Column({
          "children": [
            new SizedBox({
              "height": 58,
              "child": new Stack({
                "clipBehavior": Clip.none,
                "children": [
                  new Container({
                    "width": 58,
                    "height": 58,
                    "decoration": new BoxDecoration({
                      "color": (this.__k0 || (this.__k0 = new Color({
                        "value": 0xFFF7F4EA
                      }))),
                      "borderRadius": BorderRadius.circular({
                        "radius": 12
                      })
                    }),
                    "alignment": Alignment.center,
                    "child": new Text({
                      "style": (this.__k1 || (this.__k1 = new TextStyle({
                        "fontSize": 30
                      }))),
                      "data": svc.emoji
                    })
                  }),
                  ...((svc.badge !== "") ? [new Positioned({
                      "left": 0,
                      "top": (-4),
                      "child": new Container({
                        "padding": (this.__k2 || (this.__k2 = EdgeInsets.symmetric({
                          "horizontal": 4,
                          "vertical": 1
                        }))),
                        "decoration": new BoxDecoration({
                          "color": hot ? (this.__k3 || (this.__k3 = new Color({
                            "value": 0xFFFF3A26
                          }))) : (this.__k4 || (this.__k4 = new Color({
                            "value": 0xFFFFD400
                          }))),
                          "borderRadius": BorderRadius.circular({
                            "radius": 3
                          })
                        }),
                        "child": new Text({
                          "style": new TextStyle({
                            "fontSize": 8,
                            "color": hot ? Colors.white : (this.__k5 || (this.__k5 = new Color({
                              "value": 0xFF6B4A00
                            })))
                          }),
                          "data": svc.badge
                        })
                      })
                    })] : [])
                ]
              })
            }),
            (this.__k6 || (this.__k6 = new SizedBox({
              "height": 6
            }))),
            new Text({
              "style": (this.__k7 || (this.__k7 = new TextStyle({
                "color": new Color({
                  "value": 0xFF333333
                }),
                "fontSize": 11.5
              }))),
              "data": svc.label
            })
          ]
        })
      })
    });
  }
  _row(vm, start) {
    const out = [];
    for (let i = start; (i < (start + 5)); (i++)) {
      if ((i < vm.services.length)) {
        out.add(this._cell(vm, i));
      }
    }
    return out;
  }
  build(context) {
    return new Container({
      "margin": (this.__k8 || (this.__k8 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 10,
        "right": 10,
        "top": 10
      }))),
      "padding": (this.__k9 || (this.__k9 = EdgeInsets.fromLTRB({
        "bottom": 10,
        "left": 12,
        "right": 12,
        "top": 12
      }))),
      "decoration": new BoxDecoration({
        "color": Colors.white,
        "borderRadius": BorderRadius.circular({
          "radius": 14
        })
      }),
      "child": new Column({
        "children": [
          new Row({
            "children": [
              (this.__k10 || (this.__k10 = new Text({
                "data": "24h",
                "style": new TextStyle({
                  "fontSize": 19,
                  "fontWeight": FontWeight.w900,
                  "color": new Color({
                    "value": 0xFFFF9500
                  })
                })
              }))),
              (this.__k11 || (this.__k11 = new Text({
                "data": "服务",
                "style": new TextStyle({
                  "fontSize": 19,
                  "fontWeight": FontWeight.w900,
                  "color": new Color({
                    "value": 0xFF222222
                  })
                })
              }))),
              (this.__k12 || (this.__k12 = new Spacer({}))),
              new Container({
                "padding": (this.__k13 || (this.__k13 = EdgeInsets.symmetric({
                  "horizontal": 8,
                  "vertical": 4
                }))),
                "decoration": new BoxDecoration({
                  "color": (this.__k14 || (this.__k14 = new Color({
                    "value": 0xFFFFF8E0
                  }))),
                  "borderRadius": BorderRadius.circular({
                    "radius": 12
                  })
                }),
                "child": new Row({
                  "children": [
                    new Text({
                      "style": (this.__k15 || (this.__k15 = new TextStyle({
                        "color": new Color({
                          "value": 0xFF8A6B18
                        }),
                        "fontSize": 11
                      }))),
                      "data": this.vm.healthIndex
                    }),
                    (this.__k16 || (this.__k16 = new Icon({
                      "color": new Color({
                        "value": 0xFF8A6B18
                      }),
                      "icon": Icons.chevron_right,
                      "size": 12
                    })))
                  ]
                })
              })
            ]
          }),
          (this.__k17 || (this.__k17 = new SizedBox({
            "height": 12
          }))),
          new Row({
            "children": this._row(this.vm, 0)
          }),
          (this.__k17 || (this.__k17 = new SizedBox({
            "height": 12
          }))),
          new Row({
            "children": this._row(this.vm, 5)
          }),
          (this.__k18 || (this.__k18 = new SizedBox({
            "height": 8
          }))),
          new Row({
            "mainAxisAlignment": MainAxisAlignment.center,
            "children": [
              new Container({
                "width": 12,
                "height": 3,
                "decoration": new BoxDecoration({
                  "color": (this.__k19 || (this.__k19 = new Color({
                    "value": 0xFFFFC93C
                  }))),
                  "borderRadius": BorderRadius.circular({
                    "radius": 2
                  })
                })
              }),
              (this.__k20 || (this.__k20 = new SizedBox({
                "width": 4
              }))),
              new Container({
                "width": 6,
                "height": 3,
                "decoration": new BoxDecoration({
                  "color": (this.__k21 || (this.__k21 = new Color({
                    "value": 0xFFEDEDED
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

