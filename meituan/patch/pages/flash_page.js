// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/pages/flash_page.dart 自动生成
// 重新生成：dart run build_runner build

import { MpColors } from '../widgets/mp_ui.js';
import { AppNavigator } from '../base/app_navigator.js';
import { MpSubNav } from '../widgets/mp_ui.js';
import { MpThumb } from '../widgets/mp_ui.js';
import { MpSection } from '../widgets/mp_ui.js';
import { Alignment, AspectRatio, Axis, BorderRadius, BoxDecoration, BoxFit, BoxShadow, BoxShape, ClipRRect, Color, Colors, Column, Container, CrossAxisAlignment, EdgeInsets, Expanded, FontWeight, Icon, IconButton, Icons, Image, LinearGradient, ListView, Offset, Padding, Positioned, Radius, Row, SafeArea, Scaffold, SingleChildScrollView, SizedBox, Spacer, Stack, StatelessWidget, Text, TextDecoration, TextOverflow, TextSpan, TextStyle } from '../flutter.js';

// 模型 _Goods
export class _Goods {
  constructor(args) {
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.image = (args && args.image !== undefined) ? args.image : '';
    this.name = (args && args.name !== undefined) ? args.name : '';
    this.price = (args && args.price !== undefined) ? args.price : '';
    this.oldPrice = (args && args.oldPrice !== undefined) ? args.oldPrice : null;
  }
}

// 组件 FlashPage
export class FlashPage extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return new Scaffold({
      "backgroundColor": MpColors.bg,
      "body": new Stack({
        "children": [
          new Column({
            "children": [
              (this.__k0 || (this.__k0 = new _FlashHeader({}))),
              new Expanded({
                "child": new ListView({
                  "padding": (this.__k1 || (this.__k1 = EdgeInsets.only({
                    "bottom": 10
                  }))),
                  "children": [
                    new _TodayDeals({}),
                    new _FlashCats({}),
                    new _FlashFilter({}),
                    new _FlashStore({
                      "thumb": "assets/veg.jpg",
                      "thumbBadge": "火锅季",
                      "brand": "美团自营",
                      "brandColor": new Color({
                        "value": 0xFFFF6B00
                      }),
                      "name": "小象超市（玄武红山店）",
                      "delivery": "商家自配",
                      "rating": "4.6分",
                      "start": "起送¥19.8",
                      "free": "满¥35免配送费",
                      "distance": "3.0km",
                      "sold": "月售8000+",
                      "coupon": "¥6",
                      "couponDesc": "满79可用 · 全店通用",
                      "goods": [
                        new _Goods({
                          "image": "assets/meat_platter.jpg",
                          "name": "原切牛肉卷",
                          "price": "48.9",
                          "oldPrice": "¥68"
                        }),
                        new _Goods({
                          "image": "assets/tomato_mix.jpg",
                          "name": "缤纷小番茄 400g",
                          "price": "17.31",
                          "oldPrice": "¥27"
                        }),
                        new _Goods({
                          "image": "assets/tomato_plain.jpg",
                          "name": "千禧小番茄 500g",
                          "price": "4.69",
                          "oldPrice": "¥7.9"
                        }),
                        new _Goods({
                          "image": "assets/skewers.jpg",
                          "name": "烧烤肉串",
                          "price": "16.8",
                          "oldPrice": "¥28"
                        })
                      ]
                    }),
                    new _FlashStore({
                      "thumb": "assets/burger.jpg",
                      "brand": "品牌",
                      "brandColor": new Color({
                        "value": 0xFF2F7BFF
                      }),
                      "name": "好想来品牌零食（花园路店）",
                      "delivery": "美团配送",
                      "rating": "4.4分",
                      "start": "起送¥20",
                      "free": "满¥20免配送费",
                      "distance": "1.8km",
                      "sold": "月售3000+",
                      "goods": [
                        new _Goods({
                          "image": "assets/lemonade.jpg",
                          "name": "冰鲜柠檬水",
                          "price": "6.9"
                        }),
                        new _Goods({
                          "image": "assets/burger.jpg",
                          "name": "香辣鸡腿堡",
                          "price": "12.9"
                        }),
                        new _Goods({
                          "image": "assets/duck.jpg",
                          "name": "烤鸭半只",
                          "price": "29.9"
                        }),
                        new _Goods({
                          "image": "assets/latte.jpg",
                          "name": "茉莉拿铁",
                          "price": "9.9"
                        })
                      ]
                    }),
                    new SizedBox({
                      "height": 8
                    })
                  ]
                })
              }),
              (this.__k2 || (this.__k2 = new MpSubNav({
                "active": 0,
                "items": [
                  "⚡|闪购",
                  "🧧|奥雪生日会",
                  "🎟️|神券",
                  "🏠|宅家",
                  "📋|订单"
                ]
              })))
            ]
          }),
          (this.__k3 || (this.__k3 = new Positioned({
            "bottom": 96,
            "child": new _CartFab({}),
            "right": 14
          })))
        ]
      })
    });
  }
}

