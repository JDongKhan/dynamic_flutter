// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/pages/tuangou_detail_page.dart 自动生成
// 重新生成：dart run build_runner build

import { TuangouStore } from '../viewmodels/tuangou_vm.js';
import { TuangouVm } from '../viewmodels/tuangou_vm.js';
import { MpColors } from '../widgets/mp_ui.js';
import { MpTag } from '../widgets/mp_ui.js';
import { MpSection } from '../widgets/mp_ui.js';
import { MpThumb } from '../widgets/mp_ui.js';
import { AppNavigator } from '../base/app_navigator.js';
import { Align, Alignment, Border, BorderRadius, BoxDecoration, BoxFit, BoxShape, Center, Color, Colors, Column, Container, CrossAxisAlignment, DecoratedBox, EdgeInsets, Expanded, FontWeight, Icon, IconButton, Icons, Image, InkWell, LinearGradient, ListView, MainAxisAlignment, Padding, Positioned, Radius, Row, SafeArea, Scaffold, SizedBox, Spacer, Stack, StatelessWidget, Text, TextDecoration, TextOverflow, TextSpan, TextStyle, Wrap } from '../../flutter.js';
import { ChangeNotifierProvider } from '../../packages/provider.js';

const _subHeader = (title) => { return new Container({color: new Color({value: 0xFFFFFFFF}), child: new SafeArea({bottom: false, child: new SizedBox({height: 48, child: new Stack({children: [new Align({alignment: Alignment.centerLeft, child: new IconButton({onPressed: () => { return AppNavigator.back(); }, icon: new Icon({icon: Icons.chevron_left_rounded, size: 28, color: new Color({value: 0xFF1A1A1A})})})}), new Align({alignment: Alignment.center, child: new Text({data: title, style: new TextStyle({fontSize: 16.5, fontWeight: FontWeight.w700})})})]})})})}); };

// 组件 TuangouDetailPage
export class TuangouDetailPage extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return ChangeNotifierProvider.value({
      "value": TuangouStore.vm,
      "child": (this.__k0 || (this.__k0 = new _DetailView({}))),
      "typeArguments": {"T": "TuangouVm"}
    });
  }
}

// 组件 _DetailView
export class _DetailView extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    const vm = context.watch({ typeArguments: {"T": "TuangouVm"} });
    if ((!vm.ready)) {
      return new Scaffold({
        "backgroundColor": MpColors.bg,
        "body": new Center({
          "child": vm.failed ? new InkWell({
            "onTap": () => { return vm.load(); },
            "child": (this.__k0 || (this.__k0 = new Padding({
              "child": new Text({
                "style": new TextStyle({
                  "fontSize": 13,
                  "color": new Color({
                    "value": 0xFF888888
                  })
                }),
                "data": "数据加载失败，点此重试"
              }),
              "padding": EdgeInsets.all({
                "value": 16
              })
            })))
          }) : (this.__k1 || (this.__k1 = new Text({
            "data": "加载中…",
            "style": new TextStyle({
              "fontSize": 13,
              "color": new Color({
                "value": 0xFF888888
              })
            })
          })))
        })
      });
    }
    if ((vm.detail == null)) {
      return new Scaffold({
        "backgroundColor": MpColors.bg,
        "body": new Column({
          "children": [
            _subHeader("商品详情"),
            (this.__k2 || (this.__k2 = new Expanded({
              "child": new Center({
                "child": new Text({
                  "style": new TextStyle({
                    "fontSize": 13,
                    "color": new Color({
                      "value": 0xFF888888
                    })
                  }),
                  "data": "商品信息已失效，请返回团购重新选择"
                })
              })
            })))
          ]
        })
      });
    }
    return new Scaffold({
      "backgroundColor": MpColors.bg,
      "body": new Column({
        "children": [
          new Expanded({
            "child": new ListView({
              "padding": EdgeInsets.zero,
              "children": [
                new _DetailHero({
                  "vm": vm
                }),
                new _DetailPrice({
                  "vm": vm
                }),
                new _DetailBody({
                  "vm": vm
                }),
                (this.__k3 || (this.__k3 = new SizedBox({
                  "height": 8
                })))
              ]
            })
          }),
          new _DetailBar({
            "vm": vm
          })
        ]
      })
    });
  }
}

