// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/pages/goods_detail_page.dart 自动生成
// 重新生成：dart run build_runner build

import { GoodsVm } from '../viewmodels/goods_vm.js';
import { GoodsStore } from '../viewmodels/goods_vm.js';
import { MpColors } from '../widgets/mp_ui.js';
import { AppNavigator } from '../base/app_navigator.js';
import { MpSubHeader } from '../widgets/mp_ui.js';
import { MpSection } from '../widgets/mp_ui.js';
import { MpTag } from '../widgets/mp_ui.js';
import { Alignment, Border, BorderRadius, BoxDecoration, BoxFit, BoxShape, Center, ClipRRect, Color, Colors, Column, Container, CrossAxisAlignment, EdgeInsets, Expanded, FontWeight, Icon, Icons, Image, InkWell, ListView, MainAxisSize, Padding, Positioned, Row, SafeArea, Scaffold, SizedBox, Stack, StatelessWidget, Text, TextOverflow, TextStyle, double } from '../../flutter.js';
import { ChangeNotifierProvider } from '../../packages/provider.js';

// 组件 GoodsDetailPage
export class GoodsDetailPage extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return ChangeNotifierProvider.value({
      "value": GoodsStore.vm,
      "child": (this.__k0 || (this.__k0 = new _GoodsView({}))),
      "typeArguments": {"T": "GoodsVm"}
    });
  }
}

// 组件 _GoodsView
export class _GoodsView extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    const vm = context.watch({ typeArguments: {"T": "GoodsVm"} });
    if ((!vm.ready)) {
      return new Scaffold({
        "backgroundColor": MpColors.bg,
        "body": new Column({
          "children": [
            (this.__k0 || (this.__k0 = new MpSubHeader({
              "background": new Color({
                "value": 0xFFFFFFFF
              }),
              "title": "商品详情"
            }))),
            (this.__k1 || (this.__k1 = new Expanded({
              "child": new Center({
                "child": new Text({
                  "style": new TextStyle({
                    "fontSize": 13,
                    "color": new Color({
                      "value": 0xFF888888
                    })
                  }),
                  "data": "没有选中商品，请返回首页重新选择"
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
                new _GoodsHero({
                  "vm": vm
                }),
                new _GoodsPrice({
                  "vm": vm
                }),
                new _GoodsStore({
                  "vm": vm
                }),
                new _GoodsSpec({
                  "vm": vm
                }),
                new _GoodsPromise({}),
                new _GoodsDesc({
                  "vm": vm
                }),
                (this.__k2 || (this.__k2 = new SizedBox({
                  "height": 10
                })))
              ]
            })
          }),
          new _GoodsBar({
            "vm": vm
          })
        ]
      })
    });
  }
}

// 组件 _GoodsBar
export class _GoodsBar extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
  }
  build(context) {
    return new Container({
      "color": (this.__k0 || (this.__k0 = new Color({
        "value": 0xFFFFFFFF
      }))),
      "padding": (this.__k1 || (this.__k1 = EdgeInsets.fromLTRB({
        "bottom": 8,
        "left": 10,
        "right": 10,
        "top": 8
      }))),
      "child": new SafeArea({
        "top": false,
        "child": new Row({
          "children": [
            new InkWell({
              "onTap": () => AppNavigator.openPage("/message/detail"),
              "child": (this.__k2 || (this.__k2 = new Padding({
                "child": new Column({
                  "mainAxisSize": MainAxisSize.min,
                  "children": [
                    new Text({
                      "style": new TextStyle({
                        "fontSize": 16
                      }),
                      "data": "🎧"
                    }),
                    new SizedBox({
                      "height": 1
                    }),
                    new Text({
                      "style": new TextStyle({
                        "fontSize": 9.5,
                        "color": new Color({
                          "value": 0xFF666666
                        })
                      }),
                      "data": "客服"
                    })
                  ]
                }),
                "padding": EdgeInsets.symmetric({
                  "horizontal": 6,
                  "vertical": 6
                })
              })))
            }),
            (this.__k3 || (this.__k3 = new SizedBox({
              "width": 8
            }))),
            new Expanded({
              "child": new InkWell({
                "onTap": () => { return this.vm.addToCart(); },
                "child": new Container({
                  "height": 42,
                  "decoration": new BoxDecoration({
                    "color": (this.__k4 || (this.__k4 = new Color({
                      "value": 0xFFFFF3D6
                    }))),
                    "borderRadius": BorderRadius.circular({
                      "radius": 21
                    })
                  }),
                  "alignment": Alignment.center,
                  "child": new Text({
                    "style": (this.__k5 || (this.__k5 = new TextStyle({
                      "color": new Color({
                        "value": 0xFF9A6A00
                      }),
                      "fontSize": 14,
                      "fontWeight": FontWeight.w700
                    }))),
                    "data": this.vm.added ? "已加入购物车 · 再加一份" : "加入购物车"
                  })
                })
              })
            }),
            (this.__k3 || (this.__k3 = new SizedBox({
              "width": 8
            }))),
            new Expanded({
              "child": new InkWell({
                "onTap": () => AppNavigator.openTab("/cart"),
                "child": new Container({
                  "height": 42,
                  "decoration": new BoxDecoration({
                    "color": (this.__k6 || (this.__k6 = new Color({
                      "value": 0xFFFFD400
                    }))),
                    "borderRadius": BorderRadius.circular({
                      "radius": 21
                    })
                  }),
                  "alignment": Alignment.center,
                  "child": (this.__k7 || (this.__k7 = new Text({
                    "data": "去购物车",
                    "style": new TextStyle({
                      "fontSize": 14,
                      "fontWeight": FontWeight.w700,
                      "color": new Color({
                        "value": 0xFF3D2F00
                      })
                    })
                  })))
                })
              })
            })
          ]
        })
      })
    });
  }
}