// 组件 _CartFab
export class _CartFab extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return new Container({
      "width": 52,
      "height": 52,
      "decoration": new BoxDecoration({
        "color": (this.__k0 || (this.__k0 = new Color({
          "value": 0xFFFFFFFF
        }))),
        "shape": BoxShape.circle,
        "boxShadow": [
          new BoxShadow({
            "color": (this.__k1 || (this.__k1 = new Color({
              "value": 0x26000000
            }))),
            "blurRadius": 10,
            "offset": (this.__k2 || (this.__k2 = new Offset({
              "dx": 0,
              "dy": 4
            })))
          })
        ]
      }),
      "alignment": Alignment.center,
      "child": (this.__k3 || (this.__k3 = new Text({
        "data": "🛒",
        "style": new TextStyle({
          "fontSize": 22
        })
      })))
    });
  }
}

// 组件 _FlashStore
export class _FlashStore extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.thumb = (args && args.thumb !== undefined) ? args.thumb : '';
    this.name = (args && args.name !== undefined) ? args.name : '';
    this.brand = (args && args.brand !== undefined) ? args.brand : '';
    this.brandColor = (args && args.brandColor !== undefined) ? args.brandColor : null;
    this.delivery = (args && args.delivery !== undefined) ? args.delivery : '';
    this.rating = (args && args.rating !== undefined) ? args.rating : '';
    this.start = (args && args.start !== undefined) ? args.start : '';
    this.free = (args && args.free !== undefined) ? args.free : '';
    this.distance = (args && args.distance !== undefined) ? args.distance : '';
    this.sold = (args && args.sold !== undefined) ? args.sold : '';
    this.goods = (args && args.goods !== undefined) ? args.goods : [];
    this.thumbBadge = (args && args.thumbBadge !== undefined) ? args.thumbBadge : null;
    this.coupon = (args && args.coupon !== undefined) ? args.coupon : null;
    this.couponDesc = (args && args.couponDesc !== undefined) ? args.couponDesc : null;
  }
  build(context) {
    return new Container({
      "margin": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
        "bottom": 8,
        "left": 8,
        "right": 8,
        "top": 0
      }))),
      "padding": (this.__k1 || (this.__k1 = EdgeInsets.all({
        "value": 12
      }))),
      "decoration": new BoxDecoration({
        "color": (this.__k2 || (this.__k2 = new Color({
          "value": 0xFFFFFFFF
        }))),
        "borderRadius": BorderRadius.circular({
          "radius": 12
        })
      }),
      "child": new Column({
        "children": [
          new Row({
            "crossAxisAlignment": CrossAxisAlignment.start,
            "children": [
              new Stack({
                "children": [
                  new MpThumb({
                    "image": this.thumb,
                    "width": 56,
                    "height": 56,
                    "radius": 8
                  }),
                  ...((__nn(this.thumbBadge) != null) ? [new Positioned({
                      "left": 0,
                      "bottom": 0,
                      "child": new Container({
                        "padding": (this.__k3 || (this.__k3 = EdgeInsets.symmetric({
                          "horizontal": 3,
                          "vertical": 1
                        }))),
                        "decoration": (this.__k4 || (this.__k4 = new BoxDecoration({
                          "borderRadius": BorderRadius.only({
                            "bottomLeft": Radius.circular({
                              "radius": 8
                            })
                          }),
                          "color": new Color({
                            "value": 0xCCFF4B2B
                          })
                        }))),
                        "child": new Text({
                          "style": (this.__k5 || (this.__k5 = new TextStyle({
                            "color": Colors.white,
                            "fontSize": 7.5
                          }))),
                          "data": this.thumbBadge
                        })
                      })
                    })] : [])
                ]
              }),
              (this.__k6 || (this.__k6 = new SizedBox({
                "width": 9
              }))),
              new Expanded({
                "child": new Column({
                  "crossAxisAlignment": CrossAxisAlignment.start,
                  "children": [
                    new Row({
                      "children": [
                        new Container({
                          "margin": (this.__k7 || (this.__k7 = EdgeInsets.only({
                            "right": 4
                          }))),
                          "padding": (this.__k3 || (this.__k3 = EdgeInsets.symmetric({
                            "horizontal": 3,
                            "vertical": 1
                          }))),
                          "decoration": new BoxDecoration({
                            "color": (this.__k8 || (this.__k8 = new Color({
                              "value": 0xFFFFF1E6
                            }))),
                            "borderRadius": BorderRadius.circular({
                              "radius": 3
                            })
                          }),
                          "child": new Text({
                            "style": new TextStyle({
                              "fontSize": 8.5,
                              "color": this.brandColor
                            }),
                            "data": this.brand
                          })
                        }),
                        new Expanded({
                          "child": new Text({
                            "maxLines": 1,
                            "overflow": TextOverflow.ellipsis,
                            "style": (this.__k9 || (this.__k9 = new TextStyle({
                              "fontSize": 13.5,
                              "fontWeight": FontWeight.w700
                            }))),
                            "data": this.name
                          })
                        }),
                        new Container({
                          "margin": (this.__k10 || (this.__k10 = EdgeInsets.only({
                            "left": 4
                          }))),
                          "padding": (this.__k3 || (this.__k3 = EdgeInsets.symmetric({
                            "horizontal": 3,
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
                                "value": 0xFF888888
                              }),
                              "fontSize": 8
                            }))),
                            "data": this.delivery
                          })
                        })
                      ]
                    }),
                    (this.__k13 || (this.__k13 = new SizedBox({
                      "height": 4
                    }))),
                    Text.rich({
                      "style": (this.__k16 || (this.__k16 = new TextStyle({
                        "fontSize": 9.5
                      }))),
                      "textSpan": new TextSpan({
                        "children": [
                          new TextSpan({
                            "text": this.rating,
                            "style": (this.__k14 || (this.__k14 = new TextStyle({
                              "color": new Color({
                                "value": 0xFFFF6B00
                              }),
                              "fontWeight": FontWeight.w700
                            })))
                          }),
                          new TextSpan({
                            "text": "  " + this.start + "  " + this.free,
                            "style": (this.__k15 || (this.__k15 = new TextStyle({
                              "color": new Color({
                                "value": 0xFF777777
                              })
                            })))
                          })
                        ]
                      })
                    }),
                    (this.__k17 || (this.__k17 = new SizedBox({
                      "height": 3
                    }))),
                    new Row({
                      "children": [
                        (this.__k18 || (this.__k18 = new Expanded({
                          "child": new Text({
                            "maxLines": 1,
                            "overflow": TextOverflow.ellipsis,
                            "style": new TextStyle({
                              "fontSize": 9,
                              "color": new Color({
                                "value": 0xFFAAAAAA
                              })
                            }),
                            "data": "近期下单用户好评不断"
                          })
                        }))),
                        new Text({
                          "style": (this.__k19 || (this.__k19 = new TextStyle({
                            "color": new Color({
                              "value": 0xFF777777
                            }),
                            "fontSize": 9
                          }))),
                          "data": this.distance
                        }),
                        (this.__k20 || (this.__k20 = new SizedBox({
                          "width": 5
                        }))),
                        new Text({
                          "style": (this.__k19 || (this.__k19 = new TextStyle({
                            "color": new Color({
                              "value": 0xFF777777
                            }),
                            "fontSize": 9
                          }))),
                          "data": this.sold
                        })
                      ]
                    })
                  ]
                })
              })
            ]
          }),
          ...((__nn(this.coupon) != null) ? [new Container({
              "margin": (this.__k21 || (this.__k21 = EdgeInsets.only({
                "top": 9
              }))),
              "padding": (this.__k22 || (this.__k22 = EdgeInsets.symmetric({
                "horizontal": 9,
                "vertical": 7
              }))),
              "decoration": new BoxDecoration({
                "color": (this.__k23 || (this.__k23 = new Color({
                  "value": 0xFFFFF7F5
                }))),
                "borderRadius": BorderRadius.circular({
                  "radius": 8
                })
              }),
              "child": new Row({
                "children": [
                  new Text({
                    "style": (this.__k24 || (this.__k24 = new TextStyle({
                      "color": new Color({
                        "value": 0xFFFF3B2F
                      }),
                      "fontSize": 15,
                      "fontWeight": FontWeight.w700
                    }))),
                    "data": this.coupon
                  }),
                  (this.__k25 || (this.__k25 = new SizedBox({
                    "width": 7
                  }))),
                  new Expanded({
                    "child": new Text({
                      "style": (this.__k26 || (this.__k26 = new TextStyle({
                        "color": new Color({
                          "value": 0xFFFF6B00
                        }),
                        "fontSize": 9
                      }))),
                      "data": this.couponDesc
                    })
                  }),
                  new Container({
                    "padding": (this.__k27 || (this.__k27 = EdgeInsets.symmetric({
                      "horizontal": 8,
                      "vertical": 3
                    }))),
                    "decoration": new BoxDecoration({
                      "color": (this.__k28 || (this.__k28 = new Color({
                        "value": 0xFFFF3B2F
                      }))),
                      "borderRadius": BorderRadius.circular({
                        "radius": 10
                      })
                    }),
                    "child": (this.__k29 || (this.__k29 = new Text({
                      "data": "去领取",
                      "style": new TextStyle({
                        "fontSize": 9,
                        "color": Colors.white
                      })
                    })))
                  })
                ]
              })
            })] : []),
          (this.__k30 || (this.__k30 = new SizedBox({
            "height": 10
          }))),
          new Row({
            "crossAxisAlignment": CrossAxisAlignment.start,
            "children": [
              ...(() => { var out = []; for (let i = 0; (i < this.goods.length); (i++)) { out.push.apply(out, [...((i > 0) ? [(this.__k25 || (this.__k25 = new SizedBox({
                        "width": 7
                      })))] : []), new Expanded({
                      "child": new _GoodsCard({
                        "goods": this.goods[i]
                      })
                    })]); } return out; })()
            ]
          })
        ]
      })
    });
  }
}

