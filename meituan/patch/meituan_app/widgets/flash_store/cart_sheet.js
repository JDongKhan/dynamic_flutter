// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/widgets/flash_store/cart_sheet.dart 自动生成
// 重新生成：dart run build_runner build

import { FlashStoreVm } from '../../viewmodels/flash_store_vm.js';
import { FlashCartLine } from '../../viewmodels/flash_store_vm.js';
import { MpColors } from '../mp_ui.js';
import { MpThumb } from '../mp_ui.js';
import { Alignment, Border, BorderRadius, BorderSide, BoxDecoration, BoxFit, ClipRRect, Color, Colors, Column, Container, CrossAxisAlignment, Divider, EdgeInsets, Expanded, FontWeight, Icon, Icons, Image, InkWell, ListView, Padding, Radius, Row, SafeArea, SizedBox, Spacer, StatelessWidget, Text, TextOverflow, TextStyle } from '../../../flutter.js';

// 组件 CartSheet
export class CartSheet extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
  }
  build(context) {
    return new Column({
      "children": [
        new Expanded({
          "flex": 20,
          "child": new InkWell({
            "onTap": () => { return this.vm.closeCart(); },
            "child": new Container({
              "color": (this.__k0 || (this.__k0 = new Color({
                "value": 0x66000000
              })))
            })
          })
        }),
        new Expanded({
          "flex": 80,
          "child": new CartPanel({
            "vm": this.vm
          })
        })
      ]
    });
  }
}

// 组件 CartPanel
export class CartPanel extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
  }
  _goods() {
    const out = [];
    for (let i = 0; (i < this.vm.cart.length); (i++)) {
      const line = this.vm.cart[i];
      if ((i > 0)) {
        out.add((this.__k0 || (this.__k0 = new SizedBox({
          "height": 8
        }))));
      }
      out.add(new CartRow({
        "line": line
      }));
    }
    return out;
  }
  _swapItems() {
    const out = [];
    const images = ["assets/watermelon.jpg", "assets/pineapple.jpg", "assets/eggs.jpg", "assets/ribs.jpg"];
    for (let i = 0; (i < images.length); (i++)) {
      if ((i > 0)) {
        out.add((this.__k1 || (this.__k1 = new SizedBox({
          "width": 8
        }))));
      }
      const image = images[i];
      out.add(new Expanded({
        "child": new ClipRRect({
          "borderRadius": BorderRadius.circular({
            "radius": 8
          }),
          "child": Image.asset({
            "height": 64,
            "fit": BoxFit.cover,
            "name": image
          })
        })
      }));
    }
    return out;
  }
  build(context) {
    return new Container({
      "decoration": (this.__k2 || (this.__k2 = new BoxDecoration({
        "borderRadius": BorderRadius.vertical({
          "top": Radius.circular({
            "radius": 16
          })
        }),
        "color": Colors.white
      }))),
      "child": new Column({
        "children": [
          new Padding({
            "padding": (this.__k3 || (this.__k3 = EdgeInsets.fromLTRB({
              "bottom": 4,
              "left": 14,
              "right": 10,
              "top": 10
            }))),
            "child": new Row({
              "children": [
                (this.__k1 || (this.__k1 = new SizedBox({
                  "width": 8
                }))),
                (this.__k4 || (this.__k4 = new Spacer({}))),
                new InkWell({
                  "onTap": () => { return this.vm.closeCart(); },
                  "child": (this.__k5 || (this.__k5 = new Padding({
                    "child": new Icon({
                      "size": 20,
                      "color": new Color({
                        "value": 0xFF9A9A9A
                      }),
                      "icon": Icons.close_rounded
                    }),
                    "padding": EdgeInsets.all({
                      "value": 4
                    })
                  })))
                })
              ]
            })
          }),
          new Expanded({
            "child": new ListView({
              "padding": (this.__k6 || (this.__k6 = EdgeInsets.fromLTRB({
                "bottom": 10,
                "left": 12,
                "right": 12,
                "top": 0
              }))),
              "children": [
                new AddressBlock({
                  "vm": this.vm
                }),
                (this.__k0 || (this.__k0 = new SizedBox({
                  "height": 8
                }))),
                new GoodsBlock({
                  "vm": this.vm,
                  "rows": this._goods()
                }),
                (this.__k0 || (this.__k0 = new SizedBox({
                  "height": 8
                }))),
                new PriceBlock({
                  "vm": this.vm
                }),
                (this.__k0 || (this.__k0 = new SizedBox({
                  "height": 8
                }))),
                new SwapBlock({
                  "rows": this._swapItems()
                }),
                (this.__k0 || (this.__k0 = new SizedBox({
                  "height": 8
                })))
              ]
            })
          }),
          new PayBar({
            "vm": this.vm
          })
        ]
      })
    });
  }
}

