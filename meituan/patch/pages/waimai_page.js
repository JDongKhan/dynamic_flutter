// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/pages/waimai_page.dart 自动生成
// 重新生成：dart run build_runner build

import { WaimaiVm } from '../viewmodels/waimai_vm.js';
import { MpColors } from '../widgets/mp_ui.js';
import { AppNavigator } from '../base/app_navigator.js';
import { MpSubNav } from '../widgets/mp_ui.js';
import { MpThumb } from '../widgets/mp_ui.js';
import { MpSection } from '../widgets/mp_ui.js';
import { MpTag } from '../widgets/mp_ui.js';
import { Align, Alignment, Axis, Border, BorderRadius, BorderSide, BoxConstraints, BoxDecoration, BoxFit, BoxShape, Center, Clip, ClipRRect, Color, Colors, Column, ConstrainedBox, Container, CrossAxisAlignment, DecoratedBox, Divider, EdgeInsets, Expanded, FontWeight, GestureDetector, Icon, IconButton, Icons, Image, InkWell, LinearGradient, ListView, MainAxisAlignment, MainAxisSize, Material, Padding, PageView, Positioned, Radius, Row, SafeArea, Scaffold, SingleChildScrollView, SizedBox, Spacer, Stack, StatefulWidget, StatelessWidget, Text, TextDecoration, TextOverflow, TextSpan, TextStyle, Wrap, double } from '../flutter.js';
import { ChangeNotifierProvider } from '../packages/provider.js';

// 模型 _WaimaiCats
export class _WaimaiCats {
  constructor() {
  }
  // 命名构造 _WaimaiCats._
  static _(args) {
    const __o = new _WaimaiCats(args);
    return __o;
  }
}
_WaimaiCats.gradients = [[0xFFFFE9C9, 0xFFFFD08A], [0xFFFFE4EF, 0xFFFFC0D8], [0xFFE6F2FF, 0xFFBBD8FF], [0xFFE6F8E7, 0xFFB7E8BA], [0xFFFFF4D6, 0xFFFFDD8A], [0xFFEEE7FF, 0xFFCFC3FF], [0xFFFFEFE3, 0xFFFFC9A8], [0xFFFFE7E5, 0xFFFFBDB8], [0xFFFFECF4, 0xFFFFC2DA], [0xFFFFE8F3, 0xFFFFC0DC], [0xFFFFF0DC, 0xFFFFD79A], [0xFFE9F6FF, 0xFFBEE0FF], [0xFFFFF2E0, 0xFFFFD3A6], [0xFFFFF6D9, 0xFFFFE08F], [0xFFEFF7E6, 0xFFC9E9AE], [0xFFF0ECFF, 0xFFD2C8FF], [0xFFFFF0EA, 0xFFFFCBBC], [0xFFE8F7F4, 0xFFB9E6DD], [0xFFF3F0FF, 0xFFD8D0FF], [0xFFFFF1F0, 0xFFFFC7C2]];

// 组件 WaimaiPage
export class WaimaiPage extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return new ChangeNotifierProvider({
      "create": (_) => { return (() => { const _t = new WaimaiVm(); _t.load(); return _t; })(); },
      "child": (this.__k0 || (this.__k0 = new _WaimaiView({}))),
      "typeArguments": {"T": "WaimaiVm"}
    });
  }
}

