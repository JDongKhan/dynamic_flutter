// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/pages/coupon_page.dart 自动生成
// 重新生成：dart run build_runner build

import { AppNavigator } from '../base/app_navigator.js';
import { MpColors } from '../widgets/mp_ui.js';
import { GoodsStore } from '../viewmodels/goods_vm.js';
import { MpTag } from '../widgets/mp_ui.js';
import { MpSection } from '../widgets/mp_ui.js';
import { MpThumb } from '../widgets/mp_ui.js';
import { Alignment, BorderRadius, BoxDecoration, Color, Colors, Column, Container, CrossAxisAlignment, EdgeInsets, Expanded, FontWeight, Icon, Icons, InkWell, LinearGradient, ListView, MainAxisAlignment, Padding, Positioned, Radius, Row, SafeArea, Scaffold, SizedBox, Spacer, Stack, StatefulWidget, Text, TextDecoration, TextOverflow, TextStyle } from '../../flutter.js';

// 模型 _CouponDeal
export class _CouponDeal {
  constructor(args) {
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.title = (args && args.title !== undefined) ? args.title : '';
    this.image = (args && args.image !== undefined) ? args.image : '';
    this.price = (args && args.price !== undefined) ? args.price : 0;
    this.oldPrice = (args && args.oldPrice !== undefined) ? args.oldPrice : 0;
    this.tag = (args && args.tag !== undefined) ? args.tag : '';
  }
}

// 模型 _CouponItem
export class _CouponItem {
  constructor(args) {
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.amount = (args && args.amount !== undefined) ? args.amount : '';
    this.threshold = (args && args.threshold !== undefined) ? args.threshold : '';
    this.scope = (args && args.scope !== undefined) ? args.scope : '';
    this.expire = (args && args.expire !== undefined) ? args.expire : '';
  }
}

