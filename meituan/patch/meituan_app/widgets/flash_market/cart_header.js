// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/widgets/flash_market/cart_header.dart 自动生成
// 重新生成：dart run build_runner build

import { FlashStoreVm } from '../../viewmodels/flash_store_vm.js';
import { SwapItem } from '../../viewmodels/flash_store_vm.js';
import { AppNavigator } from '../../base/app_navigator.js';
import { Alignment, Axis, Border, BorderRadius, BoxDecoration, BoxFit, BoxShape, Clip, ClipRRect, Color, Colors, Column, Container, CrossAxisAlignment, EdgeInsets, Expanded, FontWeight, GestureDetector, Icon, Icons, Image, InkWell, LinearGradient, ListView, MainAxisAlignment, Padding, Positioned, Row, SafeArea, SizedBox, Spacer, Stack, StatelessWidget, Text, TextDecoration, TextOverflow, TextStyle } from '../../../flutter.js';

// 组件 CartHeader
export class CartHeader extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
  }
  _swaps(vm) {
    const out = [];
    for (let i = 0; (i < vm.swapItems.length); (i++)) {
      const idx = i;
      const it = vm.swapItems[i];
      const priceText = "¥" + it.price.toStringAsFixed(1);
      const oldText = "¥" + it.old.toStringAsFixed(1);
      out.add(new Container({
        "width": 86,
        "margin": (this.__k0 || (this.__k0 = EdgeInsets.only({
          "right": 8
        }))),
        "child": new Column({
          "children": [
            new Stack({
              "clipBehavior": Clip.none,
              "children": [
                new ClipRRect({
                  "borderRadius": BorderRadius.circular({
                    "radius": 8
                  }),
                  "child": Image.asset({
                    "width": 86,
                    "height": 86,
                    "fit": BoxFit.cover,
                    "name": it.image
                  })
                }),
                new Positioned({
                  "left": 2,
                  "bottom": 2,
                  "child": new Container({
                    "padding": (this.__k1 || (this.__k1 = EdgeInsets.symmetric({
                      "horizontal": 3,
                      "vertical": 1
                    }))),
                    "decoration": new BoxDecoration({
                      "color": (this.__k2 || (this.__k2 = new Color({
                        "value": 0xFFF04A4A
                      }))),
                      "borderRadius": BorderRadius.circular({
                        "radius": 3
                      })
                    }),
                    "child": new Text({
                      "style": (this.__k3 || (this.__k3 = new TextStyle({
                        "color": Colors.white,
                        "fontSize": 8
                      }))),
                      "data": it.discount
                    })
                  })
                })
              ]
            }),
            (this.__k4 || (this.__k4 = new SizedBox({
              "height": 3
            }))),
            new Text({
              "style": (this.__k5 || (this.__k5 = new TextStyle({
                "color": new Color({
                  "value": 0xFFB0B0B0
                }),
                "decoration": TextDecoration.lineThrough,
                "fontSize": 9
              }))),
              "data": oldText
            }),
            new Row({
              "mainAxisAlignment": MainAxisAlignment.spaceBetween,
              "children": [
                new Text({
                  "style": (this.__k6 || (this.__k6 = new TextStyle({
                    "color": new Color({
                      "value": 0xFFE23A2E
                    }),
                    "fontSize": 13,
                    "fontWeight": FontWeight.w800
                  }))),
                  "data": priceText
                }),
                new GestureDetector({
                  "onTap": () => { return vm.addMarketItem(idx); },
                  "child": new Container({
                    "width": 20,
                    "height": 20,
                    "decoration": (this.__k7 || (this.__k7 = new BoxDecoration({
                      "color": new Color({
                        "value": 0xFF2FA34A
                      }),
                      "shape": BoxShape.circle
                    }))),
                    "alignment": Alignment.center,
                    "child": (this.__k8 || (this.__k8 = new Icon({
                      "color": Colors.white,
                      "icon": Icons.add,
                      "size": 12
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
    return new Container({
      "color": Colors.white,
      "child": new SafeArea({
        "bottom": false,
        "child": new Column({
          "children": [
            new Padding({
              "padding": (this.__k9 || (this.__k9 = EdgeInsets.fromLTRB({
                "bottom": 8,
                "left": 10,
                "right": 10,
                "top": 8
              }))),
              "child": new Row({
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
                  (this.__k12 || (this.__k12 = new Icon({
                    "color": new Color({
                      "value": 0xFF333333
                    }),
                    "icon": Icons.location_on_outlined,
                    "size": 14
                  }))),
                  (this.__k13 || (this.__k13 = new SizedBox({
                    "width": 2
                  }))),
                  (this.__k14 || (this.__k14 = new Text({
                    "data": "跃新园小区-4栋",
                    "style": new TextStyle({
                      "fontSize": 13,
                      "fontWeight": FontWeight.w600,
                      "color": new Color({
                        "value": 0xFF222222
                      })
                    })
                  }))),
                  (this.__k15 || (this.__k15 = new Icon({
                    "color": new Color({
                      "value": 0xFF333333
                    }),
                    "icon": Icons.keyboard_arrow_down,
                    "size": 14
                  }))),
                  (this.__k16 || (this.__k16 = new Spacer({}))),
                  (this.__k17 || (this.__k17 = new Text({
                    "data": "常买",
                    "style": new TextStyle({
                      "fontSize": 12,
                      "color": new Color({
                        "value": 0xFF333333
                      })
                    })
                  }))),
                  (this.__k18 || (this.__k18 = new SizedBox({
                    "width": 12
                  }))),
                  (this.__k19 || (this.__k19 = new Text({
                    "data": "优惠券",
                    "style": new TextStyle({
                      "fontSize": 12,
                      "color": new Color({
                        "value": 0xFF333333
                      })
                    })
                  }))),
                  (this.__k18 || (this.__k18 = new SizedBox({
                    "width": 12
                  }))),
                  (this.__k20 || (this.__k20 = new Text({
                    "data": "管理",
                    "style": new TextStyle({
                      "fontSize": 12,
                      "color": new Color({
                        "value": 0xFF333333
                      })
                    })
                  })))
                ]
              })
            }),
            new Container({
              "margin": (this.__k21 || (this.__k21 = EdgeInsets.fromLTRB({
                "bottom": 8,
                "left": 10,
                "right": 10,
                "top": 0
              }))),
              "padding": (this.__k22 || (this.__k22 = EdgeInsets.fromLTRB({
                "bottom": 8,
                "left": 4,
                "right": 10,
                "top": 8
              }))),
              "decoration": new BoxDecoration({
                "gradient": (this.__k23 || (this.__k23 = new LinearGradient({
                  "colors": [
                    new Color({
                      "value": 0xFFFBEFE2
                    }),
                    new Color({
                      "value": 0xFFFDF6EE
                    })
                  ]
                }))),
                "borderRadius": BorderRadius.circular({
                  "radius": 8
                })
              }),
              "child": new Row({
                "children": [
                  (this.__k24 || (this.__k24 = new Icon({
                    "color": new Color({
                      "value": 0xFFB0A090
                    }),
                    "icon": Icons.close,
                    "size": 14
                  }))),
                  (this.__k11 || (this.__k11 = new SizedBox({
                    "width": 4
                  }))),
                  (this.__k25 || (this.__k25 = new Text({
                    "data": "👑",
                    "style": new TextStyle({
                      "fontSize": 13
                    })
                  }))),
                  (this.__k11 || (this.__k11 = new SizedBox({
                    "width": 4
                  }))),
                  (this.__k26 || (this.__k26 = new Text({
                    "data": "开卡立减",
                    "style": new TextStyle({
                      "fontSize": 12,
                      "color": new Color({
                        "value": 0xFF8A6A50
                      })
                    })
                  }))),
                  (this.__k27 || (this.__k27 = new Text({
                    "data": "49元",
                    "style": new TextStyle({
                      "fontSize": 12,
                      "fontWeight": FontWeight.w800,
                      "color": new Color({
                        "value": 0xFFE23A2E
                      })
                    })
                  }))),
                  (this.__k28 || (this.__k28 = new Text({
                    "data": "，每月花4元省85!",
                    "style": new TextStyle({
                      "fontSize": 12,
                      "color": new Color({
                        "value": 0xFF8A6A50
                      })
                    })
                  }))),
                  (this.__k16 || (this.__k16 = new Spacer({}))),
                  (this.__k29 || (this.__k29 = new Text({
                    "data": "去开卡",
                    "style": new TextStyle({
                      "fontSize": 12,
                      "color": new Color({
                        "value": 0xFFC08A5A
                      })
                    })
                  }))),
                  (this.__k30 || (this.__k30 = new Icon({
                    "color": new Color({
                      "value": 0xFFC08A5A
                    }),
                    "icon": Icons.chevron_right,
                    "size": 12
                  })))
                ]
              })
            }),
            new Container({
              "margin": (this.__k21 || (this.__k21 = EdgeInsets.fromLTRB({
                "bottom": 8,
                "left": 10,
                "right": 10,
                "top": 0
              }))),
              "padding": (this.__k31 || (this.__k31 = EdgeInsets.fromLTRB({
                "bottom": 10,
                "left": 10,
                "right": 10,
                "top": 10
              }))),
              "decoration": new BoxDecoration({
                "color": Colors.white,
                "borderRadius": BorderRadius.circular({
                  "radius": 10
                }),
                "border": Border.all({
                  "color": (this.__k32 || (this.__k32 = new Color({
                    "value": 0xFFF2F2F2
                  })))
                })
              }),
              "child": new Column({
                "crossAxisAlignment": CrossAxisAlignment.start,
                "children": [
                  new Row({
                    "children": [
                      new Container({
                        "padding": (this.__k33 || (this.__k33 = EdgeInsets.symmetric({
                          "horizontal": 4,
                          "vertical": 1
                        }))),
                        "decoration": new BoxDecoration({
                          "color": (this.__k34 || (this.__k34 = new Color({
                            "value": 0xFFE23A2E
                          }))),
                          "borderRadius": BorderRadius.circular({
                            "radius": 3
                          })
                        }),
                        "child": (this.__k35 || (this.__k35 = new Text({
                          "data": "全场换购",
                          "style": new TextStyle({
                            "fontSize": 9,
                            "color": Colors.white
                          })
                        })))
                      }),
                      (this.__k36 || (this.__k36 = new SizedBox({
                        "width": 6
                      }))),
                      (this.__k37 || (this.__k37 = new Expanded({
                        "child": new Text({
                          "style": new TextStyle({
                            "fontSize": 11.5,
                            "color": new Color({
                              "value": 0xFF333333
                            })
                          }),
                          "data": "已满9.9元，享超值换购，已换购0/5件"
                        })
                      }))),
                      (this.__k38 || (this.__k38 = new Text({
                        "data": "去换购",
                        "style": new TextStyle({
                          "fontSize": 11,
                          "color": new Color({
                            "value": 0xFF999999
                          })
                        })
                      }))),
                      (this.__k39 || (this.__k39 = new Icon({
                        "color": new Color({
                          "value": 0xFF999999
                        }),
                        "icon": Icons.chevron_right,
                        "size": 12
                      })))
                    ]
                  }),
                  (this.__k40 || (this.__k40 = new SizedBox({
                    "height": 8
                  }))),
                  new SizedBox({
                    "height": 124,
                    "child": new ListView({
                      "scrollDirection": Axis.horizontal,
                      "children": this._swaps(this.vm)
                    })
                  })
                ]
              })
            }),
            new Container({
              "margin": (this.__k41 || (this.__k41 = EdgeInsets.fromLTRB({
                "bottom": 10,
                "left": 10,
                "right": 10,
                "top": 0
              }))),
              "padding": (this.__k31 || (this.__k31 = EdgeInsets.fromLTRB({
                "bottom": 10,
                "left": 10,
                "right": 10,
                "top": 10
              }))),
              "decoration": new BoxDecoration({
                "color": Colors.white,
                "borderRadius": BorderRadius.circular({
                  "radius": 10
                }),
                "border": Border.all({
                  "color": (this.__k32 || (this.__k32 = new Color({
                    "value": 0xFFF2F2F2
                  })))
                })
              }),
              "child": new Column({
                "crossAxisAlignment": CrossAxisAlignment.start,
                "children": [
                  new Row({
                    "children": [
                      new Container({
                        "padding": (this.__k33 || (this.__k33 = EdgeInsets.symmetric({
                          "horizontal": 4,
                          "vertical": 1
                        }))),
                        "decoration": new BoxDecoration({
                          "color": (this.__k34 || (this.__k34 = new Color({
                            "value": 0xFFE23A2E
                          }))),
                          "borderRadius": BorderRadius.circular({
                            "radius": 3
                          })
                        }),
                        "child": (this.__k42 || (this.__k42 = new Text({
                          "data": "满赠",
                          "style": new TextStyle({
                            "fontSize": 9,
                            "color": Colors.white
                          })
                        })))
                      }),
                      (this.__k36 || (this.__k36 = new SizedBox({
                        "width": 6
                      }))),
                      new Expanded({
                        "child": new Text({
                          "style": (this.__k43 || (this.__k43 = new TextStyle({
                            "color": new Color({
                              "value": 0xFF333333
                            }),
                            "fontSize": 11.5,
                            "height": 1.4
                          }))),
                          "data": this.vm.giftTip
                        })
                      }),
                      (this.__k11 || (this.__k11 = new SizedBox({
                        "width": 4
                      }))),
                      (this.__k44 || (this.__k44 = new Text({
                        "data": "去选赠品",
                        "style": new TextStyle({
                          "fontSize": 11,
                          "color": new Color({
                            "value": 0xFFE23A2E
                          })
                        })
                      }))),
                      (this.__k45 || (this.__k45 = new Icon({
                        "color": new Color({
                          "value": 0xFFE23A2E
                        }),
                        "icon": Icons.chevron_right,
                        "size": 12
                      })))
                    ]
                  }),
                  (this.__k46 || (this.__k46 = new SizedBox({
                    "height": 10
                  }))),
                  new Row({
                    "crossAxisAlignment": CrossAxisAlignment.start,
                    "children": [
                      new Container({
                        "width": 22,
                        "height": 22,
                        "decoration": new BoxDecoration({
                          "shape": BoxShape.circle,
                          "border": Border.all({
                            "color": (this.__k47 || (this.__k47 = new Color({
                              "value": 0xFFDDDDDD
                            }))),
                            "width": 1.5
                          })
                        })
                      }),
                      (this.__k48 || (this.__k48 = new SizedBox({
                        "width": 8
                      }))),
                      new Stack({
                        "children": [
                          new ClipRRect({
                            "borderRadius": BorderRadius.circular({
                              "radius": 6
                            }),
                            "child": Image.asset({
                              "width": 60,
                              "height": 60,
                              "fit": BoxFit.cover,
                              "name": "assets/checkup_card.jpg"
                            })
                          }),
                          Positioned.fill({
                            "child": new Container({
                              "decoration": new BoxDecoration({
                                "color": (this.__k49 || (this.__k49 = new Color({
                                  "value": 0x66000000
                                }))),
                                "borderRadius": BorderRadius.circular({
                                  "radius": 6
                                })
                              }),
                              "alignment": Alignment.center,
                              "child": (this.__k50 || (this.__k50 = new Text({
                                "data": "未达门槛",
                                "style": new TextStyle({
                                  "fontSize": 8,
                                  "color": Colors.white
                                })
                              })))
                            })
                          })
                        ]
                      }),
                      (this.__k48 || (this.__k48 = new SizedBox({
                        "width": 8
                      }))),
                      new Expanded({
                        "child": new Column({
                          "crossAxisAlignment": CrossAxisAlignment.start,
                          "children": [
                            new Row({
                              "children": [
                                new Container({
                                  "padding": (this.__k1 || (this.__k1 = EdgeInsets.symmetric({
                                    "horizontal": 3,
                                    "vertical": 1
                                  }))),
                                  "decoration": new BoxDecoration({
                                    "color": (this.__k51 || (this.__k51 = new Color({
                                      "value": 0xFFFFF0F3
                                    }))),
                                    "borderRadius": BorderRadius.circular({
                                      "radius": 3
                                    })
                                  }),
                                  "child": (this.__k52 || (this.__k52 = new Text({
                                    "data": "赠品",
                                    "style": new TextStyle({
                                      "fontSize": 8.5,
                                      "color": new Color({
                                        "value": 0xFFE23A2E
                                      })
                                    })
                                  })))
                                }),
                                (this.__k11 || (this.__k11 = new SizedBox({
                                  "width": 4
                                }))),
                                new Expanded({
                                  "child": new Text({
                                    "maxLines": 2,
                                    "overflow": TextOverflow.ellipsis,
                                    "style": (this.__k53 || (this.__k53 = new TextStyle({
                                      "color": new Color({
                                        "value": 0xFF333333
                                      }),
                                      "fontSize": 11.5
                                    }))),
                                    "data": this.vm.giftName
                                  })
                                })
                              ]
                            }),
                            (this.__k54 || (this.__k54 = new SizedBox({
                              "height": 4
                            }))),
                            new Row({
                              "children": [
                                (this.__k55 || (this.__k55 = new Text({
                                  "data": "¥0",
                                  "style": new TextStyle({
                                    "fontSize": 13,
                                    "fontWeight": FontWeight.w800,
                                    "color": new Color({
                                      "value": 0xFF333333
                                    })
                                  })
                                }))),
                                (this.__k56 || (this.__k56 = new Text({
                                  "data": "/组",
                                  "style": new TextStyle({
                                    "fontSize": 9,
                                    "color": new Color({
                                      "value": 0xFF999999
                                    })
                                  })
                                }))),
                                (this.__k36 || (this.__k36 = new SizedBox({
                                  "width": 6
                                }))),
                                (this.__k57 || (this.__k57 = new Text({
                                  "data": "¥25.9",
                                  "style": new TextStyle({
                                    "fontSize": 9,
                                    "color": new Color({
                                      "value": 0xFFB0B0B0
                                    }),
                                    "decoration": TextDecoration.lineThrough
                                  })
                                }))),
                                (this.__k16 || (this.__k16 = new Spacer({}))),
                                (this.__k58 || (this.__k58 = new Text({
                                  "data": "×1",
                                  "style": new TextStyle({
                                    "fontSize": 11,
                                    "color": new Color({
                                      "value": 0xFF999999
                                    })
                                  })
                                })))
                              ]
                            })
                          ]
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

