// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/pages/waimai_shop_page.dart 自动生成
// 重新生成：dart run build_runner build

import { WaimaiVm } from '../viewmodels/waimai_vm.js';
import { WaimaiStore } from '../viewmodels/waimai_vm.js';
import { MpColors } from '../widgets/mp_ui.js';
import { AppNavigator } from '../base/app_navigator.js';
import { MpThumb } from '../widgets/mp_ui.js';
import { MpTag } from '../widgets/mp_ui.js';
import { Alignment, Axis, Border, BorderRadius, BorderSide, BoxConstraints, BoxDecoration, BoxFit, BoxShape, Clip, ClipRRect, Color, Colors, Column, ConstrainedBox, Container, CrossAxisAlignment, EdgeInsets, Expanded, FontWeight, GestureDetector, HitTestBehavior, Icon, IconButton, Icons, Image, InkWell, ListView, MainAxisSize, Material, MediaQuery, Padding, Positioned, Radius, Row, SafeArea, Scaffold, SingleChildScrollView, SizedBox, Spacer, Stack, StatelessWidget, Text, TextDecoration, TextOverflow, TextSpan, TextStyle, Wrap } from '../../flutter.js';
import { ChangeNotifierProvider } from '../../packages/provider.js';

// 组件 WaimaiShopPage
export class WaimaiShopPage extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return ChangeNotifierProvider.value({
      "value": WaimaiStore.vm,
      "child": (this.__k0 || (this.__k0 = new _ShopView({}))),
      "typeArguments": {"T": "WaimaiVm"}
    });
  }
}