// 组件 _GoodsDesc
export class _GoodsDesc extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
  }
  build(context) {
    return new MpSection({
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
        "bottom": 12,
        "left": 12,
        "right": 12,
        "top": 12
      }))),
      "child": new Column({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          (this.__k1 || (this.__k1 = new Text({
            "data": "商品详情",
            "style": new TextStyle({
              "fontSize": 13,
              "fontWeight": FontWeight.w700
            })
          }))),
          (this.__k2 || (this.__k2 = new SizedBox({
            "height": 9
          }))),
          new ClipRRect({
            "borderRadius": BorderRadius.circular({
              "radius": 8
            }),
            "child": Image.asset({
              "width": double.infinity,
              "height": 150,
              "fit": BoxFit.cover,
              "name": this.vm.image
            })
          }),
          (this.__k2 || (this.__k2 = new SizedBox({
            "height": 9
          }))),
          (this.__k3 || (this.__k3 = new Text({
            "data": "门店现做，堂食 / 外带均可使用；套餐内容以门店当日供应为准，" + "如需调整口味请到店与店员沟通。支持开票，发票可在「我的 - 开发票」申请。",
            "style": new TextStyle({
              "fontSize": 11.5,
              "color": new Color({
                "value": 0xFF666666
              }),
              "height": 1.6
            })
          }))),
          (this.__k4 || (this.__k4 = new SizedBox({
            "height": 8
          }))),
          new Row({
            "children": [
              (this.__k5 || (this.__k5 = new MpTag({
                "bg": new Color({
                  "value": 0xFFEDF7F1
                }),
                "fg": new Color({
                  "value": 0xFF12A05C
                }),
                "text": "到店核销"
              }))),
              (this.__k6 || (this.__k6 = new SizedBox({
                "width": 5
              }))),
              (this.__k7 || (this.__k7 = new MpTag({
                "bg": new Color({
                  "value": 0xFFEDF2FF
                }),
                "fg": new Color({
                  "value": 0xFF2F6BFF
                }),
                "text": "可开票"
              }))),
              (this.__k6 || (this.__k6 = new SizedBox({
                "width": 5
              }))),
              new MpTag({
                "text": this.vm.specLabel,
                "bg": new Color({
                  "value": 0xFFFFF7E6
                }),
                "fg": new Color({
                  "value": 0xFF9A6A00
                })
              })
            ]
          })
        ]
      })
    });
  }
}

// 组件 _GoodsPromise
export class _GoodsPromise extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return new MpSection({
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
        "bottom": 12,
        "left": 12,
        "right": 12,
        "top": 12
      }))),
      "child": new Column({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          (this.__k1 || (this.__k1 = new Text({
            "data": "服务保障",
            "style": new TextStyle({
              "fontSize": 13,
              "fontWeight": FontWeight.w700
            })
          }))),
          (this.__k2 || (this.__k2 = new SizedBox({
            "height": 9
          }))),
          new Row({
            "children": [
              this._promise("✅", "随时退"),
              this._promise("🕒", "过期自动退"),
              this._promise("🔔", "免预约"),
              this._promise("🛡️", "不满意包退")
            ]
          })
        ]
      })
    });
  }
  _promise(emoji, label) {
    return new Expanded({
      "child": new Column({
        "children": [
          new Text({
            "style": (this.__k3 || (this.__k3 = new TextStyle({
              "fontSize": 16
            }))),
            "data": emoji
          }),
          (this.__k4 || (this.__k4 = new SizedBox({
            "height": 3
          }))),
          new Text({
            "style": (this.__k5 || (this.__k5 = new TextStyle({
              "color": new Color({
                "value": 0xFF666666
              }),
              "fontSize": 10.5
            }))),
            "data": label
          })
        ]
      })
    });
  }
}