// 组件 AddressBlock
export class AddressBlock extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
  }
  build(context) {
    return new Container({
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
        "bottom": 8,
        "left": 12,
        "right": 12,
        "top": 10
      }))),
      "decoration": new BoxDecoration({
        "color": (this.__k1 || (this.__k1 = new Color({
          "value": 0xFFFAFAFA
        }))),
        "borderRadius": BorderRadius.circular({
          "radius": 10
        })
      }),
      "child": new Column({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          new Row({
            "children": [
              new Expanded({
                "child": new Text({
                  "maxLines": 1,
                  "overflow": TextOverflow.ellipsis,
                  "style": (this.__k2 || (this.__k2 = new TextStyle({
                    "fontSize": 17,
                    "fontWeight": FontWeight.w800
                  }))),
                  "data": this.vm.address
                })
              }),
              (this.__k3 || (this.__k3 = new Icon({
                "color": new Color({
                  "value": 0xFFB5B5B5
                }),
                "icon": Icons.chevron_right,
                "size": 16
              })))
            ]
          }),
          (this.__k4 || (this.__k4 = new SizedBox({
            "height": 2
          }))),
          new Text({
            "style": (this.__k5 || (this.__k5 = new TextStyle({
              "color": new Color({
                "value": 0xFF7A7A7A
              }),
              "fontSize": 12.5
            }))),
            "data": this.vm.receiver
          }),
          (this.__k6 || (this.__k6 = new SizedBox({
            "height": 8
          }))),
          (this.__k7 || (this.__k7 = new Divider({
            "color": new Color({
              "value": 0xFFEDEDED
            }),
            "height": 1
          }))),
          (this.__k6 || (this.__k6 = new SizedBox({
            "height": 8
          }))),
          new Row({
            "children": [
              (this.__k8 || (this.__k8 = new Text({
                "data": "立即送出",
                "style": new TextStyle({
                  "fontSize": 13.5,
                  "fontWeight": FontWeight.w600
                })
              }))),
              (this.__k9 || (this.__k9 = new SizedBox({
                "width": 5
              }))),
              new Container({
                "padding": (this.__k10 || (this.__k10 = EdgeInsets.symmetric({
                  "horizontal": 4,
                  "vertical": 1
                }))),
                "decoration": new BoxDecoration({
                  "color": (this.__k11 || (this.__k11 = new Color({
                    "value": 0xFFF5F5F5
                  }))),
                  "borderRadius": BorderRadius.circular({
                    "radius": 3
                  })
                }),
                "child": new Text({
                  "style": (this.__k12 || (this.__k12 = new TextStyle({
                    "color": new Color({
                      "value": 0xFF8C8C8C
                    }),
                    "fontSize": 8.5
                  }))),
                  "data": this.vm.deliveryMode
                })
              }),
              (this.__k13 || (this.__k13 = new Spacer({}))),
              new Text({
                "style": (this.__k14 || (this.__k14 = new TextStyle({
                  "color": new Color({
                    "value": 0xFFFF7A1A
                  }),
                  "fontSize": 11.5
                }))),
                "data": this.vm.deliveryTime
              }),
              (this.__k15 || (this.__k15 = new Icon({
                "color": new Color({
                  "value": 0xFFFF7A1A
                }),
                "icon": Icons.chevron_right,
                "size": 14
              })))
            ]
          }),
          (this.__k6 || (this.__k6 = new SizedBox({
            "height": 8
          }))),
          new Row({
            "children": [
              (this.__k16 || (this.__k16 = new Text({
                "data": "收货设置",
                "style": new TextStyle({
                  "fontSize": 13.5
                })
              }))),
              (this.__k13 || (this.__k13 = new Spacer({}))),
              new Text({
                "style": (this.__k17 || (this.__k17 = new TextStyle({
                  "color": new Color({
                    "value": 0xFF8C8C8C
                  }),
                  "fontSize": 11.5
                }))),
                "data": this.vm.receiveSetting
              }),
              (this.__k18 || (this.__k18 = new Icon({
                "color": new Color({
                  "value": 0xFFB5B5B5
                }),
                "icon": Icons.chevron_right,
                "size": 14
              })))
            ]
          }),
          (this.__k6 || (this.__k6 = new SizedBox({
            "height": 8
          }))),
          new Container({
            "padding": (this.__k19 || (this.__k19 = EdgeInsets.fromLTRB({
              "bottom": 6,
              "left": 8,
              "right": 6,
              "top": 6
            }))),
            "decoration": new BoxDecoration({
              "color": (this.__k20 || (this.__k20 = new Color({
                "value": 0xFFFFF9E6
              }))),
              "borderRadius": BorderRadius.circular({
                "radius": 6
              })
            }),
            "child": new Row({
              "children": [
                new Expanded({
                  "child": new Text({
                    "maxLines": 1,
                    "overflow": TextOverflow.ellipsis,
                    "style": (this.__k21 || (this.__k21 = new TextStyle({
                      "color": new Color({
                        "value": 0xFF8A6D00
                      }),
                      "fontSize": 10.5
                    }))),
                    "data": this.vm.doorTip
                  })
                }),
                new InkWell({
                  "onTap": () => { return this.vm.toggleDoor(); },
                  "child": new Container({
                    "padding": (this.__k22 || (this.__k22 = EdgeInsets.symmetric({
                      "horizontal": 10,
                      "vertical": 3
                    }))),
                    "decoration": new BoxDecoration({
                      "color": this.vm.allowDoor ? (this.__k23 || (this.__k23 = new Color({
                        "value": 0xFFFFFFFF
                      }))) : MpColors.yellow,
                      "borderRadius": BorderRadius.circular({
                        "radius": 10
                      }),
                      "border": Border.all({
                        "color": this.vm.allowDoor ? (this.__k24 || (this.__k24 = new Color({
                          "value": 0xFFDCDCDC
                        }))) : MpColors.yellow
                      })
                    }),
                    "child": new Text({
                      "style": new TextStyle({
                        "fontSize": 10.5,
                        "color": this.vm.allowDoor ? (this.__k25 || (this.__k25 = new Color({
                          "value": 0xFF8C8C8C
                        }))) : (this.__k26 || (this.__k26 = new Color({
                          "value": 0xFF3A2D00
                        })))
                      }),
                      "data": "不允许"
                    })
                  })
                }),
                (this.__k9 || (this.__k9 = new SizedBox({
                  "width": 5
                }))),
                new InkWell({
                  "onTap": () => { return this.vm.toggleDoor(); },
                  "child": new Container({
                    "padding": (this.__k22 || (this.__k22 = EdgeInsets.symmetric({
                      "horizontal": 10,
                      "vertical": 3
                    }))),
                    "decoration": new BoxDecoration({
                      "color": this.vm.allowDoor ? MpColors.yellow : (this.__k23 || (this.__k23 = new Color({
                        "value": 0xFFFFFFFF
                      }))),
                      "borderRadius": BorderRadius.circular({
                        "radius": 10
                      }),
                      "border": Border.all({
                        "color": this.vm.allowDoor ? MpColors.yellow : (this.__k24 || (this.__k24 = new Color({
                          "value": 0xFFDCDCDC
                        })))
                      })
                    }),
                    "child": new Text({
                      "style": new TextStyle({
                        "fontSize": 10.5,
                        "color": this.vm.allowDoor ? (this.__k26 || (this.__k26 = new Color({
                          "value": 0xFF3A2D00
                        }))) : (this.__k25 || (this.__k25 = new Color({
                          "value": 0xFF8C8C8C
                        })))
                      }),
                      "data": "允许"
                    })
                  })
                })
              ]
            })
          })
        ]
      })
    });
  }
}

