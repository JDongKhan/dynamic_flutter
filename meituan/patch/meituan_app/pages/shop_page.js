// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/pages/shop_page.dart 自动生成
// 重新生成：dart run build_runner build

import { MpColors } from '../widgets/mp_ui.js';
import { AppNavigator } from '../base/app_navigator.js';
import { GoodsStore } from '../viewmodels/goods_vm.js';
import { MpSection } from '../widgets/mp_ui.js';
import { MpThumb } from '../widgets/mp_ui.js';
import { Alignment, BorderRadius, BoxDecoration, BoxFit, BoxShape, Color, Colors, Column, Container, CrossAxisAlignment, DecoratedBox, Divider, EdgeInsets, Expanded, FontWeight, Icon, Icons, Image, InkWell, LinearGradient, ListView, Padding, Positioned, Radius, Row, SafeArea, Scaffold, SizedBox, Spacer, Stack, StatelessWidget, Text, TextDecoration, TextOverflow, TextStyle, double } from '../../flutter.js';

// 模型 _ShopReview
export class _ShopReview {
  constructor(args) {
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.name = (args && args.name !== undefined) ? args.name : '';
    this.stars = (args && args.stars !== undefined) ? args.stars : '';
    this.text = (args && args.text !== undefined) ? args.text : '';
  }
}

// 模型 _ShopDeal
export class _ShopDeal {
  constructor(args) {
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.title = (args && args.title !== undefined) ? args.title : '';
    this.image = (args && args.image !== undefined) ? args.image : '';
    this.price = (args && args.price !== undefined) ? args.price : 0;
    this.oldPrice = (args && args.oldPrice !== undefined) ? args.oldPrice : 0;
    this.sold = (args && args.sold !== undefined) ? args.sold : '';
    this.desc = (args && args.desc !== undefined) ? args.desc : '';
  }
}