// 组件 _GoodsSpec
export class _GoodsSpec extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
  }
  build(context) {
    return new MpSection({
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
        "bottom": 12,
        "left": 12,
        "right": 12,
        "top": 12
      }))),
      "child": new Column({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          (this.__k1 || (this.__k1 = new Text({
            "data": "套餐规格",
            "style": new TextStyle({
              "fontSize": 13,
              "fontWeight": FontWeight.w700
            })
          }))),
          (this.__k2 || (this.__k2 = new SizedBox({
            "height": 9
          }))),
          new Row({
            "children": [
              this._specChip(context, 0, "单人餐 · 1 份"),
              (this.__k3 || (this.__k3 = new SizedBox({
                "width": 8
              }))),
              this._specChip(context, 1, "双人餐 · 2 份")
            ]
          }),
          (this.__k4 || (this.__k4 = new SizedBox({
            "height": 8
          }))),
          new Text({
            "style": (this.__k5 || (this.__k5 = new TextStyle({
              "color": new Color({
                "value": 0xFF999999
              }),
              "fontSize": 10.5
            }))),
            "data": (this.vm.spec === 0) ? "含招牌菜 1 份 + 饮料 1 杯，免预约随时退" : "含招牌菜 2 份 + 饮料 2 杯，赠送小食 1 份"
          })
        ]
      })
    });
  }
  _specChip(context, index, label) {
    const on = (this.vm.spec === index);
    return new InkWell({
      "onTap": () => { return this.vm.selectSpec(index); },
      "borderRadius": BorderRadius.circular({
        "radius": 6
      }),
      "child": new Container({
        "padding": (this.__k6 || (this.__k6 = EdgeInsets.symmetric({
          "horizontal": 10,
          "vertical": 7
        }))),
        "decoration": new BoxDecoration({
          "color": on ? (this.__k7 || (this.__k7 = new Color({
            "value": 0xFFFFF7E0
          }))) : (this.__k8 || (this.__k8 = new Color({
            "value": 0xFFF7F7F7
          }))),
          "borderRadius": BorderRadius.circular({
            "radius": 6
          }),
          "border": Border.all({
            "color": on ? (this.__k9 || (this.__k9 = new Color({
              "value": 0xFFFFD400
            }))) : (this.__k10 || (this.__k10 = new Color({
              "value": 0xFFEEEEEE
            }))),
            "width": on ? 1 : 0.6
          })
        }),
        "child": new Text({
          "style": new TextStyle({
            "fontSize": 11.5,
            "fontWeight": on ? FontWeight.w700 : FontWeight.w400,
            "color": on ? (this.__k11 || (this.__k11 = new Color({
              "value": 0xFF8A5B00
            }))) : (this.__k12 || (this.__k12 = new Color({
              "value": 0xFF555555
            })))
          }),
          "data": label
        })
      })
    });
  }
}

// 组件 _GoodsStore
export class _GoodsStore extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
  }
  build(context) {
    return new MpSection({
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
        "bottom": 12,
        "left": 12,
        "right": 12,
        "top": 12
      }))),
      "child": new Row({
        "children": [
          new Container({
            "width": 42,
            "height": 42,
            "decoration": new BoxDecoration({
              "color": (this.__k1 || (this.__k1 = new Color({
                "value": 0xFFFFF3D6
              }))),
              "borderRadius": BorderRadius.circular({
                "radius": 8
              })
            }),
            "alignment": Alignment.center,
            "child": (this.__k2 || (this.__k2 = new Text({
              "data": "🏪",
              "style": new TextStyle({
                "fontSize": 20
              })
            })))
          }),
          (this.__k3 || (this.__k3 = new SizedBox({
            "width": 10
          }))),
          new Expanded({
            "child": new Column({
              "crossAxisAlignment": CrossAxisAlignment.start,
              "children": [
                new Text({
                  "maxLines": 1,
                  "overflow": TextOverflow.ellipsis,
                  "style": (this.__k4 || (this.__k4 = new TextStyle({
                    "fontSize": 13.5,
                    "fontWeight": FontWeight.w600
                  }))),
                  "data": this.vm.store
                }),
                (this.__k5 || (this.__k5 = new SizedBox({
                  "height": 3
                }))),
                (this.__k6 || (this.__k6 = new Text({
                  "data": "营业中 · 距您 1.2km · 月售 2100+",
                  "style": new TextStyle({
                    "fontSize": 10.5,
                    "color": new Color({
                      "value": 0xFF999999
                    })
                  })
                })))
              ]
            })
          }),
          new InkWell({
            "onTap": () => AppNavigator.toast("进店功能开发中"),
            "child": (this.__k7 || (this.__k7 = new Padding({
              "child": new Row({
                "children": [
                  new Text({
                    "style": new TextStyle({
                      "fontSize": 11,
                      "color": new Color({
                        "value": 0xFF666666
                      })
                    }),
                    "data": "进店"
                  }),
                  new Icon({
                    "size": 14,
                    "color": new Color({
                      "value": 0xFF999999
                    }),
                    "icon": Icons.chevron_right
                  })
                ]
              }),
              "padding": EdgeInsets.symmetric({
                "horizontal": 6,
                "vertical": 4
              })
            })))
          })
        ]
      })
    });
  }
}