// 组件 GoodsBlock
export class GoodsBlock extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
    this.rows = (args && args.rows !== undefined) ? args.rows : [];
  }
  build(context) {
    return new Container({
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
        "bottom": 10,
        "left": 12,
        "right": 12,
        "top": 10
      }))),
      "decoration": new BoxDecoration({
        "color": (this.__k1 || (this.__k1 = new Color({
          "value": 0xFFFAFAFA
        }))),
        "borderRadius": BorderRadius.circular({
          "radius": 10
        })
      }),
      "child": new Column({
        "children": [
          new Row({
            "children": [
              new Expanded({
                "child": new Text({
                  "maxLines": 1,
                  "overflow": TextOverflow.ellipsis,
                  "style": (this.__k2 || (this.__k2 = new TextStyle({
                    "color": new Color({
                      "value": 0xFF555555
                    }),
                    "fontSize": 12.5
                  }))),
                  "data": this.vm.shopName
                })
              }),
              new Text({
                "style": (this.__k3 || (this.__k3 = new TextStyle({
                  "color": new Color({
                    "value": 0xFF8C8C8C
                  }),
                  "fontSize": 11
                }))),
                "data": "共" + this.vm.qtyCount + "件"
              })
            ]
          }),
          (this.__k4 || (this.__k4 = new SizedBox({
            "height": 8
          }))),
          new Column({
            "children": this.rows
          })
        ]
      })
    });
  }
}

