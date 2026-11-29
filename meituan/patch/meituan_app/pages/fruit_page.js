// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/pages/fruit_page.dart 自动生成
// 重新生成：dart run build_runner build

import { AppNavigator } from '../base/app_navigator.js';
import { MpColors } from '../widgets/mp_ui.js';
import { GoodsStore } from '../viewmodels/goods_vm.js';
import { MpSection } from '../widgets/mp_ui.js';
import { MpThumb } from '../widgets/mp_ui.js';
import { Alignment, BorderRadius, BoxDecoration, ClipRRect, Color, Colors, Column, Container, CrossAxisAlignment, EdgeInsets, Expanded, FontWeight, FractionallySizedBox, Icon, Icons, InkWell, LinearGradient, ListView, Padding, Row, SafeArea, Scaffold, SizedBox, Spacer, StatefulWidget, Text, TextOverflow, TextStyle } from '../../flutter.js';

// 模型 _FruitItem
export class _FruitItem {
  constructor(args) {
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.title = (args && args.title !== undefined) ? args.title : '';
    this.image = (args && args.image !== undefined) ? args.image : '';
    this.desc = (args && args.desc !== undefined) ? args.desc : '';
  }
}

// 模型 _FruitTask
export class _FruitTask {
  constructor(args) {
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.emoji = (args && args.emoji !== undefined) ? args.emoji : '';
    this.title = (args && args.title !== undefined) ? args.title : '';
    this.reward = (args && args.reward !== undefined) ? args.reward : '';
    this.route = (args && args.route !== undefined) ? args.route : '';
    this.action = (args && args.action !== undefined) ? args.action : '';
  }
}