// 组件 _DetailBar
export class _DetailBar extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
  }
  build(context) {
    const price = this.vm.priceText;
    const groupPrice = this.vm.groupPriceText;
    return new Container({
      "color": (this.__k0 || (this.__k0 = new Color({
        "value": 0xFFFFFFFF
      }))),
      "padding": (this.__k1 || (this.__k1 = EdgeInsets.fromLTRB({
        "bottom": 8,
        "left": 12,
        "right": 12,
        "top": 8
      }))),
      "child": new SafeArea({
        "top": false,
        "child": new Row({
          "children": [
            new Expanded({
              "child": new InkWell({
                "onTap": () => { return this.vm.joinGroup(); },
                "borderRadius": BorderRadius.circular({
                  "radius": 22
                }),
                "child": new Container({
                  "height": 44,
                  "decoration": new BoxDecoration({
                    "color": (this.__k2 || (this.__k2 = new Color({
                      "value": 0xFFFFF1F5
                    }))),
                    "borderRadius": BorderRadius.circular({
                      "radius": 22
                    }),
                    "border": Border.all({
                      "color": (this.__k3 || (this.__k3 = new Color({
                        "value": 0xFFE23E5C
                      }))),
                      "width": 1
                    })
                  }),
                  "child": new Row({
                    "mainAxisAlignment": MainAxisAlignment.center,
                    "children": [
                      new Text({
                        "style": (this.__k4 || (this.__k4 = new TextStyle({
                          "color": new Color({
                            "value": 0xFFE23E5C
                          }),
                          "fontSize": 15,
                          "fontWeight": FontWeight.w700
                        }))),
                        "data": "¥" + this.vm.groupPriceText
                      }),
                      (this.__k5 || (this.__k5 = new SizedBox({
                        "width": 4
                      }))),
                      (this.__k6 || (this.__k6 = new Text({
                        "data": "2人拼团",
                        "style": new TextStyle({
                          "fontSize": 10.5,
                          "color": new Color({
                            "value": 0xFFE23E5C
                          })
                        })
                      })))
                    ]
                  })
                })
              })
            }),
            (this.__k7 || (this.__k7 = new SizedBox({
              "width": 8
            }))),
            new Expanded({
              "child": new InkWell({
                "onTap": () => { return this.vm.buyNow(); },
                "borderRadius": BorderRadius.circular({
                  "radius": 22
                }),
                "child": new Container({
                  "height": 44,
                  "alignment": Alignment.center,
                  "decoration": new BoxDecoration({
                    "color": (this.__k3 || (this.__k3 = new Color({
                      "value": 0xFFE23E5C
                    }))),
                    "borderRadius": BorderRadius.circular({
                      "radius": 22
                    })
                  }),
                  "child": new Text({
                    "style": (this.__k8 || (this.__k8 = new TextStyle({
                      "color": Colors.white,
                      "fontSize": 14,
                      "fontWeight": FontWeight.w700
                    }))),
                    "data": "¥" + this.vm.priceText + " 直接购买"
                  })
                })
              })
            })
          ]
        })
      })
    });
  }
}