// 组件 CartRow
export class CartRow extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.line = (args && args.line !== undefined) ? args.line : null;
  }
  build(context) {
    const priceText = this.line.price.toStringAsFixed(1);
    const diffText = ((this.line.old - this.line.price)).toStringAsFixed(1);
    return new Row({
      "crossAxisAlignment": CrossAxisAlignment.start,
      "children": [
        new MpThumb({
          "image": this.line.image,
          "width": 56,
          "height": 56,
          "radius": 6
        }),
        (this.__k0 || (this.__k0 = new SizedBox({
          "width": 8
        }))),
        new Expanded({
          "child": new Column({
            "crossAxisAlignment": CrossAxisAlignment.start,
            "children": [
              new Text({
                "maxLines": 2,
                "overflow": TextOverflow.ellipsis,
                "style": (this.__k1 || (this.__k1 = new TextStyle({
                  "fontSize": 13,
                  "fontWeight": FontWeight.w600
                }))),
                "data": this.line.name
              }),
              (this.__k2 || (this.__k2 = new SizedBox({
                "height": 2
              }))),
              new Text({
                "style": (this.__k3 || (this.__k3 = new TextStyle({
                  "color": new Color({
                    "value": 0xFF9A9A9A
                  }),
                  "fontSize": 10
                }))),
                "data": "规格：" + this.line.spec
              }),
              (this.__k4 || (this.__k4 = new SizedBox({
                "height": 3
              }))),
              new Row({
                "children": [
                  (this.__k5 || (this.__k5 = new Text({
                    "data": "✅",
                    "style": new TextStyle({
                      "fontSize": 9
                    })
                  }))),
                  (this.__k6 || (this.__k6 = new SizedBox({
                    "width": 2
                  }))),
                  (this.__k7 || (this.__k7 = new Text({
                    "data": "坏必赔",
                    "style": new TextStyle({
                      "fontSize": 9.5,
                      "color": new Color({
                        "value": 0xFF555555
                      })
                    })
                  })))
                ]
              }),
              (this.__k4 || (this.__k4 = new SizedBox({
                "height": 3
              }))),
              new Container({
                "padding": (this.__k8 || (this.__k8 = EdgeInsets.symmetric({
                  "horizontal": 3,
                  "vertical": 1
                }))),
                "decoration": new BoxDecoration({
                  "color": (this.__k9 || (this.__k9 = new Color({
                    "value": 0xFFEFEFEF
                  }))),
                  "borderRadius": BorderRadius.circular({
                    "radius": 2
                  })
                }),
                "child": (this.__k10 || (this.__k10 = new Text({
                  "data": "不支持7天无理由退货",
                  "style": new TextStyle({
                    "fontSize": 8.5,
                    "color": new Color({
                      "value": 0xFF9A9A9A
                    })
                  })
                })))
              })
            ]
          })
        }),
        (this.__k0 || (this.__k0 = new SizedBox({
          "width": 8
        }))),
        new Column({
          "crossAxisAlignment": CrossAxisAlignment.end,
          "children": [
            new Row({
              "children": [
                (this.__k11 || (this.__k11 = new Text({
                  "data": "优惠价",
                  "style": new TextStyle({
                    "fontSize": 9,
                    "color": new Color({
                      "value": 0xFFFF7A1A
                    })
                  })
                }))),
                (this.__k6 || (this.__k6 = new SizedBox({
                  "width": 2
                }))),
                new Text({
                  "style": new TextStyle({
                    "fontSize": 13.5,
                    "fontWeight": FontWeight.w800,
                    "color": (this.__k12 || (this.__k12 = new Color({
                      "value": 0xFFE8542F
                    })))
                  }),
                  "data": "¥" + priceText
                }),
                (this.__k13 || (this.__k13 = new Text({
                  "data": "/件",
                  "style": new TextStyle({
                    "fontSize": 9.5,
                    "color": new Color({
                      "value": 0xFF9A9A9A
                    })
                  })
                })))
              ]
            }),
            (this.__k2 || (this.__k2 = new SizedBox({
              "height": 2
            }))),
            new Row({
              "children": [
                new Container({
                  "padding": (this.__k8 || (this.__k8 = EdgeInsets.symmetric({
                    "horizontal": 3,
                    "vertical": 1
                  }))),
                  "decoration": new BoxDecoration({
                    "color": (this.__k12 || (this.__k12 = new Color({
                      "value": 0xFFE8542F
                    }))),
                    "borderRadius": BorderRadius.circular({
                      "radius": 2
                    })
                  }),
                  "child": (this.__k14 || (this.__k14 = new Text({
                    "data": "神券价",
                    "style": new TextStyle({
                      "fontSize": 7.5,
                      "color": Colors.white
                    })
                  })))
                }),
                (this.__k15 || (this.__k15 = new SizedBox({
                  "width": 3
                }))),
                new Text({
                  "style": (this.__k16 || (this.__k16 = new TextStyle({
                    "color": new Color({
                      "value": 0xFF8C8C8C
                    }),
                    "fontSize": 9
                  }))),
                  "data": "已补" + diffText + "元"
                })
              ]
            }),
            (this.__k4 || (this.__k4 = new SizedBox({
              "height": 3
            }))),
            (this.__k17 || (this.__k17 = new Text({
              "data": "x1",
              "style": new TextStyle({
                "fontSize": 9.5,
                "color": new Color({
                  "value": 0xFF8C8C8C
                })
              })
            })))
          ]
        })
      ]
    });
  }
}

