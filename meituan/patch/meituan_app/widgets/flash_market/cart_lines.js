// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/widgets/flash_market/cart_lines.dart 自动生成
// 重新生成：dart run build_runner build

import { FlashStoreVm } from '../../viewmodels/flash_store_vm.js';
import { FlashCartLine } from '../../viewmodels/flash_store_vm.js';
import { Alignment, Border, BorderRadius, BorderSide, BoxDecoration, BoxFit, BoxShape, Center, ClipRRect, Color, Colors, Column, Container, CrossAxisAlignment, EdgeInsets, Expanded, FontWeight, GestureDetector, Icon, Icons, Image, Positioned, Radius, Row, SafeArea, SizedBox, Spacer, Stack, StatelessWidget, Text, TextOverflow, TextStyle } from '../../../flutter.js';

// 组件 CartLineRow
export class CartLineRow extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
    this.index = (args && args.index !== undefined) ? args.index : 0;
  }
  build(context) {
    const line = this.vm.cart[this.index];
    const priceText = "¥" + line.price.toStringAsFixed(2);
    const qtyText = "" + line.qty;
    const on = line.checked;
    return new Container({
      "margin": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
        "bottom": 8,
        "left": 10,
        "right": 10,
        "top": 0
      }))),
      "padding": (this.__k1 || (this.__k1 = EdgeInsets.fromLTRB({
        "bottom": 12,
        "left": 8,
        "right": 10,
        "top": 12
      }))),
      "decoration": new BoxDecoration({
        "color": Colors.white,
        "borderRadius": BorderRadius.circular({
          "radius": 10
        })
      }),
      "child": new Row({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          new GestureDetector({
            "onTap": () => { return this.vm.toggleLine(this.index); },
            "child": new Container({
              "width": 22,
              "height": 22,
              "margin": (this.__k2 || (this.__k2 = EdgeInsets.only({
                "right": 6
              }))),
              "decoration": new BoxDecoration({
                "color": on ? (this.__k3 || (this.__k3 = new Color({
                  "value": 0xFF2FA34A
                }))) : Colors.white,
                "shape": BoxShape.circle,
                "border": Border.all({
                  "color": on ? (this.__k3 || (this.__k3 = new Color({
                    "value": 0xFF2FA34A
                  }))) : (this.__k4 || (this.__k4 = new Color({
                    "value": 0xFFDDDDDD
                  }))),
                  "width": 1.5
                })
              }),
              "alignment": Alignment.center,
              "child": new Icon({
                "size": 13,
                "color": on ? Colors.white : (this.__k5 || (this.__k5 = new Color({
                  "value": 0x00000000
                }))),
                "icon": Icons.check
              })
            })
          }),
          new Stack({
            "children": [
              new ClipRRect({
                "borderRadius": BorderRadius.circular({
                  "radius": 8
                }),
                "child": Image.asset({
                  "width": 76,
                  "height": 76,
                  "fit": BoxFit.cover,
                  "name": line.image
                })
              }),
              ...((line.tag !== "") ? [new Positioned({
                  "left": 0,
                  "top": 0,
                  "child": new Container({
                    "padding": (this.__k6 || (this.__k6 = EdgeInsets.symmetric({
                      "horizontal": 3,
                      "vertical": 1
                    }))),
                    "decoration": (this.__k7 || (this.__k7 = new BoxDecoration({
                      "borderRadius": BorderRadius.only({
                        "topLeft": Radius.circular({
                          "radius": 8
                        }),
                        "bottomRight": Radius.circular({
                          "radius": 6
                        })
                      }),
                      "color": new Color({
                        "value": 0xFFE23A2E
                      })
                    }))),
                    "child": new Text({
                      "style": (this.__k8 || (this.__k8 = new TextStyle({
                        "color": Colors.white,
                        "fontSize": 8.5
                      }))),
                      "data": line.tag
                    })
                  })
                })] : [])
            ]
          }),
          (this.__k9 || (this.__k9 = new SizedBox({
            "width": 10
          }))),
          new Expanded({
            "child": new Column({
              "crossAxisAlignment": CrossAxisAlignment.start,
              "children": [
                new Row({
                  "children": [
                    ...((this.index === 0) ? [new Container({
                        "margin": (this.__k10 || (this.__k10 = EdgeInsets.only({
                          "right": 4
                        }))),
                        "padding": (this.__k6 || (this.__k6 = EdgeInsets.symmetric({
                          "horizontal": 3,
                          "vertical": 1
                        }))),
                        "decoration": new BoxDecoration({
                          "color": (this.__k11 || (this.__k11 = new Color({
                            "value": 0xFFFFF0F3
                          }))),
                          "borderRadius": BorderRadius.circular({
                            "radius": 3
                          })
                        }),
                        "child": (this.__k12 || (this.__k12 = new Text({
                          "data": "秒杀价",
                          "style": new TextStyle({
                            "fontSize": 8.5,
                            "color": new Color({
                              "value": 0xFFE23A2E
                            })
                          })
                        })))
                      })] : []),
                    new Expanded({
                      "child": new Text({
                        "maxLines": 2,
                        "overflow": TextOverflow.ellipsis,
                        "style": (this.__k13 || (this.__k13 = new TextStyle({
                          "color": new Color({
                            "value": 0xFF222222
                          }),
                          "fontSize": 13,
                          "fontWeight": FontWeight.w600
                        }))),
                        "data": line.name
                      })
                    })
                  ]
                }),
                (this.__k14 || (this.__k14 = new SizedBox({
                  "height": 3
                }))),
                new Text({
                  "style": new TextStyle({
                    "fontSize": 10.5,
                    "color": (this.index === 0) ? (this.__k15 || (this.__k15 = new Color({
                      "value": 0xFF999999
                    }))) : (this.__k16 || (this.__k16 = new Color({
                      "value": 0xFFE23A2E
                    })))
                  }),
                  "data": (this.index === 0) ? "重量不足退差价 ⓘ" : "↘ 比加入时降 ¥0.41"
                }),
                (this.__k17 || (this.__k17 = new SizedBox({
                  "height": 8
                }))),
                new Row({
                  "crossAxisAlignment": CrossAxisAlignment.end,
                  "children": [
                    new Text({
                      "style": (this.__k18 || (this.__k18 = new TextStyle({
                        "color": new Color({
                          "value": 0xFFE23A2E
                        }),
                        "fontSize": 16,
                        "fontWeight": FontWeight.w800
                      }))),
                      "data": priceText
                    }),
                    (this.__k19 || (this.__k19 = new Text({
                      "data": "/份",
                      "style": new TextStyle({
                        "fontSize": 9,
                        "color": new Color({
                          "value": 0xFF999999
                        })
                      })
                    }))),
                    (this.__k20 || (this.__k20 = new Spacer({}))),
                    new GestureDetector({
                      "onTap": () => { return this.vm.decLine(this.index); },
                      "child": new Container({
                        "width": 26,
                        "height": 26,
                        "alignment": Alignment.center,
                        "decoration": new BoxDecoration({
                          "border": Border.all({
                            "color": (this.__k21 || (this.__k21 = new Color({
                              "value": 0xFFE5E5E5
                            })))
                          }),
                          "borderRadius": BorderRadius.circular({
                            "radius": 4
                          })
                        }),
                        "child": (this.__k22 || (this.__k22 = new Icon({
                          "color": new Color({
                            "value": 0xFF666666
                          }),
                          "icon": Icons.remove,
                          "size": 14
                        })))
                      })
                    }),
                    new SizedBox({
                      "width": 34,
                      "height": 26,
                      "child": new Center({
                        "child": new Text({
                          "style": (this.__k23 || (this.__k23 = new TextStyle({
                            "fontSize": 13,
                            "fontWeight": FontWeight.w600
                          }))),
                          "data": qtyText
                        })
                      })
                    }),
                    new GestureDetector({
                      "onTap": () => { return this.vm.incLine(this.index); },
                      "child": new Container({
                        "width": 26,
                        "height": 26,
                        "alignment": Alignment.center,
                        "decoration": new BoxDecoration({
                          "border": Border.all({
                            "color": (this.__k21 || (this.__k21 = new Color({
                              "value": 0xFFE5E5E5
                            })))
                          }),
                          "borderRadius": BorderRadius.circular({
                            "radius": 4
                          })
                        }),
                        "child": (this.__k24 || (this.__k24 = new Icon({
                          "color": new Color({
                            "value": 0xFF666666
                          }),
                          "icon": Icons.add,
                          "size": 14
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
    });
  }
}

// 组件 CartAssistantBar
export class CartAssistantBar extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
  }
  build(context) {
    return new Container({
      "margin": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
        "bottom": 10,
        "left": 10,
        "right": 10,
        "top": 2
      }))),
      "padding": (this.__k1 || (this.__k1 = EdgeInsets.fromLTRB({
        "bottom": 8,
        "left": 10,
        "right": 8,
        "top": 8
      }))),
      "decoration": new BoxDecoration({
        "color": (this.__k2 || (this.__k2 = new Color({
          "value": 0xFFFFF7F4
        }))),
        "borderRadius": BorderRadius.circular({
          "radius": 8
        })
      }),
      "child": new Row({
        "children": [
          (this.__k3 || (this.__k3 = new Text({
            "data": "凑单助手",
            "style": new TextStyle({
              "fontSize": 12.5,
              "fontWeight": FontWeight.w800,
              "color": new Color({
                "value": 0xFFE23A2E
              })
            })
          }))),
          (this.__k4 || (this.__k4 = new SizedBox({
            "width": 6
          }))),
          (this.__k5 || (this.__k5 = new Text({
            "data": "|",
            "style": new TextStyle({
              "fontSize": 11,
              "color": new Color({
                "value": 0xFFE0C8C0
              })
            })
          }))),
          (this.__k4 || (this.__k4 = new SizedBox({
            "width": 6
          }))),
          new Expanded({
            "child": new Text({
              "style": (this.__k6 || (this.__k6 = new TextStyle({
                "color": new Color({
                  "value": 0xFF8A6A50
                }),
                "fontSize": 11
              }))),
              "data": this.vm.giftGap
            })
          }),
          new Container({
            "padding": (this.__k7 || (this.__k7 = EdgeInsets.symmetric({
              "horizontal": 12,
              "vertical": 4
            }))),
            "decoration": new BoxDecoration({
              "border": Border.all({
                "color": (this.__k8 || (this.__k8 = new Color({
                  "value": 0xFFE23A2E
                })))
              }),
              "borderRadius": BorderRadius.circular({
                "radius": 12
              })
            }),
            "child": (this.__k9 || (this.__k9 = new Text({
              "data": "去凑单",
              "style": new TextStyle({
                "fontSize": 11,
                "color": new Color({
                  "value": 0xFFE23A2E
                })
              })
            })))
          })
        ]
      })
    });
  }
}

// 组件 CartSettleBar
export class CartSettleBar extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
  }
  build(context) {
    const countText = "结算(" + this.vm.checkedCountText + ")";
    return new Container({
      "decoration": (this.__k0 || (this.__k0 = new BoxDecoration({
        "border": new Border({
          "top": new BorderSide({
            "color": new Color({
              "value": 0xFFEDEDED
            })
          })
        }),
        "color": Colors.white
      }))),
      "padding": (this.__k1 || (this.__k1 = EdgeInsets.fromLTRB({
        "bottom": 8,
        "left": 12,
        "right": 10,
        "top": 8
      }))),
      "child": new SafeArea({
        "top": false,
        "child": new Row({
          "children": [
            new GestureDetector({
              "onTap": () => { return this.vm.toggleAll(); },
              "child": new Row({
                "children": [
                  new Container({
                    "width": 21,
                    "height": 21,
                    "decoration": new BoxDecoration({
                      "color": this.vm.allChecked ? (this.__k2 || (this.__k2 = new Color({
                        "value": 0xFF2FA34A
                      }))) : Colors.white,
                      "shape": BoxShape.circle,
                      "border": Border.all({
                        "color": this.vm.allChecked ? (this.__k2 || (this.__k2 = new Color({
                          "value": 0xFF2FA34A
                        }))) : (this.__k3 || (this.__k3 = new Color({
                          "value": 0xFFDDDDDD
                        }))),
                        "width": 1.5
                      })
                    }),
                    "alignment": Alignment.center,
                    "child": new Icon({
                      "size": 12,
                      "color": this.vm.allChecked ? Colors.white : (this.__k4 || (this.__k4 = new Color({
                        "value": 0x00000000
                      }))),
                      "icon": Icons.check
                    })
                  }),
                  (this.__k5 || (this.__k5 = new SizedBox({
                    "width": 6
                  }))),
                  (this.__k6 || (this.__k6 = new Text({
                    "data": "全选",
                    "style": new TextStyle({
                      "fontSize": 13,
                      "color": new Color({
                        "value": 0xFF333333
                      })
                    })
                  })))
                ]
              })
            }),
            (this.__k7 || (this.__k7 = new Spacer({}))),
            new Column({
              "crossAxisAlignment": CrossAxisAlignment.end,
              "children": [
                new Row({
                  "crossAxisAlignment": CrossAxisAlignment.end,
                  "children": [
                    (this.__k8 || (this.__k8 = new Text({
                      "data": "合计:",
                      "style": new TextStyle({
                        "fontSize": 11.5,
                        "color": new Color({
                          "value": 0xFF333333
                        })
                      })
                    }))),
                    new Text({
                      "style": (this.__k9 || (this.__k9 = new TextStyle({
                        "color": new Color({
                          "value": 0xFFE23A2E
                        }),
                        "fontSize": 19,
                        "fontWeight": FontWeight.w800
                      }))),
                      "data": this.vm.cartPayText
                    }),
                    (this.__k10 || (this.__k10 = new SizedBox({
                      "width": 4
                    }))),
                    (this.__k11 || (this.__k11 = new Text({
                      "data": "明细",
                      "style": new TextStyle({
                        "fontSize": 10.5,
                        "color": new Color({
                          "value": 0xFF666666
                        })
                      })
                    }))),
                    (this.__k12 || (this.__k12 = new Icon({
                      "color": new Color({
                        "value": 0xFF666666
                      }),
                      "icon": Icons.keyboard_arrow_up,
                      "size": 12
                    })))
                  ]
                }),
                (this.__k13 || (this.__k13 = new Text({
                  "data": "免配送费",
                  "style": new TextStyle({
                    "fontSize": 9.5,
                    "color": new Color({
                      "value": 0xFF9A9A9A
                    })
                  })
                })))
              ]
            }),
            (this.__k14 || (this.__k14 = new SizedBox({
              "width": 8
            }))),
            new GestureDetector({
              "onTap": () => { return this.vm.cartSettle(); },
              "child": new Container({
                "height": 40,
                "padding": (this.__k15 || (this.__k15 = EdgeInsets.symmetric({
                  "horizontal": 22
                }))),
                "alignment": Alignment.center,
                "decoration": new BoxDecoration({
                  "color": (this.__k16 || (this.__k16 = new Color({
                    "value": 0xFFF5651E
                  }))),
                  "borderRadius": BorderRadius.circular({
                    "radius": 20
                  })
                }),
                "child": new Text({
                  "style": (this.__k17 || (this.__k17 = new TextStyle({
                    "color": Colors.white,
                    "fontSize": 14,
                    "fontWeight": FontWeight.w700
                  }))),
                  "data": countText
                })
              })
            })
          ]
        })
      })
    });
  }
}