// 组件 _DetailBody
export class _DetailBody extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
  }
  _serviceChips() {
    const out = [];
    const service = this.vm.service;
    if ((__nn(service) == null)) {
      return out;
    }
    for (let i = 0; (i < service.length); (i++)) {
      const item = service[i];
      const chipBg = ((i === 0) ? new Color({value: 0xFFE8F8EF}) : new Color({value: 0xFFFFF6E5}));
      const chipFg = ((i === 0) ? new Color({value: 0xFF0B9A58}) : new Color({value: 0xFFFF8A00}));
      out.add(new MpTag({
        "text": "" + item,
        "bg": chipBg,
        "fg": chipFg
      }));
      out.add((this.__k0 || (this.__k0 = new SizedBox({
        "width": 5
      }))));
    }
    return out;
  }
  _storeLabels() {
    const out = [];
    const store = this.vm.store;
    if ((__nn(store) == null)) {
      return out;
    }
    const labels = store["labels"];
    for (let i = 0; (i < labels.length); (i++)) {
      const label = labels[i];
      out.add(new Padding({
        "padding": (this.__k1 || (this.__k1 = EdgeInsets.only({
          "bottom": 4,
          "right": 4
        }))),
        "child": new MpTag({
          "text": "" + label,
          "bg": (this.__k2 || (this.__k2 = new Color({
            "value": 0xFFFFF1E6
          }))),
          "fg": (this.__k3 || (this.__k3 = new Color({
            "value": 0xFFFF6B00
          })))
        })
      }));
    }
    return out;
  }
  build(context) {
    const title = this.vm.title;
    const tag = this.vm.tag;
    const store = this.vm.store;
    const storeImage = ((__nn(store) == null) ? "" : "" + store["image"]);
    const storeName = ((__nn(store) == null) ? "" : "" + store["name"]);
    const rating = ((__nn(store) == null) ? "" : "" + store["rating"]);
    const kind = ((__nn(store) == null) ? "" : "" + store["kind"]);
    const avg = ((__nn(store) == null) ? "" : "" + store["avg"]);
    const addr = ((__nn(store) == null) ? "" : "" + store["addr"]);
    const hours = ((__nn(store) == null) ? "" : "" + store["hours"]);
    const cashback = ((__nn(store) == null) ? "" : "" + store["cashback"]);
    return new Column({
      "children": [
        new Container({
          "color": (this.__k4 || (this.__k4 = new Color({
            "value": 0xFFFFFFFF
          }))),
          "padding": (this.__k5 || (this.__k5 = EdgeInsets.fromLTRB({
            "bottom": 12,
            "left": 12,
            "right": 12,
            "top": 12
          }))),
          "child": new Column({
            "crossAxisAlignment": CrossAxisAlignment.start,
            "children": [
              new Text({
                "style": (this.__k6 || (this.__k6 = new TextStyle({
                  "fontSize": 17,
                  "fontWeight": FontWeight.w700,
                  "height": 1.35
                }))),
                "data": this.vm.title
              }),
              (this.__k7 || (this.__k7 = new SizedBox({
                "height": 8
              }))),
              new Container({
                "padding": (this.__k8 || (this.__k8 = EdgeInsets.symmetric({
                  "horizontal": 6,
                  "vertical": 3
                }))),
                "decoration": new BoxDecoration({
                  "color": (this.__k9 || (this.__k9 = new Color({
                    "value": 0xFFF7F7F7
                  }))),
                  "borderRadius": BorderRadius.circular({
                    "radius": 4
                  })
                }),
                "child": new Text({
                  "style": (this.__k10 || (this.__k10 = new TextStyle({
                    "color": new Color({
                      "value": 0xFF7A5B00
                    }),
                    "fontSize": 10
                  }))),
                  "data": this.vm.tag
                })
              }),
              (this.__k11 || (this.__k11 = new SizedBox({
                "height": 10
              }))),
              new Row({
                "children": this._serviceChips()
              })
            ]
          })
        }),
        new MpSection({
          "margin": (this.__k12 || (this.__k12 = EdgeInsets.fromLTRB({
            "bottom": 0,
            "left": 8,
            "right": 8,
            "top": 8
          }))),
          "padding": (this.__k13 || (this.__k13 = EdgeInsets.fromLTRB({
            "bottom": 12,
            "left": 12,
            "right": 12,
            "top": 10
          }))),
          "child": new Column({
            "crossAxisAlignment": CrossAxisAlignment.start,
            "children": [
              new InkWell({
                "onTap": () => { return this.vm.tapStore(); },
                "child": (this.__k14 || (this.__k14 = new Padding({
                  "child": new Row({
                    "children": [
                      new Text({
                        "style": new TextStyle({
                          "fontSize": 13,
                          "fontWeight": FontWeight.w600
                        }),
                        "data": "适用门店"
                      }),
                      new Spacer({}),
                      new Text({
                        "style": new TextStyle({
                          "fontSize": 10.5,
                          "color": new Color({
                            "value": 0xFF999999
                          })
                        }),
                        "data": "4家门店通用"
                      }),
                      new Icon({
                        "size": 14,
                        "color": new Color({
                          "value": 0xFFBBBBBB
                        }),
                        "icon": Icons.chevron_right
                      })
                    ]
                  }),
                  "padding": EdgeInsets.symmetric({
                    "vertical": 1
                  })
                })))
              }),
              (this.__k11 || (this.__k11 = new SizedBox({
                "height": 10
              }))),
              new InkWell({
                "onTap": () => { return this.vm.tapStore(); },
                "borderRadius": BorderRadius.circular({
                  "radius": 8
                }),
                "child": new Row({
                  "crossAxisAlignment": CrossAxisAlignment.start,
                  "children": [
                    new MpThumb({
                      "image": storeImage,
                      "width": 56,
                      "height": 56,
                      "radius": 8
                    }),
                    (this.__k15 || (this.__k15 = new SizedBox({
                      "width": 9
                    }))),
                    new Expanded({
                      "child": new Column({
                        "crossAxisAlignment": CrossAxisAlignment.start,
                        "children": [
                          new Row({
                            "children": [
                              new Expanded({
                                "child": new Text({
                                  "maxLines": 2,
                                  "overflow": TextOverflow.ellipsis,
                                  "style": (this.__k16 || (this.__k16 = new TextStyle({
                                    "fontSize": 13,
                                    "fontWeight": FontWeight.w600
                                  }))),
                                  "data": storeName
                                })
                              }),
                              (this.__k17 || (this.__k17 = new SizedBox({
                                "width": 4
                              }))),
                              (this.__k18 || (this.__k18 = new Icon({
                                "color": new Color({
                                  "value": 0xFFBBBBBB
                                }),
                                "icon": Icons.chevron_right,
                                "size": 15
                              })))
                            ]
                          }),
                          (this.__k19 || (this.__k19 = new SizedBox({
                            "height": 3
                          }))),
                          new Row({
                            "children": [
                              new Text({
                                "style": (this.__k20 || (this.__k20 = new TextStyle({
                                  "color": new Color({
                                    "value": 0xFFFF6B00
                                  }),
                                  "fontSize": 10,
                                  "fontWeight": FontWeight.w700
                                }))),
                                "data": "★ " + rating
                              }),
                              (this.__k21 || (this.__k21 = new SizedBox({
                                "width": 6
                              }))),
                              new Text({
                                "style": (this.__k22 || (this.__k22 = new TextStyle({
                                  "color": new Color({
                                    "value": 0xFF999999
                                  }),
                                  "fontSize": 10
                                }))),
                                "data": kind + "  " + avg
                              }),
                              (this.__k23 || (this.__k23 = new Spacer({}))),
                              new Container({
                                "padding": (this.__k24 || (this.__k24 = EdgeInsets.symmetric({
                                  "horizontal": 4,
                                  "vertical": 1
                                }))),
                                "decoration": new BoxDecoration({
                                  "color": (this.__k2 || (this.__k2 = new Color({
                                    "value": 0xFFFFF1E6
                                  }))),
                                  "borderRadius": BorderRadius.circular({
                                    "radius": 3
                                  })
                                }),
                                "child": new Text({
                                  "style": (this.__k25 || (this.__k25 = new TextStyle({
                                    "color": new Color({
                                      "value": 0xFFFF6B00
                                    }),
                                    "fontSize": 8.5
                                  }))),
                                  "data": "返" + cashback
                                })
                              })
                            ]
                          }),
                          (this.__k26 || (this.__k26 = new SizedBox({
                            "height": 6
                          }))),
                          new Wrap({
                            "children": this._storeLabels()
                          })
                        ]
                      })
                    })
                  ]
                })
              }),
              (this.__k7 || (this.__k7 = new SizedBox({
                "height": 8
              }))),
              new InkWell({
                "onTap": () => { return this.vm.tapStore(); },
                "child": new Row({
                  "children": [
                    (this.__k27 || (this.__k27 = new Icon({
                      "color": new Color({
                        "value": 0xFF999999
                      }),
                      "icon": Icons.location_on_outlined,
                      "size": 13
                    }))),
                    (this.__k17 || (this.__k17 = new SizedBox({
                      "width": 4
                    }))),
                    new Expanded({
                      "child": new Text({
                        "maxLines": 1,
                        "overflow": TextOverflow.ellipsis,
                        "style": (this.__k28 || (this.__k28 = new TextStyle({
                          "color": new Color({
                            "value": 0xFF777777
                          }),
                          "fontSize": 10.5
                        }))),
                        "data": addr
                      })
                    })
                  ]
                })
              }),
              (this.__k29 || (this.__k29 = new SizedBox({
                "height": 4
              }))),
              new Row({
                "children": [
                  (this.__k30 || (this.__k30 = new Icon({
                    "color": new Color({
                      "value": 0xFF999999
                    }),
                    "icon": Icons.schedule,
                    "size": 13
                  }))),
                  (this.__k17 || (this.__k17 = new SizedBox({
                    "width": 4
                  }))),
                  new Text({
                    "style": (this.__k28 || (this.__k28 = new TextStyle({
                      "color": new Color({
                        "value": 0xFF777777
                      }),
                      "fontSize": 10.5
                    }))),
                    "data": hours
                  })
                ]
              })
            ]
          })
        }),
        new MpSection({
          "margin": (this.__k12 || (this.__k12 = EdgeInsets.fromLTRB({
            "bottom": 0,
            "left": 8,
            "right": 8,
            "top": 8
          }))),
          "padding": (this.__k13 || (this.__k13 = EdgeInsets.fromLTRB({
            "bottom": 12,
            "left": 12,
            "right": 12,
            "top": 10
          }))),
          "child": new Column({
            "crossAxisAlignment": CrossAxisAlignment.start,
            "children": [
              new InkWell({
                "onTap": () => { return this.vm.tapRules(); },
                "child": (this.__k31 || (this.__k31 = new Padding({
                  "child": new Row({
                    "children": [
                      new Text({
                        "style": new TextStyle({
                          "fontSize": 13,
                          "fontWeight": FontWeight.w600
                        }),
                        "data": "拼团规则"
                      }),
                      new Spacer({}),
                      new Text({
                        "style": new TextStyle({
                          "fontSize": 10,
                          "color": new Color({
                            "value": 0xFF999999
                          })
                        }),
                        "data": "查看拼团规则"
                      }),
                      new Icon({
                        "size": 14,
                        "color": new Color({
                          "value": 0xFFBBBBBB
                        }),
                        "icon": Icons.chevron_right
                      })
                    ]
                  }),
                  "padding": EdgeInsets.symmetric({
                    "vertical": 1
                  })
                })))
              }),
              (this.__k32 || (this.__k32 = new SizedBox({
                "height": 12
              }))),
              new Row({
                "children": [
                  this._ruleStep("下单支付", true),
                  this._ruleArrow(),
                  this._ruleStep("邀请新用户拼团", true),
                  this._ruleArrow(),
                  this._ruleStep("人满成团", false)
                ]
              })
            ]
          })
        })
      ]
    });
  }
  _ruleStep(text, active) {
    const dot = (active ? new Color({value: 0xFFE23E5C}) : new Color({value: 0xFFE0E0E0}));
    const label = (active ? new Color({value: 0xFF333333}) : new Color({value: 0xFF999999}));
    return new Column({
      "children": [
        new Container({
          "width": 9,
          "height": 9,
          "decoration": new BoxDecoration({
            "color": dot,
            "shape": BoxShape.circle
          })
        }),
        (this.__k33 || (this.__k33 = new SizedBox({
          "height": 5
        }))),
        new Text({
          "style": new TextStyle({
            "fontSize": 9.5,
            "color": label
          }),
          "data": text
        })
      ]
    });
  }
  _ruleArrow() {
    return (this.__k34 || (this.__k34 = new Padding({
      "child": new Text({
        "style": new TextStyle({
          "fontSize": 9,
          "color": new Color({
            "value": 0xFFDDDDDD
          })
        }),
        "data": "·······"
      }),
      "padding": EdgeInsets.fromLTRB({
        "left": 6,
        "top": 0,
        "right": 6,
        "bottom": 12
      })
    })));
  }
}