// 组件 _GoodsCard
export class _GoodsCard extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.goods = (args && args.goods !== undefined) ? args.goods : null;
  }
  build(context) {
    return new Column({
      "crossAxisAlignment": CrossAxisAlignment.start,
      "children": [
        new ClipRRect({
          "borderRadius": BorderRadius.circular({
            "radius": 8
          }),
          "child": new AspectRatio({
            "aspectRatio": 1,
            "child": Image.asset({
              "fit": BoxFit.cover,
              "name": this.goods.image
            })
          })
        }),
        (this.__k0 || (this.__k0 = new SizedBox({
          "height": 4
        }))),
        new Text({
          "maxLines": 1,
          "overflow": TextOverflow.ellipsis,
          "style": (this.__k1 || (this.__k1 = new TextStyle({
            "color": new Color({
              "value": 0xFF555555
            }),
            "fontSize": 9.5
          }))),
          "data": this.goods.name
        }),
        Text.rich({
          "style": (this.__k4 || (this.__k4 = new TextStyle({
            "color": new Color({
              "value": 0xFFFF3B2F
            }),
            "fontSize": 13,
            "fontWeight": FontWeight.w700
          }))),
          "textSpan": new TextSpan({
            "children": [
              (this.__k2 || (this.__k2 = new TextSpan({
                "style": new TextStyle({
                  "fontSize": 8
                }),
                "text": "¥"
              }))),
              new TextSpan({
                "text": this.goods.price
              }),
              ...((this.goods.oldPrice != null) ? [new TextSpan({
                  "text": " " + this.goods.oldPrice,
                  "style": (this.__k3 || (this.__k3 = new TextStyle({
                    "color": new Color({
                      "value": 0xFFA6A6A6
                    }),
                    "decoration": TextDecoration.lineThrough,
                    "fontSize": 8,
                    "fontWeight": FontWeight.w400
                  })))
                })] : [])
            ]
          })
        })
      ]
    });
  }
}