// 组件 PriceBlock
export class PriceBlock extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
  }
  build(context) {
    return new Container({
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
        "bottom": 8,
        "left": 12,
        "right": 12,
        "top": 8
      }))),
      "decoration": new BoxDecoration({
        "color": Colors.white,
        "borderRadius": BorderRadius.circular({
          "radius": 10
        })
      }),
      "child": new Column({
        "children": [
          new FeeRow({
            "label": "商品总价",
            "value": this.vm.goodsTotalText
          }),
          new FeeRow({
            "label": "打包费",
            "value": this.vm.packFeeText,
            "caret": true
          }),
          new FeeRow({
            "label": "配送费",
            "value": this.vm.deliveryFeeText,
            "caret": true
          }),
          new FeeRow({
            "label": "商家活动",
            "value": this.vm.promoText,
            "accent": true,
            "badge": "减",
            "caret": true
          }),
          new FeeRow({
            "label": "店铺券/商品券",
            "value": "暂无可用",
            "muted": true,
            "caret": true
          }),
          new FeeRow({
            "label": "美团红包",
            "value": this.vm.redPacketText,
            "accent": true,
            "badge": "神券包",
            "caret": true
          })
        ]
      })
    });
  }
}

// 组件 FeeRow
export class FeeRow extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.label = (args && args.label !== undefined) ? args.label : '';
    this.value = (args && args.value !== undefined) ? args.value : '';
    this.accent = (args && args.accent !== undefined) ? args.accent : false;
    this.muted = (args && args.muted !== undefined) ? args.muted : false;
    this.caret = (args && args.caret !== undefined) ? args.caret : false;
    this.badge = (args && args.badge !== undefined) ? args.badge : "";
  }
  build(context) {
    return new Padding({
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.symmetric({
        "vertical": 6
      }))),
      "child": new Row({
        "children": [
          ...((this.badge !== "") ? [new Container({
              "margin": (this.__k1 || (this.__k1 = EdgeInsets.only({
                "right": 5
              }))),
              "padding": (this.__k2 || (this.__k2 = EdgeInsets.symmetric({
                "horizontal": 4,
                "vertical": 1
              }))),
              "decoration": new BoxDecoration({
                "color": (this.badge === "减") ? (this.__k3 || (this.__k3 = new Color({
                  "value": 0xFFE8542F
                }))) : (this.__k4 || (this.__k4 = new Color({
                  "value": 0xFFFF5B6E
                }))),
                "borderRadius": BorderRadius.circular({
                  "radius": 3
                })
              }),
              "child": new Text({
                "style": (this.__k5 || (this.__k5 = new TextStyle({
                  "color": Colors.white,
                  "fontSize": 8
                }))),
                "data": this.badge
              })
            })] : []),
          new Text({
            "style": (this.__k6 || (this.__k6 = new TextStyle({
              "color": new Color({
                "value": 0xFF333333
              }),
              "fontSize": 13
            }))),
            "data": this.label
          }),
          (this.__k7 || (this.__k7 = new Spacer({}))),
          new Text({
            "style": new TextStyle({
              "fontSize": 13,
              "fontWeight": FontWeight.w600,
              "color": this.accent ? (this.__k8 || (this.__k8 = new Color({
                "value": 0xFFFF3B2F
              }))) : ((this.muted ? new Color({value: 0xFFAAAAAA}) : new Color({value: 0xFF333333})))
            }),
            "data": this.value
          }),
          ...(this.caret ? [(this.__k9 || (this.__k9 = new Icon({
              "color": new Color({
                "value": 0xFFB5B5B5
              }),
              "icon": Icons.chevron_right,
              "size": 14
            })))] : [])
        ]
      })
    });
  }
}