// 组件 ShopPage
export class ShopPage extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return new Scaffold({
      "backgroundColor": MpColors.bg,
      "body": new Column({
        "children": [
          new Expanded({
            "child": new ListView({
              "padding": EdgeInsets.zero,
              "children": [
                this._hero(),
                this._infoCard(),
                this._dealSection(),
                this._reviewSection(),
                (this.__k0 || (this.__k0 = new SizedBox({
                  "height": 12
                })))
              ]
            })
          }),
          this._bottomBar()
        ]
      })
    });
  }
  _hero() {
    return new Stack({
      "children": [
        Image.asset({
          "width": double.infinity,
          "height": 200,
          "fit": BoxFit.cover,
          "name": "assets/skewers.jpg"
        }),
        Positioned.fill({
          "child": new DecoratedBox({
            "decoration": (this.__k1 || (this.__k1 = new BoxDecoration({
              "gradient": new LinearGradient({
                "begin": Alignment.topCenter,
                "end": Alignment.bottomCenter,
                "colors": [
                  new Color({
                    "value": 0x66000000
                  }),
                  new Color({
                    "value": 0x00000000
                  }),
                  new Color({
                    "value": 0x88000000
                  })
                ],
                "stops": [
                  0.0,
                  0.5,
                  1.0
                ]
              })
            })))
          })
        }),
        Positioned.fill({
          "child": new SafeArea({
            "bottom": false,
            "child": new Padding({
              "padding": (this.__k2 || (this.__k2 = EdgeInsets.fromLTRB({
                "bottom": 0,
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
                        "child": new Container({
                          "width": 32,
                          "height": 32,
                          "alignment": Alignment.center,
                          "decoration": (this.__k3 || (this.__k3 = new BoxDecoration({
                            "color": new Color({
                              "value": 0x66000000
                            }),
                            "shape": BoxShape.circle
                          }))),
                          "child": (this.__k4 || (this.__k4 = new Icon({
                            "color": Colors.white,
                            "icon": Icons.arrow_back_ios_new_rounded,
                            "size": 16
                          })))
                        })
                      }),
                      (this.__k5 || (this.__k5 = new Spacer({})))
                    ]
                  }),
                  (this.__k5 || (this.__k5 = new Spacer({}))),
                  (this.__k6 || (this.__k6 = new Text({
                    "data": "烧烤 · 夜宵 · 精酿",
                    "style": new TextStyle({
                      "fontSize": 11,
                      "color": new Color({
                        "value": 0xE6FFFFFF
                      })
                    })
                  }))),
                  (this.__k7 || (this.__k7 = new SizedBox({
                    "height": 2
                  })))
                ]
              })
            })
          })
        }),
        new Positioned({
          "left": 12,
          "bottom": 0,
          "child": new Container({
            "padding": (this.__k8 || (this.__k8 = EdgeInsets.symmetric({
              "horizontal": 10,
              "vertical": 5
            }))),
            "decoration": (this.__k9 || (this.__k9 = new BoxDecoration({
              "borderRadius": BorderRadius.vertical({
                "top": Radius.circular({
                  "radius": 8
                })
              }),
              "color": new Color({
                "value": 0xFFFFD400
              })
            }))),
            "child": (this.__k10 || (this.__k10 = new Text({
              "data": "月售 3200+ · 月苑夜宵榜第 1",
              "style": new TextStyle({
                "fontSize": 11,
                "fontWeight": FontWeight.w700,
                "color": new Color({
                  "value": 0xFF3D2F00
                })
              })
            })))
          })
        })
      ]
    });
  }
  _infoCard() {
    return new MpSection({
      "margin": (this.__k11 || (this.__k11 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 8,
        "right": 8,
        "top": 8
      }))),
      "padding": (this.__k12 || (this.__k12 = EdgeInsets.fromLTRB({
        "bottom": 14,
        "left": 14,
        "right": 14,
        "top": 14
      }))),
      "child": new Column({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          (this.__k13 || (this.__k13 = new Text({
            "data": "宝记烧烤（月苑店）",
            "style": new TextStyle({
              "fontSize": 18,
              "fontWeight": FontWeight.w800,
              "color": MpColors.ink
            })
          }))),
          (this.__k14 || (this.__k14 = new SizedBox({
            "height": 8
          }))),
          new Row({
            "children": [
              new Text({
                "style": new TextStyle({
                  "fontSize": 15,
                  "fontWeight": FontWeight.w800,
                  "color": new Color({
                    "value": 0xFFFF8A00
                  })
                }),
                "data": "4.7"
              }),
              new SizedBox({
                "width": 6
              }),
              new Text({
                "style": new TextStyle({
                  "fontSize": 11,
                  "color": new Color({
                    "value": 0xFFFF8A00
                  })
                }),
                "data": "★★★★★"
              }),
              new SizedBox({
                "width": 8
              }),
              new Text({
                "style": new TextStyle({
                  "fontSize": 11,
                  "color": MpColors.sub
                }),
                "data": "口味 4.8 · 服务 4.6 · 环境 4.5"
              })
            ]
          }),
          (this.__k0 || (this.__k0 = new SizedBox({
            "height": 12
          }))),
          new Divider({
            "height": 1,
            "color": MpColors.line
          }),
          (this.__k0 || (this.__k0 = new SizedBox({
            "height": 12
          }))),
          this._infoRow(Icons.place_outlined, "玄武区月苑西路 12 号（月苑地铁站 1 号口步行 260 米）"),
          (this.__k14 || (this.__k14 = new SizedBox({
            "height": 8
          }))),
          this._infoRow(Icons.schedule_rounded, "营业时间 17:00 - 次日 02:00"),
          (this.__k14 || (this.__k14 = new SizedBox({
            "height": 8
          }))),
          this._infoRow(Icons.local_fire_department_outlined, "堂食 · 到店自取 · 可开发票"),
          (this.__k0 || (this.__k0 = new SizedBox({
            "height": 12
          }))),
          new Row({
            "children": [
              this._miniButton("📞 电话", false),
              (this.__k15 || (this.__k15 = new SizedBox({
                "width": 8
              }))),
              this._miniButton("🧭 导航", false),
              (this.__k15 || (this.__k15 = new SizedBox({
                "width": 8
              }))),
              this._miniButton("🪑 在线排队", true)
            ]
          })
        ]
      })
    });
  }
  _infoRow(icon, text) {
    return new Row({
      "crossAxisAlignment": CrossAxisAlignment.start,
      "children": [
        new Icon({
          "size": 14,
          "color": MpColors.sub,
          "icon": icon
        }),
        (this.__k16 || (this.__k16 = new SizedBox({
          "width": 6
        }))),
        new Expanded({
          "child": new Text({
            "style": (this.__k17 || (this.__k17 = new TextStyle({
              "color": new Color({
                "value": 0xFF555555
              }),
              "fontSize": 12,
              "height": 1.5
            }))),
            "data": text
          })
        })
      ]
    });
  }
  _miniButton(text, primary) {
    return new Container({
      "padding": (this.__k18 || (this.__k18 = EdgeInsets.symmetric({
        "horizontal": 12,
        "vertical": 6
      }))),
      "decoration": new BoxDecoration({
        "color": primary ? MpColors.yellowSoft : (this.__k19 || (this.__k19 = new Color({
          "value": 0xFFF7F7F7
        }))),
        "borderRadius": BorderRadius.circular({
          "radius": 14
        })
      }),
      "child": new Text({
        "style": new TextStyle({
          "fontSize": 12,
          "fontWeight": FontWeight.w600,
          "color": primary ? (this.__k20 || (this.__k20 = new Color({
            "value": 0xFF8A6A00
          }))) : (this.__k21 || (this.__k21 = new Color({
            "value": 0xFF555555
          })))
        }),
        "data": text
      })
    });
  }
  _dealSection() {
    const rows = [];
    for (let i = 0; (i < ShopPage._deals.length); (i++)) {
      rows.add(this._dealRow(ShopPage._deals[i]));
    }
    return new Column({
      "crossAxisAlignment": CrossAxisAlignment.start,
      "children": [
        (this.__k22 || (this.__k22 = new Padding({
          "child": new Row({
            "children": [
              new Text({
                "style": new TextStyle({
                  "fontSize": 15,
                  "fontWeight": FontWeight.w800,
                  "color": MpColors.ink
                }),
                "data": "店内团购"
              }),
              new SizedBox({
                "width": 6
              }),
              new Text({
                "style": new TextStyle({
                  "fontSize": 11,
                  "color": MpColors.sub
                }),
                "data": "12 个套餐"
              })
            ]
          }),
          "padding": EdgeInsets.fromLTRB({
            "left": 12,
            "top": 16,
            "right": 12,
            "bottom": 8
          })
        }))),
        ...(() => { var out = []; for (let i = 0; (i < rows.length); (i++)) { out.push.apply(out, [rows[i]]); } return out; })()
      ]
    });
  }
  _dealRow(deal) {
    return new MpSection({
      "margin": (this.__k23 || (this.__k23 = EdgeInsets.only({
        "bottom": 8
      }))),
      "padding": (this.__k24 || (this.__k24 = EdgeInsets.all({
        "value": 10
      }))),
      "child": new InkWell({
        "onTap": () => { return GoodsStore.vm.open(deal.title, deal.image, "团购", deal.desc, "宝记烧烤（月苑店）", deal.price); },
        "child": new Row({
          "children": [
            new MpThumb({
              "image": deal.image,
              "width": 86,
              "height": 86,
              "radius": 10
            }),
            (this.__k25 || (this.__k25 = new SizedBox({
              "width": 10
            }))),
            new Expanded({
              "child": new Column({
                "crossAxisAlignment": CrossAxisAlignment.start,
                "children": [
                  new Text({
                    "maxLines": 2,
                    "overflow": TextOverflow.ellipsis,
                    "style": (this.__k26 || (this.__k26 = new TextStyle({
                      "color": MpColors.ink,
                      "fontSize": 14,
                      "fontWeight": FontWeight.w700
                    }))),
                    "data": deal.title
                  }),
                  (this.__k27 || (this.__k27 = new SizedBox({
                    "height": 4
                  }))),
                  new Text({
                    "maxLines": 1,
                    "overflow": TextOverflow.ellipsis,
                    "style": (this.__k28 || (this.__k28 = new TextStyle({
                      "color": MpColors.sub,
                      "fontSize": 11
                    }))),
                    "data": deal.desc
                  }),
                  (this.__k14 || (this.__k14 = new SizedBox({
                    "height": 8
                  }))),
                  new Row({
                    "children": [
                      new Text({
                        "style": (this.__k29 || (this.__k29 = new TextStyle({
                          "color": MpColors.red,
                          "fontSize": 17,
                          "fontWeight": FontWeight.w800
                        }))),
                        "data": "¥" + deal.price
                      }),
                      (this.__k30 || (this.__k30 = new SizedBox({
                        "width": 5
                      }))),
                      new Text({
                        "style": (this.__k31 || (this.__k31 = new TextStyle({
                          "color": MpColors.sub,
                          "decoration": TextDecoration.lineThrough,
                          "fontSize": 11
                        }))),
                        "data": "¥" + deal.oldPrice
                      }),
                      (this.__k5 || (this.__k5 = new Spacer({}))),
                      new Text({
                        "style": (this.__k28 || (this.__k28 = new TextStyle({
                          "color": MpColors.sub,
                          "fontSize": 11
                        }))),
                        "data": deal.sold
                      }),
                      (this.__k15 || (this.__k15 = new SizedBox({
                        "width": 8
                      }))),
                      new Container({
                        "padding": (this.__k18 || (this.__k18 = EdgeInsets.symmetric({
                          "horizontal": 12,
                          "vertical": 6
                        }))),
                        "decoration": new BoxDecoration({
                          "color": MpColors.yellow,
                          "borderRadius": BorderRadius.circular({
                            "radius": 14
                          })
                        }),
                        "child": (this.__k32 || (this.__k32 = new Text({
                          "data": "抢购",
                          "style": new TextStyle({
                            "fontSize": 12,
                            "fontWeight": FontWeight.w800,
                            "color": new Color({
                              "value": 0xFF3D2F00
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
  _reviewSection() {
    const rows = [];
    for (let i = 0; (i < ShopPage._reviews.length); (i++)) {
      rows.add(this._reviewRow(ShopPage._reviews[i]));
    }
    return new MpSection({
      "margin": (this.__k33 || (this.__k33 = EdgeInsets.only({
        "top": 8
      }))),
      "padding": (this.__k34 || (this.__k34 = EdgeInsets.fromLTRB({
        "bottom": 6,
        "left": 14,
        "right": 14,
        "top": 14
      }))),
      "child": new Column({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          new Row({
            "children": [
              new Text({
                "style": new TextStyle({
                  "fontSize": 15,
                  "fontWeight": FontWeight.w800,
                  "color": MpColors.ink
                }),
                "data": "网友评价"
              }),
              new SizedBox({
                "width": 6
              }),
              new Text({
                "style": new TextStyle({
                  "fontSize": 11,
                  "color": MpColors.sub
                }),
                "data": "共 1286 条"
              })
            ]
          }),
          ...(() => { var out = []; for (let i = 0; (i < rows.length); (i++)) { out.push.apply(out, [rows[i]]); } return out; })()
        ]
      })
    });
  }
  _reviewRow(review) {
    return new Padding({
      "padding": (this.__k35 || (this.__k35 = EdgeInsets.only({
        "top": 12
      }))),
      "child": new Column({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          new Row({
            "children": [
              new Container({
                "width": 24,
                "height": 24,
                "alignment": Alignment.center,
                "decoration": (this.__k36 || (this.__k36 = new BoxDecoration({
                  "color": new Color({
                    "value": 0xFFFFF1E6
                  }),
                  "shape": BoxShape.circle
                }))),
                "child": new Text({
                  "style": (this.__k37 || (this.__k37 = new TextStyle({
                    "color": new Color({
                      "value": 0xFFFF6B00
                    }),
                    "fontSize": 11,
                    "fontWeight": FontWeight.w700
                  }))),
                  "data": review.name.substring(0, 1)
                })
              }),
              (this.__k16 || (this.__k16 = new SizedBox({
                "width": 6
              }))),
              new Text({
                "style": (this.__k38 || (this.__k38 = new TextStyle({
                  "color": new Color({
                    "value": 0xFF555555
                  }),
                  "fontSize": 12
                }))),
                "data": review.name
              }),
              (this.__k16 || (this.__k16 = new SizedBox({
                "width": 6
              }))),
              new Text({
                "style": (this.__k39 || (this.__k39 = new TextStyle({
                  "color": new Color({
                    "value": 0xFFFF8A00
                  }),
                  "fontSize": 10
                }))),
                "data": review.stars
              })
            ]
          }),
          (this.__k40 || (this.__k40 = new SizedBox({
            "height": 6
          }))),
          new Text({
            "style": (this.__k41 || (this.__k41 = new TextStyle({
              "color": new Color({
                "value": 0xFF555555
              }),
              "fontSize": 12,
              "height": 1.6
            }))),
            "data": review.text
          })
        ]
      })
    });
  }
  _bottomBar() {
    return new Container({
      "color": (this.__k42 || (this.__k42 = new Color({
        "value": 0xFFFFFFFF
      }))),
      "child": new SafeArea({
        "top": false,
        "child": new Padding({
          "padding": (this.__k43 || (this.__k43 = EdgeInsets.fromLTRB({
            "bottom": 8,
            "left": 12,
            "right": 12,
            "top": 8
          }))),
          "child": new Row({
            "children": [
              new Column({
                "children": [
                  new Icon({
                    "size": 18,
                    "color": new Color({
                      "value": 0xFF555555
                    }),
                    "icon": Icons.favorite_border_rounded
                  }),
                  new SizedBox({
                    "height": 2
                  }),
                  new Text({
                    "style": new TextStyle({
                      "fontSize": 10,
                      "color": new Color({
                        "value": 0xFF555555
                      })
                    }),
                    "data": "收藏"
                  })
                ]
              }),
              (this.__k44 || (this.__k44 = new SizedBox({
                "width": 14
              }))),
              new Expanded({
                "child": new InkWell({
                  "onTap": () => AppNavigator.openPage("/tuangou"),
                  "child": new Container({
                    "height": 42,
                    "decoration": new BoxDecoration({
                      "gradient": (this.__k45 || (this.__k45 = new LinearGradient({
                        "colors": [
                          new Color({
                            "value": 0xFFFFD400
                          }),
                          new Color({
                            "value": 0xFFFFC300
                          })
                        ]
                      }))),
                      "borderRadius": BorderRadius.circular({
                        "radius": 21
                      })
                    }),
                    "alignment": Alignment.center,
                    "child": (this.__k46 || (this.__k46 = new Text({
                      "data": "查看全部 12 个团购",
                      "style": new TextStyle({
                        "fontSize": 14,
                        "fontWeight": FontWeight.w800,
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
      })
    });
  }
}
ShopPage._deals = [new _ShopDeal({title: "【2 人夜宵】烤串 40 串 + 啤酒 2 瓶", image: "assets/skewers.jpg", price: 68, oldPrice: 128, sold: "已售 1.2 万+", desc: "含羊肉串 20 串 / 鸡翅 4 个 / 烤茄子 / 精酿 2 瓶"}), new _ShopDeal({title: "【4 人聚会】烤肉拼盘 + 小食 4 份", image: "assets/meat_platter.jpg", price: 158, oldPrice: 298, sold: "已售 6800+", desc: "含牛小排 / 五花肉 / 烤蔬菜拼盘 / 毛豆花生"}), new _ShopDeal({title: "【单人】烤串 12 串 + 主食 1 份", image: "assets/ribs.jpg", price: 29.9, oldPrice: 58, sold: "已售 2.4 万+", desc: "含羊肉串 6 串 / 鸡心 2 串 / 烤馒头片 / 酸梅汤"})];
ShopPage._reviews = [new _ShopReview({name: "吃货小陈", stars: "★★★★★", text: "烤串火候刚好，羊肉不膻，啤酒冰得够透，十一点多去还排了 10 分钟队。"}), new _ShopReview({name: "Veggie_Li", stars: "★★★★☆", text: "烤茄子和烤蔬菜比肉还好吃，就是店里有点吵，适合朋友聚会。"})];