// 组件 _FlashFilter
export class _FlashFilter extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return (this.__k0 || (this.__k0 = new SingleChildScrollView({
      "child": new Row({
        "children": [
          new Text({
            "style": new TextStyle({
              "fontSize": 12,
              "color": new Color({
                "value": 0xFF555555
              })
            }),
            "data": "综合排序"
          }),
          new SizedBox({
            "width": 14
          }),
          new Text({
            "style": new TextStyle({
              "fontSize": 12,
              "fontWeight": FontWeight.w700,
              "color": new Color({
                "value": 0xFFFF4B2B
              })
            }),
            "data": "神券商家"
          }),
          new SizedBox({
            "width": 14
          }),
          new Text({
            "style": new TextStyle({
              "fontSize": 12,
              "color": new Color({
                "value": 0xFF555555
              })
            }),
            "data": "15分钟达"
          }),
          new SizedBox({
            "width": 14
          }),
          new Text({
            "style": new TextStyle({
              "fontSize": 12,
              "color": new Color({
                "value": 0xFF555555
              })
            }),
            "data": "免配送费"
          }),
          new SizedBox({
            "width": 14
          }),
          new Text({
            "style": new TextStyle({
              "fontSize": 12,
              "color": new Color({
                "value": 0xFF555555
              })
            }),
            "data": "⚙"
          })
        ]
      }),
      "padding": EdgeInsets.symmetric({
        "horizontal": 12,
        "vertical": 9
      }),
      "scrollDirection": Axis.horizontal
    })));
  }
}