// 组件 _DetailPrice
export class _DetailPrice extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
  }
  build(context) {
    const price = this.vm.priceText;
    const origin = this.vm.originText;
    const discount = this.vm.discount;
    const sold = this.vm.sold;
    return new Container({
      "color": (this.__k0 || (this.__k0 = new Color({
        "value": 0xFFFFF1F5
      }))),
      "padding": (this.__k1 || (this.__k1 = EdgeInsets.fromLTRB({
        "bottom": 12,
        "left": 12,
        "right": 10,
        "top": 12
      }))),
      "child": new Row({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          new Expanded({
            "child": new Column({
              "crossAxisAlignment": CrossAxisAlignment.start,
              "children": [
                new Row({
                  "crossAxisAlignment": CrossAxisAlignment.end,
                  "children": [
                    Text.rich({
                      "style": (this.__k3 || (this.__k3 = new TextStyle({
                        "color": new Color({
                          "value": 0xFFFF3B2F
                        }),
                        "fontSize": 28,
                        "fontWeight": FontWeight.w800
                      }))),
                      "textSpan": new TextSpan({
                        "children": [
                          (this.__k2 || (this.__k2 = new TextSpan({
                            "style": new TextStyle({
                              "fontSize": 13
                            }),
                            "text": "¥"
                          }))),
                          new TextSpan({
                            "text": this.vm.priceText
                          })
                        ]
                      })
                    }),
                    (this.__k4 || (this.__k4 = new SizedBox({
                      "width": 6
                    }))),
                    new Container({
                      "padding": (this.__k5 || (this.__k5 = EdgeInsets.symmetric({
                        "horizontal": 4,
                        "vertical": 1
                      }))),
                      "decoration": new BoxDecoration({
                        "color": (this.__k6 || (this.__k6 = new Color({
                          "value": 0xFFE23E5C
                        }))),
                        "borderRadius": BorderRadius.circular({
                          "radius": 3
                        })
                      }),
                      "child": new Text({
                        "style": (this.__k7 || (this.__k7 = new TextStyle({
                          "color": Colors.white,
                          "fontSize": 9.5
                        }))),
                        "data": this.vm.discount
                      })
                    }),
                    (this.__k4 || (this.__k4 = new SizedBox({
                      "width": 6
                    }))),
                    new Text({
                      "style": (this.__k8 || (this.__k8 = new TextStyle({
                        "color": new Color({
                          "value": 0xFF9A9A9A
                        }),
                        "decoration": TextDecoration.lineThrough,
                        "fontSize": 10.5
                      }))),
                      "data": "¥" + this.vm.originText
                    })
                  ]
                }),
                (this.__k9 || (this.__k9 = new SizedBox({
                  "height": 2
                }))),
                new Row({
                  "children": [
                    (this.__k10 || (this.__k10 = new Text({
                      "data": "超值价",
                      "style": new TextStyle({
                        "fontSize": 10,
                        "color": new Color({
                          "value": 0xFFE23E5C
                        })
                      })
                    }))),
                    (this.__k11 || (this.__k11 = new SizedBox({
                      "width": 8
                    }))),
                    new Text({
                      "style": (this.__k12 || (this.__k12 = new TextStyle({
                        "color": new Color({
                          "value": 0xFF999999
                        }),
                        "fontSize": 10
                      }))),
                      "data": this.vm.sold
                    })
                  ]
                })
              ]
            })
          }),
          new Container({
            "padding": (this.__k13 || (this.__k13 = EdgeInsets.symmetric({
              "horizontal": 8,
              "vertical": 6
            }))),
            "decoration": (this.__k14 || (this.__k14 = new BoxDecoration({
              "borderRadius": BorderRadius.only({
                "topLeft": Radius.circular({
                  "radius": 10
                }),
                "bottomLeft": Radius.circular({
                  "radius": 10
                })
              }),
              "gradient": new LinearGradient({
                "colors": [
                  new Color({
                    "value": 0xFFFF5D7E
                  }),
                  new Color({
                    "value": 0xFFE23E5C
                  })
                ]
              })
            }))),
            "child": (this.__k15 || (this.__k15 = new Column({
              "children": [
                new Text({
                  "style": new TextStyle({
                    "fontSize": 10,
                    "color": Colors.white
                  }),
                  "data": "限量·低价"
                }),
                new Text({
                  "style": new TextStyle({
                    "fontSize": 12,
                    "fontWeight": FontWeight.w700,
                    "color": Colors.white
                  }),
                  "data": "特价团"
                })
              ],
              "crossAxisAlignment": CrossAxisAlignment.end
            })))
          })
        ]
      })
    });
  }
}