// 组件 SwapBlock
export class SwapBlock extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.rows = (args && args.rows !== undefined) ? args.rows : [];
  }
  build(context) {
    return new Container({
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
        "bottom": 10,
        "left": 12,
        "right": 12,
        "top": 10
      }))),
      "decoration": new BoxDecoration({
        "color": (this.__k1 || (this.__k1 = new Color({
          "value": 0xFFFFF6F7
        }))),
        "borderRadius": BorderRadius.circular({
          "radius": 10
        })
      }),
      "child": new Column({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          new Row({
            "children": [
              (this.__k2 || (this.__k2 = new Text({
                "data": "超值换购",
                "style": new TextStyle({
                  "fontSize": 14,
                  "fontWeight": FontWeight.w800,
                  "color": new Color({
                    "value": 0xFFC0392B
                  })
                })
              }))),
              (this.__k3 || (this.__k3 = new SizedBox({
                "width": 6
              }))),
              new Container({
                "padding": (this.__k4 || (this.__k4 = EdgeInsets.symmetric({
                  "horizontal": 5,
                  "vertical": 1
                }))),
                "decoration": new BoxDecoration({
                  "color": (this.__k5 || (this.__k5 = new Color({
                    "value": 0xFFE8542F
                  }))),
                  "borderRadius": BorderRadius.circular({
                    "radius": 8
                  })
                }),
                "child": (this.__k6 || (this.__k6 = new Text({
                  "data": "本单专享低价",
                  "style": new TextStyle({
                    "fontSize": 8,
                    "color": Colors.white
                  })
                })))
              }),
              (this.__k7 || (this.__k7 = new Spacer({}))),
              (this.__k8 || (this.__k8 = new Text({
                "data": "更多",
                "style": new TextStyle({
                  "fontSize": 10.5,
                  "color": new Color({
                    "value": 0xFF9A9A9A
                  })
                })
              }))),
              (this.__k9 || (this.__k9 = new Icon({
                "color": new Color({
                  "value": 0xFF9A9A9A
                }),
                "icon": Icons.chevron_right,
                "size": 13
              })))
            ]
          }),
          (this.__k10 || (this.__k10 = new SizedBox({
            "height": 8
          }))),
          new Row({
            "children": this.rows
          })
        ]
      })
    });
  }
}