// 组件 _FlashCats
export class _FlashCats extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return new MpSection({
      "margin": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 8,
        "right": 8,
        "top": 8
      }))),
      "padding": (this.__k1 || (this.__k1 = EdgeInsets.symmetric({
        "horizontal": 4,
        "vertical": 10
      }))),
      "child": (this.__k2 || (this.__k2 = new Row({
        "children": [
          new Expanded({
            "child": new _FCat({
              "emoji": "⭐",
              "label": "附近商家",
              "color": new Color({
                "value": 0xFFFFF3D6
              })
            })
          }),
          new Expanded({
            "child": new _FCat({
              "emoji": "🏪",
              "label": "超市便利",
              "color": new Color({
                "value": 0xFFE8F4FF
              })
            })
          }),
          new Expanded({
            "child": new _FCat({
              "emoji": "🥬",
              "label": "蔬菜水果",
              "color": new Color({
                "value": 0xFFE9F8E8
              })
            })
          }),
          new Expanded({
            "child": new _FCat({
              "emoji": "🍷",
              "label": "名酒精酿",
              "color": new Color({
                "value": 0xFFFFEDE6
              })
            })
          }),
          new Expanded({
            "child": new _FCat({
              "emoji": "📱",
              "label": "手机家电",
              "color": new Color({
                "value": 0xFFF0E9FF
              })
            })
          }),
          new Expanded({
            "child": new _FCat({
              "emoji": "💄",
              "label": "美妆个护",
              "color": new Color({
                "value": 0xFFFFE9F3
              })
            })
          })
        ]
      })))
    });
  }
}

