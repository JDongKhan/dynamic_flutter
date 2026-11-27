// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/pages/waimai_order_page.dart 自动生成
// 重新生成：dart run build_runner build

import { WaimaiVm } from '../viewmodels/waimai_vm.js';
import { WaimaiStore } from '../viewmodels/waimai_vm.js';
import { MpColors } from '../widgets/mp_ui.js';
import { AppNavigator } from '../base/app_navigator.js';
import { MpSection } from '../widgets/mp_ui.js';
import { MpThumb } from '../widgets/mp_ui.js';
import { MpTag } from '../widgets/mp_ui.js';
import { Align, Alignment, Axis, Border, BorderRadius, BorderSide, BoxDecoration, BoxShape, Color, Column, Container, CrossAxisAlignment, Divider, EdgeInsets, Expanded, FontWeight, Icon, IconButton, Icons, InkWell, ListView, Padding, Row, SafeArea, Scaffold, SingleChildScrollView, SizedBox, Spacer, Stack, StatelessWidget, Text, TextDecoration, TextOverflow, TextSpan, TextStyle } from '../../flutter.js';
import { ChangeNotifierProvider } from '../../packages/provider.js';

// 组件 WaimaiOrderPage
export class WaimaiOrderPage extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return ChangeNotifierProvider.value({
      "value": WaimaiStore.vm,
      "child": (this.__k0 || (this.__k0 = new _OrderView({}))),
      "typeArguments": {"T": "WaimaiVm"}
    });
  }
}

