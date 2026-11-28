// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/widgets/flash_market/market_list.dart 自动生成
// 重新生成：dart run build_runner build

import { FlashStoreVm } from '../../viewmodels/flash_store_vm.js';
import { MarketItem } from '../../viewmodels/flash_store_vm.js';
import { Axis, Border, BorderRadius, BorderSide, BoxDecoration, BoxFit, Clip, ClipRRect, Color, Colors, Column, Container, CrossAxisAlignment, EdgeInsets, Expanded, FontWeight, GestureDetector, HitTestBehavior, Icon, Icons, Image, ListView, Padding, Positioned, Row, SizedBox, Spacer, Stack, StatelessWidget, Text, TextDecoration, TextOverflow, TextStyle } from '../../../flutter.js';

// 组件 MarketList
export class MarketList extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
  }
  _sortRow(vm) {
    const out = [];
    const labels = ["综合", "销量", "折扣", "价格"];
    for (let i = 0; (i < labels.length); (i++)) {
      const idx = i;
      const label = labels[i];
      const on = (vm.marketSort === idx);
      out.add(new GestureDetector({
        "onTap": () => { return vm.pickMarketSort(idx); },
        "behavior": HitTestBehavior.opaque,
        "child": new Container({
          "padding": (this.__k0 || (this.__k0 = EdgeInsets.symmetric({
            "horizontal": 10,
            "vertical": 6
          }))),
          "child": new Row({
            "children": [
              new Text({
                "style": new TextStyle({
                  "fontSize": 12,
                  "fontWeight": on ? FontWeight.w700 : FontWeight.w500,
                  "color": on ? (this.__k1 || (this.__k1 = new Color({
                    "value": 0xFF2FA34A
                  }))) : (this.__k2 || (this.__k2 = new Color({
                    "value": 0xFF666666
                  })))
                }),
                "data": label
              }),
              ...((idx === 3) ? [(this.__k3 || (this.__k3 = new Icon({
                  "color": new Color({
                    "value": 0xFFB0B0B0
                  }),
                  "icon": Icons.unfold_more,
                  "size": 12
                })))] : [])
            ]
          })
        })
      }));
    }
    return out;
  }
  _chips(vm) {
    const out = [];
    for (let i = 0; (i < vm.marketChips.length); (i++)) {
      const idx = i;
      const label = vm.marketChips[i];
      const on = (vm.marketChip === idx);
      out.add(new GestureDetector({
        "onTap": () => { return vm.pickMarketChip(idx); },
        "child": new Container({
          "margin": (this.__k4 || (this.__k4 = EdgeInsets.only({
            "right": 8
          }))),
          "padding": (this.__k5 || (this.__k5 = EdgeInsets.symmetric({
            "horizontal": 10,
            "vertical": 5
          }))),
          "decoration": new BoxDecoration({
            "color": on ? (this.__k6 || (this.__k6 = new Color({
              "value": 0xFFE6F5E7
            }))) : (this.__k7 || (this.__k7 = new Color({
              "value": 0xFFF6F6F6
            }))),
            "borderRadius": BorderRadius.circular({
              "radius": 14
            }),
            "border": Border.all({
              "color": on ? (this.__k1 || (this.__k1 = new Color({
                "value": 0xFF2FA34A
              }))) : (this.__k8 || (this.__k8 = new Color({
                "value": 0x00000000
              })))
            })
          }),
          "child": new Text({
            "style": new TextStyle({
              "fontSize": 12,
              "fontWeight": on ? FontWeight.w700 : FontWeight.w500,
              "color": on ? (this.__k1 || (this.__k1 = new Color({
                "value": 0xFF2FA34A
              }))) : (this.__k9 || (this.__k9 = new Color({
                "value": 0xFF555555
              })))
            }),
            "data": label
          })
        })
      }));
    }
    return out;
  }
  _good(vm, index) {
    const it = vm.marketItems[index];
    const priceText = "¥" + it.price.toStringAsFixed(2);
    const oldText = "¥" + it.old.toStringAsFixed(2);
    const noteText = ((it.notes.length > 1) ? it.notes[1] : "");
    const note0 = (it.notes.isEmpty ? "" : it.notes[0]);
    return new Container({
      "margin": (this.__k10 || (this.__k10 = EdgeInsets.fromLTRB({
        "bottom": 10,
        "left": 0,
        "right": 8,
        "top": 0
      }))),
      "padding": (this.__k11 || (this.__k11 = EdgeInsets.fromLTRB({
        "bottom": 10,
        "left": 8,
        "right": 8,
        "top": 10
      }))),
      "decoration": (this.__k12 || (this.__k12 = new BoxDecoration({
        "border": new Border({
          "bottom": new BorderSide({
            "color": new Color({
              "value": 0xFFF1F1F1
            })
          })
        }),
        "color": Colors.white
      }))),
      "child": new Row({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          new SizedBox({
            "width": 88,
            "height": 88,
            "child": new Stack({
              "clipBehavior": Clip.none,
              "children": [
                new ClipRRect({
                  "borderRadius": BorderRadius.circular({
                    "radius": 8
                  }),
                  "child": Image.asset({
                    "width": 88,
                    "height": 88,
                    "fit": BoxFit.cover,
                    "name": it.image
                  })
                }),
                new Positioned({
                  "left": 2,
                  "top": 4,
                  "child": new Container({
                    "padding": (this.__k13 || (this.__k13 = EdgeInsets.symmetric({
                      "horizontal": 4,
                      "vertical": 1
                    }))),
                    "decoration": new BoxDecoration({
                      "color": (this.__k14 || (this.__k14 = new Color({
                        "value": 0xFFE23A2E
                      }))),
                      "borderRadius": BorderRadius.circular({
                        "radius": 3
                      })
                    }),
                    "child": new Text({
                      "style": (this.__k15 || (this.__k15 = new TextStyle({
                        "color": Colors.white,
                        "fontSize": 8,
                        "fontWeight": FontWeight.w700
                      }))),
                      "data": it.badge
                    })
                  })
                })
              ]
            })
          }),
          (this.__k16 || (this.__k16 = new SizedBox({
            "width": 8
          }))),
          new Expanded({
            "child": new Column({
              "crossAxisAlignment": CrossAxisAlignment.start,
              "children": [
                new Row({
                  "children": [
                    new Container({
                      "padding": (this.__k13 || (this.__k13 = EdgeInsets.symmetric({
                        "horizontal": 4,
                        "vertical": 1
                      }))),
                      "decoration": new BoxDecoration({
                        "color": (this.__k1 || (this.__k1 = new Color({
                          "value": 0xFF2FA34A
                        }))),
                        "borderRadius": BorderRadius.circular({
                          "radius": 3
                        })
                      }),
                      "child": new Text({
                        "style": (this.__k17 || (this.__k17 = new TextStyle({
                          "color": Colors.white,
                          "fontSize": 8.5
                        }))),
                        "data": it.tag
                      })
                    }),
                    (this.__k18 || (this.__k18 = new SizedBox({
                      "width": 4
                    }))),
                    ...((note0 === "秒杀价") ? [new Container({
                        "padding": (this.__k13 || (this.__k13 = EdgeInsets.symmetric({
                          "horizontal": 4,
                          "vertical": 1
                        }))),
                        "decoration": new BoxDecoration({
                          "color": (this.__k14 || (this.__k14 = new Color({
                            "value": 0xFFE23A2E
                          }))),
                          "borderRadius": BorderRadius.circular({
                            "radius": 3
                          })
                        }),
                        "child": (this.__k19 || (this.__k19 = new Text({
                          "data": "秒杀价",
                          "style": new TextStyle({
                            "fontSize": 8.5,
                            "color": Colors.white
                          })
                        })))
                      })] : []),
                    (this.__k18 || (this.__k18 = new SizedBox({
                      "width": 4
                    }))),
                    new Expanded({
                      "child": new Text({
                        "maxLines": 1,
                        "overflow": TextOverflow.ellipsis,
                        "style": (this.__k20 || (this.__k20 = new TextStyle({
                          "color": new Color({
                            "value": 0xFF222222
                          }),
                          "fontSize": 13,
                          "fontWeight": FontWeight.w600
                        }))),
                        "data": it.name
                      })
                    })
                  ]
                }),
                (this.__k21 || (this.__k21 = new SizedBox({
                  "height": 3
                }))),
                new Text({
                  "maxLines": 1,
                  "overflow": TextOverflow.ellipsis,
                  "style": (this.__k22 || (this.__k22 = new TextStyle({
                    "color": new Color({
                      "value": 0xFF999999
                    }),
                    "fontSize": 10.5
                  }))),
                  "data": it.sub
                }),
                ...((it.hot !== "") ? [new Padding({
                    "padding": (this.__k23 || (this.__k23 = EdgeInsets.only({
                      "top": 4
                    }))),
                    "child": new Row({
                      "children": [
                        new Container({
                          "padding": (this.__k13 || (this.__k13 = EdgeInsets.symmetric({
                            "horizontal": 4,
                            "vertical": 1
                          }))),
                          "decoration": new BoxDecoration({
                            "color": (this.__k24 || (this.__k24 = new Color({
                              "value": 0xFFF6F0EC
                            }))),
                            "borderRadius": BorderRadius.circular({
                              "radius": 3
                            })
                          }),
                          "child": new Text({
                            "style": (this.__k25 || (this.__k25 = new TextStyle({
                              "color": new Color({
                                "value": 0xFF9A6B4A
                              }),
                              "fontSize": 9
                            }))),
                            "data": "👍" + it.hot
                          })
                        })
                      ]
                    })
                  })] : []),
                (this.__k26 || (this.__k26 = new SizedBox({
                  "height": 6
                }))),
                new Row({
                  "crossAxisAlignment": CrossAxisAlignment.end,
                  "children": [
                    new Text({
                      "style": (this.__k27 || (this.__k27 = new TextStyle({
                        "color": new Color({
                          "value": 0xFFE23A2E
                        }),
                        "fontSize": 18,
                        "fontWeight": FontWeight.w900
                      }))),
                      "data": priceText
                    }),
                    (this.__k18 || (this.__k18 = new SizedBox({
                      "width": 4
                    }))),
                    new Padding({
                      "padding": (this.__k28 || (this.__k28 = EdgeInsets.only({
                        "bottom": 2
                      }))),
                      "child": new Text({
                        "style": (this.__k29 || (this.__k29 = new TextStyle({
                          "color": new Color({
                            "value": 0xFFB0B0B0
                          }),
                          "decoration": TextDecoration.lineThrough,
                          "fontSize": 9.5
                        }))),
                        "data": oldText
                      })
                    }),
                    (this.__k30 || (this.__k30 = new Spacer({}))),
                    new GestureDetector({
                      "onTap": () => { return vm.addMarketItem(index); },
                      "child": new Container({
                        "padding": (this.__k31 || (this.__k31 = EdgeInsets.symmetric({
                          "horizontal": 16,
                          "vertical": 5
                        }))),
                        "decoration": new BoxDecoration({
                          "color": (this.__k32 || (this.__k32 = new Color({
                            "value": 0xFFF5651E
                          }))),
                          "borderRadius": BorderRadius.circular({
                            "radius": 14
                          })
                        }),
                        "child": (this.__k33 || (this.__k33 = new Text({
                          "data": "抢",
                          "style": new TextStyle({
                            "fontSize": 12,
                            "fontWeight": FontWeight.w700,
                            "color": Colors.white
                          })
                        })))
                      })
                    })
                  ]
                }),
                ...((noteText !== "") ? [new Padding({
                    "padding": (this.__k23 || (this.__k23 = EdgeInsets.only({
                      "top": 4
                    }))),
                    "child": new Row({
                      "children": [
                        new Container({
                          "padding": (this.__k34 || (this.__k34 = EdgeInsets.symmetric({
                            "horizontal": 3,
                            "vertical": 1
                          }))),
                          "decoration": new BoxDecoration({
                            "color": (this.__k35 || (this.__k35 = new Color({
                              "value": 0xFFFFF3E0
                            }))),
                            "borderRadius": BorderRadius.circular({
                              "radius": 3
                            })
                          }),
                          "child": (this.__k36 || (this.__k36 = new Text({
                            "data": "榜单",
                            "style": new TextStyle({
                              "fontSize": 8.5,
                              "color": new Color({
                                "value": 0xFFB26A00
                              })
                            })
                          })))
                        }),
                        (this.__k18 || (this.__k18 = new SizedBox({
                          "width": 4
                        }))),
                        new Expanded({
                          "child": new Text({
                            "maxLines": 1,
                            "overflow": TextOverflow.ellipsis,
                            "style": (this.__k37 || (this.__k37 = new TextStyle({
                              "color": new Color({
                                "value": 0xFFB26A00
                              }),
                              "fontSize": 9.5
                            }))),
                            "data": noteText
                          })
                        }),
                        (this.__k38 || (this.__k38 = new Icon({
                          "color": new Color({
                            "value": 0xFFB26A00
                          }),
                          "icon": Icons.chevron_right,
                          "size": 11
                        })))
                      ]
                    })
                  })] : [])
              ]
            })
          })
        ]
      })
    });
  }
  _goods(vm) {
    const out = [];
    for (let i = 0; (i < vm.marketItems.length); (i++)) {
      const idx = i;
      out.add(this._good(vm, idx));
    }
    return out;
  }
  build(context) {
    return new Column({
      "children": [
        new SizedBox({
          "height": 92,
          "child": new Stack({
            "children": [
              Positioned.fill({
                "child": Image.asset({
                  "fit": BoxFit.cover,
                  "name": this.vm.marketBanner
                })
              }),
              new Positioned({
                "left": 10,
                "top": 10,
                "child": new Column({
                  "crossAxisAlignment": CrossAxisAlignment.start,
                  "children": [
                    (this.__k39 || (this.__k39 = new Text({
                      "data": "“莓”好上新 甜蜜开场",
                      "style": new TextStyle({
                        "fontSize": 13,
                        "fontWeight": FontWeight.w800,
                        "color": new Color({
                          "value": 0xFFE23A2E
                        })
                      })
                    }))),
                    (this.__k40 || (this.__k40 = new SizedBox({
                      "height": 2
                    }))),
                    (this.__k41 || (this.__k41 = new Text({
                      "data": "丹东红颜草莓29.9元秒杀",
                      "style": new TextStyle({
                        "fontSize": 10,
                        "color": new Color({
                          "value": 0xFF8B3A12
                        })
                      })
                    }))),
                    (this.__k26 || (this.__k26 = new SizedBox({
                      "height": 6
                    }))),
                    new GestureDetector({
                      "onTap": () => { return this.vm.pickMarketNav(3); },
                      "child": new Container({
                        "padding": (this.__k42 || (this.__k42 = EdgeInsets.symmetric({
                          "horizontal": 10,
                          "vertical": 3
                        }))),
                        "decoration": new BoxDecoration({
                          "color": (this.__k1 || (this.__k1 = new Color({
                            "value": 0xFF2FA34A
                          }))),
                          "borderRadius": BorderRadius.circular({
                            "radius": 10
                          })
                        }),
                        "child": (this.__k43 || (this.__k43 = new Text({
                          "data": "立即抢购",
                          "style": new TextStyle({
                            "fontSize": 10,
                            "color": Colors.white
                          })
                        })))
                      })
                    })
                  ]
                })
              })
            ]
          })
        }),
        new Container({
          "color": Colors.white,
          "padding": (this.__k44 || (this.__k44 = EdgeInsets.symmetric({
            "horizontal": 2
          }))),
          "child": new Row({
            "children": this._sortRow(this.vm)
          })
        }),
        new Container({
          "color": Colors.white,
          "padding": (this.__k45 || (this.__k45 = EdgeInsets.fromLTRB({
            "bottom": 8,
            "left": 8,
            "right": 8,
            "top": 0
          }))),
          "child": new SizedBox({
            "height": 32,
            "child": new ListView({
              "scrollDirection": Axis.horizontal,
              "children": this._chips(this.vm)
            })
          })
        }),
        new Expanded({
          "child": new ListView({
            "padding": EdgeInsets.zero,
            "children": this._goods(this.vm)
          })
        })
      ]
    });
  }
}