// 组件 _FCat
export class _FCat extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.emoji = (args && args.emoji !== undefined) ? args.emoji : '';
    this.label = (args && args.label !== undefined) ? args.label : '';
    this.color = (args && args.color !== undefined) ? args.color : null;
  }
  build(context) {
    return new Column({
      "children": [
        new Container({
          "width": 38,
          "height": 38,
          "decoration": new BoxDecoration({
            "color": this.color,
            "shape": BoxShape.circle
          }),
          "alignment": Alignment.center,
          "child": new Text({
            "style": (this.__k0 || (this.__k0 = new TextStyle({
              "fontSize": 19
            }))),
            "data": this.emoji
          })
        }),
        (this.__k1 || (this.__k1 = new SizedBox({
          "height": 4
        }))),
        new Text({
          "maxLines": 1,
          "style": (this.__k2 || (this.__k2 = new TextStyle({
            "color": new Color({
              "value": 0xFF444444
            }),
            "fontSize": 9
          }))),
          "data": this.label
        })
      ]
    });
  }
}

// 组件 _TodayDeals
export class _TodayDeals extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return new MpSection({
      "margin": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 8,
        "right": 8,
        "top": 8
      }))),
      "child": new Column({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          (this.__k1 || (this.__k1 = new Row({
            "children": [
              new Text({
                "style": new TextStyle({
                  "fontSize": 15,
                  "fontWeight": FontWeight.w700
                }),
                "data": "每日神价"
              }),
              new SizedBox({
                "width": 5
              }),
              new Text({
                "style": new TextStyle({
                  "fontSize": 8.5,
                  "color": new Color({
                    "value": 0xFFFF4B2B
                  })
                }),
                "data": "官方补贴 天天低价"
              }),
              new Spacer({}),
              new Text({
                "style": new TextStyle({
                  "fontSize": 9,
                  "color": new Color({
                    "value": 0xFFFF6B00
                  })
                }),
                "data": "12元优惠待领"
              })
            ]
          }))),
          (this.__k2 || (this.__k2 = new SizedBox({
            "height": 10
          }))),
          new Row({
            "crossAxisAlignment": CrossAxisAlignment.start,
            "children": [
              ...(() => { var out = []; for (let i = 0; (i < _TodayDeals._deals.length); (i++)) { out.push.apply(out, [...((i > 0) ? [(this.__k3 || (this.__k3 = new SizedBox({
                        "width": 7
                      })))] : []), new Expanded({
                      "child": new _DealProduct({
                        "image": _TodayDeals._deals[i].$1,
                        "price": _TodayDeals._deals[i].$2
                      })
                    })]); } return out; })()
            ]
          })
        ]
      })
    });
  }
}
_TodayDeals._deals = [{"$1": "assets/cola.jpg", "$2": "4.9"}, {"$1": "assets/beer.jpg", "$2": "7.9"}, {"$1": "assets/drinks_row.jpg", "$2": "16"}, {"$1": "assets/latte.jpg", "$2": "4.9"}];

// 组件 _DealProduct
export class _DealProduct extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.image = (args && args.image !== undefined) ? args.image : '';
    this.price = (args && args.price !== undefined) ? args.price : '';
  }
  build(context) {
    return new Column({
      "crossAxisAlignment": CrossAxisAlignment.start,
      "children": [
        new ClipRRect({
          "borderRadius": BorderRadius.circular({
            "radius": 8
          }),
          "child": new AspectRatio({
            "aspectRatio": 1,
            "child": Image.asset({
              "fit": BoxFit.cover,
              "name": this.image
            })
          })
        }),
        (this.__k0 || (this.__k0 = new SizedBox({
          "height": 4
        }))),
        Text.rich({
          "style": (this.__k2 || (this.__k2 = new TextStyle({
            "color": new Color({
              "value": 0xFFFF3B2F
            }),
            "fontSize": 14,
            "fontWeight": FontWeight.w700
          }))),
          "textSpan": new TextSpan({
            "children": [
              (this.__k1 || (this.__k1 = new TextSpan({
                "style": new TextStyle({
                  "fontSize": 8.5
                }),
                "text": "¥"
              }))),
              new TextSpan({
                "text": this.price
              })
            ]
          })
        }),
        (this.__k3 || (this.__k3 = new Text({
          "data": "到手价",
          "style": new TextStyle({
            "fontSize": 8,
            "color": new Color({
              "value": 0xFF999999
            })
          })
        })))
      ]
    });
  }
}