// 组件 _ShopView
export class _ShopView extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    const vm = context.watch({ typeArguments: {"T": "WaimaiVm"} });
    return new Stack({
      "children": [
        this._shop(context, vm),
        ...(vm.sheetOpen ? [Positioned.fill({
            "child": new GestureDetector({
              "onTap": () => { return vm.closeSheet(); },
              "child": new Container({
                "color": (this.__k0 || (this.__k0 = new Color({
                  "value": 0x66000000
                })))
              })
            })
          })] : []),
        ...(vm.sheetOpen ? [new Positioned({
            "left": 0,
            "right": 0,
            "bottom": 0,
            "height": 600,
            "child": new Material({
              "color": Colors.transparent,
              "child": this._sheet(vm)
            })
          })] : [])
      ]
    });
  }
  _shop(context, vm) {
    return new Scaffold({
      "backgroundColor": MpColors.bg,
      "body": new Column({
        "children": [
          this._shopHero(context, vm),
          new Container({
            "color": (this.__k1 || (this.__k1 = new Color({
              "value": 0xFFFFFFFF
            }))),
            "child": new Column({
              "children": [
                this._shopInfo(vm),
                this._shopMode(vm),
                this._shopCoupons(vm),
                this._shopTabs()
              ]
            })
          }),
          new Expanded({
            "child": new Row({
              "children": [
                new SizedBox({
                  "width": 84,
                  "child": new Container({
                    "color": (this.__k2 || (this.__k2 = new Color({
                      "value": 0xFFF6F6F6
                    }))),
                    "child": new ListView({
                      "children": this._catCells(vm)
                    })
                  })
                }),
                new Expanded({
                  "child": new Container({
                    "color": (this.__k1 || (this.__k1 = new Color({
                      "value": 0xFFFFFFFF
                    }))),
                    "child": new ListView({
                      "padding": (this.__k3 || (this.__k3 = EdgeInsets.only({
                        "bottom": 8
                      }))),
                      "children": this._dishCells(vm)
                    })
                  })
                })
              ]
            })
          }),
          ...(vm.cartOpen ? [this._cartPanel(vm)] : []),
          this._cartBar(vm)
        ]
      })
    });
  }
  _shopHero(context, vm) {
    const topPadding = MediaQuery.paddingOf(context).top;
    return new SizedBox({
      "height": (96 + topPadding),
      "child": new Stack({
        "children": [
          Positioned.fill({
            "child": Image.asset({
              "fit": BoxFit.cover,
              "name": vm.storeLogo
            })
          }),
          Positioned.fill({
            "child": new Container({
              "color": (this.__k4 || (this.__k4 = new Color({
                "value": 0x99000000
              })))
            })
          }),
          new Positioned({
            "top": topPadding,
            "left": 0,
            "right": 0,
            "height": 48,
            "child": new Row({
              "children": [
                new IconButton({
                  "onPressed": () => AppNavigator.back(),
                  "icon": (this.__k5 || (this.__k5 = new Icon({
                    "color": Colors.white,
                    "icon": Icons.arrow_back_ios_new_rounded,
                    "size": 18
                  })))
                }),
                (this.__k6 || (this.__k6 = new Spacer({}))),
                new IconButton({
                  "onPressed": () => {},
                  "icon": (this.__k7 || (this.__k7 = new Icon({
                    "color": Colors.white,
                    "icon": Icons.search,
                    "size": 21
                  })))
                }),
                new IconButton({
                  "onPressed": () => {},
                  "icon": (this.__k8 || (this.__k8 = new Icon({
                    "color": Colors.white,
                    "icon": Icons.star_border_rounded,
                    "size": 21
                  })))
                }),
                this._heroPill("预订"),
                this._heroPill("拼单"),
                new IconButton({
                  "onPressed": () => {},
                  "icon": (this.__k9 || (this.__k9 = new Icon({
                    "color": Colors.white,
                    "icon": Icons.more_horiz,
                    "size": 21
                  })))
                })
              ]
            })
          })
        ]
      })
    });
  }
  _heroPill(text) {
    return new Container({
      "margin": (this.__k10 || (this.__k10 = EdgeInsets.only({
        "right": 6
      }))),
      "padding": (this.__k11 || (this.__k11 = EdgeInsets.symmetric({
        "horizontal": 10,
        "vertical": 5
      }))),
      "decoration": new BoxDecoration({
        "color": (this.__k12 || (this.__k12 = new Color({
          "value": 0x33FFFFFF
        }))),
        "borderRadius": BorderRadius.circular({
          "radius": 14
        }),
        "border": Border.all({
          "color": (this.__k13 || (this.__k13 = new Color({
            "value": 0x4DFFFFFF
          }))),
          "width": 0.8
        })
      }),
      "child": new Text({
        "style": (this.__k14 || (this.__k14 = new TextStyle({
          "color": Colors.white,
          "fontSize": 11
        }))),
        "data": text
      })
    });
  }
  _shopInfo(vm) {
    return new Padding({
      "padding": (this.__k15 || (this.__k15 = EdgeInsets.fromLTRB({
        "bottom": 10,
        "left": 12,
        "right": 12,
        "top": 10
      }))),
      "child": new Row({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          new ClipRRect({
            "borderRadius": BorderRadius.circular({
              "radius": 10
            }),
            "child": Image.asset({
              "width": 58,
              "height": 58,
              "fit": BoxFit.cover,
              "name": vm.storeLogo
            })
          }),
          (this.__k16 || (this.__k16 = new SizedBox({
            "width": 10
          }))),
          new Expanded({
            "child": new Column({
              "crossAxisAlignment": CrossAxisAlignment.start,
              "children": [
                new Text({
                  "maxLines": 2,
                  "overflow": TextOverflow.ellipsis,
                  "style": (this.__k17 || (this.__k17 = new TextStyle({
                    "fontSize": 18,
                    "fontWeight": FontWeight.w700
                  }))),
                  "data": vm.storeName
                }),
                (this.__k18 || (this.__k18 = new SizedBox({
                  "height": 6
                }))),
                new Row({
                  "children": [
                    new Text({
                      "style": (this.__k19 || (this.__k19 = new TextStyle({
                        "color": new Color({
                          "value": 0xFFFF6B00
                        }),
                        "fontSize": 11,
                        "fontWeight": FontWeight.w700
                      }))),
                      "data": vm.storeRating + "分"
                    }),
                    (this.__k16 || (this.__k16 = new SizedBox({
                      "width": 10
                    }))),
                    new Text({
                      "style": (this.__k20 || (this.__k20 = new TextStyle({
                        "color": new Color({
                          "value": 0xFF888888
                        }),
                        "fontSize": 10.5
                      }))),
                      "data": vm.storeSales
                    }),
                    (this.__k16 || (this.__k16 = new SizedBox({
                      "width": 10
                    }))),
                    new Text({
                      "style": (this.__k20 || (this.__k20 = new TextStyle({
                        "color": new Color({
                          "value": 0xFF888888
                        }),
                        "fontSize": 10.5
                      }))),
                      "data": vm.storeDelivery + " " + vm.storeTime
                    })
                  ]
                })
              ]
            })
          }),
          (this.__k21 || (this.__k21 = new SizedBox({
            "width": 8
          }))),
          (this.__k22 || (this.__k22 = new Padding({
            "child": new Text({
              "style": new TextStyle({
                "fontSize": 10,
                "color": new Color({
                  "value": 0xFF999999
                })
              }),
              "data": "店铺实拍"
            }),
            "padding": EdgeInsets.only({
              "top": 18
            })
          })))
        ]
      })
    });
  }
  _shopMode(vm) {
    return new Container({
      "margin": (this.__k23 || (this.__k23 = EdgeInsets.symmetric({
        "horizontal": 12
      }))),
      "decoration": new BoxDecoration({
        "color": (this.__k24 || (this.__k24 = new Color({
          "value": 0xFFFFF6CC
        }))),
        "borderRadius": BorderRadius.circular({
          "radius": 18
        }),
        "border": Border.all({
          "color": (this.__k25 || (this.__k25 = new Color({
            "value": 0xFFFFDF6B
          }))),
          "width": 0.8
        })
      }),
      "child": new Row({
        "children": [
          new Expanded({
            "child": this._shopModeTab("外送", vm, 0)
          }),
          new Expanded({
            "child": this._shopModeTab("自取 " + vm.storeDistance, vm, 1)
          })
        ]
      })
    });
  }
  _shopModeTab(text, vm, mode) {
    const active = (vm.deliveryMode === mode);
    return new GestureDetector({
      "behavior": HitTestBehavior.opaque,
      "onTap": () => { return vm.setDeliveryMode(mode); },
      "child": new Container({
        "padding": (this.__k26 || (this.__k26 = EdgeInsets.symmetric({
          "vertical": 9
        }))),
        "decoration": new BoxDecoration({
          "color": active ? (this.__k27 || (this.__k27 = new Color({
            "value": 0xFFFFE14D
          }))) : (this.__k28 || (this.__k28 = new Color({
            "value": 0x00000000
          }))),
          "borderRadius": BorderRadius.circular({
            "radius": 18
          })
        }),
        "child": new Column({
          "crossAxisAlignment": CrossAxisAlignment.center,
          "children": [
            new Text({
              "style": (this.__k29 || (this.__k29 = new TextStyle({
                "color": new Color({
                  "value": 0xFF5A4300
                }),
                "fontSize": 13,
                "fontWeight": FontWeight.w700
              }))),
              "data": text
            })
          ]
        })
      })
    });
  }
  _shopCoupons(vm) {
    const coupons = vm.storeCoupons;
    const promos = vm.storePromos;
    const couponChips = [];
    if ((__nn(coupons) != null)) {
      for (let i = 0; (i < coupons.length); (i++)) {
        couponChips.add(this._couponTag("" + coupons[i]["title"], "" + coupons[i]["amount"], "" + coupons[i]["cond"]));
      }
    }
    const promoChips = [];
    if ((__nn(promos) != null)) {
      for (let i = 0; (i < promos.length); (i++)) {
        const promo = promos[i];
        promoChips.add(new Container({
          "margin": (this.__k10 || (this.__k10 = EdgeInsets.only({
            "right": 6
          }))),
          "padding": (this.__k30 || (this.__k30 = EdgeInsets.symmetric({
            "horizontal": 7,
            "vertical": 3
          }))),
          "decoration": new BoxDecoration({
            "borderRadius": BorderRadius.circular({
              "radius": 4
            }),
            "border": Border.all({
              "color": (this.__k31 || (this.__k31 = new Color({
                "value": 0xFFFFC7C2
              }))),
              "width": 0.6
            })
          }),
          "child": new Text({
            "style": (this.__k32 || (this.__k32 = new TextStyle({
              "color": new Color({
                "value": 0xFFE2371E
              }),
              "fontSize": 10
            }))),
            "data": "" + promo
          })
        }));
      }
    }
    promoChips.add((this.__k33 || (this.__k33 = new Padding({
      "child": new Text({
        "style": new TextStyle({
          "fontSize": 10,
          "color": new Color({
            "value": 0xFF999999
          })
        }),
        "data": "全部 ∨"
      }),
      "padding": EdgeInsets.only({
        "left": 2
      })
    }))));
    return new Padding({
      "padding": (this.__k34 || (this.__k34 = EdgeInsets.fromLTRB({
        "bottom": 8,
        "left": 12,
        "right": 12,
        "top": 10
      }))),
      "child": new Column({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          new Row({
            "children": couponChips
          }),
          (this.__k35 || (this.__k35 = new SizedBox({
            "height": 8
          }))),
          new SingleChildScrollView({
            "scrollDirection": Axis.horizontal,
            "child": new Row({
              "children": promoChips
            })
          }),
          (this.__k35 || (this.__k35 = new SizedBox({
            "height": 8
          }))),
          new Row({
            "children": [
              new Expanded({
                "child": new Text({
                  "maxLines": 1,
                  "overflow": TextOverflow.ellipsis,
                  "style": (this.__k36 || (this.__k36 = new TextStyle({
                    "color": new Color({
                      "value": 0xFF999999
                    }),
                    "fontSize": 10
                  }))),
                  "data": "开发票 · " + vm.storeNotice
                })
              })
            ]
          })
        ]
      })
    });
  }
  _couponTag(title, amount, cond) {
    return new Container({
      "margin": (this.__k37 || (this.__k37 = EdgeInsets.only({
        "right": 8
      }))),
      "padding": (this.__k38 || (this.__k38 = EdgeInsets.symmetric({
        "horizontal": 6,
        "vertical": 3
      }))),
      "decoration": new BoxDecoration({
        "color": (this.__k39 || (this.__k39 = new Color({
          "value": 0xFFFFF4F1
        }))),
        "borderRadius": BorderRadius.circular({
          "radius": 4
        }),
        "border": Border.all({
          "color": (this.__k40 || (this.__k40 = new Color({
            "value": 0xFFFFD1C6
          }))),
          "width": 0.6
        })
      }),
      "child": new Row({
        "children": [
          new Text({
            "style": (this.__k32 || (this.__k32 = new TextStyle({
              "color": new Color({
                "value": 0xFFE2371E
              }),
              "fontSize": 10
            }))),
            "data": title
          }),
          (this.__k41 || (this.__k41 = new SizedBox({
            "width": 3
          }))),
          new Text({
            "style": (this.__k42 || (this.__k42 = new TextStyle({
              "color": new Color({
                "value": 0xFFE2371E
              }),
              "fontSize": 12,
              "fontWeight": FontWeight.w700
            }))),
            "data": amount
          }),
          ...((cond !== "") ? [new Padding({
              "padding": (this.__k43 || (this.__k43 = EdgeInsets.only({
                "left": 3
              }))),
              "child": new Text({
                "style": (this.__k44 || (this.__k44 = new TextStyle({
                  "color": new Color({
                    "value": 0xFFE2371E
                  }),
                  "fontSize": 9.5
                }))),
                "data": cond
              })
            })] : [])
        ]
      })
    });
  }
  _shopTabs() {
    return new Padding({
      "padding": (this.__k45 || (this.__k45 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 12,
        "right": 12,
        "top": 2
      }))),
      "child": new Row({
        "children": [
          new Column({
            "children": [
              (this.__k46 || (this.__k46 = new Text({
                "data": "点菜",
                "style": new TextStyle({
                  "fontSize": 15,
                  "fontWeight": FontWeight.w700
                })
              }))),
              new Container({
                "width": 20,
                "height": 2.5,
                "margin": (this.__k47 || (this.__k47 = EdgeInsets.only({
                  "top": 4
                }))),
                "color": (this.__k48 || (this.__k48 = new Color({
                  "value": 0xFFFFC400
                })))
              })
            ]
          }),
          (this.__k49 || (this.__k49 = new SizedBox({
            "width": 22
          }))),
          (this.__k50 || (this.__k50 = new Padding({
            "child": new Text({
              "style": new TextStyle({
                "fontSize": 13,
                "color": new Color({
                  "value": 0xFF666666
                })
              }),
              "data": "超优惠"
            }),
            "padding": EdgeInsets.only({
              "bottom": 6
            })
          }))),
          (this.__k49 || (this.__k49 = new SizedBox({
            "width": 22
          }))),
          (this.__k51 || (this.__k51 = new Padding({
            "child": new Text({
              "style": new TextStyle({
                "fontSize": 13,
                "color": new Color({
                  "value": 0xFF666666
                })
              }),
              "data": "评价 147"
            }),
            "padding": EdgeInsets.only({
              "bottom": 6
            })
          }))),
          (this.__k49 || (this.__k49 = new SizedBox({
            "width": 22
          }))),
          (this.__k52 || (this.__k52 = new Padding({
            "child": new Text({
              "style": new TextStyle({
                "fontSize": 13,
                "color": new Color({
                  "value": 0xFF666666
                })
              }),
              "data": "商家"
            }),
            "padding": EdgeInsets.only({
              "bottom": 6
            })
          })))
        ]
      })
    });
  }
  _catCells(vm) {
    const out = [];
    const cats = vm.storeCategories;
    if ((__nn(cats) == null)) {
      return out;
    }
    for (let i = 0; (i < cats.length); (i++)) {
      const index = i;
      out.add(this._catCell(cats[i], index, vm.shopCat, vm));
    }
    return out;
  }
  _catCell(cat, index, active, vm) {
    const on = (index === active);
    return new InkWell({
      "onTap": () => { return vm.selectCat(index); },
      "child": new Container({
        "height": 56,
        "color": on ? (this.__k1 || (this.__k1 = new Color({
          "value": 0xFFFFFFFF
        }))) : (this.__k53 || (this.__k53 = new Color({
          "value": 0x00FFFFFF
        }))),
        "child": new Row({
          "children": [
            new Container({
              "width": 3,
              "height": 16,
              "color": on ? (this.__k48 || (this.__k48 = new Color({
                "value": 0xFFFFC400
              }))) : (this.__k53 || (this.__k53 = new Color({
                "value": 0x00FFFFFF
              })))
            }),
            (this.__k21 || (this.__k21 = new SizedBox({
              "width": 8
            }))),
            new Expanded({
              "child": new Text({
                "maxLines": 1,
                "overflow": TextOverflow.ellipsis,
                "style": new TextStyle({
                  "fontSize": 12.5,
                  "fontWeight": on ? FontWeight.w700 : FontWeight.w400,
                  "color": on ? (this.__k54 || (this.__k54 = new Color({
                    "value": 0xFF111111
                  }))) : (this.__k55 || (this.__k55 = new Color({
                    "value": 0xFF777777
                  })))
                }),
                "data": "" + cat["name"]
              })
            })
          ]
        })
      })
    });
  }
  _dishCells(vm) {
    const out = [];
    for (let i = 0; (i < vm.visibleDishes.length); (i++)) {
      out.add(this._dishCell(vm, vm.visibleDishes[i]));
    }
    return out;
  }
  _dishCell(vm, dish) {
    return new _DishRow({
      "data": dish,
      "count": vm.countOf("" + dish["id"]),
      "onOpen": () => { return vm.openSheet(dish); },
      "onAdd": () => { return vm.addDish(dish); }
    });
  }
  _cartPanel(vm) {
    const rows = [];
    for (let i = 0; (i < vm.lines.length); (i++)) {
      rows.add(this._cartLineRow(vm, i));
    }
    return new Container({
      "color": (this.__k1 || (this.__k1 = new Color({
        "value": 0xFFFFFFFF
      }))),
      "child": new Column({
        "mainAxisSize": MainAxisSize.min,
        "children": [
          new Padding({
            "padding": (this.__k56 || (this.__k56 = EdgeInsets.fromLTRB({
              "bottom": 3,
              "left": 12,
              "right": 12,
              "top": 9
            }))),
            "child": new Row({
              "children": [
                (this.__k57 || (this.__k57 = new Text({
                  "data": "已选商品",
                  "style": new TextStyle({
                    "fontSize": 12,
                    "color": new Color({
                      "value": 0xFF666666
                    })
                  })
                }))),
                (this.__k6 || (this.__k6 = new Spacer({}))),
                new InkWell({
                  "onTap": () => { return vm.clearCart(); },
                  "child": (this.__k58 || (this.__k58 = new Row({
                    "children": [
                      new Icon({
                        "size": 14,
                        "color": new Color({
                          "value": 0xFF999999
                        }),
                        "icon": Icons.delete_outline
                      }),
                      new SizedBox({
                        "width": 3
                      }),
                      new Text({
                        "style": new TextStyle({
                          "fontSize": 11,
                          "color": new Color({
                            "value": 0xFF999999
                          })
                        }),
                        "data": "清空"
                      })
                    ]
                  })))
                })
              ]
            })
          }),
          new ConstrainedBox({
            "constraints": (this.__k59 || (this.__k59 = new BoxConstraints({
              "maxHeight": 300
            }))),
            "child": new SingleChildScrollView({
              "child": new Column({
                "children": rows
              })
            })
          })
        ]
      })
    });
  }
  _cartLineRow(vm, index) {
    const line = vm.lines[index];
    const i = index;
    return new Container({
      "padding": (this.__k60 || (this.__k60 = EdgeInsets.fromLTRB({
        "bottom": 7,
        "left": 12,
        "right": 12,
        "top": 7
      }))),
      "decoration": (this.__k61 || (this.__k61 = new BoxDecoration({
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
          new MpThumb({
            "image": "" + line.image,
            "width": 42,
            "height": 42,
            "radius": 8
          }),
          (this.__k21 || (this.__k21 = new SizedBox({
            "width": 8
          }))),
          new Expanded({
            "child": new Column({
              "crossAxisAlignment": CrossAxisAlignment.start,
              "children": [
                new Text({
                  "maxLines": 1,
                  "overflow": TextOverflow.ellipsis,
                  "style": (this.__k62 || (this.__k62 = new TextStyle({
                    "fontSize": 12.5,
                    "fontWeight": FontWeight.w500
                  }))),
                  "data": "" + line.name
                }),
                ...(("" + line.spec !== "") ? [new Padding({
                    "padding": (this.__k63 || (this.__k63 = EdgeInsets.only({
                      "top": 2
                    }))),
                    "child": new Text({
                      "style": (this.__k36 || (this.__k36 = new TextStyle({
                        "color": new Color({
                          "value": 0xFF999999
                        }),
                        "fontSize": 10
                      }))),
                      "data": "" + line.spec
                    })
                  })] : [])
              ]
            })
          }),
          (this.__k21 || (this.__k21 = new SizedBox({
            "width": 8
          }))),
          new Text({
            "style": (this.__k64 || (this.__k64 = new TextStyle({
              "color": new Color({
                "value": 0xFFFF3B2F
              }),
              "fontSize": 12.5,
              "fontWeight": FontWeight.w700
            }))),
            "data": "¥" + line.price
          }),
          (this.__k16 || (this.__k16 = new SizedBox({
            "width": 10
          }))),
          new _Step({
            "count": "" + line.count,
            "onMinus": () => { return vm.changeLine(i, (-1)); },
            "onPlus": () => { return vm.changeLine(i, 1); }
          })
        ]
      })
    });
  }
  _cartBar(vm) {
    const count = vm.cartCount;
    return new Container({
      "padding": (this.__k65 || (this.__k65 = EdgeInsets.fromLTRB({
        "bottom": 8,
        "left": 12,
        "right": 12,
        "top": 8
      }))),
      "decoration": (this.__k66 || (this.__k66 = new BoxDecoration({
        "border": new Border({
          "top": new BorderSide({
            "color": new Color({
              "value": 0xFFEFEFEF
            }),
            "width": 0.5
          })
        }),
        "color": new Color({
          "value": 0xFFFFFFFF
        })
      }))),
      "child": new SafeArea({
        "top": false,
        "child": new Row({
          "children": [
            new InkWell({
              "onTap": () => { return vm.toggleCart(); },
              "child": new Stack({
                "clipBehavior": Clip.none,
                "children": [
                  new Container({
                    "width": 46,
                    "height": 46,
                    "decoration": new BoxDecoration({
                      "color": (count > 0) ? (this.__k67 || (this.__k67 = new Color({
                        "value": 0xFF2B2B2B
                      }))) : (this.__k68 || (this.__k68 = new Color({
                        "value": 0xFFEDEDED
                      }))),
                      "shape": BoxShape.circle
                    }),
                    "alignment": Alignment.center,
                    "child": new Icon({
                      "size": 23,
                      "color": (count > 0) ? (this.__k69 || (this.__k69 = new Color({
                        "value": 0xFFFFD400
                      }))) : (this.__k70 || (this.__k70 = new Color({
                        "value": 0xFF999999
                      }))),
                      "icon": Icons.shopping_cart_outlined
                    })
                  }),
                  ...((count > 0) ? [new Positioned({
                      "top": (-3),
                      "right": (-3),
                      "child": new Container({
                        "padding": (this.__k71 || (this.__k71 = EdgeInsets.symmetric({
                          "horizontal": 5,
                          "vertical": 1
                        }))),
                        "decoration": new BoxDecoration({
                          "color": (this.__k72 || (this.__k72 = new Color({
                            "value": 0xFFFF3B30
                          }))),
                          "borderRadius": BorderRadius.circular({
                            "radius": 9
                          }),
                          "border": Border.all({
                            "color": Colors.white,
                            "width": 0.8
                          })
                        }),
                        "child": new Text({
                          "style": (this.__k73 || (this.__k73 = new TextStyle({
                            "color": Colors.white,
                            "fontSize": 9
                          }))),
                          "data": "" + count
                        })
                      })
                    })] : [])
                ]
              })
            }),
            (this.__k16 || (this.__k16 = new SizedBox({
              "width": 10
            }))),
            new Expanded({
              "child": new Column({
                "crossAxisAlignment": CrossAxisAlignment.start,
                "children": [
                  new Text({
                    "style": (this.__k74 || (this.__k74 = new TextStyle({
                      "fontSize": 20,
                      "fontWeight": FontWeight.w800
                    }))),
                    "data": "¥" + vm.cartTotalText
                  }),
                  ...((!vm.canOrder) ? [new Text({
                      "style": (this.__k75 || (this.__k75 = new TextStyle({
                        "color": new Color({
                          "value": 0xFF999999
                        }),
                        "fontSize": 10.5
                      }))),
                      "data": vm.gapText
                    })] : [])
                ]
              })
            }),
            new InkWell({
              "onTap": () => { return vm.goOrder(); },
              "borderRadius": BorderRadius.circular({
                "radius": 22
              }),
              "child": new Container({
                "padding": (this.__k76 || (this.__k76 = EdgeInsets.symmetric({
                  "horizontal": 24,
                  "vertical": 11
                }))),
                "decoration": new BoxDecoration({
                  "color": vm.canOrder ? (this.__k69 || (this.__k69 = new Color({
                    "value": 0xFFFFD400
                  }))) : (this.__k77 || (this.__k77 = new Color({
                    "value": 0xFFE9E9E9
                  }))),
                  "borderRadius": BorderRadius.circular({
                    "radius": 22
                  })
                }),
                "child": new Text({
                  "style": new TextStyle({
                    "fontSize": 14,
                    "fontWeight": FontWeight.w700,
                    "color": vm.canOrder ? (this.__k78 || (this.__k78 = new Color({
                      "value": 0xFF3A2B00
                    }))) : (this.__k79 || (this.__k79 = new Color({
                      "value": 0xFFAAAAAA
                    })))
                  }),
                  "data": vm.canOrder ? "去结算" : vm.minFee + "元起送"
                })
              })
            })
          ]
        })
      })
    });
  }
  _sheet(vm) {
    return new Container({
      "decoration": (this.__k80 || (this.__k80 = new BoxDecoration({
        "borderRadius": BorderRadius.vertical({
          "top": Radius.circular({
            "radius": 16
          })
        }),
        "color": new Color({
          "value": 0xFFFFFFFF
        })
      }))),
      "child": new Column({
        "children": [
          new Padding({
            "padding": (this.__k81 || (this.__k81 = EdgeInsets.fromLTRB({
              "bottom": 8,
              "left": 16,
              "right": 10,
              "top": 14
            }))),
            "child": new Row({
              "crossAxisAlignment": CrossAxisAlignment.start,
              "children": [
                new Expanded({
                  "child": new Text({
                    "maxLines": 2,
                    "style": (this.__k82 || (this.__k82 = new TextStyle({
                      "fontSize": 17,
                      "fontWeight": FontWeight.w700
                    }))),
                    "data": vm.sheetTitle
                  })
                }),
                new InkWell({
                  "onTap": () => { return vm.closeSheet(); },
                  "child": (this.__k83 || (this.__k83 = new Padding({
                    "child": new Icon({
                      "size": 20,
                      "color": new Color({
                        "value": 0xFF999999
                      }),
                      "icon": Icons.close_rounded
                    }),
                    "padding": EdgeInsets.only({
                      "left": 8,
                      "top": 2
                    })
                  })))
                })
              ]
            })
          }),
          new Expanded({
            "child": new ListView({
              "padding": (this.__k84 || (this.__k84 = EdgeInsets.fromLTRB({
                "bottom": 10,
                "left": 16,
                "right": 16,
                "top": 0
              }))),
              "children": this._sheetBody(vm)
            })
          }),
          this._sheetBar(vm)
        ]
      })
    });
  }
  _sheetBody(vm) {
    const out = [];
    const combo = vm.sheetCombo;
    const specs = vm.sheetSpecs;
    if ((__nn(combo) != null)) {
      out.add((this.__k85 || (this.__k85 = new Padding({
        "child": new Text({
          "style": new TextStyle({
            "fontSize": 12,
            "color": new Color({
              "value": 0xFF888888
            })
          }),
          "data": "套餐包含"
        }),
        "padding": EdgeInsets.only({
          "top": 2,
          "bottom": 6
        })
      }))));
      for (let i = 0; (i < combo.length); (i++)) {
        out.add(this._comboRow(combo[i]));
      }
    }
    if ((__nn(specs) != null)) {
      out.add((this.__k86 || (this.__k86 = new Padding({
        "child": new Text({
          "style": new TextStyle({
            "fontSize": 12,
            "color": new Color({
              "value": 0xFF888888
            })
          }),
          "data": "选择规格"
        }),
        "padding": EdgeInsets.only({
          "top": 12,
          "bottom": 8
        })
      }))));
      const chips = [];
      for (let i = 0; (i < specs.length); (i++)) {
        const index = i;
        const on = (vm.sheetSpec === index);
        chips.add(new InkWell({
          "onTap": () => { return vm.pickSpec(index); },
          "borderRadius": BorderRadius.circular({
            "radius": 8
          }),
          "child": new Container({
            "margin": (this.__k37 || (this.__k37 = EdgeInsets.only({
              "right": 8
            }))),
            "padding": (this.__k87 || (this.__k87 = EdgeInsets.symmetric({
              "horizontal": 12,
              "vertical": 8
            }))),
            "decoration": new BoxDecoration({
              "color": on ? (this.__k88 || (this.__k88 = new Color({
                "value": 0xFFFFF7D6
              }))) : (this.__k2 || (this.__k2 = new Color({
                "value": 0xFFF6F6F6
              }))),
              "borderRadius": BorderRadius.circular({
                "radius": 8
              }),
              "border": Border.all({
                "color": on ? (this.__k48 || (this.__k48 = new Color({
                  "value": 0xFFFFC400
                }))) : (this.__k68 || (this.__k68 = new Color({
                  "value": 0xFFEDEDED
                }))),
                "width": on ? 1.2 : 0.8
              })
            }),
            "child": new Row({
              "children": [
                new Text({
                  "style": new TextStyle({
                    "fontSize": 13,
                    "fontWeight": on ? FontWeight.w700 : FontWeight.w400,
                    "color": (this.__k89 || (this.__k89 = new Color({
                      "value": 0xFF222222
                    })))
                  }),
                  "data": "" + specs[i]["name"]
                }),
                (this.__k90 || (this.__k90 = new SizedBox({
                  "width": 6
                }))),
                new Text({
                  "style": (this.__k91 || (this.__k91 = new TextStyle({
                    "color": new Color({
                      "value": 0xFFFF3B2F
                    }),
                    "fontSize": 12
                  }))),
                  "data": "¥" + specs[i]["price"]
                })
              ]
            })
          })
        }));
      }
      out.add(new SingleChildScrollView({
        "scrollDirection": Axis.horizontal,
        "child": new Row({
          "children": chips
        })
      }));
    }
    out.add(new Padding({
      "padding": (this.__k92 || (this.__k92 = EdgeInsets.only({
        "bottom": 4,
        "top": 18
      }))),
      "child": new Row({
        "children": [
          (this.__k93 || (this.__k93 = new Text({
            "data": "数量",
            "style": new TextStyle({
              "fontSize": 13,
              "color": new Color({
                "value": 0xFF666666
              })
            })
          }))),
          (this.__k6 || (this.__k6 = new Spacer({}))),
          new _Step({
            "count": "" + vm.sheetCount,
            "onMinus": () => { return vm.changeSheetCount((-1)); },
            "onPlus": () => { return vm.changeSheetCount(1); }
          })
        ]
      })
    }));
    if ((__nn(combo) != null)) {
      out.add((this.__k94 || (this.__k94 = new Padding({
        "child": new Text({
          "style": new TextStyle({
            "fontSize": 10.5,
            "color": new Color({
              "value": 0xFFAAAAAA
            })
          }),
          "data": "套餐内商品为固定搭配，如需更换请在备注里说明"
        }),
        "padding": EdgeInsets.only({
          "top": 8
        })
      }))));
    }
    out.add((this.__k95 || (this.__k95 = new SizedBox({
      "height": 16
    }))));
    return out;
  }
  _comboRow(item) {
    return new Padding({
      "padding": (this.__k96 || (this.__k96 = EdgeInsets.only({
        "bottom": 12
      }))),
      "child": new Row({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          new MpThumb({
            "image": "" + item["image"],
            "width": 52,
            "height": 52,
            "radius": 8
          }),
          (this.__k16 || (this.__k16 = new SizedBox({
            "width": 10
          }))),
          new Expanded({
            "child": new Column({
              "crossAxisAlignment": CrossAxisAlignment.start,
              "children": [
                new Text({
                  "style": (this.__k97 || (this.__k97 = new TextStyle({
                    "fontSize": 14,
                    "fontWeight": FontWeight.w500
                  }))),
                  "data": "" + item["name"]
                }),
                (this.__k98 || (this.__k98 = new SizedBox({
                  "height": 3
                }))),
                new Text({
                  "style": (this.__k99 || (this.__k99 = new TextStyle({
                    "color": new Color({
                      "value": 0xFF999999
                    }),
                    "fontSize": 11
                  }))),
                  "data": "" + item["spec"]
                })
              ]
            })
          }),
          (this.__k100 || (this.__k100 = new Padding({
            "child": new Text({
              "style": new TextStyle({
                "fontSize": 12,
                "color": new Color({
                  "value": 0xFF999999
                })
              }),
              "data": "x 1"
            }),
            "padding": EdgeInsets.only({
              "left": 6
            })
          })))
        ]
      })
    });
  }
  _sheetBar(vm) {
    return new Container({
      "padding": (this.__k101 || (this.__k101 = EdgeInsets.fromLTRB({
        "bottom": 10,
        "left": 16,
        "right": 16,
        "top": 10
      }))),
      "decoration": (this.__k102 || (this.__k102 = new BoxDecoration({
        "border": new Border({
          "top": new BorderSide({
            "color": new Color({
              "value": 0xFFF0F0F0
            }),
            "width": 0.5
          })
        })
      }))),
      "child": new SafeArea({
        "top": false,
        "child": new Row({
          "children": [
            new Column({
              "crossAxisAlignment": CrossAxisAlignment.start,
              "children": [
                Text.rich({
                  "style": (this.__k104 || (this.__k104 = new TextStyle({
                    "color": new Color({
                      "value": 0xFF1A1A1A
                    }),
                    "fontSize": 20,
                    "fontWeight": FontWeight.w800
                  }))),
                  "textSpan": new TextSpan({
                    "children": [
                      (this.__k103 || (this.__k103 = new TextSpan({
                        "style": new TextStyle({
                          "fontSize": 12
                        }),
                        "text": "¥"
                      }))),
                      new TextSpan({
                        "text": "" + vm.sheetPrice
                      })
                    ]
                  })
                }),
                new Text({
                  "style": (this.__k36 || (this.__k36 = new TextStyle({
                    "color": new Color({
                      "value": 0xFF999999
                    }),
                    "fontSize": 10
                  }))),
                  "data": "已选" + vm.sheetCount + "份"
                })
              ]
            }),
            (this.__k6 || (this.__k6 = new Spacer({}))),
            new InkWell({
              "onTap": () => { return vm.confirmSheet(); },
              "borderRadius": BorderRadius.circular({
                "radius": 24
              }),
              "child": new Container({
                "padding": (this.__k105 || (this.__k105 = EdgeInsets.symmetric({
                  "horizontal": 34,
                  "vertical": 12
                }))),
                "decoration": new BoxDecoration({
                  "color": (this.__k69 || (this.__k69 = new Color({
                    "value": 0xFFFFD400
                  }))),
                  "borderRadius": BorderRadius.circular({
                    "radius": 24
                  })
                }),
                "child": (this.__k106 || (this.__k106 = new Text({
                  "data": "加入购物车",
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

// 组件 _Step
export class _Step extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.count = (args && args.count !== undefined) ? args.count : '';
    this.onMinus = (args && args.onMinus !== undefined) ? args.onMinus : null;
    this.onPlus = (args && args.onPlus !== undefined) ? args.onPlus : null;
  }
  build(context) {
    return new Container({
      "height": 24,
      "decoration": new BoxDecoration({
        "border": Border.all({
          "color": (this.__k0 || (this.__k0 = new Color({
            "value": 0xFFE5E5E5
          }))),
          "width": 0.6
        }),
        "borderRadius": BorderRadius.circular({
          "radius": 6
        })
      }),
      "child": new Row({
        "children": [
          new InkWell({
            "onTap": this.onMinus,
            "child": new Container({
              "width": 24,
              "height": 23,
              "color": (this.__k1 || (this.__k1 = new Color({
                "value": 0xFFF7F7F7
              }))),
              "alignment": Alignment.center,
              "child": (this.__k2 || (this.__k2 = new Text({
                "data": "−",
                "style": new TextStyle({
                  "fontSize": 13,
                  "color": new Color({
                    "value": 0xFF555555
                  })
                })
              })))
            })
          }),
          new Container({
            "width": 26,
            "alignment": Alignment.center,
            "decoration": (this.__k3 || (this.__k3 = new BoxDecoration({
              "border": new Border({
                "left": new BorderSide({
                  "color": new Color({
                    "value": 0xFFEEEEEE
                  }),
                  "width": 0.5
                }),
                "right": new BorderSide({
                  "color": new Color({
                    "value": 0xFFEEEEEE
                  }),
                  "width": 0.5
                })
              })
            }))),
            "child": new Text({
              "style": (this.__k4 || (this.__k4 = new TextStyle({
                "fontSize": 11
              }))),
              "data": this.count
            })
          }),
          new InkWell({
            "onTap": this.onPlus,
            "child": new Container({
              "width": 24,
              "height": 23,
              "color": (this.__k1 || (this.__k1 = new Color({
                "value": 0xFFF7F7F7
              }))),
              "alignment": Alignment.center,
              "child": (this.__k5 || (this.__k5 = new Text({
                "data": "+",
                "style": new TextStyle({
                  "fontSize": 13,
                  "color": new Color({
                    "value": 0xFF555555
                  })
                })
              })))
            })
          })
        ]
      })
    });
  }
}

// 组件 _DishRow
export class _DishRow extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.data = (args && args.data !== undefined) ? args.data : null;
    this.count = (args && args.count !== undefined) ? args.count : 0;
    this.onOpen = (args && args.onOpen !== undefined) ? args.onOpen : null;
    this.onAdd = (args && args.onAdd !== undefined) ? args.onAdd : null;
  }
  _tags() {
    const out = [];
    const tags = this.data["tags"];
    if ((__nn(tags) != null)) {
      for (let i = 0; (i < tags.length); (i++)) {
        const tag = tags[i];
        out.add(new MpTag({
          "text": "" + tag
        }));
      }
    }
    return out;
  }
  build(context) {
    const image = "" + this.data["image"];
    const name = "" + this.data["name"];
    const desc = "" + this.data["desc"];
    const sales = "" + this.data["sales"];
    const button = "" + this.data["button"];
    const price = "" + this.data["price"];
    const origin = "" + this.data["origin"];
    return new Container({
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
        "bottom": 12,
        "left": 10,
        "right": 10,
        "top": 12
      }))),
      "decoration": (this.__k1 || (this.__k1 = new BoxDecoration({
        "border": new Border({
          "bottom": new BorderSide({
            "color": new Color({
              "value": 0xFFF2F2F2
            }),
            "width": 0.5
          })
        })
      }))),
      "child": new Row({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          new InkWell({
            "onTap": this.onOpen,
            "child": new MpThumb({
              "image": image,
              "width": 92,
              "height": 92,
              "radius": 9
            })
          }),
          (this.__k2 || (this.__k2 = new SizedBox({
            "width": 10
          }))),
          new Expanded({
            "child": new Column({
              "crossAxisAlignment": CrossAxisAlignment.start,
              "children": [
                new InkWell({
                  "onTap": this.onOpen,
                  "child": new Text({
                    "maxLines": 2,
                    "overflow": TextOverflow.ellipsis,
                    "style": (this.__k3 || (this.__k3 = new TextStyle({
                      "fontSize": 14.5,
                      "fontWeight": FontWeight.w600
                    }))),
                    "data": name
                  })
                }),
                (this.__k4 || (this.__k4 = new SizedBox({
                  "height": 3
                }))),
                new Text({
                  "maxLines": 1,
                  "overflow": TextOverflow.ellipsis,
                  "style": (this.__k5 || (this.__k5 = new TextStyle({
                    "color": new Color({
                      "value": 0xFF999999
                    }),
                    "fontSize": 10.5
                  }))),
                  "data": sales + " · " + desc
                }),
                (this.__k6 || (this.__k6 = new SizedBox({
                  "height": 4
                }))),
                new Wrap({
                  "spacing": 4,
                  "runSpacing": 4,
                  "children": this._tags()
                }),
                (this.__k7 || (this.__k7 = new SizedBox({
                  "height": 6
                }))),
                new Row({
                  "crossAxisAlignment": CrossAxisAlignment.end,
                  "children": [
                    new Expanded({
                      "child": Text.rich({
                        "maxLines": 1,
                        "overflow": TextOverflow.ellipsis,
                        "style": (this.__k10 || (this.__k10 = new TextStyle({
                          "color": new Color({
                            "value": 0xFFFF3B2F
                          }),
                          "fontSize": 15,
                          "fontWeight": FontWeight.w700
                        }))),
                        "textSpan": new TextSpan({
                          "children": [
                            (this.__k8 || (this.__k8 = new TextSpan({
                              "style": new TextStyle({
                                "fontSize": 10
                              }),
                              "text": "¥"
                            }))),
                            new TextSpan({
                              "text": price
                            }),
                            new TextSpan({
                              "text": " ¥" + origin,
                              "style": (this.__k9 || (this.__k9 = new TextStyle({
                                "color": new Color({
                                  "value": 0xFF999999
                                }),
                                "decoration": TextDecoration.lineThrough,
                                "fontSize": 9.5,
                                "fontWeight": FontWeight.w400
                              })))
                            })
                          ]
                        })
                      })
                    }),
                    ...((button !== "") ? [new InkWell({
                        "onTap": this.onOpen,
                        "borderRadius": BorderRadius.circular({
                          "radius": 13
                        }),
                        "child": new Container({
                          "padding": (this.__k11 || (this.__k11 = EdgeInsets.symmetric({
                            "horizontal": 10,
                            "vertical": 5
                          }))),
                          "decoration": new BoxDecoration({
                            "color": (this.__k12 || (this.__k12 = new Color({
                              "value": 0xFFFFD400
                            }))),
                            "borderRadius": BorderRadius.circular({
                              "radius": 13
                            })
                          }),
                          "child": new Text({
                            "style": (this.__k13 || (this.__k13 = new TextStyle({
                              "color": new Color({
                                "value": 0xFF3A2B00
                              }),
                              "fontSize": 11,
                              "fontWeight": FontWeight.w600
                            }))),
                            "data": button
                          })
                        })
                      })] : [new _AddButton({
                        "count": this.count,
                        "onTap": this.onAdd
                      })])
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

// 组件 _AddButton
export class _AddButton extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.count = (args && args.count !== undefined) ? args.count : 0;
    this.onTap = (args && args.onTap !== undefined) ? args.onTap : null;
  }
  build(context) {
    return new Stack({
      "clipBehavior": Clip.none,
      "children": [
        new InkWell({
          "onTap": this.onTap,
          "borderRadius": BorderRadius.circular({
            "radius": 13
          }),
          "child": new Container({
            "width": 26,
            "height": 26,
            "decoration": new BoxDecoration({
              "color": (this.__k0 || (this.__k0 = new Color({
                "value": 0xFFFFD400
              }))),
              "borderRadius": BorderRadius.circular({
                "radius": 13
              })
            }),
            "alignment": Alignment.center,
            "child": (this.__k1 || (this.__k1 = new Icon({
              "color": new Color({
                "value": 0xFF1A1A1A
              }),
              "icon": Icons.add,
              "size": 17
            })))
          })
        }),
        ...((this.count > 0) ? [new Positioned({
            "top": (-5),
            "right": (-5),
            "child": new Container({
              "padding": (this.__k2 || (this.__k2 = EdgeInsets.symmetric({
                "horizontal": 4,
                "vertical": 1
              }))),
              "decoration": new BoxDecoration({
                "color": (this.__k3 || (this.__k3 = new Color({
                  "value": 0xFFFF3B30
                }))),
                "borderRadius": BorderRadius.circular({
                  "radius": 8
                }),
                "border": Border.all({
                  "color": Colors.white,
                  "width": 0.8
                })
              }),
              "child": new Text({
                "style": (this.__k4 || (this.__k4 = new TextStyle({
                  "color": Colors.white,
                  "fontSize": 9
                }))),
                "data": "" + this.count
              })
            })
          })] : [])
      ]
    });
  }
}