// 组件 PayBar
export class PayBar extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
  }
  build(context) {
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
            new Text({
              "style": (this.__k2 || (this.__k2 = new TextStyle({
                "color": new Color({
                  "value": 0xFFFF3B2F
                }),
                "fontSize": 19,
                "fontWeight": FontWeight.w800
              }))),
              "data": this.vm.payAmountText
            }),
            (this.__k3 || (this.__k3 = new SizedBox({
              "width": 6
            }))),
            new Text({
              "style": (this.__k4 || (this.__k4 = new TextStyle({
                "color": new Color({
                  "value": 0xFF9A9A9A
                }),
                "fontSize": 9.5
              }))),
              "data": "已优惠 " + this.vm.savedText
            }),
            (this.__k5 || (this.__k5 = new Icon({
              "color": new Color({
                "value": 0xFF9A9A9A
              }),
              "icon": Icons.keyboard_arrow_up,
              "size": 14
            }))),
            (this.__k6 || (this.__k6 = new Spacer({}))),
            new Container({
              "height": 38,
              "padding": (this.__k7 || (this.__k7 = EdgeInsets.symmetric({
                "horizontal": 16
              }))),
              "alignment": Alignment.center,
              "decoration": (this.__k8 || (this.__k8 = new BoxDecoration({
                "borderRadius": BorderRadius.horizontal({
                  "left": Radius.circular({
                    "radius": 19
                  })
                }),
                "color": new Color({
                  "value": 0xFF3D3D3D
                })
              }))),
              "child": (this.__k9 || (this.__k9 = new Text({
                "data": "找人付",
                "style": new TextStyle({
                  "fontSize": 13,
                  "fontWeight": FontWeight.w600,
                  "color": Colors.white
                })
              })))
            }),
            new InkWell({
              "onTap": () => { return this.vm.payFlash(); },
              "child": new Container({
                "height": 38,
                "padding": (this.__k10 || (this.__k10 = EdgeInsets.symmetric({
                  "horizontal": 18
                }))),
                "alignment": Alignment.center,
                "decoration": (this.__k11 || (this.__k11 = new BoxDecoration({
                  "borderRadius": BorderRadius.horizontal({
                    "right": Radius.circular({
                      "radius": 19
                    })
                  }),
                  "color": MpColors.yellow
                }))),
                "child": (this.__k12 || (this.__k12 = new Text({
                  "data": "极速支付",
                  "style": new TextStyle({
                    "fontSize": 13,
                    "fontWeight": FontWeight.w800,
                    "color": new Color({
                      "value": 0xFF3A2D00
                    })
                  })
                })))
              })
            })
          ]
        })
      })
    });
  }
}