// 组件 CouponPage
export class CouponPage extends StatefulWidget {
  constructor(args) {
    super(args);
    this._claimed = [false, false, false];
  }
  get _claimedCount() {
    let n = 0;
    for (let i = 0; (i < this._claimed.length); (i++)) {
      if (this._claimed[i]) {
        n = (n + 1);
      }
    }
    return n;
  }
  _claim(index) {
    if (this._claimed[index]) {
      AppNavigator.toast("这张券已经领过啦，去「我的-优惠券」查看");
      return;
    }
    this.setState(() => {
      this._claimed[index] = true;
    });
    AppNavigator.toast("领券成功，下单时自动抵扣");
  }
  build(context) {
    return new Scaffold({
      "backgroundColor": MpColors.bg,
      "body": new Column({
        "children": [
          this._header(),
          new Expanded({
            "child": new ListView({
              "padding": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
                "bottom": 20,
                "left": 8,
                "right": 8,
                "top": 8
              }))),
              "children": [
                ...(() => { var out = []; for (let i = 0; (i < CouponPage._coupons.length); (i++)) { out.push.apply(out, [this._couponCard(i, CouponPage._coupons[i])]); } return out; })(),
                (this.__k1 || (this.__k1 = new Padding({
                  "child": new Row({
                    "children": [
                      new Text({
                        "style": new TextStyle({
                          "fontSize": 15,
                          "fontWeight": FontWeight.w800,
                          "color": MpColors.ink
                        }),
                        "data": "神券节精选"
                      }),
                      new SizedBox({
                        "width": 6
                      }),
                      new Text({
                        "style": new TextStyle({
                          "fontSize": 11,
                          "color": MpColors.sub
                        }),
                        "data": "用券再减"
                      })
                    ]
                  }),
                  "padding": EdgeInsets.fromLTRB({
                    "left": 4,
                    "top": 16,
                    "right": 4,
                    "bottom": 8
                  })
                }))),
                ...(() => { var out = []; for (let i = 0; (i < CouponPage._deals.length); (i++)) { out.push.apply(out, [this._dealRow(CouponPage._deals[i])]); } return out; })(),
                this._ruleCard()
              ]
            })
          })
        ]
      })
    });
  }
  _header() {
    return new Container({
      "decoration": (this.__k2 || (this.__k2 = new BoxDecoration({
        "gradient": new LinearGradient({
          "begin": Alignment.topLeft,
          "end": Alignment.bottomRight,
          "colors": [
            new Color({
              "value": 0xFFFF5722
            }),
            new Color({
              "value": 0xFFFF7A18
            }),
            new Color({
              "value": 0xFFFFA726
            })
          ]
        })
      }))),
      "child": new SafeArea({
        "bottom": false,
        "child": new Padding({
          "padding": (this.__k3 || (this.__k3 = EdgeInsets.fromLTRB({
            "bottom": 16,
            "left": 8,
            "right": 12,
            "top": 6
          }))),
          "child": new Column({
            "crossAxisAlignment": CrossAxisAlignment.start,
            "children": [
              new Row({
                "children": [
                  new InkWell({
                    "onTap": () => AppNavigator.back(),
                    "child": (this.__k4 || (this.__k4 = new Padding({
                      "child": new Icon({
                        "size": 20,
                        "color": Colors.white,
                        "icon": Icons.arrow_back_ios_new_rounded
                      }),
                      "padding": EdgeInsets.all({
                        "value": 4
                      })
                    })))
                  }),
                  (this.__k5 || (this.__k5 = new SizedBox({
                    "width": 2
                  }))),
                  (this.__k6 || (this.__k6 = new Text({
                    "data": "神券节",
                    "style": new TextStyle({
                      "fontSize": 20,
                      "fontWeight": FontWeight.w800,
                      "color": Colors.white
                    })
                  }))),
                  (this.__k7 || (this.__k7 = new Spacer({})))
                ]
              }),
              (this.__k8 || (this.__k8 = new SizedBox({
                "height": 10
              }))),
              (this.__k9 || (this.__k9 = new Text({
                "data": "大牌自助 5 折起",
                "style": new TextStyle({
                  "fontSize": 24,
                  "fontWeight": FontWeight.w900,
                  "color": Colors.white,
                  "letterSpacing": 1
                })
              }))),
              (this.__k10 || (this.__k10 = new SizedBox({
                "height": 6
              }))),
              new Row({
                "children": [
                  new Container({
                    "padding": (this.__k11 || (this.__k11 = EdgeInsets.symmetric({
                      "horizontal": 8,
                      "vertical": 3
                    }))),
                    "decoration": new BoxDecoration({
                      "color": (this.__k12 || (this.__k12 = new Color({
                        "value": 0x33FFFFFF
                      }))),
                      "borderRadius": BorderRadius.circular({
                        "radius": 8
                      })
                    }),
                    "child": (this.__k13 || (this.__k13 = new Text({
                      "data": "每天 10:00 开抢",
                      "style": new TextStyle({
                        "fontSize": 11,
                        "fontWeight": FontWeight.w600,
                        "color": Colors.white
                      })
                    })))
                  }),
                  (this.__k14 || (this.__k14 = new SizedBox({
                    "width": 8
                  }))),
                  (this.__k15 || (this.__k15 = new Text({
                    "data": "距结束 02:14:36",
                    "style": new TextStyle({
                      "fontSize": 11,
                      "color": new Color({
                        "value": 0xE6FFFFFF
                      })
                    })
                  }))),
                  (this.__k14 || (this.__k14 = new SizedBox({
                    "width": 8
                  }))),
                  new Container({
                    "padding": (this.__k11 || (this.__k11 = EdgeInsets.symmetric({
                      "horizontal": 8,
                      "vertical": 3
                    }))),
                    "decoration": new BoxDecoration({
                      "color": (this.__k12 || (this.__k12 = new Color({
                        "value": 0x33FFFFFF
                      }))),
                      "borderRadius": BorderRadius.circular({
                        "radius": 8
                      })
                    }),
                    "child": new Text({
                      "style": (this.__k16 || (this.__k16 = new TextStyle({
                        "color": Colors.white,
                        "fontSize": 11
                      }))),
                      "data": "已领 " + this._claimedCount + " 张"
                    })
                  })
                ]
              })
            ]
          })
        })
      })
    });
  }
  _couponCard(index, item) {
    const on = this._claimed[index];
    return new Container({
      "margin": (this.__k17 || (this.__k17 = EdgeInsets.only({
        "bottom": 8
      }))),
      "padding": (this.__k18 || (this.__k18 = EdgeInsets.fromLTRB({
        "bottom": 12,
        "left": 12,
        "right": 12,
        "top": 12
      }))),
      "decoration": new BoxDecoration({
        "color": (this.__k19 || (this.__k19 = new Color({
          "value": 0xFFFFFFFF
        }))),
        "borderRadius": BorderRadius.circular({
          "radius": 12
        })
      }),
      "child": new Row({
        "children": [
          new Container({
            "width": 84,
            "height": 84,
            "decoration": new BoxDecoration({
              "gradient": (this.__k20 || (this.__k20 = new LinearGradient({
                "begin": Alignment.topLeft,
                "colors": [
                  new Color({
                    "value": 0xFFFF6A2B
                  }),
                  new Color({
                    "value": 0xFFFF3B2F
                  })
                ],
                "end": Alignment.bottomRight
              }))),
              "borderRadius": BorderRadius.circular({
                "radius": 10
              })
            }),
            "alignment": Alignment.center,
            "child": new Column({
              "mainAxisAlignment": MainAxisAlignment.center,
              "children": [
                new Row({
                  "mainAxisAlignment": MainAxisAlignment.center,
                  "crossAxisAlignment": CrossAxisAlignment.start,
                  "children": [
                    (this.__k21 || (this.__k21 = new Padding({
                      "child": new Text({
                        "style": new TextStyle({
                          "fontSize": 12,
                          "fontWeight": FontWeight.w700,
                          "color": Colors.white
                        }),
                        "data": "¥"
                      }),
                      "padding": EdgeInsets.only({
                        "top": 6
                      })
                    }))),
                    new Text({
                      "style": (this.__k22 || (this.__k22 = new TextStyle({
                        "color": Colors.white,
                        "fontSize": 32,
                        "fontWeight": FontWeight.w900
                      }))),
                      "data": item.amount
                    })
                  ]
                }),
                new Text({
                  "style": (this.__k23 || (this.__k23 = new TextStyle({
                    "color": new Color({
                      "value": 0xF2FFFFFF
                    }),
                    "fontSize": 10
                  }))),
                  "data": item.threshold
                })
              ]
            })
          }),
          (this.__k24 || (this.__k24 = new SizedBox({
            "width": 12
          }))),
          new Expanded({
            "child": new Column({
              "crossAxisAlignment": CrossAxisAlignment.start,
              "children": [
                new Text({
                  "maxLines": 1,
                  "overflow": TextOverflow.ellipsis,
                  "style": (this.__k25 || (this.__k25 = new TextStyle({
                    "color": MpColors.ink,
                    "fontSize": 13.5,
                    "fontWeight": FontWeight.w700
                  }))),
                  "data": item.scope
                }),
                (this.__k26 || (this.__k26 = new SizedBox({
                  "height": 4
                }))),
                new Text({
                  "style": (this.__k27 || (this.__k27 = new TextStyle({
                    "color": MpColors.sub,
                    "fontSize": 11
                  }))),
                  "data": item.expire
                }),
                (this.__k28 || (this.__k28 = new SizedBox({
                  "height": 8
                }))),
                new Row({
                  "children": [
                    new MpTag({
                      "text": "神券节专享",
                      "bg": (this.__k29 || (this.__k29 = new Color({
                        "value": 0xFFFFF1E6
                      }))),
                      "fg": (this.__k30 || (this.__k30 = new Color({
                        "value": 0xFFFF6B00
                      })))
                    }),
                    (this.__k31 || (this.__k31 = new SizedBox({
                      "width": 6
                    }))),
                    (this.__k32 || (this.__k32 = new Text({
                      "data": "可与会员券叠加",
                      "style": new TextStyle({
                        "fontSize": 10,
                        "color": MpColors.sub
                      })
                    })))
                  ]
                })
              ]
            })
          }),
          (this.__k14 || (this.__k14 = new SizedBox({
            "width": 8
          }))),
          new InkWell({
            "onTap": () => { return this._claim(index); },
            "borderRadius": BorderRadius.circular({
              "radius": 16
            }),
            "child": new Container({
              "padding": (this.__k33 || (this.__k33 = EdgeInsets.symmetric({
                "horizontal": 14,
                "vertical": 8
              }))),
              "decoration": new BoxDecoration({
                "color": on ? (this.__k34 || (this.__k34 = new Color({
                  "value": 0xFFF2F2F2
                }))) : MpColors.yellow,
                "borderRadius": BorderRadius.circular({
                  "radius": 16
                })
              }),
              "child": new Text({
                "style": new TextStyle({
                  "fontSize": 12.5,
                  "fontWeight": FontWeight.w800,
                  "color": on ? (this.__k35 || (this.__k35 = new Color({
                    "value": 0xFF999999
                  }))) : (this.__k36 || (this.__k36 = new Color({
                    "value": 0xFF3D2F00
                  })))
                }),
                "data": on ? "已领取" : "立即领取"
              })
            })
          })
        ]
      })
    });
  }
  _dealRow(deal) {
    return new MpSection({
      "margin": (this.__k17 || (this.__k17 = EdgeInsets.only({
        "bottom": 8
      }))),
      "padding": (this.__k37 || (this.__k37 = EdgeInsets.all({
        "value": 10
      }))),
      "child": new InkWell({
        "onTap": () => { return GoodsStore.vm.open(deal.title, deal.image, "神券节", "用券再减 · 到店核销", "神券节会场", deal.price); },
        "child": new Row({
          "children": [
            new Stack({
              "children": [
                new MpThumb({
                  "image": deal.image,
                  "width": 86,
                  "height": 86,
                  "radius": 10
                }),
                new Positioned({
                  "left": 0,
                  "top": 0,
                  "child": new Container({
                    "padding": (this.__k38 || (this.__k38 = EdgeInsets.symmetric({
                      "horizontal": 5,
                      "vertical": 2
                    }))),
                    "decoration": (this.__k39 || (this.__k39 = new BoxDecoration({
                      "borderRadius": BorderRadius.only({
                        "topLeft": Radius.circular({
                          "radius": 10
                        }),
                        "bottomRight": Radius.circular({
                          "radius": 8
                        })
                      }),
                      "color": new Color({
                        "value": 0xFFFF3B2F
                      })
                    }))),
                    "child": new Text({
                      "style": (this.__k40 || (this.__k40 = new TextStyle({
                        "color": Colors.white,
                        "fontSize": 10,
                        "fontWeight": FontWeight.w700
                      }))),
                      "data": deal.tag
                    })
                  })
                })
              ]
            }),
            (this.__k41 || (this.__k41 = new SizedBox({
              "width": 10
            }))),
            new Expanded({
              "child": new Column({
                "crossAxisAlignment": CrossAxisAlignment.start,
                "children": [
                  new Text({
                    "maxLines": 2,
                    "overflow": TextOverflow.ellipsis,
                    "style": (this.__k42 || (this.__k42 = new TextStyle({
                      "color": MpColors.ink,
                      "fontSize": 14,
                      "fontWeight": FontWeight.w700
                    }))),
                    "data": deal.title
                  }),
                  (this.__k28 || (this.__k28 = new SizedBox({
                    "height": 8
                  }))),
                  new Row({
                    "children": [
                      new Text({
                        "style": (this.__k43 || (this.__k43 = new TextStyle({
                          "color": MpColors.red,
                          "fontSize": 17,
                          "fontWeight": FontWeight.w800
                        }))),
                        "data": "¥" + deal.price
                      }),
                      (this.__k44 || (this.__k44 = new SizedBox({
                        "width": 5
                      }))),
                      new Text({
                        "style": (this.__k45 || (this.__k45 = new TextStyle({
                          "color": MpColors.sub,
                          "decoration": TextDecoration.lineThrough,
                          "fontSize": 11
                        }))),
                        "data": "¥" + deal.oldPrice
                      }),
                      (this.__k7 || (this.__k7 = new Spacer({}))),
                      new Container({
                        "padding": (this.__k46 || (this.__k46 = EdgeInsets.symmetric({
                          "horizontal": 12,
                          "vertical": 6
                        }))),
                        "decoration": new BoxDecoration({
                          "color": (this.__k29 || (this.__k29 = new Color({
                            "value": 0xFFFFF1E6
                          }))),
                          "borderRadius": BorderRadius.circular({
                            "radius": 14
                          })
                        }),
                        "child": (this.__k47 || (this.__k47 = new Text({
                          "data": "立即抢",
                          "style": new TextStyle({
                            "fontSize": 12,
                            "fontWeight": FontWeight.w800,
                            "color": new Color({
                              "value": 0xFFFF6B00
                            })
                          })
                        })))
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
  _ruleCard() {
    return new MpSection({
      "margin": (this.__k48 || (this.__k48 = EdgeInsets.only({
        "top": 8
      }))),
      "padding": (this.__k49 || (this.__k49 = EdgeInsets.fromLTRB({
        "bottom": 14,
        "left": 14,
        "right": 14,
        "top": 14
      }))),
      "child": new Column({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          new Text({
            "style": new TextStyle({
              "fontSize": 14,
              "fontWeight": FontWeight.w800,
              "color": MpColors.ink
            }),
            "data": "活动说明"
          }),
          new SizedBox({
            "height": 8
          }),
          new Text({
            "style": new TextStyle({
              "fontSize": 12,
              "height": 1.7,
              "color": MpColors.sub
            }),
            "data": "1. 神券节券包每天 10:00 限量发放，先到先得；\n" + "2. 每张券每人限领 1 张，领取后自动进入「我的-优惠券」；\n" + "3. 券可与商家会员折扣叠加，不与其他平台补贴券同享；\n" + "4. 未使用的券到期自动失效，不支持延期。"
          })
        ]
      })
    });
  }
}
CouponPage._coupons = [new _CouponItem({amount: "5", threshold: "满 30 元可用", scope: "全站通用 · 团购/外卖/闪购", expire: "11.30 到期"}), new _CouponItem({amount: "20", threshold: "满 100 元可用", scope: "限大牌自助 / 到店餐饮", expire: "11.30 到期"}), new _CouponItem({amount: "15", threshold: "新客首单立减", scope: "限神券节会场套餐", expire: "领取后 7 天有效"})];
CouponPage._deals = [new _CouponDeal({title: "欢乐牧场主题自助料理（双人畅吃）", image: "assets/buffet.jpg", price: 149, oldPrice: 298, tag: "5 折"}), new _CouponDeal({title: "惠锅单人牛肉无限续自助火锅", image: "assets/tuangou_hero.jpg", price: 58, oldPrice: 276, tag: "2.2 折"}), new _CouponDeal({title: "宝记烧烤 2 人夜宵烤串套餐", image: "assets/skewers.jpg", price: 68, oldPrice: 128, tag: "5.3 折"})];