// 组件 FruitPage
export class FruitPage extends StatefulWidget {
  constructor(args) {
    super(args);
    this._claimed = 1;
    this._drops = 24;
    this._watered = 0;
  }
  _water() {
    if ((this._drops <= 0)) {
      AppNavigator.toast("水滴不够啦，先去做任务攒水滴");
      return;
    }
    this.setState(() => {
      this._drops = (this._drops - 1);
      this._watered = (this._watered + 1);
    });
  }
  _claim() {
    if ((this._claimed >= FruitPage._dailyQuota)) {
      AppNavigator.toast("今天的 3 份水果已经领完，明天再来");
      return;
    }
    this.setState(() => {
      this._claimed = (this._claimed + 1);
    });
    AppNavigator.toast("领取成功，已放进「我的果园」");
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
                "bottom": 24,
                "left": 8,
                "right": 8,
                "top": 8
              }))),
              "children": [
                this._orchardCard(),
                this._taskCard(),
                (this.__k1 || (this.__k1 = new Padding({
                  "child": new Text({
                    "style": new TextStyle({
                      "fontSize": 15,
                      "fontWeight": FontWeight.w800,
                      "color": MpColors.ink
                    }),
                    "data": "0 元领水果"
                  }),
                  "padding": EdgeInsets.fromLTRB({
                    "left": 4,
                    "top": 16,
                    "right": 4,
                    "bottom": 8
                  })
                }))),
                ...(() => { var out = []; for (let i = 0; (i < FruitPage._fruits.length); (i++)) { out.push.apply(out, [this._fruitRow(FruitPage._fruits[i])]); } return out; })(),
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
          "begin": Alignment.topCenter,
          "end": Alignment.bottomCenter,
          "colors": [
            new Color({
              "value": 0xFF17C27C
            }),
            new Color({
              "value": 0xFF0FA968
            }),
            new Color({
              "value": 0xFF0B8F56
            })
          ]
        })
      }))),
      "child": new SafeArea({
        "bottom": false,
        "child": new Padding({
          "padding": (this.__k3 || (this.__k3 = EdgeInsets.fromLTRB({
            "bottom": 14,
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
                    "data": "免费水果",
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
                "data": "每天浇水种树，水果 0 元带回家",
                "style": new TextStyle({
                  "fontSize": 13,
                  "color": new Color({
                    "value": 0xE6FFFFFF
                  })
                })
              })))
            ]
          })
        })
      })
    });
  }
  _orchardCard() {
    const progress = (this._claimed / FruitPage._dailyQuota);
    return new MpSection({
      "margin": (this.__k10 || (this.__k10 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 0,
        "right": 0,
        "top": 0
      }))),
      "padding": (this.__k11 || (this.__k11 = EdgeInsets.fromLTRB({
        "bottom": 16,
        "left": 14,
        "right": 14,
        "top": 14
      }))),
      "child": new Column({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          new Row({
            "children": [
              (this.__k12 || (this.__k12 = new Text({
                "data": "🍎",
                "style": new TextStyle({
                  "fontSize": 26
                })
              }))),
              (this.__k13 || (this.__k13 = new SizedBox({
                "width": 8
              }))),
              (this.__k14 || (this.__k14 = new Text({
                "data": "我的果园",
                "style": new TextStyle({
                  "fontSize": 16,
                  "fontWeight": FontWeight.w800,
                  "color": MpColors.ink
                })
              }))),
              (this.__k7 || (this.__k7 = new Spacer({}))),
              new Container({
                "padding": (this.__k15 || (this.__k15 = EdgeInsets.symmetric({
                  "horizontal": 8,
                  "vertical": 4
                }))),
                "decoration": new BoxDecoration({
                  "color": (this.__k16 || (this.__k16 = new Color({
                    "value": 0xFFEAF9F0
                  }))),
                  "borderRadius": BorderRadius.circular({
                    "radius": 12
                  })
                }),
                "child": new Text({
                  "style": (this.__k17 || (this.__k17 = new TextStyle({
                    "color": new Color({
                      "value": 0xFF0B9A58
                    }),
                    "fontSize": 12,
                    "fontWeight": FontWeight.w700
                  }))),
                  "data": "💧 " + this._drops + " 滴"
                })
              })
            ]
          }),
          (this.__k18 || (this.__k18 = new SizedBox({
            "height": 14
          }))),
          new ClipRRect({
            "borderRadius": BorderRadius.circular({
              "radius": 6
            }),
            "child": new Container({
              "height": 10,
              "color": (this.__k19 || (this.__k19 = new Color({
                "value": 0xFFEFEFEF
              }))),
              "alignment": Alignment.centerLeft,
              "child": new FractionallySizedBox({
                "widthFactor": progress,
                "child": new Container({
                  "decoration": (this.__k20 || (this.__k20 = new BoxDecoration({
                    "gradient": new LinearGradient({
                      "colors": [
                        new Color({
                          "value": 0xFF17C27C
                        }),
                        new Color({
                          "value": 0xFF0FA968
                        })
                      ]
                    })
                  })))
                })
              })
            })
          }),
          (this.__k21 || (this.__k21 = new SizedBox({
            "height": 8
          }))),
          new Row({
            "children": [
              new Text({
                "style": (this.__k22 || (this.__k22 = new TextStyle({
                  "color": MpColors.sub,
                  "fontSize": 12
                }))),
                "data": "今日已领 " + this._claimed + "/" + FruitPage._dailyQuota + " 份 · 已浇水 " + this._watered + " 次"
              }),
              (this.__k7 || (this.__k7 = new Spacer({}))),
              new Text({
                "style": (this.__k17 || (this.__k17 = new TextStyle({
                  "color": new Color({
                    "value": 0xFF0B9A58
                  }),
                  "fontSize": 12,
                  "fontWeight": FontWeight.w700
                }))),
                "data": ((progress * 100)).toInt() + "%"
              })
            ]
          }),
          (this.__k18 || (this.__k18 = new SizedBox({
            "height": 14
          }))),
          new Row({
            "children": [
              new Expanded({
                "child": new InkWell({
                  "onTap": () => this._water(),
                  "borderRadius": BorderRadius.circular({
                    "radius": 20
                  }),
                  "child": new Container({
                    "height": 40,
                    "decoration": new BoxDecoration({
                      "color": (this.__k16 || (this.__k16 = new Color({
                        "value": 0xFFEAF9F0
                      }))),
                      "borderRadius": BorderRadius.circular({
                        "radius": 20
                      })
                    }),
                    "alignment": Alignment.center,
                    "child": (this.__k23 || (this.__k23 = new Text({
                      "data": "💧 浇水一次",
                      "style": new TextStyle({
                        "fontSize": 14,
                        "fontWeight": FontWeight.w700,
                        "color": new Color({
                          "value": 0xFF0B9A58
                        })
                      })
                    })))
                  })
                })
              }),
              (this.__k24 || (this.__k24 = new SizedBox({
                "width": 10
              }))),
              new Expanded({
                "child": new InkWell({
                  "onTap": () => this._claim(),
                  "borderRadius": BorderRadius.circular({
                    "radius": 20
                  }),
                  "child": new Container({
                    "height": 40,
                    "decoration": new BoxDecoration({
                      "color": MpColors.yellow,
                      "borderRadius": BorderRadius.circular({
                        "radius": 20
                      })
                    }),
                    "alignment": Alignment.center,
                    "child": (this.__k25 || (this.__k25 = new Text({
                      "data": "领取今日水果",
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
        ]
      })
    });
  }
  _taskCard() {
    return new MpSection({
      "margin": (this.__k26 || (this.__k26 = EdgeInsets.only({
        "top": 8
      }))),
      "padding": (this.__k27 || (this.__k27 = EdgeInsets.fromLTRB({
        "bottom": 6,
        "left": 14,
        "right": 14,
        "top": 14
      }))),
      "child": new Column({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          (this.__k28 || (this.__k28 = new Text({
            "data": "做任务赚水滴",
            "style": new TextStyle({
              "fontSize": 15,
              "fontWeight": FontWeight.w800,
              "color": MpColors.ink
            })
          }))),
          (this.__k29 || (this.__k29 = new SizedBox({
            "height": 4
          }))),
          ...(() => { var out = []; for (let i = 0; (i < FruitPage._tasks.length); (i++)) { out.push.apply(out, [this._taskRow(FruitPage._tasks[i])]); } return out; })()
        ]
      })
    });
  }
  _taskRow(task) {
    return new Padding({
      "padding": (this.__k30 || (this.__k30 = EdgeInsets.symmetric({
        "vertical": 8
      }))),
      "child": new Row({
        "children": [
          new Container({
            "width": 32,
            "height": 32,
            "alignment": Alignment.center,
            "decoration": new BoxDecoration({
              "color": (this.__k31 || (this.__k31 = new Color({
                "value": 0xFFF7F7F7
              }))),
              "borderRadius": BorderRadius.circular({
                "radius": 10
              })
            }),
            "child": new Text({
              "style": (this.__k32 || (this.__k32 = new TextStyle({
                "fontSize": 15
              }))),
              "data": task.emoji
            })
          }),
          (this.__k24 || (this.__k24 = new SizedBox({
            "width": 10
          }))),
          new Expanded({
            "child": new Column({
              "crossAxisAlignment": CrossAxisAlignment.start,
              "children": [
                new Text({
                  "style": (this.__k33 || (this.__k33 = new TextStyle({
                    "color": MpColors.ink,
                    "fontSize": 13.5,
                    "fontWeight": FontWeight.w600
                  }))),
                  "data": task.title
                }),
                (this.__k34 || (this.__k34 = new SizedBox({
                  "height": 2
                }))),
                new Text({
                  "style": (this.__k35 || (this.__k35 = new TextStyle({
                    "color": new Color({
                      "value": 0xFF0B9A58
                    }),
                    "fontSize": 11
                  }))),
                  "data": task.reward
                })
              ]
            })
          }),
          new InkWell({
            "onTap": () => AppNavigator.openPage(task.route),
            "borderRadius": BorderRadius.circular({
              "radius": 14
            }),
            "child": new Container({
              "padding": (this.__k36 || (this.__k36 = EdgeInsets.symmetric({
                "horizontal": 12,
                "vertical": 6
              }))),
              "decoration": new BoxDecoration({
                "color": MpColors.yellowSoft,
                "borderRadius": BorderRadius.circular({
                  "radius": 14
                })
              }),
              "child": new Text({
                "style": (this.__k37 || (this.__k37 = new TextStyle({
                  "color": new Color({
                    "value": 0xFF8A6A00
                  }),
                  "fontSize": 12,
                  "fontWeight": FontWeight.w700
                }))),
                "data": task.action
              })
            })
          })
        ]
      })
    });
  }
  _fruitRow(item) {
    return new MpSection({
      "margin": (this.__k38 || (this.__k38 = EdgeInsets.only({
        "bottom": 8
      }))),
      "padding": (this.__k39 || (this.__k39 = EdgeInsets.all({
        "value": 10
      }))),
      "child": new InkWell({
        "onTap": () => { return GoodsStore.vm.open(item.title, item.image, "免费水果", item.desc, "美团果园", 0); },
        "child": new Row({
          "children": [
            new MpThumb({
              "image": item.image,
              "width": 84,
              "height": 84,
              "radius": 10
            }),
            (this.__k24 || (this.__k24 = new SizedBox({
              "width": 10
            }))),
            new Expanded({
              "child": new Column({
                "crossAxisAlignment": CrossAxisAlignment.start,
                "children": [
                  new Text({
                    "maxLines": 2,
                    "overflow": TextOverflow.ellipsis,
                    "style": (this.__k40 || (this.__k40 = new TextStyle({
                      "color": MpColors.ink,
                      "fontSize": 14,
                      "fontWeight": FontWeight.w700
                    }))),
                    "data": item.title
                  }),
                  (this.__k29 || (this.__k29 = new SizedBox({
                    "height": 4
                  }))),
                  new Text({
                    "maxLines": 1,
                    "overflow": TextOverflow.ellipsis,
                    "style": (this.__k41 || (this.__k41 = new TextStyle({
                      "color": MpColors.sub,
                      "fontSize": 11
                    }))),
                    "data": item.desc
                  }),
                  (this.__k21 || (this.__k21 = new SizedBox({
                    "height": 8
                  }))),
                  new Row({
                    "children": [
                      (this.__k42 || (this.__k42 = new Text({
                        "data": "¥0",
                        "style": new TextStyle({
                          "fontSize": 17,
                          "fontWeight": FontWeight.w800,
                          "color": MpColors.red
                        })
                      }))),
                      (this.__k43 || (this.__k43 = new SizedBox({
                        "width": 5
                      }))),
                      (this.__k44 || (this.__k44 = new Text({
                        "data": "需 2 滴浇水",
                        "style": new TextStyle({
                          "fontSize": 11,
                          "color": MpColors.sub
                        })
                      }))),
                      (this.__k7 || (this.__k7 = new Spacer({}))),
                      new Container({
                        "padding": (this.__k36 || (this.__k36 = EdgeInsets.symmetric({
                          "horizontal": 12,
                          "vertical": 6
                        }))),
                        "decoration": new BoxDecoration({
                          "color": MpColors.yellow,
                          "borderRadius": BorderRadius.circular({
                            "radius": 14
                          })
                        }),
                        "child": (this.__k45 || (this.__k45 = new Text({
                          "data": "去领取",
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
  _ruleCard() {
    return new MpSection({
      "margin": (this.__k26 || (this.__k26 = EdgeInsets.only({
        "top": 8
      }))),
      "padding": (this.__k46 || (this.__k46 = EdgeInsets.fromLTRB({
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
            "data": "活动规则"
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
            "data": "1. 每天 0 点刷新 3 份免费水果额度，当日有效；\n" + "2. 浇水、做任务可获得水滴，水滴可用于兑换水果；\n" + "3. 水果由附近门店发货，预计 30 分钟送达；\n" + "4. 同一账号每日限领 3 份，多领无效。"
          })
        ]
      })
    });
  }
}
FruitPage._dailyQuota = 3;
FruitPage._tasks = [new _FruitTask({emoji: "👀", title: "浏览闪购商品 30 秒", reward: "+1 滴", route: "/flash", action: "去逛逛"}), new _FruitTask({emoji: "🎟️", title: "看一个团购套餐", reward: "+2 滴", route: "/tuangou", action: "去看看"}), new _FruitTask({emoji: "🐘", title: "逛小象超市加购 1 件", reward: "+3 滴", route: "/market", action: "去逛超市"}), new _FruitTask({emoji: "🎁", title: "领取今日签到福利", reward: "+5 滴", route: "/coupon", action: "去签到"})];
FruitPage._fruits = [new _FruitItem({title: "智利车厘子 500g（JJ 级）", image: "assets/cherries.jpg", desc: "空运直达 · 坏果包赔"}), new _FruitItem({title: "阳光玫瑰葡萄 1 斤", image: "assets/grapes.jpg", desc: "树上熟 · 顺丰冷链次日达"}), new _FruitItem({title: "麒麟西瓜 1 只（约 8 斤）", image: "assets/watermelon.jpg", desc: "现摘现发 · 甜度 13°+"}), new _FruitItem({title: "赣南脐橙 5 斤", image: "assets/mandarins.jpg", desc: "下单即返 10 元券 · 果园直发"})];