// 组件 _OrderView
export class _OrderView extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    const vm = context.watch({ typeArguments: {"T": "WaimaiVm"} });
    return this._order(vm);
  }
  _order(vm) {
    return new Scaffold({
      "backgroundColor": MpColors.bg,
      "body": new Column({
        "children": [
          this._subHeader("确认订单"),
          new Expanded({
            "child": new ListView({
              "padding": (this.__k0 || (this.__k0 = EdgeInsets.only({
                "bottom": 10
              }))),
              "children": [
                this._modeTabs(vm),
                ...((vm.deliveryMode === 0) ? [this._orderInfoCard(vm)] : [this._pickupCard(vm)]),
                ...((vm.deliveryMode === 0) ? [this._deliveryCard(vm)] : []),
                ...((vm.deliveryMode === 0) ? [this._onTimeCard(vm)] : []),
                this._envHint(),
                this._itemsCard(vm),
                this._feeCard(vm)
              ]
            })
          }),
          this._orderBar(vm)
        ]
      })
    });
  }
  _subHeader(title) {
    return new Container({
      "color": (this.__k1 || (this.__k1 = new Color({
        "value": 0xFFFFFFFF
      }))),
      "child": new SafeArea({
        "bottom": false,
        "child": new SizedBox({
          "height": 48,
          "child": new Stack({
            "children": [
              new Align({
                "alignment": Alignment.centerLeft,
                "child": new IconButton({
                  "onPressed": () => AppNavigator.back(),
                  "icon": (this.__k2 || (this.__k2 = new Icon({
                    "color": new Color({
                      "value": 0xFF1A1A1A
                    }),
                    "icon": Icons.chevron_left_rounded,
                    "size": 28
                  })))
                })
              }),
              new Align({
                "alignment": Alignment.center,
                "child": new Text({
                  "style": (this.__k3 || (this.__k3 = new TextStyle({
                    "fontSize": 16.5,
                    "fontWeight": FontWeight.w700
                  }))),
                  "data": title
                })
              })
            ]
          })
        })
      })
    });
  }
  _modeTabs(vm) {
    return new Container({
      "color": (this.__k1 || (this.__k1 = new Color({
        "value": 0xFFFFFFFF
      }))),
      "padding": (this.__k4 || (this.__k4 = EdgeInsets.only({
        "top": 4
      }))),
      "child": new Row({
        "children": [
          new Expanded({
            "child": this._modeTab("外卖配送", (vm.deliveryMode === 0), vm, 0)
          }),
          new Expanded({
            "child": this._modeTab("到店自取", (vm.deliveryMode === 1), vm, 1)
          })
        ]
      })
    });
  }
  _modeTab(text, active, vm, mode) {
    return new InkWell({
      "onTap": () => { return vm.setDeliveryMode(mode); },
      "child": new Container({
        "padding": (this.__k5 || (this.__k5 = EdgeInsets.symmetric({
          "vertical": 10
        }))),
        "child": new Column({
          "children": [
            new Text({
              "style": new TextStyle({
                "fontSize": 14.5,
                "fontWeight": active ? FontWeight.w700 : FontWeight.w400,
                "color": active ? (this.__k6 || (this.__k6 = new Color({
                  "value": 0xFF111111
                }))) : (this.__k7 || (this.__k7 = new Color({
                  "value": 0xFF777777
                })))
              }),
              "data": text
            }),
            (this.__k8 || (this.__k8 = new SizedBox({
              "height": 5
            }))),
            new Container({
              "width": 24,
              "height": 2.5,
              "color": active ? (this.__k9 || (this.__k9 = new Color({
                "value": 0xFFFFC400
              }))) : (this.__k10 || (this.__k10 = new Color({
                "value": 0x00FFFFFF
              })))
            })
          ]
        })
      })
    });
  }
  _pickupCard(vm) {
    return new MpSection({
      "padding": (this.__k11 || (this.__k11 = EdgeInsets.fromLTRB({
        "bottom": 12,
        "left": 12,
        "right": 12,
        "top": 12
      }))),
      "child": new Column({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          new Row({
            "children": [
              (this.__k12 || (this.__k12 = new Icon({
                "color": new Color({
                  "value": 0xFFFF6B00
                }),
                "icon": Icons.storefront,
                "size": 17
              }))),
              (this.__k13 || (this.__k13 = new SizedBox({
                "width": 6
              }))),
              new Expanded({
                "child": new Text({
                  "maxLines": 1,
                  "overflow": TextOverflow.ellipsis,
                  "style": (this.__k14 || (this.__k14 = new TextStyle({
                    "fontSize": 15,
                    "fontWeight": FontWeight.w700
                  }))),
                  "data": vm.storeName
                })
              }),
              new Text({
                "style": (this.__k15 || (this.__k15 = new TextStyle({
                  "color": new Color({
                    "value": 0xFF888888
                  }),
                  "fontSize": 11
                }))),
                "data": "距您 " + vm.storeDistance
              })
            ]
          }),
          (this.__k16 || (this.__k16 = new SizedBox({
            "height": 6
          }))),
          (this.__k17 || (this.__k17 = new Text({
            "data": "到店自取 · 免打包费 · 免配送费",
            "style": new TextStyle({
              "fontSize": 11.5,
              "color": new Color({
                "value": 0xFF888888
              })
            })
          })))
        ]
      })
    });
  }
  _orderInfoCard(vm) {
    const placeChips = [];
    for (let i = 0; (i < vm.placeOptions.length); (i++)) {
      const index = i;
      const on = (vm.placeChoice === index);
      placeChips.add(new InkWell({
        "onTap": () => { return vm.selectPlace(index); },
        "borderRadius": BorderRadius.circular({
          "radius": 12
        }),
        "child": new Container({
          "margin": (this.__k18 || (this.__k18 = EdgeInsets.only({
            "right": 6
          }))),
          "padding": (this.__k19 || (this.__k19 = EdgeInsets.symmetric({
            "horizontal": 9,
            "vertical": 4
          }))),
          "decoration": new BoxDecoration({
            "color": on ? (this.__k20 || (this.__k20 = new Color({
              "value": 0xFFF6F6F6
            }))) : (this.__k10 || (this.__k10 = new Color({
              "value": 0x00FFFFFF
            }))),
            "borderRadius": BorderRadius.circular({
              "radius": 12
            }),
            "border": Border.all({
              "color": (this.__k21 || (this.__k21 = new Color({
                "value": 0xFFEDEDED
              }))),
              "width": 0.8
            })
          }),
          "child": new Text({
            "style": new TextStyle({
              "fontSize": 11,
              "fontWeight": on ? FontWeight.w600 : FontWeight.w400,
              "color": (this.__k22 || (this.__k22 = new Color({
                "value": 0xFF555555
              })))
            }),
            "data": vm.placeOptions[index]
          })
        })
      }));
    }
    return new MpSection({
      "padding": (this.__k23 || (this.__k23 = EdgeInsets.fromLTRB({
        "bottom": 8,
        "left": 12,
        "right": 12,
        "top": 12
      }))),
      "child": new Column({
        "children": [
          new InkWell({
            "onTap": () => { return vm.openAddressSheet(); },
            "child": new Row({
              "crossAxisAlignment": CrossAxisAlignment.start,
              "children": [
                (this.__k24 || (this.__k24 = new Padding({
                  "child": new Icon({
                    "size": 15,
                    "color": new Color({
                      "value": 0xFF333333
                    }),
                    "icon": Icons.location_on
                  }),
                  "padding": EdgeInsets.only({
                    "top": 2
                  })
                }))),
                (this.__k25 || (this.__k25 = new SizedBox({
                  "width": 4
                }))),
                new Expanded({
                  "child": new Column({
                    "crossAxisAlignment": CrossAxisAlignment.start,
                    "children": [
                      new Text({
                        "maxLines": 1,
                        "overflow": TextOverflow.ellipsis,
                        "style": (this.__k26 || (this.__k26 = new TextStyle({
                          "fontSize": 16,
                          "fontWeight": FontWeight.w700
                        }))),
                        "data": vm.addressName
                      }),
                      (this.__k27 || (this.__k27 = new SizedBox({
                        "height": 3
                      }))),
                      new Text({
                        "style": (this.__k28 || (this.__k28 = new TextStyle({
                          "color": new Color({
                            "value": 0xFF888888
                          }),
                          "fontSize": 11.5
                        }))),
                        "data": vm.addressContact + "  " + vm.addressPhone
                      })
                    ]
                  })
                }),
                (this.__k29 || (this.__k29 = new Padding({
                  "child": new Icon({
                    "size": 18,
                    "color": new Color({
                      "value": 0xFFBBBBBB
                    }),
                    "icon": Icons.chevron_right
                  }),
                  "padding": EdgeInsets.only({
                    "top": 8
                  })
                })))
              ]
            })
          }),
          (this.__k30 || (this.__k30 = new SizedBox({
            "height": 12
          }))),
          new Row({
            "children": [
              (this.__k31 || (this.__k31 = new Text({
                "data": "联系不上放指定地点",
                "style": new TextStyle({
                  "fontSize": 11.5,
                  "color": new Color({
                    "value": 0xFF666666
                  })
                })
              }))),
              (this.__k32 || (this.__k32 = new SizedBox({
                "width": 8
              }))),
              new Expanded({
                "child": new SingleChildScrollView({
                  "scrollDirection": Axis.horizontal,
                  "child": new Row({
                    "children": placeChips
                  })
                })
              })
            ]
          }),
          (this.__k16 || (this.__k16 = new SizedBox({
            "height": 6
          }))),
          new InkWell({
            "onTap": () => { return vm.chooseCondiment(); },
            "child": new Container({
              "padding": (this.__k33 || (this.__k33 = EdgeInsets.symmetric({
                "vertical": 8
              }))),
              "decoration": (this.__k34 || (this.__k34 = new BoxDecoration({
                "border": new Border({
                  "top": new BorderSide({
                    "color": new Color({
                      "value": 0xFFF4F4F4
                    }),
                    "width": 0.5
                  })
                })
              }))),
              "child": new Row({
                "children": [
                  (this.__k35 || (this.__k35 = new Text({
                    "data": "餐具",
                    "style": new TextStyle({
                      "fontSize": 12,
                      "color": new Color({
                        "value": 0xFF333333
                      })
                    })
                  }))),
                  (this.__k36 || (this.__k36 = new Spacer({}))),
                  new Text({
                    "style": (this.__k37 || (this.__k37 = new TextStyle({
                      "color": new Color({
                        "value": 0xFFFF6B00
                      }),
                      "fontSize": 11.5
                    }))),
                    "data": vm.condiment
                  }),
                  (this.__k38 || (this.__k38 = new Icon({
                    "color": new Color({
                      "value": 0xFFBBBBBB
                    }),
                    "icon": Icons.chevron_right,
                    "size": 16
                  })))
                ]
              })
            })
          })
        ]
      })
    });
  }
  _deliveryCard(vm) {
    return new MpSection({
      "padding": (this.__k39 || (this.__k39 = EdgeInsets.fromLTRB({
        "bottom": 4,
        "left": 12,
        "right": 12,
        "top": 4
      }))),
      "child": new Column({
        "children": [
          this._deliveryRow(vm, 0, "立即配送", "预计 " + vm.eta + " 送达", "⚡ " + vm.avgEta),
          this._deliveryRow(vm, 1, "1对1急送 ⚡", "预计 20:10-20:20 送达", "¥2 用券后免费"),
          this._deliveryRow(vm, 2, "预约配送", "选择时间", "")
        ]
      })
    });
  }
  _deliveryRow(vm, index, title, sub, note) {
    const on = (vm.deliveryOption === index);
    return new InkWell({
      "onTap": () => { return vm.selectDeliveryOption(index); },
      "child": new Container({
        "margin": (this.__k40 || (this.__k40 = EdgeInsets.symmetric({
          "vertical": 6
        }))),
        "padding": (this.__k41 || (this.__k41 = EdgeInsets.symmetric({
          "horizontal": 10,
          "vertical": 9
        }))),
        "decoration": new BoxDecoration({
          "color": on ? (this.__k42 || (this.__k42 = new Color({
            "value": 0xFFFFFDF2
          }))) : (this.__k43 || (this.__k43 = new Color({
            "value": 0xFFF7F7F7
          }))),
          "borderRadius": BorderRadius.circular({
            "radius": 9
          }),
          "border": Border.all({
            "color": on ? (this.__k44 || (this.__k44 = new Color({
              "value": 0xFFFFD66B
            }))) : (this.__k10 || (this.__k10 = new Color({
              "value": 0x00FFFFFF
            }))),
            "width": 1
          })
        }),
        "child": new Row({
          "children": [
            new Text({
              "style": new TextStyle({
                "fontSize": 13,
                "fontWeight": FontWeight.w700,
                "color": on ? (this.__k45 || (this.__k45 = new Color({
                  "value": 0xFFFF6B00
                }))) : (this.__k46 || (this.__k46 = new Color({
                  "value": 0xFF333333
                })))
              }),
              "data": title
            }),
            (this.__k47 || (this.__k47 = new SizedBox({
              "width": 10
            }))),
            new Expanded({
              "child": new Text({
                "style": new TextStyle({
                  "fontSize": 11.5,
                  "color": on ? (this.__k45 || (this.__k45 = new Color({
                    "value": 0xFFFF6B00
                  }))) : (this.__k48 || (this.__k48 = new Color({
                    "value": 0xFF666666
                  })))
                }),
                "data": sub
              })
            }),
            ...((note !== "") ? [new Container({
                "margin": (this.__k49 || (this.__k49 = EdgeInsets.only({
                  "left": 4
                }))),
                "padding": (this.__k50 || (this.__k50 = EdgeInsets.symmetric({
                  "horizontal": 6,
                  "vertical": 2
                }))),
                "decoration": new BoxDecoration({
                  "color": on ? (this.__k51 || (this.__k51 = new Color({
                    "value": 0xFFFF7A1A
                  }))) : (this.__k10 || (this.__k10 = new Color({
                    "value": 0x00FFFFFF
                  }))),
                  "borderRadius": BorderRadius.circular({
                    "radius": 4
                  })
                }),
                "child": new Text({
                  "style": new TextStyle({
                    "fontSize": 9.5,
                    "color": on ? (this.__k1 || (this.__k1 = new Color({
                      "value": 0xFFFFFFFF
                    }))) : (this.__k45 || (this.__k45 = new Color({
                      "value": 0xFFFF6B00
                    })))
                  }),
                  "data": note
                })
              })] : [])
          ]
        })
      })
    });
  }
  _onTimeCard(vm) {
    return new MpSection({
      "padding": (this.__k52 || (this.__k52 = EdgeInsets.fromLTRB({
        "bottom": 10,
        "left": 12,
        "right": 12,
        "top": 10
      }))),
      "child": new Row({
        "children": [
          (this.__k53 || (this.__k53 = new Text({
            "data": "准时宝",
            "style": new TextStyle({
              "fontSize": 12.5,
              "fontWeight": FontWeight.w500
            })
          }))),
          (this.__k13 || (this.__k13 = new SizedBox({
            "width": 6
          }))),
          (this.__k54 || (this.__k54 = new Expanded({
            "child": new Text({
              "style": new TextStyle({
                "fontSize": 10.5,
                "color": new Color({
                  "value": 0xFF888888
                })
              }),
              "data": "超过 20:21 起赔，最高赔 25.76 元"
            })
          }))),
          (this.__k55 || (this.__k55 = new Text({
            "data": "¥0.73",
            "style": new TextStyle({
              "fontSize": 12.5,
              "color": new Color({
                "value": 0xFF333333
              })
            })
          }))),
          (this.__k32 || (this.__k32 = new SizedBox({
            "width": 8
          }))),
          new _RadioDot({
            "checked": vm.onTime,
            "onTap": () => { return vm.toggleOnTime(); }
          })
        ]
      })
    });
  }
  _envHint() {
    return (this.__k56 || (this.__k56 = new Padding({
      "child": new Row({
        "children": [
          new Text({
            "style": new TextStyle({
              "fontSize": 13
            }),
            "data": "🔊"
          }),
          new SizedBox({
            "width": 6
          }),
          new Text({
            "style": new TextStyle({
              "fontSize": 11,
              "color": new Color({
                "value": 0xFF999999
              })
            }),
            "data": "点餐请适量，环保又健康"
          })
        ]
      }),
      "padding": EdgeInsets.fromLTRB({
        "left": 14,
        "top": 10,
        "right": 14,
        "bottom": 0
      })
    })));
  }
  _itemsCard(vm) {
    const rows = [];
    for (let i = 0; (i < vm.lines.length); (i++)) {
      const line = vm.lines[i];
      rows.add(new Padding({
        "padding": (this.__k57 || (this.__k57 = EdgeInsets.only({
          "top": 10
        }))),
        "child": new Row({
          "crossAxisAlignment": CrossAxisAlignment.start,
          "children": [
            new MpThumb({
              "image": "" + line.image,
              "width": 52,
              "height": 52,
              "radius": 8
            }),
            (this.__k58 || (this.__k58 = new SizedBox({
              "width": 9
            }))),
            new Expanded({
              "child": new Column({
                "crossAxisAlignment": CrossAxisAlignment.start,
                "children": [
                  new Text({
                    "maxLines": 1,
                    "overflow": TextOverflow.ellipsis,
                    "style": (this.__k59 || (this.__k59 = new TextStyle({
                      "fontSize": 13.5,
                      "fontWeight": FontWeight.w500
                    }))),
                    "data": "" + line.name
                  }),
                  ...(("" + line.spec !== "") ? [new Padding({
                      "padding": (this.__k60 || (this.__k60 = EdgeInsets.only({
                        "top": 2
                      }))),
                      "child": new Text({
                        "style": (this.__k61 || (this.__k61 = new TextStyle({
                          "color": new Color({
                            "value": 0xFF999999
                          }),
                          "fontSize": 10.5
                        }))),
                        "data": "" + line.spec
                      })
                    })] : [])
                ]
              })
            }),
            (this.__k32 || (this.__k32 = new SizedBox({
              "width": 8
            }))),
            new Column({
              "crossAxisAlignment": CrossAxisAlignment.end,
              "children": [
                new Text({
                  "style": (this.__k62 || (this.__k62 = new TextStyle({
                    "fontSize": 12.5,
                    "fontWeight": FontWeight.w700
                  }))),
                  "data": "¥" + line.price
                }),
                (this.__k63 || (this.__k63 = new SizedBox({
                  "height": 2
                }))),
                new Text({
                  "style": (this.__k61 || (this.__k61 = new TextStyle({
                    "color": new Color({
                      "value": 0xFF999999
                    }),
                    "fontSize": 10.5
                  }))),
                  "data": "x" + line.count
                })
              ]
            })
          ]
        })
      }));
    }
    return new MpSection({
      "child": new Column({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          new Row({
            "children": [
              new Expanded({
                "child": new Text({
                  "maxLines": 1,
                  "overflow": TextOverflow.ellipsis,
                  "style": (this.__k64 || (this.__k64 = new TextStyle({
                    "fontSize": 13.5,
                    "fontWeight": FontWeight.w700
                  }))),
                  "data": vm.storeName
                })
              }),
              (this.__k65 || (this.__k65 = new MpTag({
                "bg": new Color({
                  "value": 0xFFFFF6E5
                }),
                "fg": new Color({
                  "value": 0xFFFF8A00
                }),
                "text": "美团快送"
              })))
            ]
          }),
          ...(rows.isEmpty ? [(this.__k66 || (this.__k66 = new Padding({
              "child": new Text({
                "style": new TextStyle({
                  "fontSize": 12,
                  "color": new Color({
                    "value": 0xFF999999
                  })
                }),
                "data": "购物车是空的"
              }),
              "padding": EdgeInsets.only({
                "top": 10
              })
            })))] : [new Column({
              "children": rows
            })])
        ]
      })
    });
  }
  _feeCard(vm) {
    return new MpSection({
      "padding": (this.__k67 || (this.__k67 = EdgeInsets.fromLTRB({
        "bottom": 12,
        "left": 12,
        "right": 12,
        "top": 10
      }))),
      "child": new Column({
        "children": [
          this._feeRow("商品原价", "¥" + vm.goodsOriginText, new Color({value: 0xFF333333}), false),
          ...((vm.deliveryMode === 0) ? [this._feeRow("打包费", "¥" + vm.packFeeText, new Color({value: 0xFF333333}), false)] : []),
          ...((vm.deliveryMode === 0) ? [this._deliveryFeeRow(vm)] : []),
          this._feeRow("美团红包", "-¥" + vm.redCutText, new Color({value: 0xFFFF3B2F}), false),
          ...(vm.onTime ? [this._feeRow("准时宝", "¥" + vm.onTimeFeeText, new Color({value: 0xFF333333}), false)] : []),
          (this.__k68 || (this.__k68 = new Divider({
            "color": new Color({
              "value": 0xFFF0F0F0
            }),
            "height": 18,
            "thickness": 0.5
          }))),
          this._feeRow("实付", "¥" + vm.payableText, new Color({value: 0xFFFF3B2F}), true)
        ]
      })
    });
  }
  _feeRow(label, value, color, bold) {
    return new Padding({
      "padding": (this.__k69 || (this.__k69 = EdgeInsets.symmetric({
        "vertical": 5
      }))),
      "child": new Row({
        "children": [
          new Text({
            "style": (this.__k70 || (this.__k70 = new TextStyle({
              "color": new Color({
                "value": 0xFF333333
              }),
              "fontSize": 12.5
            }))),
            "data": label
          }),
          (this.__k36 || (this.__k36 = new Spacer({}))),
          new Text({
            "style": new TextStyle({
              "fontSize": bold ? 14.5 : 12.5,
              "fontWeight": bold ? FontWeight.w700 : FontWeight.w400,
              "color": color
            }),
            "data": value
          })
        ]
      })
    });
  }
  _deliveryFeeRow(vm) {
    return new Padding({
      "padding": (this.__k69 || (this.__k69 = EdgeInsets.symmetric({
        "vertical": 5
      }))),
      "child": new Row({
        "children": [
          (this.__k71 || (this.__k71 = new Text({
            "data": "用户配送费",
            "style": new TextStyle({
              "fontSize": 12.5,
              "color": new Color({
                "value": 0xFF333333
              })
            })
          }))),
          (this.__k36 || (this.__k36 = new Spacer({}))),
          ...(vm.freeDelivery ? [new Padding({
              "padding": (this.__k18 || (this.__k18 = EdgeInsets.only({
                "right": 6
              }))),
              "child": new Text({
                "style": (this.__k72 || (this.__k72 = new TextStyle({
                  "color": new Color({
                    "value": 0xFF999999
                  }),
                  "decoration": TextDecoration.lineThrough,
                  "fontSize": 11
                }))),
                "data": "¥" + vm.deliveryFeeText
              })
            })] : []),
          new Text({
            "style": new TextStyle({
              "fontSize": 12.5,
              "color": vm.freeDelivery ? (this.__k73 || (this.__k73 = new Color({
                "value": 0xFFFF3B2F
              }))) : (this.__k46 || (this.__k46 = new Color({
                "value": 0xFF333333
              })))
            }),
            "data": vm.freeDelivery ? "免配送费" : "¥" + vm.deliveryFeeText
          })
        ]
      })
    });
  }
  _orderBar(vm) {
    return new Container({
      "color": (this.__k1 || (this.__k1 = new Color({
        "value": 0xFFFFFFFF
      }))),
      "padding": (this.__k74 || (this.__k74 = EdgeInsets.fromLTRB({
        "bottom": 8,
        "left": 14,
        "right": 12,
        "top": 8
      }))),
      "child": new SafeArea({
        "top": false,
        "child": new Row({
          "children": [
            new Column({
              "crossAxisAlignment": CrossAxisAlignment.start,
              "children": [
                Text.rich({
                  "style": (this.__k76 || (this.__k76 = new TextStyle({
                    "color": new Color({
                      "value": 0xFFFF3B2F
                    }),
                    "fontSize": 20,
                    "fontWeight": FontWeight.w800
                  }))),
                  "textSpan": new TextSpan({
                    "children": [
                      (this.__k75 || (this.__k75 = new TextSpan({
                        "style": new TextStyle({
                          "fontSize": 12
                        }),
                        "text": "券后 "
                      }))),
                      new TextSpan({
                        "text": "¥" + vm.payableText
                      })
                    ]
                  })
                }),
                new Text({
                  "style": (this.__k77 || (this.__k77 = new TextStyle({
                    "color": new Color({
                      "value": 0xFF888888
                    }),
                    "fontSize": 10.5
                  }))),
                  "data": "共减 ¥" + vm.savedText
                })
              ]
            }),
            (this.__k36 || (this.__k36 = new Spacer({}))),
            new InkWell({
              "onTap": () => { return vm.goPay(); },
              "borderRadius": BorderRadius.circular({
                "radius": 24
              }),
              "child": new Container({
                "padding": (this.__k78 || (this.__k78 = EdgeInsets.symmetric({
                  "horizontal": 36,
                  "vertical": 12
                }))),
                "decoration": new BoxDecoration({
                  "color": (this.__k79 || (this.__k79 = new Color({
                    "value": 0xFFFFD400
                  }))),
                  "borderRadius": BorderRadius.circular({
                    "radius": 24
                  })
                }),
                "child": (this.__k80 || (this.__k80 = new Text({
                  "data": "立即支付",
                  "style": new TextStyle({
                    "fontSize": 15,
                    "fontWeight": FontWeight.w700,
                    "color": new Color({
                      "value": 0xFF3A2B00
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

// 组件 _RadioDot
export class _RadioDot extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.checked = (args && args.checked !== undefined) ? args.checked : false;
    this.onTap = (args && args.onTap !== undefined) ? args.onTap : null;
  }
  build(context) {
    return new InkWell({
      "onTap": this.onTap,
      "borderRadius": BorderRadius.circular({
        "radius": 11
      }),
      "child": new Container({
        "width": 21,
        "height": 21,
        "decoration": new BoxDecoration({
          "color": this.checked ? (this.__k0 || (this.__k0 = new Color({
            "value": 0xFFFFD400
          }))) : (this.__k1 || (this.__k1 = new Color({
            "value": 0x00FFFFFF
          }))),
          "shape": BoxShape.circle,
          "border": Border.all({
            "color": this.checked ? (this.__k0 || (this.__k0 = new Color({
              "value": 0xFFFFD400
            }))) : (this.__k2 || (this.__k2 = new Color({
              "value": 0xFFDDDDDD
            }))),
            "width": 1
          })
        }),
        "alignment": Alignment.center,
        "child": this.checked ? (this.__k3 || (this.__k3 = new Icon({
          "color": new Color({
            "value": 0xFF1A1A1A
          }),
          "icon": Icons.check_rounded,
          "size": 14
        }))) : (this.__k4 || (this.__k4 = new SizedBox({
          "height": 0,
          "width": 0
        })))
      })
    });
  }
}