// 组件 _WaimaiView
export class _WaimaiView extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    const vm = context.watch({ typeArguments: {"T": "WaimaiVm"} });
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
    return new Stack({
      "children": [
        ...((vm.step === WaimaiVm.stepHome) ? [this._home(vm)] : []),
        ...((vm.step === WaimaiVm.stepShop) ? [this._shop(vm)] : []),
        ...((vm.step === WaimaiVm.stepOrder) ? [this._order(vm)] : []),
        ...((vm.step === WaimaiVm.stepPay) ? [this._pay(vm)] : []),
        ...((vm.step === WaimaiVm.stepDone) ? [this._done(vm)] : []),
        ...(vm.sheetOpen ? [Positioned.fill({
            "child": new GestureDetector({
              "onTap": () => { return vm.closeSheet(); },
              "child": new Container({
                "color": (this.__k2 || (this.__k2 = new Color({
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
  _home(vm) {
    return new Scaffold({
      "backgroundColor": MpColors.bg,
      "body": new Column({
        "children": [
          new _WaimaiHeader({
            "addressName": vm.addressName,
            "onTapAddress": () => { return vm.openAddressSheet(); }
          }),
          new Expanded({
            "child": new ListView({
              "padding": (this.__k3 || (this.__k3 = EdgeInsets.only({
                "bottom": 10
              }))),
              "children": this._floors(vm)
            })
          }),
          new MpSubNav({
            "items": vm.subNav,
            "active": 0
          })
        ]
      })
    });
  }
  _floors(vm) {
    const out = [];
    const floors = vm.floors;
    for (let i = 0; (i < floors.length); (i++)) {
      const floor = floors[i];
      const data = vm.floorData[i];
      const type = "" + floor["type"];
      if ((type === "cats")) {
        const catItems = data["items"];
        const pageSize = data["pageSize"];
        out.add(new _CatPager({
          "items": catItems,
          "pageSize": pageSize
        }));
      } else {
        if ((type === "promos")) {
          const cards = data["cards"];
          out.add(new _DualCards({
            "items": cards
          }));
        } else {
          if ((type === "banner")) {
            out.add(new _PromoBanner({
              "data": data
            }));
          } else {
            if ((type === "sectionTitle")) {
              out.add(new _SectionTitle({
                "title": "" + floor["title"],
                "subtitle": "" + floor["subtitle"],
                "badge": "" + floor["badge"]
              }));
            } else {
              if ((type === "merchants")) {
                const items = data["items"];
                for (let j = 0; (j < items.length); (j++)) {
                  const merchant = items[j];
                  out.add(new _MerchantCard({
                    "data": merchant,
                    "onTap": () => { return vm.openStore(merchant); }
                  }));
                }
              }
            }
          }
        }
      }
    }
    return out;
  }
  _shop(vm) {
    return new Scaffold({
      "backgroundColor": MpColors.bg,
      "body": new Column({
        "children": [
          new Container({
            "color": (this.__k4 || (this.__k4 = new Color({
              "value": 0xFFFFFFFF
            }))),
            "child": new SafeArea({
              "bottom": false,
              "child": new Column({
                "children": [
                  this._shopHero(vm),
                  this._shopInfo(vm),
                  this._shopMode(vm),
                  this._shopCoupons(vm),
                  this._shopTabs()
                ]
              })
            })
          }),
          new Expanded({
            "child": new Row({
              "children": [
                new SizedBox({
                  "width": 84,
                  "child": new Container({
                    "color": (this.__k5 || (this.__k5 = new Color({
                      "value": 0xFFF6F6F6
                    }))),
                    "child": new ListView({
                      "children": this._catCells(vm)
                    })
                  })
                }),
                new Expanded({
                  "child": new Container({
                    "color": (this.__k4 || (this.__k4 = new Color({
                      "value": 0xFFFFFFFF
                    }))),
                    "child": new ListView({
                      "padding": (this.__k6 || (this.__k6 = EdgeInsets.only({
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
  _shopHero(vm) {
    return new SizedBox({
      "height": 96,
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
              "color": (this.__k7 || (this.__k7 = new Color({
                "value": 0x99000000
              })))
            })
          }),
          new Positioned({
            "top": 0,
            "left": 0,
            "right": 0,
            "height": 48,
            "child": new Row({
              "children": [
                new IconButton({
                  "onPressed": () => { return vm.goBack(); },
                  "icon": (this.__k8 || (this.__k8 = new Icon({
                    "color": Colors.white,
                    "icon": Icons.arrow_back_ios_new_rounded,
                    "size": 18
                  })))
                }),
                (this.__k9 || (this.__k9 = new Spacer({}))),
                new IconButton({
                  "onPressed": () => {},
                  "icon": (this.__k10 || (this.__k10 = new Icon({
                    "color": Colors.white,
                    "icon": Icons.search,
                    "size": 21
                  })))
                }),
                new IconButton({
                  "onPressed": () => {},
                  "icon": (this.__k11 || (this.__k11 = new Icon({
                    "color": Colors.white,
                    "icon": Icons.star_border_rounded,
                    "size": 21
                  })))
                }),
                this._heroPill("预订"),
                this._heroPill("拼单"),
                new IconButton({
                  "onPressed": () => {},
                  "icon": (this.__k12 || (this.__k12 = new Icon({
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
      "margin": (this.__k13 || (this.__k13 = EdgeInsets.only({
        "right": 6
      }))),
      "padding": (this.__k14 || (this.__k14 = EdgeInsets.symmetric({
        "horizontal": 10,
        "vertical": 5
      }))),
      "decoration": new BoxDecoration({
        "color": (this.__k15 || (this.__k15 = new Color({
          "value": 0x33FFFFFF
        }))),
        "borderRadius": BorderRadius.circular({
          "radius": 14
        }),
        "border": Border.all({
          "color": (this.__k16 || (this.__k16 = new Color({
            "value": 0x4DFFFFFF
          }))),
          "width": 0.8
        })
      }),
      "child": new Text({
        "style": (this.__k17 || (this.__k17 = new TextStyle({
          "color": Colors.white,
          "fontSize": 11
        }))),
        "data": text
      })
    });
  }
  _shopInfo(vm) {
    return new Padding({
      "padding": (this.__k18 || (this.__k18 = EdgeInsets.fromLTRB({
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
          (this.__k19 || (this.__k19 = new SizedBox({
            "width": 10
          }))),
          new Expanded({
            "child": new Column({
              "crossAxisAlignment": CrossAxisAlignment.start,
              "children": [
                new Text({
                  "maxLines": 2,
                  "overflow": TextOverflow.ellipsis,
                  "style": (this.__k20 || (this.__k20 = new TextStyle({
                    "fontSize": 18,
                    "fontWeight": FontWeight.w700
                  }))),
                  "data": vm.storeName
                }),
                (this.__k21 || (this.__k21 = new SizedBox({
                  "height": 6
                }))),
                new Row({
                  "children": [
                    new Text({
                      "style": (this.__k22 || (this.__k22 = new TextStyle({
                        "color": new Color({
                          "value": 0xFFFF6B00
                        }),
                        "fontSize": 11,
                        "fontWeight": FontWeight.w700
                      }))),
                      "data": vm.storeRating + "分"
                    }),
                    (this.__k19 || (this.__k19 = new SizedBox({
                      "width": 10
                    }))),
                    new Text({
                      "style": (this.__k23 || (this.__k23 = new TextStyle({
                        "color": new Color({
                          "value": 0xFF888888
                        }),
                        "fontSize": 10.5
                      }))),
                      "data": vm.storeSales
                    }),
                    (this.__k19 || (this.__k19 = new SizedBox({
                      "width": 10
                    }))),
                    new Text({
                      "style": (this.__k23 || (this.__k23 = new TextStyle({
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
          (this.__k24 || (this.__k24 = new SizedBox({
            "width": 8
          }))),
          (this.__k25 || (this.__k25 = new Padding({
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
      "margin": (this.__k26 || (this.__k26 = EdgeInsets.symmetric({
        "horizontal": 12
      }))),
      "height": 36,
      "decoration": new BoxDecoration({
        "color": (this.__k27 || (this.__k27 = new Color({
          "value": 0xFFFFF6CC
        }))),
        "borderRadius": BorderRadius.circular({
          "radius": 18
        }),
        "border": Border.all({
          "color": (this.__k28 || (this.__k28 = new Color({
            "value": 0xFFFFDF6B
          }))),
          "width": 0.8
        })
      }),
      "child": new Row({
        "children": [
          new Expanded({
            "child": new InkWell({
              "onTap": () => { return vm.setDeliveryMode(0); },
              "borderRadius": BorderRadius.circular({
                "radius": 18
              }),
              "child": new Container({
                "height": 36,
                "alignment": Alignment.center,
                "decoration": new BoxDecoration({
                  "color": (vm.deliveryMode === 0) ? (this.__k29 || (this.__k29 = new Color({
                    "value": 0xFFFFE14D
                  }))) : (this.__k30 || (this.__k30 = new Color({
                    "value": 0x00FFFFFF
                  }))),
                  "borderRadius": BorderRadius.circular({
                    "radius": 18
                  })
                }),
                "child": (this.__k31 || (this.__k31 = new Text({
                  "data": "外送",
                  "style": new TextStyle({
                    "fontSize": 13,
                    "fontWeight": FontWeight.w700,
                    "color": new Color({
                      "value": 0xFF5A4300
                    })
                  })
                })))
              })
            })
          }),
          new Expanded({
            "child": new InkWell({
              "onTap": () => { return vm.setDeliveryMode(1); },
              "borderRadius": BorderRadius.circular({
                "radius": 18
              }),
              "child": new Container({
                "height": 36,
                "alignment": Alignment.center,
                "decoration": new BoxDecoration({
                  "color": (vm.deliveryMode === 1) ? (this.__k29 || (this.__k29 = new Color({
                    "value": 0xFFFFE14D
                  }))) : (this.__k30 || (this.__k30 = new Color({
                    "value": 0x00FFFFFF
                  }))),
                  "borderRadius": BorderRadius.circular({
                    "radius": 18
                  })
                }),
                "child": new Text({
                  "style": (this.__k32 || (this.__k32 = new TextStyle({
                    "color": new Color({
                      "value": 0xFF5A4300
                    }),
                    "fontSize": 13,
                    "fontWeight": FontWeight.w700
                  }))),
                  "data": "自取 " + vm.storeDistance
                })
              })
            })
          })
        ]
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
          "margin": (this.__k13 || (this.__k13 = EdgeInsets.only({
            "right": 6
          }))),
          "padding": (this.__k33 || (this.__k33 = EdgeInsets.symmetric({
            "horizontal": 7,
            "vertical": 3
          }))),
          "decoration": new BoxDecoration({
            "borderRadius": BorderRadius.circular({
              "radius": 4
            }),
            "border": Border.all({
              "color": (this.__k34 || (this.__k34 = new Color({
                "value": 0xFFFFC7C2
              }))),
              "width": 0.6
            })
          }),
          "child": new Text({
            "style": (this.__k35 || (this.__k35 = new TextStyle({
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
    promoChips.add((this.__k36 || (this.__k36 = new Padding({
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
      "padding": (this.__k37 || (this.__k37 = EdgeInsets.fromLTRB({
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
          (this.__k38 || (this.__k38 = new SizedBox({
            "height": 8
          }))),
          new SingleChildScrollView({
            "scrollDirection": Axis.horizontal,
            "child": new Row({
              "children": promoChips
            })
          }),
          (this.__k38 || (this.__k38 = new SizedBox({
            "height": 8
          }))),
          new Row({
            "children": [
              new Expanded({
                "child": new Text({
                  "maxLines": 1,
                  "overflow": TextOverflow.ellipsis,
                  "style": (this.__k39 || (this.__k39 = new TextStyle({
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
      "margin": (this.__k40 || (this.__k40 = EdgeInsets.only({
        "right": 8
      }))),
      "padding": (this.__k41 || (this.__k41 = EdgeInsets.symmetric({
        "horizontal": 6,
        "vertical": 3
      }))),
      "decoration": new BoxDecoration({
        "color": (this.__k42 || (this.__k42 = new Color({
          "value": 0xFFFFF4F1
        }))),
        "borderRadius": BorderRadius.circular({
          "radius": 4
        }),
        "border": Border.all({
          "color": (this.__k43 || (this.__k43 = new Color({
            "value": 0xFFFFD1C6
          }))),
          "width": 0.6
        })
      }),
      "child": new Row({
        "children": [
          new Text({
            "style": (this.__k35 || (this.__k35 = new TextStyle({
              "color": new Color({
                "value": 0xFFE2371E
              }),
              "fontSize": 10
            }))),
            "data": title
          }),
          (this.__k44 || (this.__k44 = new SizedBox({
            "width": 3
          }))),
          new Text({
            "style": (this.__k45 || (this.__k45 = new TextStyle({
              "color": new Color({
                "value": 0xFFE2371E
              }),
              "fontSize": 12,
              "fontWeight": FontWeight.w700
            }))),
            "data": amount
          }),
          ...((cond !== "") ? [new Padding({
              "padding": (this.__k46 || (this.__k46 = EdgeInsets.only({
                "left": 3
              }))),
              "child": new Text({
                "style": (this.__k47 || (this.__k47 = new TextStyle({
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
      "padding": (this.__k48 || (this.__k48 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 12,
        "right": 12,
        "top": 2
      }))),
      "child": new Row({
        "children": [
          new Column({
            "children": [
              (this.__k49 || (this.__k49 = new Text({
                "data": "点菜",
                "style": new TextStyle({
                  "fontSize": 15,
                  "fontWeight": FontWeight.w700
                })
              }))),
              new Container({
                "width": 20,
                "height": 2.5,
                "margin": (this.__k50 || (this.__k50 = EdgeInsets.only({
                  "top": 4
                }))),
                "color": (this.__k51 || (this.__k51 = new Color({
                  "value": 0xFFFFC400
                })))
              })
            ]
          }),
          (this.__k52 || (this.__k52 = new SizedBox({
            "width": 22
          }))),
          (this.__k53 || (this.__k53 = new Padding({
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
          (this.__k52 || (this.__k52 = new SizedBox({
            "width": 22
          }))),
          (this.__k54 || (this.__k54 = new Padding({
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
          (this.__k52 || (this.__k52 = new SizedBox({
            "width": 22
          }))),
          (this.__k55 || (this.__k55 = new Padding({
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
        "color": on ? (this.__k4 || (this.__k4 = new Color({
          "value": 0xFFFFFFFF
        }))) : (this.__k30 || (this.__k30 = new Color({
          "value": 0x00FFFFFF
        }))),
        "child": new Row({
          "children": [
            new Container({
              "width": 3,
              "height": 16,
              "color": on ? (this.__k51 || (this.__k51 = new Color({
                "value": 0xFFFFC400
              }))) : (this.__k30 || (this.__k30 = new Color({
                "value": 0x00FFFFFF
              })))
            }),
            (this.__k24 || (this.__k24 = new SizedBox({
              "width": 8
            }))),
            new Expanded({
              "child": new Text({
                "maxLines": 1,
                "overflow": TextOverflow.ellipsis,
                "style": new TextStyle({
                  "fontSize": 12.5,
                  "fontWeight": on ? FontWeight.w700 : FontWeight.w400,
                  "color": on ? (this.__k56 || (this.__k56 = new Color({
                    "value": 0xFF111111
                  }))) : (this.__k57 || (this.__k57 = new Color({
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
      "color": (this.__k4 || (this.__k4 = new Color({
        "value": 0xFFFFFFFF
      }))),
      "child": new Column({
        "mainAxisSize": MainAxisSize.min,
        "children": [
          new Padding({
            "padding": (this.__k58 || (this.__k58 = EdgeInsets.fromLTRB({
              "bottom": 3,
              "left": 12,
              "right": 12,
              "top": 9
            }))),
            "child": new Row({
              "children": [
                (this.__k59 || (this.__k59 = new Text({
                  "data": "已选商品",
                  "style": new TextStyle({
                    "fontSize": 12,
                    "color": new Color({
                      "value": 0xFF666666
                    })
                  })
                }))),
                (this.__k9 || (this.__k9 = new Spacer({}))),
                new InkWell({
                  "onTap": () => { return vm.clearCart(); },
                  "child": (this.__k60 || (this.__k60 = new Row({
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
            "constraints": (this.__k61 || (this.__k61 = new BoxConstraints({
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
      "padding": (this.__k62 || (this.__k62 = EdgeInsets.fromLTRB({
        "bottom": 7,
        "left": 12,
        "right": 12,
        "top": 7
      }))),
      "decoration": (this.__k63 || (this.__k63 = new BoxDecoration({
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
          (this.__k24 || (this.__k24 = new SizedBox({
            "width": 8
          }))),
          new Expanded({
            "child": new Column({
              "crossAxisAlignment": CrossAxisAlignment.start,
              "children": [
                new Text({
                  "maxLines": 1,
                  "overflow": TextOverflow.ellipsis,
                  "style": (this.__k64 || (this.__k64 = new TextStyle({
                    "fontSize": 12.5,
                    "fontWeight": FontWeight.w500
                  }))),
                  "data": "" + line.name
                }),
                ...(("" + line.spec !== "") ? [new Padding({
                    "padding": (this.__k65 || (this.__k65 = EdgeInsets.only({
                      "top": 2
                    }))),
                    "child": new Text({
                      "style": (this.__k39 || (this.__k39 = new TextStyle({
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
          (this.__k24 || (this.__k24 = new SizedBox({
            "width": 8
          }))),
          new Text({
            "style": (this.__k66 || (this.__k66 = new TextStyle({
              "color": new Color({
                "value": 0xFFFF3B2F
              }),
              "fontSize": 12.5,
              "fontWeight": FontWeight.w700
            }))),
            "data": "¥" + line.price
          }),
          (this.__k19 || (this.__k19 = new SizedBox({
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
      "padding": (this.__k67 || (this.__k67 = EdgeInsets.fromLTRB({
        "bottom": 8,
        "left": 12,
        "right": 12,
        "top": 8
      }))),
      "decoration": (this.__k68 || (this.__k68 = new BoxDecoration({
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
                      "color": (count > 0) ? (this.__k69 || (this.__k69 = new Color({
                        "value": 0xFF2B2B2B
                      }))) : (this.__k70 || (this.__k70 = new Color({
                        "value": 0xFFEDEDED
                      }))),
                      "shape": BoxShape.circle
                    }),
                    "alignment": Alignment.center,
                    "child": new Icon({
                      "size": 23,
                      "color": (count > 0) ? (this.__k71 || (this.__k71 = new Color({
                        "value": 0xFFFFD400
                      }))) : (this.__k72 || (this.__k72 = new Color({
                        "value": 0xFF999999
                      }))),
                      "icon": Icons.shopping_cart_outlined
                    })
                  }),
                  ...((count > 0) ? [new Positioned({
                      "top": (-3),
                      "right": (-3),
                      "child": new Container({
                        "padding": (this.__k73 || (this.__k73 = EdgeInsets.symmetric({
                          "horizontal": 5,
                          "vertical": 1
                        }))),
                        "decoration": new BoxDecoration({
                          "color": (this.__k74 || (this.__k74 = new Color({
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
                          "style": (this.__k75 || (this.__k75 = new TextStyle({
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
            (this.__k19 || (this.__k19 = new SizedBox({
              "width": 10
            }))),
            new Expanded({
              "child": new Column({
                "crossAxisAlignment": CrossAxisAlignment.start,
                "children": [
                  new Text({
                    "style": (this.__k76 || (this.__k76 = new TextStyle({
                      "fontSize": 20,
                      "fontWeight": FontWeight.w800
                    }))),
                    "data": "¥" + vm.cartTotalText
                  }),
                  ...((!vm.canOrder) ? [new Text({
                      "style": (this.__k77 || (this.__k77 = new TextStyle({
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
                "padding": (this.__k78 || (this.__k78 = EdgeInsets.symmetric({
                  "horizontal": 24,
                  "vertical": 11
                }))),
                "decoration": new BoxDecoration({
                  "color": vm.canOrder ? (this.__k71 || (this.__k71 = new Color({
                    "value": 0xFFFFD400
                  }))) : (this.__k79 || (this.__k79 = new Color({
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
                    "color": vm.canOrder ? (this.__k80 || (this.__k80 = new Color({
                      "value": 0xFF3A2B00
                    }))) : (this.__k81 || (this.__k81 = new Color({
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
      "decoration": (this.__k82 || (this.__k82 = new BoxDecoration({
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
            "padding": (this.__k83 || (this.__k83 = EdgeInsets.fromLTRB({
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
                    "style": (this.__k84 || (this.__k84 = new TextStyle({
                      "fontSize": 17,
                      "fontWeight": FontWeight.w700
                    }))),
                    "data": vm.sheetTitle
                  })
                }),
                new InkWell({
                  "onTap": () => { return vm.closeSheet(); },
                  "child": (this.__k85 || (this.__k85 = new Padding({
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
              "padding": (this.__k86 || (this.__k86 = EdgeInsets.fromLTRB({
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
      out.add((this.__k87 || (this.__k87 = new Padding({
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
      out.add((this.__k88 || (this.__k88 = new Padding({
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
            "margin": (this.__k40 || (this.__k40 = EdgeInsets.only({
              "right": 8
            }))),
            "padding": (this.__k89 || (this.__k89 = EdgeInsets.symmetric({
              "horizontal": 12,
              "vertical": 8
            }))),
            "decoration": new BoxDecoration({
              "color": on ? (this.__k90 || (this.__k90 = new Color({
                "value": 0xFFFFF7D6
              }))) : (this.__k5 || (this.__k5 = new Color({
                "value": 0xFFF6F6F6
              }))),
              "borderRadius": BorderRadius.circular({
                "radius": 8
              }),
              "border": Border.all({
                "color": on ? (this.__k51 || (this.__k51 = new Color({
                  "value": 0xFFFFC400
                }))) : (this.__k70 || (this.__k70 = new Color({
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
                    "color": (this.__k91 || (this.__k91 = new Color({
                      "value": 0xFF222222
                    })))
                  }),
                  "data": "" + specs[i]["name"]
                }),
                (this.__k92 || (this.__k92 = new SizedBox({
                  "width": 6
                }))),
                new Text({
                  "style": (this.__k93 || (this.__k93 = new TextStyle({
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
      "padding": (this.__k94 || (this.__k94 = EdgeInsets.only({
        "bottom": 4,
        "top": 18
      }))),
      "child": new Row({
        "children": [
          (this.__k95 || (this.__k95 = new Text({
            "data": "数量",
            "style": new TextStyle({
              "fontSize": 13,
              "color": new Color({
                "value": 0xFF666666
              })
            })
          }))),
          (this.__k9 || (this.__k9 = new Spacer({}))),
          new _Step({
            "count": "" + vm.sheetCount,
            "onMinus": () => { return vm.changeSheetCount((-1)); },
            "onPlus": () => { return vm.changeSheetCount(1); }
          })
        ]
      })
    }));
    if ((__nn(combo) != null)) {
      out.add((this.__k96 || (this.__k96 = new Padding({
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
    out.add((this.__k97 || (this.__k97 = new SizedBox({
      "height": 16
    }))));
    return out;
  }
  _comboRow(item) {
    return new Padding({
      "padding": (this.__k98 || (this.__k98 = EdgeInsets.only({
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
          (this.__k19 || (this.__k19 = new SizedBox({
            "width": 10
          }))),
          new Expanded({
            "child": new Column({
              "crossAxisAlignment": CrossAxisAlignment.start,
              "children": [
                new Text({
                  "style": (this.__k99 || (this.__k99 = new TextStyle({
                    "fontSize": 14,
                    "fontWeight": FontWeight.w500
                  }))),
                  "data": "" + item["name"]
                }),
                (this.__k100 || (this.__k100 = new SizedBox({
                  "height": 3
                }))),
                new Text({
                  "style": (this.__k101 || (this.__k101 = new TextStyle({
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
          (this.__k102 || (this.__k102 = new Padding({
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
      "padding": (this.__k103 || (this.__k103 = EdgeInsets.fromLTRB({
        "bottom": 10,
        "left": 16,
        "right": 16,
        "top": 10
      }))),
      "decoration": (this.__k104 || (this.__k104 = new BoxDecoration({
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
                  "style": (this.__k106 || (this.__k106 = new TextStyle({
                    "color": new Color({
                      "value": 0xFF1A1A1A
                    }),
                    "fontSize": 20,
                    "fontWeight": FontWeight.w800
                  }))),
                  "textSpan": new TextSpan({
                    "children": [
                      (this.__k105 || (this.__k105 = new TextSpan({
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
                  "style": (this.__k39 || (this.__k39 = new TextStyle({
                    "color": new Color({
                      "value": 0xFF999999
                    }),
                    "fontSize": 10
                  }))),
                  "data": "已选" + vm.sheetCount + "份"
                })
              ]
            }),
            (this.__k9 || (this.__k9 = new Spacer({}))),
            new InkWell({
              "onTap": () => { return vm.confirmSheet(); },
              "borderRadius": BorderRadius.circular({
                "radius": 24
              }),
              "child": new Container({
                "padding": (this.__k107 || (this.__k107 = EdgeInsets.symmetric({
                  "horizontal": 34,
                  "vertical": 12
                }))),
                "decoration": new BoxDecoration({
                  "color": (this.__k71 || (this.__k71 = new Color({
                    "value": 0xFFFFD400
                  }))),
                  "borderRadius": BorderRadius.circular({
                    "radius": 24
                  })
                }),
                "child": (this.__k108 || (this.__k108 = new Text({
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
  _order(vm) {
    return new Scaffold({
      "backgroundColor": MpColors.bg,
      "body": new Column({
        "children": [
          this._subHeader("确认订单", vm),
          new Expanded({
            "child": new ListView({
              "padding": (this.__k3 || (this.__k3 = EdgeInsets.only({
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
  _subHeader(title, vm) {
    return new Container({
      "color": (this.__k4 || (this.__k4 = new Color({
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
                  "onPressed": () => { return vm.goBack(); },
                  "icon": (this.__k109 || (this.__k109 = new Icon({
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
                  "style": (this.__k110 || (this.__k110 = new TextStyle({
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
      "color": (this.__k4 || (this.__k4 = new Color({
        "value": 0xFFFFFFFF
      }))),
      "padding": (this.__k50 || (this.__k50 = EdgeInsets.only({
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
        "padding": (this.__k111 || (this.__k111 = EdgeInsets.symmetric({
          "vertical": 10
        }))),
        "child": new Column({
          "children": [
            new Text({
              "style": new TextStyle({
                "fontSize": 14.5,
                "fontWeight": active ? FontWeight.w700 : FontWeight.w400,
                "color": active ? (this.__k56 || (this.__k56 = new Color({
                  "value": 0xFF111111
                }))) : (this.__k57 || (this.__k57 = new Color({
                  "value": 0xFF777777
                })))
              }),
              "data": text
            }),
            (this.__k112 || (this.__k112 = new SizedBox({
              "height": 5
            }))),
            new Container({
              "width": 24,
              "height": 2.5,
              "color": active ? (this.__k51 || (this.__k51 = new Color({
                "value": 0xFFFFC400
              }))) : (this.__k30 || (this.__k30 = new Color({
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
      "padding": (this.__k113 || (this.__k113 = EdgeInsets.fromLTRB({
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
              (this.__k114 || (this.__k114 = new Icon({
                "color": new Color({
                  "value": 0xFFFF6B00
                }),
                "icon": Icons.storefront,
                "size": 17
              }))),
              (this.__k92 || (this.__k92 = new SizedBox({
                "width": 6
              }))),
              new Expanded({
                "child": new Text({
                  "maxLines": 1,
                  "overflow": TextOverflow.ellipsis,
                  "style": (this.__k115 || (this.__k115 = new TextStyle({
                    "fontSize": 15,
                    "fontWeight": FontWeight.w700
                  }))),
                  "data": vm.storeName
                })
              }),
              new Text({
                "style": (this.__k116 || (this.__k116 = new TextStyle({
                  "color": new Color({
                    "value": 0xFF888888
                  }),
                  "fontSize": 11
                }))),
                "data": "距您 " + vm.storeDistance
              })
            ]
          }),
          (this.__k21 || (this.__k21 = new SizedBox({
            "height": 6
          }))),
          (this.__k117 || (this.__k117 = new Text({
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
          "margin": (this.__k13 || (this.__k13 = EdgeInsets.only({
            "right": 6
          }))),
          "padding": (this.__k118 || (this.__k118 = EdgeInsets.symmetric({
            "horizontal": 9,
            "vertical": 4
          }))),
          "decoration": new BoxDecoration({
            "color": on ? (this.__k5 || (this.__k5 = new Color({
              "value": 0xFFF6F6F6
            }))) : (this.__k30 || (this.__k30 = new Color({
              "value": 0x00FFFFFF
            }))),
            "borderRadius": BorderRadius.circular({
              "radius": 12
            }),
            "border": Border.all({
              "color": (this.__k70 || (this.__k70 = new Color({
                "value": 0xFFEDEDED
              }))),
              "width": 0.8
            })
          }),
          "child": new Text({
            "style": new TextStyle({
              "fontSize": 11,
              "fontWeight": on ? FontWeight.w600 : FontWeight.w400,
              "color": (this.__k119 || (this.__k119 = new Color({
                "value": 0xFF555555
              })))
            }),
            "data": vm.placeOptions[index]
          })
        })
      }));
    }
    return new MpSection({
      "padding": (this.__k120 || (this.__k120 = EdgeInsets.fromLTRB({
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
                (this.__k121 || (this.__k121 = new Padding({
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
                (this.__k122 || (this.__k122 = new SizedBox({
                  "width": 4
                }))),
                new Expanded({
                  "child": new Column({
                    "crossAxisAlignment": CrossAxisAlignment.start,
                    "children": [
                      new Text({
                        "maxLines": 1,
                        "overflow": TextOverflow.ellipsis,
                        "style": (this.__k123 || (this.__k123 = new TextStyle({
                          "fontSize": 16,
                          "fontWeight": FontWeight.w700
                        }))),
                        "data": vm.addressName
                      }),
                      (this.__k100 || (this.__k100 = new SizedBox({
                        "height": 3
                      }))),
                      new Text({
                        "style": (this.__k124 || (this.__k124 = new TextStyle({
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
                (this.__k125 || (this.__k125 = new Padding({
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
          (this.__k126 || (this.__k126 = new SizedBox({
            "height": 12
          }))),
          new Row({
            "children": [
              (this.__k127 || (this.__k127 = new Text({
                "data": "联系不上放指定地点",
                "style": new TextStyle({
                  "fontSize": 11.5,
                  "color": new Color({
                    "value": 0xFF666666
                  })
                })
              }))),
              (this.__k24 || (this.__k24 = new SizedBox({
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
          (this.__k21 || (this.__k21 = new SizedBox({
            "height": 6
          }))),
          new InkWell({
            "onTap": () => { return vm.chooseCondiment(); },
            "child": new Container({
              "padding": (this.__k128 || (this.__k128 = EdgeInsets.symmetric({
                "vertical": 8
              }))),
              "decoration": (this.__k63 || (this.__k63 = new BoxDecoration({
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
                  (this.__k129 || (this.__k129 = new Text({
                    "data": "餐具",
                    "style": new TextStyle({
                      "fontSize": 12,
                      "color": new Color({
                        "value": 0xFF333333
                      })
                    })
                  }))),
                  (this.__k9 || (this.__k9 = new Spacer({}))),
                  new Text({
                    "style": (this.__k130 || (this.__k130 = new TextStyle({
                      "color": new Color({
                        "value": 0xFFFF6B00
                      }),
                      "fontSize": 11.5
                    }))),
                    "data": vm.condiment
                  }),
                  (this.__k131 || (this.__k131 = new Icon({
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
      "padding": (this.__k132 || (this.__k132 = EdgeInsets.fromLTRB({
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
        "margin": (this.__k133 || (this.__k133 = EdgeInsets.symmetric({
          "vertical": 6
        }))),
        "padding": (this.__k134 || (this.__k134 = EdgeInsets.symmetric({
          "horizontal": 10,
          "vertical": 9
        }))),
        "decoration": new BoxDecoration({
          "color": on ? (this.__k135 || (this.__k135 = new Color({
            "value": 0xFFFFFDF2
          }))) : (this.__k136 || (this.__k136 = new Color({
            "value": 0xFFF7F7F7
          }))),
          "borderRadius": BorderRadius.circular({
            "radius": 9
          }),
          "border": Border.all({
            "color": on ? (this.__k137 || (this.__k137 = new Color({
              "value": 0xFFFFD66B
            }))) : (this.__k30 || (this.__k30 = new Color({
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
                "color": on ? (this.__k138 || (this.__k138 = new Color({
                  "value": 0xFFFF6B00
                }))) : (this.__k139 || (this.__k139 = new Color({
                  "value": 0xFF333333
                })))
              }),
              "data": title
            }),
            (this.__k19 || (this.__k19 = new SizedBox({
              "width": 10
            }))),
            new Expanded({
              "child": new Text({
                "style": new TextStyle({
                  "fontSize": 11.5,
                  "color": on ? (this.__k138 || (this.__k138 = new Color({
                    "value": 0xFFFF6B00
                  }))) : (this.__k140 || (this.__k140 = new Color({
                    "value": 0xFF666666
                  })))
                }),
                "data": sub
              })
            }),
            ...((note !== "") ? [new Container({
                "margin": (this.__k141 || (this.__k141 = EdgeInsets.only({
                  "left": 4
                }))),
                "padding": (this.__k142 || (this.__k142 = EdgeInsets.symmetric({
                  "horizontal": 6,
                  "vertical": 2
                }))),
                "decoration": new BoxDecoration({
                  "color": on ? (this.__k143 || (this.__k143 = new Color({
                    "value": 0xFFFF7A1A
                  }))) : (this.__k30 || (this.__k30 = new Color({
                    "value": 0x00FFFFFF
                  }))),
                  "borderRadius": BorderRadius.circular({
                    "radius": 4
                  })
                }),
                "child": new Text({
                  "style": new TextStyle({
                    "fontSize": 9.5,
                    "color": on ? (this.__k4 || (this.__k4 = new Color({
                      "value": 0xFFFFFFFF
                    }))) : (this.__k138 || (this.__k138 = new Color({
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
      "padding": (this.__k18 || (this.__k18 = EdgeInsets.fromLTRB({
        "bottom": 10,
        "left": 12,
        "right": 12,
        "top": 10
      }))),
      "child": new Row({
        "children": [
          (this.__k144 || (this.__k144 = new Text({
            "data": "准时宝",
            "style": new TextStyle({
              "fontSize": 12.5,
              "fontWeight": FontWeight.w500
            })
          }))),
          (this.__k92 || (this.__k92 = new SizedBox({
            "width": 6
          }))),
          (this.__k145 || (this.__k145 = new Expanded({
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
          (this.__k146 || (this.__k146 = new Text({
            "data": "¥0.73",
            "style": new TextStyle({
              "fontSize": 12.5,
              "color": new Color({
                "value": 0xFF333333
              })
            })
          }))),
          (this.__k24 || (this.__k24 = new SizedBox({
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
    return (this.__k147 || (this.__k147 = new Padding({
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
        "padding": (this.__k148 || (this.__k148 = EdgeInsets.only({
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
            (this.__k149 || (this.__k149 = new SizedBox({
              "width": 9
            }))),
            new Expanded({
              "child": new Column({
                "crossAxisAlignment": CrossAxisAlignment.start,
                "children": [
                  new Text({
                    "maxLines": 1,
                    "overflow": TextOverflow.ellipsis,
                    "style": (this.__k150 || (this.__k150 = new TextStyle({
                      "fontSize": 13.5,
                      "fontWeight": FontWeight.w500
                    }))),
                    "data": "" + line.name
                  }),
                  ...(("" + line.spec !== "") ? [new Padding({
                      "padding": (this.__k65 || (this.__k65 = EdgeInsets.only({
                        "top": 2
                      }))),
                      "child": new Text({
                        "style": (this.__k77 || (this.__k77 = new TextStyle({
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
            (this.__k24 || (this.__k24 = new SizedBox({
              "width": 8
            }))),
            new Column({
              "crossAxisAlignment": CrossAxisAlignment.end,
              "children": [
                new Text({
                  "style": (this.__k151 || (this.__k151 = new TextStyle({
                    "fontSize": 12.5,
                    "fontWeight": FontWeight.w700
                  }))),
                  "data": "¥" + line.price
                }),
                (this.__k152 || (this.__k152 = new SizedBox({
                  "height": 2
                }))),
                new Text({
                  "style": (this.__k77 || (this.__k77 = new TextStyle({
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
                  "style": (this.__k153 || (this.__k153 = new TextStyle({
                    "fontSize": 13.5,
                    "fontWeight": FontWeight.w700
                  }))),
                  "data": vm.storeName
                })
              }),
              (this.__k154 || (this.__k154 = new MpTag({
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
          ...(rows.isEmpty ? [(this.__k155 || (this.__k155 = new Padding({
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
      "padding": (this.__k156 || (this.__k156 = EdgeInsets.fromLTRB({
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
          (this.__k157 || (this.__k157 = new Divider({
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
      "padding": (this.__k158 || (this.__k158 = EdgeInsets.symmetric({
        "vertical": 5
      }))),
      "child": new Row({
        "children": [
          new Text({
            "style": (this.__k159 || (this.__k159 = new TextStyle({
              "color": new Color({
                "value": 0xFF333333
              }),
              "fontSize": 12.5
            }))),
            "data": label
          }),
          (this.__k9 || (this.__k9 = new Spacer({}))),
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
      "padding": (this.__k158 || (this.__k158 = EdgeInsets.symmetric({
        "vertical": 5
      }))),
      "child": new Row({
        "children": [
          (this.__k160 || (this.__k160 = new Text({
            "data": "用户配送费",
            "style": new TextStyle({
              "fontSize": 12.5,
              "color": new Color({
                "value": 0xFF333333
              })
            })
          }))),
          (this.__k9 || (this.__k9 = new Spacer({}))),
          ...(vm.freeDelivery ? [new Padding({
              "padding": (this.__k13 || (this.__k13 = EdgeInsets.only({
                "right": 6
              }))),
              "child": new Text({
                "style": (this.__k161 || (this.__k161 = new TextStyle({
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
              "color": vm.freeDelivery ? (this.__k162 || (this.__k162 = new Color({
                "value": 0xFFFF3B2F
              }))) : (this.__k139 || (this.__k139 = new Color({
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
      "color": (this.__k4 || (this.__k4 = new Color({
        "value": 0xFFFFFFFF
      }))),
      "padding": (this.__k163 || (this.__k163 = EdgeInsets.fromLTRB({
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
                  "style": (this.__k165 || (this.__k165 = new TextStyle({
                    "color": new Color({
                      "value": 0xFFFF3B2F
                    }),
                    "fontSize": 20,
                    "fontWeight": FontWeight.w800
                  }))),
                  "textSpan": new TextSpan({
                    "children": [
                      (this.__k164 || (this.__k164 = new TextSpan({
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
                  "style": (this.__k23 || (this.__k23 = new TextStyle({
                    "color": new Color({
                      "value": 0xFF888888
                    }),
                    "fontSize": 10.5
                  }))),
                  "data": "共减 ¥" + vm.savedText
                })
              ]
            }),
            (this.__k9 || (this.__k9 = new Spacer({}))),
            new InkWell({
              "onTap": () => { return vm.goPay(); },
              "borderRadius": BorderRadius.circular({
                "radius": 24
              }),
              "child": new Container({
                "padding": (this.__k166 || (this.__k166 = EdgeInsets.symmetric({
                  "horizontal": 36,
                  "vertical": 12
                }))),
                "decoration": new BoxDecoration({
                  "color": (this.__k71 || (this.__k71 = new Color({
                    "value": 0xFFFFD400
                  }))),
                  "borderRadius": BorderRadius.circular({
                    "radius": 24
                  })
                }),
                "child": (this.__k167 || (this.__k167 = new Text({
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
  _pay(vm) {
    return new Scaffold({
      "backgroundColor": MpColors.bg,
      "body": new Column({
        "children": [
          this._subHeader("收银台", vm),
          new Expanded({
            "child": new ListView({
              "padding": (this.__k3 || (this.__k3 = EdgeInsets.only({
                "bottom": 10
              }))),
              "children": [
                this._modeTabs(vm),
                this._payGroups(vm),
                this._invoiceCard(),
                this._rightsCard(vm),
                this._payHint(vm)
              ]
            })
          }),
          this._payBar(vm)
        ]
      })
    });
  }
  _payGroups(vm) {
    const groups = vm.payGroups;
    const cards = [];
    if ((__nn(groups) != null)) {
      for (let g = 0; (g < groups.length); (g++)) {
        cards.add(this._payGroupCard(vm, groups[g]));
      }
    }
    return new Column({
      "children": cards
    });
  }
  _payGroupCard(vm, group) {
    const rows = group["rows"];
    const title = "" + group["title"];
    const more = group["more"];
    const out = [];
    if ((title !== "")) {
      out.add(new Padding({
        "padding": (this.__k168 || (this.__k168 = EdgeInsets.only({
          "bottom": 2,
          "top": 2
        }))),
        "child": new Row({
          "children": [
            new Text({
              "style": (this.__k169 || (this.__k169 = new TextStyle({
                "color": new Color({
                  "value": 0xFF333333
                }),
                "fontSize": 13,
                "fontWeight": FontWeight.w600
              }))),
              "data": title
            })
          ]
        })
      }));
    }
    for (let r = 0; (r < rows.length); (r++)) {
      out.add(this._payRow(vm, rows[r], ((r > 0) || (title !== ""))));
    }
    if ((__nn(more) != null)) {
      out.add(new InkWell({
        "onTap": () => {},
        "child": new Container({
          "padding": (this.__k111 || (this.__k111 = EdgeInsets.symmetric({
            "vertical": 10
          }))),
          "child": new Center({
            "child": new Text({
              "style": (this.__k170 || (this.__k170 = new TextStyle({
                "color": new Color({
                  "value": 0xFF999999
                }),
                "fontSize": 11.5
              }))),
              "data": more + "  ›"
            })
          })
        })
      }));
    }
    return new MpSection({
      "padding": (this.__k171 || (this.__k171 = EdgeInsets.fromLTRB({
        "bottom": 4,
        "left": 12,
        "right": 12,
        "top": 10
      }))),
      "child": new Column({
        "children": out
      })
    });
  }
  _payRow(vm, row, divider) {
    const id = "" + row["id"];
    const on = (vm.payId === id);
    const tag = "" + row["tag"];
    const desc = "" + row["desc"];
    const cut = row["cut"];
    return new InkWell({
      "onTap": () => { return vm.selectPay(id); },
      "child": new Container({
        "padding": (this.__k172 || (this.__k172 = EdgeInsets.symmetric({
          "vertical": 11
        }))),
        "decoration": new BoxDecoration({
          "border": divider ? (this.__k173 || (this.__k173 = new Border({
            "top": new BorderSide({
              "color": new Color({
                "value": 0xFFF4F4F4
              }),
              "width": 0.5
            })
          }))) : null
        }),
        "child": new Row({
          "children": [
            new Container({
              "width": 22,
              "height": 22,
              "decoration": new BoxDecoration({
                "color": (this.__k174 || (this.__k174 = new Color({
                  "value": 0xFFFFF6D2
                }))),
                "borderRadius": BorderRadius.circular({
                  "radius": 5
                })
              }),
              "alignment": Alignment.center,
              "child": new Text({
                "style": (this.__k175 || (this.__k175 = new TextStyle({
                  "fontSize": 10
                }))),
                "data": tag
              })
            }),
            (this.__k149 || (this.__k149 = new SizedBox({
              "width": 9
            }))),
            new Expanded({
              "child": new Column({
                "crossAxisAlignment": CrossAxisAlignment.start,
                "children": [
                  new Text({
                    "style": (this.__k176 || (this.__k176 = new TextStyle({
                      "color": new Color({
                        "value": 0xFF222222
                      }),
                      "fontSize": 14
                    }))),
                    "data": "" + row["title"]
                  }),
                  ...((desc !== "") ? [new Padding({
                      "padding": (this.__k65 || (this.__k65 = EdgeInsets.only({
                        "top": 2
                      }))),
                      "child": new Text({
                        "style": (this.__k77 || (this.__k77 = new TextStyle({
                          "color": new Color({
                            "value": 0xFF999999
                          }),
                          "fontSize": 10.5
                        }))),
                        "data": desc
                      })
                    })] : [])
                ]
              })
            }),
            ...((cut > 0) ? [new Text({
                "style": (this.__k93 || (this.__k93 = new TextStyle({
                  "color": new Color({
                    "value": 0xFFFF3B2F
                  }),
                  "fontSize": 12
                }))),
                "data": "-¥" + cut.toStringAsFixed(2)
              })] : []),
            (this.__k19 || (this.__k19 = new SizedBox({
              "width": 10
            }))),
            new _RadioDot({
              "checked": on,
              "onTap": () => { return vm.selectPay(id); }
            })
          ]
        })
      })
    });
  }
  _invoiceCard() {
    return (this.__k177 || (this.__k177 = new MpSection({
      "child": new Row({
        "children": [
          new Text({
            "style": new TextStyle({
              "fontSize": 13
            }),
            "data": "开发票"
          }),
          new Spacer({}),
          new Text({
            "style": new TextStyle({
              "fontSize": 11.5,
              "color": new Color({
                "value": 0xFF999999
              })
            }),
            "data": "未选择"
          }),
          new Icon({
            "size": 16,
            "color": new Color({
              "value": 0xFFBBBBBB
            }),
            "icon": Icons.chevron_right
          })
        ]
      }),
      "padding": EdgeInsets.fromLTRB({
        "left": 12,
        "top": 12,
        "right": 12,
        "bottom": 12
      })
    })));
  }
  _rightsCard(vm) {
    const rights = vm.payRights;
    const chips = [];
    if ((__nn(rights) != null)) {
      for (let i = 0; (i < rights.length); (i++)) {
        chips.add(new Container({
          "margin": (this.__k178 || (this.__k178 = EdgeInsets.only({
            "left": 10
          }))),
          "child": new Text({
            "style": (this.__k179 || (this.__k179 = new TextStyle({
              "color": new Color({
                "value": 0xFF666666
              }),
              "fontSize": 10.5
            }))),
            "data": "✓ " + rights[i]
          })
        }));
      }
    }
    return new MpSection({
      "padding": (this.__k18 || (this.__k18 = EdgeInsets.fromLTRB({
        "bottom": 10,
        "left": 12,
        "right": 12,
        "top": 10
      }))),
      "child": new Row({
        "children": [
          (this.__k180 || (this.__k180 = new Text({
            "data": "可享权益",
            "style": new TextStyle({
              "fontSize": 11.5,
              "color": new Color({
                "value": 0xFF666666
              })
            })
          }))),
          (this.__k9 || (this.__k9 = new Spacer({}))),
          new Row({
            "children": chips
          })
        ]
      })
    });
  }
  _payHint(vm) {
    const quick = (vm.payId === "quick");
    return new Padding({
      "padding": (this.__k181 || (this.__k181 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 8,
        "right": 8,
        "top": 10
      }))),
      "child": new InkWell({
        "onTap": () => { return vm.selectPay("quick"); },
        "child": new Container({
          "padding": (this.__k134 || (this.__k134 = EdgeInsets.symmetric({
            "horizontal": 10,
            "vertical": 9
          }))),
          "decoration": new BoxDecoration({
            "color": (this.__k90 || (this.__k90 = new Color({
              "value": 0xFFFFF7D6
            }))),
            "borderRadius": BorderRadius.circular({
              "radius": 8
            })
          }),
          "child": new Row({
            "children": [
              new Container({
                "padding": (this.__k182 || (this.__k182 = EdgeInsets.symmetric({
                  "horizontal": 3,
                  "vertical": 1
                }))),
                "decoration": new BoxDecoration({
                  "color": (this.__k143 || (this.__k143 = new Color({
                    "value": 0xFFFF7A1A
                  }))),
                  "borderRadius": BorderRadius.circular({
                    "radius": 3
                  })
                }),
                "child": (this.__k183 || (this.__k183 = new Text({
                  "data": "省",
                  "style": new TextStyle({
                    "fontSize": 9,
                    "color": Colors.white
                  })
                })))
              }),
              (this.__k92 || (this.__k92 = new SizedBox({
                "width": 6
              }))),
              (this.__k184 || (this.__k184 = new Expanded({
                "child": new Text({
                  "style": new TextStyle({
                    "fontSize": 11.5,
                    "color": new Color({
                      "value": 0xFF7A5B00
                    })
                  }),
                  "data": "使用极速支付支付再减¥0.02"
                })
              }))),
              new _RadioDot({
                "checked": quick,
                "onTap": () => { return vm.selectPay("quick"); }
              })
            ]
          })
        })
      })
    });
  }
  _payBar(vm) {
    return new Container({
      "color": (this.__k4 || (this.__k4 = new Color({
        "value": 0xFFFFFFFF
      }))),
      "padding": (this.__k163 || (this.__k163 = EdgeInsets.fromLTRB({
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
                  "style": (this.__k165 || (this.__k165 = new TextStyle({
                    "color": new Color({
                      "value": 0xFFFF3B2F
                    }),
                    "fontSize": 20,
                    "fontWeight": FontWeight.w800
                  }))),
                  "textSpan": new TextSpan({
                    "children": [
                      (this.__k185 || (this.__k185 = new TextSpan({
                        "style": new TextStyle({
                          "fontSize": 12
                        }),
                        "text": "券前 "
                      }))),
                      new TextSpan({
                        "text": "¥" + vm.payBeforeText
                      })
                    ]
                  })
                }),
                new Text({
                  "style": (this.__k23 || (this.__k23 = new TextStyle({
                    "color": new Color({
                      "value": 0xFF888888
                    }),
                    "fontSize": 10.5
                  }))),
                  "data": "共减 ¥" + vm.savedText
                })
              ]
            }),
            (this.__k9 || (this.__k9 = new Spacer({}))),
            new InkWell({
              "onTap": () => { return vm.pay(); },
              "borderRadius": BorderRadius.circular({
                "radius": 24
              }),
              "child": new Container({
                "padding": (this.__k166 || (this.__k166 = EdgeInsets.symmetric({
                  "horizontal": 36,
                  "vertical": 12
                }))),
                "decoration": new BoxDecoration({
                  "color": (this.__k71 || (this.__k71 = new Color({
                    "value": 0xFFFFD400
                  }))),
                  "borderRadius": BorderRadius.circular({
                    "radius": 24
                  })
                }),
                "child": (this.__k167 || (this.__k167 = new Text({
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
  _done(vm) {
    return new Scaffold({
      "backgroundColor": (this.__k4 || (this.__k4 = new Color({
        "value": 0xFFFFFFFF
      }))),
      "body": new SafeArea({
        "child": new Column({
          "children": [
            (this.__k186 || (this.__k186 = new SizedBox({
              "height": 48
            }))),
            new Container({
              "width": 66,
              "height": 66,
              "decoration": (this.__k187 || (this.__k187 = new BoxDecoration({
                "color": new Color({
                  "value": 0xFFFFD400
                }),
                "shape": BoxShape.circle
              }))),
              "alignment": Alignment.center,
              "child": (this.__k188 || (this.__k188 = new Icon({
                "color": new Color({
                  "value": 0xFF1A1A1A
                }),
                "icon": Icons.check_rounded,
                "size": 38
              })))
            }),
            (this.__k97 || (this.__k97 = new SizedBox({
              "height": 16
            }))),
            (this.__k189 || (this.__k189 = new Text({
              "data": "支付成功",
              "style": new TextStyle({
                "fontSize": 22,
                "fontWeight": FontWeight.w700
              })
            }))),
            (this.__k21 || (this.__k21 = new SizedBox({
              "height": 6
            }))),
            new Text({
              "style": (this.__k190 || (this.__k190 = new TextStyle({
                "color": new Color({
                  "value": 0xFF888888
                }),
                "fontSize": 13
              }))),
              "data": "实付 ¥" + vm.paidAmount + "，已减 ¥" + vm.paidSaved
            }),
            (this.__k191 || (this.__k191 = new SizedBox({
              "height": 22
            }))),
            new MpSection({
              "padding": (this.__k192 || (this.__k192 = EdgeInsets.fromLTRB({
                "bottom": 12,
                "left": 14,
                "right": 14,
                "top": 12
              }))),
              "child": new Column({
                "crossAxisAlignment": CrossAxisAlignment.start,
                "children": [
                  new Row({
                    "children": [
                      (this.__k193 || (this.__k193 = new Text({
                        "data": "配送信息",
                        "style": new TextStyle({
                          "fontSize": 11.5,
                          "color": new Color({
                            "value": 0xFF888888
                          })
                        })
                      }))),
                      (this.__k9 || (this.__k9 = new Spacer({}))),
                      new Text({
                        "style": (this.__k130 || (this.__k130 = new TextStyle({
                          "color": new Color({
                            "value": 0xFFFF6B00
                          }),
                          "fontSize": 11.5
                        }))),
                        "data": "预计 " + vm.eta + " 送达"
                      })
                    ]
                  }),
                  (this.__k194 || (this.__k194 = new SizedBox({
                    "height": 10
                  }))),
                  new Text({
                    "style": (this.__k195 || (this.__k195 = new TextStyle({
                      "fontSize": 15,
                      "fontWeight": FontWeight.w600
                    }))),
                    "data": vm.addressName
                  }),
                  (this.__k196 || (this.__k196 = new SizedBox({
                    "height": 4
                  }))),
                  new Text({
                    "style": (this.__k124 || (this.__k124 = new TextStyle({
                      "color": new Color({
                        "value": 0xFF888888
                      }),
                      "fontSize": 11.5
                    }))),
                    "data": vm.addressContact + "  " + vm.addressPhone
                  }),
                  (this.__k197 || (this.__k197 = new Divider({
                    "color": new Color({
                      "value": 0xFFF0F0F0
                    }),
                    "height": 20,
                    "thickness": 0.5
                  }))),
                  this._doneRow("商家", vm.storeName),
                  this._doneRow("订单号", vm.orderNo)
                ]
              })
            }),
            (this.__k9 || (this.__k9 = new Spacer({}))),
            new Padding({
              "padding": (this.__k198 || (this.__k198 = EdgeInsets.fromLTRB({
                "bottom": 16,
                "left": 16,
                "right": 16,
                "top": 0
              }))),
              "child": new Row({
                "children": [
                  new Expanded({
                    "child": new InkWell({
                      "onTap": () => { return vm.viewOrder(); },
                      "borderRadius": BorderRadius.circular({
                        "radius": 22
                      }),
                      "child": new Container({
                        "height": 44,
                        "alignment": Alignment.center,
                        "decoration": new BoxDecoration({
                          "borderRadius": BorderRadius.circular({
                            "radius": 22
                          }),
                          "border": Border.all({
                            "color": (this.__k199 || (this.__k199 = new Color({
                              "value": 0xFFDDDDDD
                            }))),
                            "width": 0.8
                          })
                        }),
                        "child": (this.__k200 || (this.__k200 = new Text({
                          "data": "查看订单",
                          "style": new TextStyle({
                            "fontSize": 14,
                            "color": new Color({
                              "value": 0xFF333333
                            })
                          })
                        })))
                      })
                    })
                  }),
                  (this.__k19 || (this.__k19 = new SizedBox({
                    "width": 10
                  }))),
                  new Expanded({
                    "child": new InkWell({
                      "onTap": () => { return vm.backHome(); },
                      "borderRadius": BorderRadius.circular({
                        "radius": 22
                      }),
                      "child": new Container({
                        "height": 44,
                        "alignment": Alignment.center,
                        "decoration": new BoxDecoration({
                          "color": (this.__k71 || (this.__k71 = new Color({
                            "value": 0xFFFFD400
                          }))),
                          "borderRadius": BorderRadius.circular({
                            "radius": 22
                          })
                        }),
                        "child": (this.__k201 || (this.__k201 = new Text({
                          "data": "返回首页",
                          "style": new TextStyle({
                            "fontSize": 14,
                            "fontWeight": FontWeight.w700,
                            "color": new Color({
                              "value": 0xFF3A2B00
                            })
                          })
                        })))
                      })
                    })
                  })
                ]
              })
            })
          ]
        })
      })
    });
  }
  _doneRow(label, value) {
    return new Padding({
      "padding": (this.__k202 || (this.__k202 = EdgeInsets.only({
        "bottom": 6
      }))),
      "child": new Row({
        "children": [
          new Text({
            "style": (this.__k124 || (this.__k124 = new TextStyle({
              "color": new Color({
                "value": 0xFF888888
              }),
              "fontSize": 11.5
            }))),
            "data": label
          }),
          (this.__k9 || (this.__k9 = new Spacer({}))),
          new Text({
            "style": (this.__k203 || (this.__k203 = new TextStyle({
              "color": new Color({
                "value": 0xFF333333
              }),
              "fontSize": 11.5
            }))),
            "data": value
          })
        ]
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

// 组件 _MerchantCard
export class _MerchantCard extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.data = (args && args.data !== undefined) ? args.data : new Map();
    this.onTap = (args && args.onTap !== undefined) ? args.onTap : null;
  }
  _tags(tags) {
    const out = [];
    for (let i = 0; (i < tags.length); (i++)) {
      const tag = tags[i];
      const text = "" + __nn(__idx(tag, "text"));
      const kind = "" + (__idx(tag, "kind") ?? "");
      let bg = new Color({value: 0xFFFFF1E6});
      let fg = new Color({value: 0xFFFF6B00});
      if ((kind === "green")) {
        bg = new Color({value: 0xFFE8F8EF});
        fg = new Color({value: 0xFF0B9A58});
      } else {
        if ((kind === "red")) {
          bg = new Color({value: 0xFFFFF1F0});
          fg = new Color({value: 0xFFFF3B2F});
        }
      }
      out.add(new MpTag({
        "text": text,
        "bg": bg,
        "fg": fg
      }));
    }
    return out;
  }
  build(context) {
    const image = "" + __nn(__idx(this.data, "image"));
    const name = "" + __nn(__idx(this.data, "name"));
    const rating = "" + __nn(__idx(this.data, "rating"));
    const sales = "" + __nn(__idx(this.data, "sales"));
    const avg = "" + __nn(__idx(this.data, "avg"));
    const minOrder = "" + __nn(__idx(this.data, "minOrder"));
    const free = (__idx(this.data, "free") === true);
    const distance = "" + __nn(__idx(this.data, "distance"));
    const time = "" + __nn(__idx(this.data, "time"));
    const delivery = "" + __nn(__idx(this.data, "delivery"));
    const tags = __nn(__idx(this.data, "tags"));
    return new Container({
      "margin": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 8,
        "right": 8,
        "top": 8
      }))),
      "clipBehavior": Clip.antiAlias,
      "decoration": new BoxDecoration({
        "color": (this.__k1 || (this.__k1 = new Color({
          "value": 0xFFFFFFFF
        }))),
        "borderRadius": BorderRadius.circular({
          "radius": 12
        })
      }),
      "child": new InkWell({
        "onTap": this.onTap,
        "child": new Column({
          "crossAxisAlignment": CrossAxisAlignment.start,
          "children": [
            Image.asset({
              "width": double.infinity,
              "height": 142,
              "fit": BoxFit.cover,
              "name": image
            }),
            new Padding({
              "padding": (this.__k2 || (this.__k2 = EdgeInsets.fromLTRB({
                "bottom": 10,
                "left": 10,
                "right": 10,
                "top": 9
              }))),
              "child": new Column({
                "crossAxisAlignment": CrossAxisAlignment.start,
                "children": [
                  new Text({
                    "maxLines": 1,
                    "overflow": TextOverflow.ellipsis,
                    "style": (this.__k3 || (this.__k3 = new TextStyle({
                      "fontSize": 15.5,
                      "fontWeight": FontWeight.w700
                    }))),
                    "data": name
                  }),
                  (this.__k4 || (this.__k4 = new SizedBox({
                    "height": 5
                  }))),
                  new Row({
                    "children": [
                      new Text({
                        "style": (this.__k5 || (this.__k5 = new TextStyle({
                          "color": new Color({
                            "value": 0xFFFF6B00
                          }),
                          "fontSize": 10.5,
                          "fontWeight": FontWeight.w700
                        }))),
                        "data": rating + "分"
                      }),
                      (this.__k6 || (this.__k6 = new SizedBox({
                        "width": 8
                      }))),
                      new Text({
                        "style": (this.__k7 || (this.__k7 = new TextStyle({
                          "color": new Color({
                            "value": 0xFF777777
                          }),
                          "fontSize": 10.5
                        }))),
                        "data": sales
                      }),
                      (this.__k6 || (this.__k6 = new SizedBox({
                        "width": 8
                      }))),
                      new Text({
                        "style": (this.__k7 || (this.__k7 = new TextStyle({
                          "color": new Color({
                            "value": 0xFF777777
                          }),
                          "fontSize": 10.5
                        }))),
                        "data": avg
                      })
                    ]
                  }),
                  (this.__k8 || (this.__k8 = new SizedBox({
                    "height": 4
                  }))),
                  new Row({
                    "children": [
                      new Text({
                        "style": (this.__k7 || (this.__k7 = new TextStyle({
                          "color": new Color({
                            "value": 0xFF777777
                          }),
                          "fontSize": 10.5
                        }))),
                        "data": minOrder
                      }),
                      (this.__k6 || (this.__k6 = new SizedBox({
                        "width": 8
                      }))),
                      ...(free ? [(this.__k9 || (this.__k9 = new Padding({
                          "child": new Text({
                            "style": new TextStyle({
                              "fontSize": 10.5,
                              "color": new Color({
                                "value": 0xFF777777
                              })
                            }),
                            "data": "免配送费"
                          }),
                          "padding": EdgeInsets.only({
                            "right": 8
                          })
                        })))] : []),
                      (this.__k10 || (this.__k10 = new Spacer({}))),
                      new Text({
                        "style": (this.__k7 || (this.__k7 = new TextStyle({
                          "color": new Color({
                            "value": 0xFF777777
                          }),
                          "fontSize": 10.5
                        }))),
                        "data": distance
                      }),
                      (this.__k11 || (this.__k11 = new SizedBox({
                        "width": 6
                      }))),
                      new Text({
                        "style": (this.__k12 || (this.__k12 = new TextStyle({
                          "color": new Color({
                            "value": 0xFFFF6B00
                          }),
                          "fontSize": 10.5
                        }))),
                        "data": "⚡ " + time
                      })
                    ]
                  }),
                  (this.__k8 || (this.__k8 = new SizedBox({
                    "height": 4
                  }))),
                  new Row({
                    "children": [
                      new Text({
                        "style": (this.__k13 || (this.__k13 = new TextStyle({
                          "color": new Color({
                            "value": 0xFF2F7BFF
                          }),
                          "fontSize": 10.5
                        }))),
                        "data": delivery
                      }),
                      (this.__k10 || (this.__k10 = new Spacer({}))),
                      new Text({
                        "style": (this.__k7 || (this.__k7 = new TextStyle({
                          "color": new Color({
                            "value": 0xFF777777
                          }),
                          "fontSize": 10.5
                        }))),
                        "data": sales
                      })
                    ]
                  }),
                  (this.__k14 || (this.__k14 = new SizedBox({
                    "height": 8
                  }))),
                  new Wrap({
                    "spacing": 4,
                    "runSpacing": 4,
                    "children": this._tags(tags)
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

// 组件 _SectionTitle
export class _SectionTitle extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.title = (args && args.title !== undefined) ? args.title : '';
    this.subtitle = (args && args.subtitle !== undefined) ? args.subtitle : '';
    this.badge = (args && args.badge !== undefined) ? args.badge : '';
  }
  build(context) {
    return new Padding({
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 12,
        "right": 12,
        "top": 12
      }))),
      "child": new Row({
        "children": [
          new Text({
            "style": (this.__k1 || (this.__k1 = new TextStyle({
              "fontSize": 17,
              "fontWeight": FontWeight.w700
            }))),
            "data": this.title
          }),
          (this.__k2 || (this.__k2 = new SizedBox({
            "width": 6
          }))),
          new Text({
            "style": (this.__k3 || (this.__k3 = new TextStyle({
              "color": new Color({
                "value": 0xFFFF6B00
              }),
              "fontSize": 10.5
            }))),
            "data": this.subtitle
          }),
          (this.__k2 || (this.__k2 = new SizedBox({
            "width": 6
          }))),
          new MpTag({
            "text": this.badge
          }),
          (this.__k4 || (this.__k4 = new Spacer({}))),
          (this.__k5 || (this.__k5 = new Icon({
            "color": new Color({
              "value": 0xFF999999
            }),
            "icon": Icons.more_horiz,
            "size": 18
          })))
        ]
      })
    });
  }
}

// 组件 _PromoBanner
export class _PromoBanner extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.data = (args && args.data !== undefined) ? args.data : new Map();
  }
  build(context) {
    const emoji = "" + __nn(__idx(this.data, "emoji"));
    const text1 = "" + __nn(__idx(this.data, "text1"));
    const highlight = "" + __nn(__idx(this.data, "highlight"));
    const text2 = "" + __nn(__idx(this.data, "text2"));
    const action = "" + __nn(__idx(this.data, "action"));
    return new Container({
      "margin": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 8,
        "right": 8,
        "top": 8
      }))),
      "padding": (this.__k1 || (this.__k1 = EdgeInsets.symmetric({
        "horizontal": 12,
        "vertical": 9
      }))),
      "decoration": new BoxDecoration({
        "gradient": (this.__k2 || (this.__k2 = new LinearGradient({
          "colors": [
            new Color({
              "value": 0xFFFFF0C2
            }),
            new Color({
              "value": 0xFFFFD84D
            })
          ]
        }))),
        "borderRadius": BorderRadius.circular({
          "radius": 12
        })
      }),
      "child": new Row({
        "children": [
          new Text({
            "style": (this.__k3 || (this.__k3 = new TextStyle({
              "fontSize": 26
            }))),
            "data": emoji
          }),
          (this.__k4 || (this.__k4 = new SizedBox({
            "width": 8
          }))),
          new Expanded({
            "child": Text.rich({
              "style": (this.__k6 || (this.__k6 = new TextStyle({
                "color": new Color({
                  "value": 0xFF5A3D00
                }),
                "fontSize": 15,
                "fontWeight": FontWeight.w800
              }))),
              "textSpan": new TextSpan({
                "children": [
                  new TextSpan({
                    "text": text1
                  }),
                  new TextSpan({
                    "text": highlight,
                    "style": (this.__k5 || (this.__k5 = new TextStyle({
                      "color": new Color({
                        "value": 0xFFE2371E
                      })
                    })))
                  }),
                  new TextSpan({
                    "text": text2
                  })
                ]
              })
            })
          }),
          new Container({
            "padding": (this.__k7 || (this.__k7 = EdgeInsets.symmetric({
              "horizontal": 12,
              "vertical": 5
            }))),
            "decoration": new BoxDecoration({
              "borderRadius": BorderRadius.circular({
                "radius": 14
              }),
              "border": Border.all({
                "color": (this.__k8 || (this.__k8 = new Color({
                  "value": 0xFF7A5C00
                }))),
                "width": 0.6
              })
            }),
            "child": new Text({
              "style": (this.__k9 || (this.__k9 = new TextStyle({
                "color": new Color({
                  "value": 0xFF5A3D00
                }),
                "fontSize": 11.5,
                "fontWeight": FontWeight.w600
              }))),
              "data": action
            })
          })
        ]
      })
    });
  }
}

// 组件 _DualCards
export class _DualCards extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.items = (args && args.items !== undefined) ? args.items : [];
  }
  build(context) {
    return new Padding({
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 8,
        "right": 8,
        "top": 8
      }))),
      "child": new Row({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          new Expanded({
            "child": new _GCard({
              "data": this.items[0]
            })
          }),
          (this.__k1 || (this.__k1 = new SizedBox({
            "width": 8
          }))),
          new Expanded({
            "child": new _GCard({
              "data": this.items[1]
            })
          })
        ]
      })
    });
  }
}

// 组件 _GCard
export class _GCard extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.data = (args && args.data !== undefined) ? args.data : new Map();
  }
  build(context) {
    const rows = __nn(__idx(this.data, "items"));
    const title = "" + __nn(__idx(this.data, "title"));
    const sub = "" + __nn(__idx(this.data, "sub"));
    return new Container({
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.all({
        "value": 10
      }))),
      "decoration": new BoxDecoration({
        "color": (this.__k1 || (this.__k1 = new Color({
          "value": 0xFFFFFFFF
        }))),
        "borderRadius": BorderRadius.circular({
          "radius": 12
        })
      }),
      "child": new Column({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          new Row({
            "crossAxisAlignment": CrossAxisAlignment.end,
            "children": [
              new Text({
                "style": (this.__k2 || (this.__k2 = new TextStyle({
                  "fontSize": 14.5,
                  "fontWeight": FontWeight.w700
                }))),
                "data": title
              }),
              (this.__k3 || (this.__k3 = new SizedBox({
                "width": 4
              }))),
              new Expanded({
                "child": new Text({
                  "maxLines": 1,
                  "overflow": TextOverflow.ellipsis,
                  "style": (this.__k4 || (this.__k4 = new TextStyle({
                    "color": new Color({
                      "value": 0xFFFF6B00
                    }),
                    "fontSize": 9
                  }))),
                  "data": sub
                })
              })
            ]
          }),
          ...(() => { var out = []; for (let i = 0; (i < rows.length); (i++)) { out.push.apply(out, [new _GItem({
                  "data": rows[i]
                })]); } return out; })()
        ]
      })
    });
  }
}

// 组件 _GItem
export class _GItem extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.data = (args && args.data !== undefined) ? args.data : new Map();
  }
  build(context) {
    const free = (__idx(this.data, "free") === true);
    const image = "" + __nn(__idx(this.data, "image"));
    const name = "" + __nn(__idx(this.data, "name"));
    const desc = "" + __nn(__idx(this.data, "desc"));
    const price = "" + __nn(__idx(this.data, "price"));
    const note = "" + __nn(__idx(this.data, "note"));
    return new Padding({
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.only({
        "top": 7
      }))),
      "child": new Row({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          new MpThumb({
            "image": image,
            "width": 52,
            "height": 52,
            "radius": 7
          }),
          (this.__k1 || (this.__k1 = new SizedBox({
            "width": 6
          }))),
          new Expanded({
            "child": new Column({
              "crossAxisAlignment": CrossAxisAlignment.start,
              "children": [
                new Row({
                  "children": [
                    ...(free ? [new Container({
                        "margin": (this.__k2 || (this.__k2 = EdgeInsets.only({
                          "right": 3
                        }))),
                        "padding": (this.__k3 || (this.__k3 = EdgeInsets.symmetric({
                          "horizontal": 3,
                          "vertical": 1
                        }))),
                        "decoration": new BoxDecoration({
                          "color": (this.__k4 || (this.__k4 = new Color({
                            "value": 0xFFFF4B2B
                          }))),
                          "borderRadius": BorderRadius.circular({
                            "radius": 3
                          })
                        }),
                        "child": (this.__k5 || (this.__k5 = new Text({
                          "data": "免配送费",
                          "style": new TextStyle({
                            "fontSize": 7.5,
                            "color": Colors.white
                          })
                        })))
                      })] : []),
                    new Expanded({
                      "child": new Text({
                        "maxLines": 1,
                        "overflow": TextOverflow.ellipsis,
                        "style": (this.__k6 || (this.__k6 = new TextStyle({
                          "fontSize": 11.5,
                          "fontWeight": FontWeight.w500
                        }))),
                        "data": name
                      })
                    })
                  ]
                }),
                (this.__k7 || (this.__k7 = new SizedBox({
                  "height": 2
                }))),
                new Text({
                  "maxLines": 1,
                  "overflow": TextOverflow.ellipsis,
                  "style": (this.__k8 || (this.__k8 = new TextStyle({
                    "color": new Color({
                      "value": 0xFF888888
                    }),
                    "fontSize": 10
                  }))),
                  "data": desc
                }),
                (this.__k7 || (this.__k7 = new SizedBox({
                  "height": 2
                }))),
                Text.rich({
                  "style": (this.__k11 || (this.__k11 = new TextStyle({
                    "color": new Color({
                      "value": 0xFFFF3B2F
                    }),
                    "fontSize": 13,
                    "fontWeight": FontWeight.w700
                  }))),
                  "textSpan": new TextSpan({
                    "children": [
                      (this.__k9 || (this.__k9 = new TextSpan({
                        "style": new TextStyle({
                          "fontSize": 9
                        }),
                        "text": "¥"
                      }))),
                      new TextSpan({
                        "text": price
                      }),
                      new TextSpan({
                        "text": " " + note,
                        "style": (this.__k10 || (this.__k10 = new TextStyle({
                          "color": new Color({
                            "value": 0xFF999999
                          }),
                          "fontSize": 8,
                          "fontWeight": FontWeight.w400
                        })))
                      })
                    ]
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

// 组件 _CatPager
export class _CatPager extends StatefulWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
    this._page = 0;
  }
  __applyProps(args) {
    this.items = (args && args.items !== undefined) ? args.items : null;
    this.pageSize = (args && args.pageSize !== undefined) ? args.pageSize : null;
  }
  _pageCount() {
    const size = this.pageSize;
    if ((size <= 0)) {
      return 1;
    }
    return Math.trunc((((this.items.length + size) - 1)) / size);
  }
  _dots(pages) {
    const out = [];
    for (let p = 0; (p < pages); (p++)) {
      const dot = ((this._page === p) ? new Color({value: 0xFFFFC400}) : new Color({value: 0xFFEDEDED}));
      out.add(new Container({
        "width": 12,
        "height": 3,
        "margin": (this.__k0 || (this.__k0 = EdgeInsets.symmetric({
          "horizontal": 2
        }))),
        "decoration": new BoxDecoration({
          "color": dot,
          "borderRadius": BorderRadius.circular({
            "radius": 2
          })
        })
      }));
    }
    return out;
  }
  build(context) {
    const size = this.pageSize;
    const pages = this._pageCount();
    return new Container({
      "color": (this.__k1 || (this.__k1 = new Color({
        "value": 0xFFFFFFFF
      }))),
      "padding": (this.__k2 || (this.__k2 = EdgeInsets.fromLTRB({
        "bottom": 6,
        "left": 4,
        "right": 4,
        "top": 10
      }))),
      "child": new Column({
        "children": [
          new SizedBox({
            "height": 168,
            "child": new PageView({
              "onPageChanged": (i) => { this.setState(() => {
                  this._page = i;
                }); },
              "children": [
                ...(() => { var out = []; for (let p = 0; (p < pages); (p++)) { out.push.apply(out, [new _CatPage({
                        "items": this.items,
                        "start": (p * this.pageSize),
                        "count": this.pageSize
                      })]); } return out; })()
              ]
            })
          }),
          (this.__k3 || (this.__k3 = new SizedBox({
            "height": 6
          }))),
          new Row({
            "mainAxisAlignment": MainAxisAlignment.center,
            "children": this._dots(pages)
          })
        ]
      })
    });
  }
}

// 组件 _CatPage
export class _CatPage extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.items = (args && args.items !== undefined) ? args.items : null;
    this.start = (args && args.start !== undefined) ? args.start : 0;
    this.count = (args && args.count !== undefined) ? args.count : 0;
  }
  _cells(row) {
    const out = [];
    for (let c = 0; (c < 5); (c++)) {
      const index = ((this.start + (row * 5)) + c);
      if ((index < this.items.length)) {
        const item = this.items[index];
        out.add(new Expanded({
          "child": new _WaimaiCat({
            "data": item,
            "index": __mod(index, 20)
          })
        }));
      } else {
        out.add((this.__k0 || (this.__k0 = new Expanded({
          "child": new SizedBox({})
        }))));
      }
    }
    return out;
  }
  build(context) {
    return new Padding({
      "padding": (this.__k1 || (this.__k1 = EdgeInsets.symmetric({
        "horizontal": 6
      }))),
      "child": new Column({
        "children": [
          new Row({
            "children": this._cells(0)
          }),
          (this.__k2 || (this.__k2 = new SizedBox({
            "height": 8
          }))),
          new Row({
            "children": this._cells(1)
          })
        ]
      })
    });
  }
}

// 组件 _WaimaiCat
export class _WaimaiCat extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.data = (args && args.data !== undefined) ? args.data : new Map();
    this.index = (args && args.index !== undefined) ? args.index : 0;
  }
  _open() {
    const route = "" + (__idx(this.data, "route") ?? "");
    if ((route !== "")) {
      AppNavigator.openPage(route);
    }
  }
  build(context) {
    const emoji = "" + __nn(__idx(this.data, "emoji"));
    const label = "" + __nn(__idx(this.data, "label"));
    const gradient = _WaimaiCats.gradients[this.index];
    const c1 = new Color({value: gradient[0]});
    const c2 = new Color({value: gradient[1]});
    return new InkWell({
      "onTap": () => this._open(),
      "child": new Padding({
        "padding": (this.__k0 || (this.__k0 = EdgeInsets.symmetric({
          "vertical": 4
        }))),
        "child": new Column({
          "children": [
            new Container({
              "width": 44,
              "height": 44,
              "decoration": new BoxDecoration({
                "gradient": new LinearGradient({
                  "begin": Alignment.topLeft,
                  "end": Alignment.bottomRight,
                  "colors": [
                    c1,
                    c2
                  ]
                }),
                "borderRadius": BorderRadius.circular({
                  "radius": 14
                })
              }),
              "alignment": Alignment.center,
              "child": new Text({
                "style": (this.__k1 || (this.__k1 = new TextStyle({
                  "fontSize": 24
                }))),
                "data": emoji
              })
            }),
            (this.__k2 || (this.__k2 = new SizedBox({
              "height": 5
            }))),
            new Text({
              "maxLines": 1,
              "style": (this.__k3 || (this.__k3 = new TextStyle({
                "color": new Color({
                  "value": 0xFF333333
                }),
                "fontSize": 10.5
              }))),
              "data": label
            })
          ]
        })
      })
    });
  }
}

// 组件 _WaimaiHeader
export class _WaimaiHeader extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.addressName = (args && args.addressName !== undefined) ? args.addressName : '';
    this.onTapAddress = (args && args.onTapAddress !== undefined) ? args.onTapAddress : null;
  }
  build(context) {
    return new Container({
      "color": (this.__k0 || (this.__k0 = new Color({
        "value": 0xFFFFD83A
      }))),
      "child": new SafeArea({
        "bottom": false,
        "child": new Column({
          "children": [
            new SizedBox({
              "width": double.infinity,
              "height": 42,
              "child": new Stack({
                "children": [
                  new Align({
                    "alignment": Alignment.centerLeft,
                    "child": new IconButton({
                      "onPressed": () => AppNavigator.back(),
                      "icon": (this.__k1 || (this.__k1 = new Icon({
                        "color": new Color({
                          "value": 0xFF1A1A1A
                        }),
                        "icon": Icons.chevron_left_rounded,
                        "size": 28
                      })))
                    })
                  }),
                  (this.__k2 || (this.__k2 = new Center({
                    "child": new _HeadTabs({})
                  }))),
                  (this.__k3 || (this.__k3 = new Align({
                    "alignment": Alignment.centerRight,
                    "child": new Padding({
                      "padding": EdgeInsets.only({
                        "right": 12
                      }),
                      "child": new _ChatFab({})
                    })
                  })))
                ]
              })
            }),
            new Padding({
              "padding": (this.__k4 || (this.__k4 = EdgeInsets.fromLTRB({
                "bottom": 10,
                "left": 14,
                "right": 14,
                "top": 0
              }))),
              "child": new Column({
                "children": [
                  new Row({
                    "children": [
                      new InkWell({
                        "onTap": this.onTapAddress,
                        "borderRadius": BorderRadius.circular({
                          "radius": 6
                        }),
                        "child": new Padding({
                          "padding": (this.__k5 || (this.__k5 = EdgeInsets.symmetric({
                            "vertical": 2
                          }))),
                          "child": new Row({
                            "mainAxisSize": MainAxisSize.min,
                            "children": [
                              (this.__k6 || (this.__k6 = new Icon({
                                "color": new Color({
                                  "value": 0xFF4A3700
                                }),
                                "icon": Icons.location_on,
                                "size": 14
                              }))),
                              (this.__k7 || (this.__k7 = new SizedBox({
                                "width": 2
                              }))),
                              new Text({
                                "style": (this.__k8 || (this.__k8 = new TextStyle({
                                  "color": new Color({
                                    "value": 0xFF3A2D00
                                  }),
                                  "fontSize": 12.5
                                }))),
                                "data": this.addressName
                              }),
                              (this.__k9 || (this.__k9 = new Icon({
                                "color": new Color({
                                  "value": 0xFF3A2D00
                                }),
                                "icon": Icons.chevron_right,
                                "size": 15
                              })))
                            ]
                          })
                        })
                      })
                    ]
                  }),
                  (this.__k10 || (this.__k10 = new SizedBox({
                    "height": 8
                  }))),
                  new Row({
                    "children": [
                      new Expanded({
                        "child": new SizedBox({
                          "height": 38,
                          "child": new DecoratedBox({
                            "decoration": (this.__k11 || (this.__k11 = new BoxDecoration({
                              "borderRadius": BorderRadius.all({
                                "radius": Radius.circular({
                                  "radius": 19
                                })
                              }),
                              "color": new Color({
                                "value": 0xFFFFFFFF
                              })
                            }))),
                            "child": (this.__k12 || (this.__k12 = new Padding({
                              "child": new Row({
                                "children": [
                                  new Text({
                                    "style": new TextStyle({
                                      "fontSize": 13
                                    }),
                                    "data": "🔍"
                                  }),
                                  new SizedBox({
                                    "width": 6
                                  }),
                                  new Text({
                                    "style": new TextStyle({
                                      "fontSize": 13,
                                      "color": new Color({
                                        "value": 0xFF9A9A9A
                                      })
                                    }),
                                    "data": "杨枝甘露"
                                  })
                                ]
                              }),
                              "padding": EdgeInsets.symmetric({
                                "horizontal": 12
                              })
                            })))
                          })
                        })
                      }),
                      (this.__k13 || (this.__k13 = new SizedBox({
                        "width": 8
                      }))),
                      new SizedBox({
                        "height": 34,
                        "child": new DecoratedBox({
                          "decoration": (this.__k14 || (this.__k14 = new BoxDecoration({
                            "borderRadius": BorderRadius.all({
                              "radius": Radius.circular({
                                "radius": 17
                              })
                            }),
                            "color": new Color({
                              "value": 0xFFFFF0A8
                            })
                          }))),
                          "child": (this.__k15 || (this.__k15 = new Padding({
                            "child": new Center({
                              "child": new Text({
                                "style": new TextStyle({
                                  "fontSize": 13,
                                  "fontWeight": FontWeight.w700,
                                  "color": new Color({
                                    "value": 0xFF3D2F00
                                  })
                                }),
                                "data": "搜索"
                              })
                            }),
                            "padding": EdgeInsets.symmetric({
                              "horizontal": 17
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

// 组件 _ChatFab
export class _ChatFab extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return new Stack({
      "clipBehavior": Clip.none,
      "children": [
        new Container({
          "width": 30,
          "height": 30,
          "decoration": (this.__k0 || (this.__k0 = new BoxDecoration({
            "color": new Color({
              "value": 0xFFFF5A7A
            }),
            "shape": BoxShape.circle
          }))),
          "alignment": Alignment.center,
          "child": (this.__k1 || (this.__k1 = new Text({
            "data": "💬",
            "style": new TextStyle({
              "fontSize": 13
            })
          })))
        }),
        new Positioned({
          "top": (-5),
          "right": (-5),
          "child": new Container({
            "padding": (this.__k2 || (this.__k2 = EdgeInsets.symmetric({
              "horizontal": 3,
              "vertical": 1
            }))),
            "decoration": new BoxDecoration({
              "color": (this.__k3 || (this.__k3 = new Color({
                "value": 0xFFFF3B30
              }))),
              "borderRadius": BorderRadius.circular({
                "radius": 7
              }),
              "border": Border.all({
                "color": Colors.white,
                "width": 0.8
              })
            }),
            "child": (this.__k4 || (this.__k4 = new Text({
              "data": "27",
              "style": new TextStyle({
                "fontSize": 8,
                "color": Colors.white
              })
            })))
          })
        })
      ]
    });
  }
}

// 组件 _HeadTabs
export class _HeadTabs extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return new Row({
      "mainAxisSize": MainAxisSize.min,
      "crossAxisAlignment": CrossAxisAlignment.end,
      "children": [
        new Column({
          "mainAxisSize": MainAxisSize.min,
          "children": [
            (this.__k0 || (this.__k0 = new Text({
              "data": "首页",
              "style": new TextStyle({
                "fontSize": 15,
                "fontWeight": FontWeight.w700
              })
            }))),
            new Container({
              "width": 18,
              "height": 2.5,
              "margin": (this.__k1 || (this.__k1 = EdgeInsets.only({
                "top": 3
              }))),
              "color": (this.__k2 || (this.__k2 = new Color({
                "value": 0xFF111111
              })))
            })
          ]
        }),
        (this.__k3 || (this.__k3 = new SizedBox({
          "width": 16
        }))),
        (this.__k4 || (this.__k4 = new Padding({
          "child": new Text({
            "style": new TextStyle({
              "fontSize": 15,
              "color": new Color({
                "value": 0xFF6B5A00
              })
            }),
            "data": "自取"
          }),
          "padding": EdgeInsets.only({
            "bottom": 6
          })
        })))
      ]
    });
  }
}

