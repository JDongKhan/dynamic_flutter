// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/pages/medicine_detail_page.dart 自动生成
// 重新生成：dart run build_runner build

import { MedicineVm } from '../viewmodels/medicine_vm.js';
import { MedicineStore } from '../viewmodels/medicine_vm.js';
import { MedicineDrug } from '../viewmodels/medicine_vm.js';
import { MpSubHeader } from '../widgets/mp_ui.js';
import { MpSection } from '../widgets/mp_ui.js';
import { Alignment, Border, BorderRadius, BorderSide, BoxDecoration, BoxFit, Color, Colors, Column, Container, CrossAxisAlignment, EdgeInsets, Expanded, FontWeight, GestureDetector, Icon, Icons, Image, ListView, Padding, Row, SafeArea, Scaffold, SizedBox, StatelessWidget, Text, TextDecoration, TextStyle } from '../../flutter.js';
import { ChangeNotifierProvider } from '../../packages/provider.js';

// 组件 MedicineDetailPage
export class MedicineDetailPage extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return ChangeNotifierProvider.value({
      "value": MedicineStore.vm,
      "child": (this.__k0 || (this.__k0 = new MedicineDetailView({}))),
      "typeArguments": {"T": "MedicineVm"}
    });
  }
}

// 组件 MedicineDetailView
export class MedicineDetailView extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    const vm = context.watch({ typeArguments: {"T": "MedicineVm"} });
    const drug = vm.current;
    const qtyText = "" + vm.qty;
    const buyText = "立即购买 " + vm.qtyTotalText;
    return new Scaffold({
      "backgroundColor": (this.__k0 || (this.__k0 = new Color({
        "value": 0xFFF5F5F5
      }))),
      "body": new Column({
        "children": [
          (this.__k1 || (this.__k1 = new MpSubHeader({
            "background": new Color({
              "value": 0xFFFFFFFF
            }),
            "title": "药品详情"
          }))),
          new Expanded({
            "child": new ListView({
              "padding": EdgeInsets.zero,
              "children": [
                new Container({
                  "color": Colors.white,
                  "padding": (this.__k2 || (this.__k2 = EdgeInsets.all({
                    "value": 14
                  }))),
                  "child": Image.asset({
                    "height": 200,
                    "fit": BoxFit.contain,
                    "name": drug.image
                  })
                }),
                new Container({
                  "color": Colors.white,
                  "padding": (this.__k3 || (this.__k3 = EdgeInsets.fromLTRB({
                    "bottom": 14,
                    "left": 14,
                    "right": 14,
                    "top": 0
                  }))),
                  "child": new Column({
                    "crossAxisAlignment": CrossAxisAlignment.start,
                    "children": [
                      new Row({
                        "children": [
                          new Container({
                            "padding": (this.__k4 || (this.__k4 = EdgeInsets.symmetric({
                              "horizontal": 5,
                              "vertical": 1
                            }))),
                            "decoration": new BoxDecoration({
                              "color": (this.__k5 || (this.__k5 = new Color({
                                "value": 0xFFFFF1E8
                              }))),
                              "borderRadius": BorderRadius.circular({
                                "radius": 3
                              })
                            }),
                            "child": new Text({
                              "style": (this.__k6 || (this.__k6 = new TextStyle({
                                "color": new Color({
                                  "value": 0xFFFF6A00
                                }),
                                "fontSize": 9
                              }))),
                              "data": drug.tag
                            })
                          }),
                          (this.__k7 || (this.__k7 = new SizedBox({
                            "width": 6
                          }))),
                          new Text({
                            "style": (this.__k8 || (this.__k8 = new TextStyle({
                              "color": new Color({
                                "value": 0xFF999999
                              }),
                              "fontSize": 10.5
                            }))),
                            "data": drug.factory
                          })
                        ]
                      }),
                      (this.__k9 || (this.__k9 = new SizedBox({
                        "height": 8
                      }))),
                      new Text({
                        "style": (this.__k10 || (this.__k10 = new TextStyle({
                          "color": new Color({
                            "value": 0xFF1F1F1F
                          }),
                          "fontSize": 17,
                          "fontWeight": FontWeight.w700
                        }))),
                        "data": drug.name
                      }),
                      (this.__k11 || (this.__k11 = new SizedBox({
                        "height": 6
                      }))),
                      new Text({
                        "style": (this.__k12 || (this.__k12 = new TextStyle({
                          "color": new Color({
                            "value": 0xFF777777
                          }),
                          "fontSize": 12
                        }))),
                        "data": drug.desc
                      }),
                      (this.__k13 || (this.__k13 = new SizedBox({
                        "height": 10
                      }))),
                      new Row({
                        "crossAxisAlignment": CrossAxisAlignment.end,
                        "children": [
                          new Text({
                            "style": (this.__k14 || (this.__k14 = new TextStyle({
                              "color": new Color({
                                "value": 0xFFFF3B2F
                              }),
                              "fontSize": 24,
                              "fontWeight": FontWeight.w900
                            }))),
                            "data": vm.currentPriceText
                          }),
                          (this.__k7 || (this.__k7 = new SizedBox({
                            "width": 6
                          }))),
                          new Padding({
                            "padding": (this.__k15 || (this.__k15 = EdgeInsets.only({
                              "bottom": 3
                            }))),
                            "child": new Text({
                              "style": (this.__k16 || (this.__k16 = new TextStyle({
                                "color": new Color({
                                  "value": 0xFFB0B0B0
                                }),
                                "decoration": TextDecoration.lineThrough,
                                "fontSize": 11.5
                              }))),
                              "data": vm.currentOldText
                            })
                          })
                        ]
                      })
                    ]
                  })
                }),
                (this.__k9 || (this.__k9 = new SizedBox({
                  "height": 8
                }))),
                new MpSection({
                  "child": new Column({
                    "crossAxisAlignment": CrossAxisAlignment.start,
                    "children": [
                      (this.__k17 || (this.__k17 = new Text({
                        "data": "规格",
                        "style": new TextStyle({
                          "fontSize": 14,
                          "fontWeight": FontWeight.w700
                        })
                      }))),
                      (this.__k9 || (this.__k9 = new SizedBox({
                        "height": 8
                      }))),
                      new Container({
                        "padding": (this.__k18 || (this.__k18 = EdgeInsets.symmetric({
                          "horizontal": 12,
                          "vertical": 6
                        }))),
                        "decoration": new BoxDecoration({
                          "color": (this.__k19 || (this.__k19 = new Color({
                            "value": 0xFFFFF3E0
                          }))),
                          "borderRadius": BorderRadius.circular({
                            "radius": 6
                          }),
                          "border": Border.all({
                            "color": (this.__k20 || (this.__k20 = new Color({
                              "value": 0xFFFFB300
                            })))
                          })
                        }),
                        "child": new Text({
                          "style": (this.__k21 || (this.__k21 = new TextStyle({
                            "color": new Color({
                              "value": 0xFFE65100
                            }),
                            "fontSize": 12.5
                          }))),
                          "data": drug.spec
                        })
                      }),
                      (this.__k22 || (this.__k22 = new SizedBox({
                        "height": 14
                      }))),
                      (this.__k23 || (this.__k23 = new Text({
                        "data": "用药提示",
                        "style": new TextStyle({
                          "fontSize": 14,
                          "fontWeight": FontWeight.w700
                        })
                      }))),
                      (this.__k11 || (this.__k11 = new SizedBox({
                        "height": 6
                      }))),
                      new Text({
                        "style": (this.__k24 || (this.__k24 = new TextStyle({
                          "color": new Color({
                            "value": 0xFF777777
                          }),
                          "fontSize": 12,
                          "height": 1.6
                        }))),
                        "data": vm.rxTip
                      })
                    ]
                  })
                }),
                (this.__k9 || (this.__k9 = new SizedBox({
                  "height": 8
                })))
              ]
            })
          }),
          new Container({
            "decoration": (this.__k25 || (this.__k25 = new BoxDecoration({
              "border": new Border({
                "top": new BorderSide({
                  "color": new Color({
                    "value": 0xFFEFEFEF
                  })
                })
              }),
              "color": Colors.white
            }))),
            "padding": (this.__k26 || (this.__k26 = EdgeInsets.fromLTRB({
              "bottom": 8,
              "left": 14,
              "right": 12,
              "top": 8
            }))),
            "child": new SafeArea({
              "top": false,
              "child": new Row({
                "children": [
                  new GestureDetector({
                    "onTap": () => { return vm.decQty(); },
                    "child": new Container({
                      "width": 28,
                      "height": 28,
                      "alignment": Alignment.center,
                      "decoration": new BoxDecoration({
                        "color": (this.__k0 || (this.__k0 = new Color({
                          "value": 0xFFF5F5F5
                        }))),
                        "borderRadius": BorderRadius.circular({
                          "radius": 6
                        })
                      }),
                      "child": (this.__k27 || (this.__k27 = new Icon({
                        "color": new Color({
                          "value": 0xFF333333
                        }),
                        "icon": Icons.remove,
                        "size": 16
                      })))
                    })
                  }),
                  new Container({
                    "width": 38,
                    "alignment": Alignment.center,
                    "child": new Text({
                      "style": (this.__k28 || (this.__k28 = new TextStyle({
                        "fontSize": 14,
                        "fontWeight": FontWeight.w600
                      }))),
                      "data": qtyText
                    })
                  }),
                  new GestureDetector({
                    "onTap": () => { return vm.incQty(); },
                    "child": new Container({
                      "width": 28,
                      "height": 28,
                      "alignment": Alignment.center,
                      "decoration": new BoxDecoration({
                        "color": (this.__k0 || (this.__k0 = new Color({
                          "value": 0xFFF5F5F5
                        }))),
                        "borderRadius": BorderRadius.circular({
                          "radius": 6
                        })
                      }),
                      "child": (this.__k29 || (this.__k29 = new Icon({
                        "color": new Color({
                          "value": 0xFF333333
                        }),
                        "icon": Icons.add,
                        "size": 16
                      })))
                    })
                  }),
                  (this.__k30 || (this.__k30 = new SizedBox({
                    "width": 10
                  }))),
                  new Expanded({
                    "child": new GestureDetector({
                      "onTap": () => { return vm.addCart(); },
                      "child": new Container({
                        "height": 40,
                        "alignment": Alignment.center,
                        "decoration": new BoxDecoration({
                          "color": (this.__k31 || (this.__k31 = new Color({
                            "value": 0xFFFFF1D6
                          }))),
                          "borderRadius": BorderRadius.circular({
                            "radius": 20
                          })
                        }),
                        "child": (this.__k32 || (this.__k32 = new Text({
                          "data": "加入购药车",
                          "style": new TextStyle({
                            "fontSize": 13.5,
                            "fontWeight": FontWeight.w600,
                            "color": new Color({
                              "value": 0xFF9A6B00
                            })
                          })
                        })))
                      })
                    })
                  }),
                  (this.__k33 || (this.__k33 = new SizedBox({
                    "width": 8
                  }))),
                  new Expanded({
                    "child": new GestureDetector({
                      "onTap": () => { return vm.buyNow(); },
                      "child": new Container({
                        "height": 40,
                        "alignment": Alignment.center,
                        "decoration": new BoxDecoration({
                          "color": (this.__k34 || (this.__k34 = new Color({
                            "value": 0xFFFFD400
                          }))),
                          "borderRadius": BorderRadius.circular({
                            "radius": 20
                          })
                        }),
                        "child": new Text({
                          "style": (this.__k35 || (this.__k35 = new TextStyle({
                            "color": new Color({
                              "value": 0xFF3A2D00
                            }),
                            "fontSize": 13.5,
                            "fontWeight": FontWeight.w800
                          }))),
                          "data": buyText
                        })
                      })
                    })
                  })
                ]
              })
            })
          })
        ]
      })
    });
  }
}