// 组件 _GoodsPrice
export class _GoodsPrice extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
  }
  build(context) {
    return new MpSection({
      "margin": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 8,
        "right": 8,
        "top": 8
      }))),
      "padding": (this.__k1 || (this.__k1 = EdgeInsets.fromLTRB({
        "bottom": 14,
        "left": 12,
        "right": 12,
        "top": 12
      }))),
      "child": new Column({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          new Row({
            "crossAxisAlignment": CrossAxisAlignment.end,
            "children": [
              new Text({
                "style": (this.__k2 || (this.__k2 = new TextStyle({
                  "color": new Color({
                    "value": 0xFFE23A1E
                  }),
                  "fontSize": 24,
                  "fontWeight": FontWeight.w800
                }))),
                "data": this.vm.priceText
              }),
              (this.__k3 || (this.__k3 = new SizedBox({
                "width": 6
              }))),
              new Padding({
                "padding": (this.__k4 || (this.__k4 = EdgeInsets.only({
                  "bottom": 3
                }))),
                "child": new MpTag({
                  "text": this.vm.tag
                })
              })
            ]
          }),
          (this.__k5 || (this.__k5 = new SizedBox({
            "height": 8
          }))),
          new Text({
            "style": (this.__k6 || (this.__k6 = new TextStyle({
              "fontSize": 16,
              "fontWeight": FontWeight.w700,
              "height": 1.35
            }))),
            "data": this.vm.title
          }),
          ...((this.vm.desc !== "") ? [new Padding({
              "padding": (this.__k7 || (this.__k7 = EdgeInsets.only({
                "top": 5
              }))),
              "child": new Text({
                "style": (this.__k8 || (this.__k8 = new TextStyle({
                  "color": new Color({
                    "value": 0xFF888888
                  }),
                  "fontSize": 11.5
                }))),
                "data": this.vm.desc
              })
            })] : []),
          (this.__k9 || (this.__k9 = new SizedBox({
            "height": 10
          }))),
          new Row({
            "children": [
              (this.__k10 || (this.__k10 = new MpTag({
                "bg": new Color({
                  "value": 0xFFFFEFEF
                }),
                "fg": new Color({
                  "value": 0xFFE23A1E
                }),
                "text": "券后价"
              }))),
              (this.__k11 || (this.__k11 = new SizedBox({
                "width": 5
              }))),
              new Text({
                "style": (this.__k12 || (this.__k12 = new TextStyle({
                  "color": new Color({
                    "value": 0xFF999999
                  }),
                  "fontSize": 10.5
                }))),
                "data": (this.vm.price <= 0) ? "已售 120+" : "已售 1200+ · 好评 98%"
              })
            ]
          })
        ]
      })
    });
  }
}

// 组件 _GoodsHero
export class _GoodsHero extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
  }
  build(context) {
    return new SizedBox({
      "height": 230,
      "child": new Stack({
        "children": [
          Positioned.fill({
            "child": Image.asset({
              "fit": BoxFit.cover,
              "name": this.vm.image
            })
          }),
          new Positioned({
            "left": 10,
            "top": 8,
            "child": new SafeArea({
              "bottom": false,
              "child": new InkWell({
                "onTap": () => AppNavigator.back(),
                "borderRadius": BorderRadius.circular({
                  "radius": 18
                }),
                "child": new Container({
                  "width": 34,
                  "height": 34,
                  "decoration": (this.__k0 || (this.__k0 = new BoxDecoration({
                    "color": new Color({
                      "value": 0x99000000
                    }),
                    "shape": BoxShape.circle
                  }))),
                  "alignment": Alignment.center,
                  "child": (this.__k1 || (this.__k1 = new Icon({
                    "color": Colors.white,
                    "icon": Icons.chevron_left_rounded,
                    "size": 22
                  })))
                })
              })
            })
          })
        ]
      })
    });
  }
}