// 组件 _FlashHeader
export class _FlashHeader extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return new Container({
      "decoration": (this.__k0 || (this.__k0 = new BoxDecoration({
        "gradient": new LinearGradient({
          "begin": Alignment.topCenter,
          "end": Alignment.bottomCenter,
          "colors": [
            new Color({
              "value": 0xFFFFF7D9
            }),
            new Color({
              "value": 0xFFFFFDF2
            }),
            new Color({
              "value": 0xFFF5F5F5
            })
          ],
          "stops": [
            0.0,
            0.7,
            1.0
          ]
        })
      }))),
      "child": new SafeArea({
        "bottom": false,
        "child": new Column({
          "children": [
            new Padding({
              "padding": (this.__k1 || (this.__k1 = EdgeInsets.fromLTRB({
                "bottom": 0,
                "left": 8,
                "right": 12,
                "top": 4
              }))),
              "child": new Row({
                "children": [
                  new IconButton({
                    "onPressed": () => AppNavigator.back(),
                    "icon": (this.__k2 || (this.__k2 = new Icon({
                      "color": new Color({
                        "value": 0xFF111111
                      }),
                      "icon": Icons.chevron_left_rounded,
                      "size": 28
                    })))
                  }),
                  (this.__k3 || (this.__k3 = new Text({
                    "data": "闪购",
                    "style": new TextStyle({
                      "fontSize": 19,
                      "fontWeight": FontWeight.w700
                    })
                  }))),
                  (this.__k4 || (this.__k4 = new SizedBox({
                    "width": 4
                  }))),
                  (this.__k5 || (this.__k5 = new Text({
                    "data": "跃新园小区",
                    "style": new TextStyle({
                      "fontSize": 11.5,
                      "color": new Color({
                        "value": 0xFF555555
                      })
                    })
                  }))),
                  (this.__k6 || (this.__k6 = new Icon({
                    "color": new Color({
                      "value": 0xFF666666
                    }),
                    "icon": Icons.chevron_right,
                    "size": 14
                  }))),
                  (this.__k7 || (this.__k7 = new Spacer({}))),
                  new Container({
                    "padding": (this.__k8 || (this.__k8 = EdgeInsets.symmetric({
                      "horizontal": 6,
                      "vertical": 2
                    }))),
                    "decoration": new BoxDecoration({
                      "color": (this.__k9 || (this.__k9 = new Color({
                        "value": 0xFFFFE6E3
                      }))),
                      "borderRadius": BorderRadius.circular({
                        "radius": 8
                      })
                    }),
                    "child": (this.__k10 || (this.__k10 = new Text({
                      "data": "国家补贴",
                      "style": new TextStyle({
                        "fontSize": 9.5,
                        "color": new Color({
                          "value": 0xFFE2371E
                        })
                      })
                    })))
                  }),
                  (this.__k11 || (this.__k11 = new SizedBox({
                    "width": 6
                  }))),
                  (this.__k12 || (this.__k12 = new Icon({
                    "color": new Color({
                      "value": 0xFF555555
                    }),
                    "icon": Icons.more_horiz,
                    "size": 18
                  })))
                ]
              })
            }),
            new Padding({
              "padding": (this.__k13 || (this.__k13 = EdgeInsets.fromLTRB({
                "bottom": 0,
                "left": 12,
                "right": 12,
                "top": 4
              }))),
              "child": new Row({
                "children": [
                  new Expanded({
                    "child": new Container({
                      "height": 38,
                      "padding": (this.__k14 || (this.__k14 = EdgeInsets.symmetric({
                        "horizontal": 12
                      }))),
                      "decoration": new BoxDecoration({
                        "color": Colors.white,
                        "borderRadius": BorderRadius.circular({
                          "radius": 19
                        })
                      }),
                      "child": (this.__k15 || (this.__k15 = new Row({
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
                          new Expanded({
                            "child": new Text({
                              "maxLines": 1,
                              "overflow": TextOverflow.ellipsis,
                              "style": new TextStyle({
                                "fontSize": 12.5,
                                "color": new Color({
                                  "value": 0xFF999999
                                })
                              }),
                              "data": "价探秋冬好物低至5折"
                            })
                          })
                        ]
                      })))
                    })
                  }),
                  (this.__k16 || (this.__k16 = new SizedBox({
                    "width": 8
                  }))),
                  new Container({
                    "height": 34,
                    "padding": (this.__k17 || (this.__k17 = EdgeInsets.symmetric({
                      "horizontal": 16
                    }))),
                    "alignment": Alignment.center,
                    "decoration": new BoxDecoration({
                      "color": MpColors.yellow,
                      "borderRadius": BorderRadius.circular({
                        "radius": 17
                      })
                    }),
                    "child": (this.__k18 || (this.__k18 = new Text({
                      "data": "搜索",
                      "style": new TextStyle({
                        "fontSize": 13,
                        "fontWeight": FontWeight.w700,
                        "color": new Color({
                          "value": 0xFF3A2D00
                        })
                      })
                    })))
                  })
                ]
              })
            }),
            new Padding({
              "padding": (this.__k19 || (this.__k19 = EdgeInsets.fromLTRB({
                "bottom": 12,
                "left": 12,
                "right": 12,
                "top": 10
              }))),
              "child": new Container({
                "padding": (this.__k20 || (this.__k20 = EdgeInsets.fromLTRB({
                  "bottom": 10,
                  "left": 12,
                  "right": 10,
                  "top": 10
                }))),
                "decoration": new BoxDecoration({
                  "gradient": (this.__k21 || (this.__k21 = new LinearGradient({
                    "colors": [
                      new Color({
                        "value": 0xFFFFE9A8
                      }),
                      new Color({
                        "value": 0xFFFFD54F
                      })
                    ]
                  }))),
                  "borderRadius": BorderRadius.circular({
                    "radius": 12
                  })
                }),
                "child": new Row({
                  "children": [
                    new Expanded({
                      "child": new Column({
                        "crossAxisAlignment": CrossAxisAlignment.start,
                        "children": [
                          (this.__k22 || (this.__k22 = new Text({
                            "data": "冬日暖锅 即刻到家",
                            "style": new TextStyle({
                              "fontSize": 15,
                              "fontWeight": FontWeight.w800,
                              "color": new Color({
                                "value": 0xFF5A3D00
                              })
                            })
                          }))),
                          (this.__k23 || (this.__k23 = new SizedBox({
                            "height": 3
                          }))),
                          (this.__k24 || (this.__k24 = new Text({
                            "data": "领券满49减12元",
                            "style": new TextStyle({
                              "fontSize": 10.5,
                              "color": new Color({
                                "value": 0xFF8A6D00
                              })
                            })
                          }))),
                          (this.__k25 || (this.__k25 = new SizedBox({
                            "height": 6
                          }))),
                          new Container({
                            "padding": (this.__k26 || (this.__k26 = EdgeInsets.symmetric({
                              "horizontal": 9,
                              "vertical": 3
                            }))),
                            "decoration": new BoxDecoration({
                              "color": (this.__k27 || (this.__k27 = new Color({
                                "value": 0xFF3A2D00
                              }))),
                              "borderRadius": BorderRadius.circular({
                                "radius": 10
                              })
                            }),
                            "child": (this.__k28 || (this.__k28 = new Text({
                              "data": "立即领券 ›",
                              "style": new TextStyle({
                                "fontSize": 9.5,
                                "fontWeight": FontWeight.w600,
                                "color": new Color({
                                  "value": 0xFFFFE9A8
                                })
                              })
                            })))
                          })
                        ]
                      })
                    }),
                    new MpThumb({
                      "image": "assets/drinks_row.jpg",
                      "width": 72,
                      "height": 62,
                      "radius": 8
                    })
                  ]
                })
              })
            })
          ]
        })
      })
    });
  }
}

