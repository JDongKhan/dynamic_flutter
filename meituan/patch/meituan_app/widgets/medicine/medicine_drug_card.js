// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/widgets/medicine/medicine_drug_card.dart 自动生成
// 重新生成：dart run build_runner build

import { MedicineVm } from '../../viewmodels/medicine_vm.js';
import { MedicineDrug } from '../../viewmodels/medicine_vm.js';
import { BorderRadius, BoxDecoration, BoxFit, ClipRRect, Color, Colors, Column, Container, CrossAxisAlignment, EdgeInsets, Expanded, FontWeight, GestureDetector, HitTestBehavior, Image, Row, SizedBox, Spacer, StatelessWidget, Text, TextDecoration, TextOverflow, TextStyle } from '../../../flutter.js';

// 组件 MedicineDrugCard
export class MedicineDrugCard extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
    this.index = (args && args.index !== undefined) ? args.index : 0;
  }
  build(context) {
    const drug = this.vm.drugs[this.index];
    const priceText = "¥" + drug.price.toStringAsFixed(1);
    const oldText = "¥" + drug.old.toStringAsFixed(1);
    return new Container({
      "margin": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
        "bottom": 10,
        "left": 10,
        "right": 10,
        "top": 0
      }))),
      "padding": (this.__k1 || (this.__k1 = EdgeInsets.all({
        "value": 10
      }))),
      "decoration": new BoxDecoration({
        "color": Colors.white,
        "borderRadius": BorderRadius.circular({
          "radius": 12
        })
      }),
      "child": new GestureDetector({
        "onTap": () => { this.vm.openDrug(this.index); },
        "behavior": HitTestBehavior.opaque,
        "child": new Row({
          "crossAxisAlignment": CrossAxisAlignment.start,
          "children": [
            new ClipRRect({
              "borderRadius": BorderRadius.circular({
                "radius": 8
              }),
              "child": Image.asset({
                "width": 78,
                "height": 78,
                "fit": BoxFit.cover,
                "name": drug.image
              })
            }),
            (this.__k2 || (this.__k2 = new SizedBox({
              "width": 10
            }))),
            new Expanded({
              "child": new Column({
                "crossAxisAlignment": CrossAxisAlignment.start,
                "children": [
                  new Text({
                    "maxLines": 2,
                    "overflow": TextOverflow.ellipsis,
                    "style": (this.__k3 || (this.__k3 = new TextStyle({
                      "color": new Color({
                        "value": 0xFF222222
                      }),
                      "fontSize": 13.5,
                      "fontWeight": FontWeight.w600
                    }))),
                    "data": drug.name
                  }),
                  (this.__k4 || (this.__k4 = new SizedBox({
                    "height": 3
                  }))),
                  new Row({
                    "children": [
                      new Container({
                        "padding": (this.__k5 || (this.__k5 = EdgeInsets.symmetric({
                          "horizontal": 4,
                          "vertical": 1
                        }))),
                        "decoration": new BoxDecoration({
                          "color": (this.__k6 || (this.__k6 = new Color({
                            "value": 0xFFFFF1E8
                          }))),
                          "borderRadius": BorderRadius.circular({
                            "radius": 3
                          })
                        }),
                        "child": new Text({
                          "style": (this.__k7 || (this.__k7 = new TextStyle({
                            "color": new Color({
                              "value": 0xFFFF6A00
                            }),
                            "fontSize": 8.5
                          }))),
                          "data": drug.tag
                        })
                      }),
                      (this.__k8 || (this.__k8 = new SizedBox({
                        "width": 5
                      }))),
                      new Expanded({
                        "child": new Text({
                          "maxLines": 1,
                          "overflow": TextOverflow.ellipsis,
                          "style": (this.__k9 || (this.__k9 = new TextStyle({
                            "color": new Color({
                              "value": 0xFF999999
                            }),
                            "fontSize": 10.5
                          }))),
                          "data": drug.spec
                        })
                      })
                    ]
                  }),
                  (this.__k4 || (this.__k4 = new SizedBox({
                    "height": 3
                  }))),
                  new Text({
                    "maxLines": 1,
                    "overflow": TextOverflow.ellipsis,
                    "style": (this.__k9 || (this.__k9 = new TextStyle({
                      "color": new Color({
                        "value": 0xFF999999
                      }),
                      "fontSize": 10.5
                    }))),
                    "data": drug.desc
                  }),
                  (this.__k10 || (this.__k10 = new SizedBox({
                    "height": 6
                  }))),
                  new Row({
                    "children": [
                      new Text({
                        "style": (this.__k11 || (this.__k11 = new TextStyle({
                          "color": new Color({
                            "value": 0xFFFF3B2F
                          }),
                          "fontSize": 16,
                          "fontWeight": FontWeight.w800
                        }))),
                        "data": priceText
                      }),
                      (this.__k12 || (this.__k12 = new SizedBox({
                        "width": 4
                      }))),
                      new Text({
                        "style": (this.__k13 || (this.__k13 = new TextStyle({
                          "color": new Color({
                            "value": 0xFFB0B0B0
                          }),
                          "decoration": TextDecoration.lineThrough,
                          "fontSize": 10
                        }))),
                        "data": oldText
                      }),
                      (this.__k14 || (this.__k14 = new Spacer({}))),
                      new GestureDetector({
                        "onTap": () => { this.vm.openDrug(this.index); },
                        "child": new Container({
                          "padding": (this.__k15 || (this.__k15 = EdgeInsets.symmetric({
                            "horizontal": 14,
                            "vertical": 6
                          }))),
                          "decoration": new BoxDecoration({
                            "color": (this.__k16 || (this.__k16 = new Color({
                              "value": 0xFFFFD400
                            }))),
                            "borderRadius": BorderRadius.circular({
                              "radius": 14
                            })
                          }),
                          "child": (this.__k17 || (this.__k17 = new Text({
                            "data": "买",
                            "style": new TextStyle({
                              "fontSize": 12,
                              "fontWeight": FontWeight.w700,
                              "color": new Color({
                                "value": 0xFF3A2D00
                              })
                            })
                          })))
                        })
                      })
                    ]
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