// 组件 _DetailHero
export class _DetailHero extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
  }
  _circle(__o) {
    let icon = (__o && __o.icon !== undefined) ? __o.icon : null;
    let onTap = (__o && __o.onTap !== undefined) ? __o.onTap : null;
    return new InkWell({
      "onTap": () => { return onTap(); },
      "borderRadius": BorderRadius.circular({
        "radius": 18
      }),
      "child": new Container({
        "width": 32,
        "height": 32,
        "decoration": (this.__k0 || (this.__k0 = new BoxDecoration({
          "color": new Color({
            "value": 0x66000000
          }),
          "shape": BoxShape.circle
        }))),
        "alignment": Alignment.center,
        "child": new Icon({
          "size": 19,
          "color": Colors.white,
          "icon": icon
        })
      })
    });
  }
  build(context) {
    const hero = this.vm.hero;
    const favIcon = (this.vm.favorited ? Icons.star : Icons.star_border_rounded);
    return new SizedBox({
      "height": 210,
      "child": new Stack({
        "children": [
          Positioned.fill({
            "child": Image.asset({
              "fit": BoxFit.cover,
              "name": this.vm.hero
            })
          }),
          (this.__k1 || (this.__k1 = new Positioned({
            "child": new DecoratedBox({
              "decoration": new BoxDecoration({
                "gradient": new LinearGradient({
                  "begin": Alignment.topCenter,
                  "end": Alignment.bottomCenter,
                  "colors": [
                    new Color({
                      "value": 0x66000000
                    }),
                    new Color({
                      "value": 0x00000000
                    })
                  ]
                })
              })
            }),
            "height": 70,
            "left": 0,
            "right": 0,
            "top": 0
          }))),
          new Positioned({
            "left": 0,
            "right": 0,
            "top": 0,
            "child": new SafeArea({
              "bottom": false,
              "child": new Padding({
                "padding": (this.__k2 || (this.__k2 = EdgeInsets.fromLTRB({
                  "bottom": 0,
                  "left": 8,
                  "right": 10,
                  "top": 4
                }))),
                "child": new Row({
                  "children": [
                    this._circle({ "icon": Icons.chevron_left_rounded, "onTap": () => { return this.vm.goBack(); } }),
                    (this.__k3 || (this.__k3 = new Spacer({}))),
                    this._circle({ "icon": Icons.search, "onTap": () => { return this.vm.tapSearch(); } }),
                    (this.__k4 || (this.__k4 = new SizedBox({
                      "width": 8
                    }))),
                    this._circle({ "icon": favIcon, "onTap": () => { return this.vm.tapFavorite(); } }),
                    (this.__k4 || (this.__k4 = new SizedBox({
                      "width": 8
                    }))),
                    this._circle({ "icon": Icons.share_outlined, "onTap": () => { return this.vm.tapShare(); } })
                  ]
                })
              })
            })
          }),
          new Positioned({
            "right": 10,
            "bottom": 10,
            "child": new Container({
              "padding": (this.__k5 || (this.__k5 = EdgeInsets.symmetric({
                "horizontal": 8,
                "vertical": 2
              }))),
              "decoration": new BoxDecoration({
                "color": (this.__k6 || (this.__k6 = new Color({
                  "value": 0x99000000
                }))),
                "borderRadius": BorderRadius.circular({
                  "radius": 9
                })
              }),
              "child": (this.__k7 || (this.__k7 = new Text({
                "data": "1/2",
                "style": new TextStyle({
                  "fontSize": 9,
                  "color": Colors.white
                })
              })))
            })
          })
        ]
      })
    });
  }
}

