// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/pages/waimai_page.dart 自动生成
// 重新生成：dart run build_runner build

import { WaimaiVm } from '../viewmodels/waimai_vm.js';
import { WaimaiStore } from '../viewmodels/waimai_vm.js';
import { MpColors } from '../widgets/mp_ui.js';
import { AppNavigator } from '../base/app_navigator.js';
import { MpSubNav } from '../widgets/mp_ui.js';
import { MpTag } from '../widgets/mp_ui.js';
import { MpThumb } from '../widgets/mp_ui.js';
import { Align, Alignment, Border, BorderRadius, BoxDecoration, BoxFit, BoxShape, Center, Clip, Color, Colors, Column, Container, CrossAxisAlignment, DecoratedBox, EdgeInsets, Expanded, FontWeight, Icon, IconButton, Icons, Image, InkWell, LinearGradient, ListView, MainAxisAlignment, MainAxisSize, Padding, PageView, Positioned, Radius, Row, SafeArea, Scaffold, SizedBox, Spacer, Stack, StatefulWidget, StatelessWidget, Text, TextOverflow, TextSpan, TextStyle, Wrap, double } from '../../flutter.js';
import { ChangeNotifierProvider } from '../../packages/provider.js';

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
    return ChangeNotifierProvider.value({
      "value": WaimaiStore.vm,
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
    return this._home(vm);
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
              "padding": (this.__k2 || (this.__k2 = EdgeInsets.only({
                "bottom": 10
              }))),
              "children": this._floors(vm)
            })
          }),
          new MpSubNav({
            "items": vm.subNav,
            "active": 0,
            "targets": [
              "/waimai",
              "/coupon",
              "/orders",
              "/mine"
            ]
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
      const type = "" + floor["type"];
      if ((i >= vm.floorData.length)) {
        continue;
      }
      const data = vm.floorData[i];
      if (((type !== "sectionTitle") && (__nn(data) == null))) {
        continue;
      }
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

