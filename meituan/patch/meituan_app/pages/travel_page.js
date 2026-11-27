// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/pages/travel_page.dart 自动生成
// 重新生成：dart run build_runner build

import { TravelVm } from '../viewmodels/travel_vm.js';
import { TravelStore } from '../viewmodels/travel_vm.js';
import { MpColors } from '../widgets/mp_ui.js';
import { AppNavigator } from '../base/app_navigator.js';
import { MpThumb } from '../widgets/mp_ui.js';
import { Alignment, Axis, BorderRadius, BoxDecoration, Center, Color, Column, Container, CrossAxisAlignment, EdgeInsets, Expanded, FontWeight, Icon, IconButton, Icons, InkWell, LinearGradient, ListView, Padding, Row, SafeArea, Scaffold, SingleChildScrollView, SizedBox, Spacer, StatelessWidget, Text, TextOverflow, TextStyle } from '../../flutter.js';
import { ChangeNotifierProvider } from '../../packages/provider.js';

// 组件 TravelPage
export class TravelPage extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return ChangeNotifierProvider.value({
      "value": TravelStore.vm,
      "child": (this.__k0 || (this.__k0 = new _TravelView({}))),
      "typeArguments": {"T": "TravelVm"}
    });
  }
}

// 组件 _TravelView
export class _TravelView extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    const vm = context.watch({ typeArguments: {"T": "TravelVm"} });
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
    return new Scaffold({
      "backgroundColor": MpColors.bg,
      "body": new Column({
        "children": [
          new _HomeHeader({
            "vm": vm
          }),
          new Expanded({
            "child": new ListView({
              "padding": (this.__k2 || (this.__k2 = EdgeInsets.only({
                "bottom": 16
              }))),
              "children": [
                new _EntryGrid({
                  "vm": vm
                }),
                new _HotelStrip({
                  "vm": vm
                }),
                new _TrainStrip({
                  "vm": vm
                }),
                (this.__k3 || (this.__k3 = new Padding({
                  "child": new Text({
                    "style": new TextStyle({
                      "fontSize": 10.5,
                      "color": new Color({
                        "value": 0xFFAAAAAA
                      })
                    }),
                    "data": "酒店民宿、机票火车票按原型查价下单；景点与度假后续接入"
                  }),
                  "padding": EdgeInsets.fromLTRB({
                    "left": 14,
                    "top": 14,
                    "right": 14,
                    "bottom": 0
                  })
                })))
              ]
            })
          })
        ]
      })
    });
  }
}

// 组件 _TrainStrip
export class _TrainStrip extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
  }
  build(context) {
    const options = this.vm.trainOptions;
    const last = (((__nn(options) == null) || options.isEmpty) ? null : options[0]);
    const departRaw = ((__nn(last) == null) ? null : last["depart"]);
    const depart = ((__nn(departRaw) == null) ? "" : "" + departRaw);
    const arriveRaw = ((__nn(last) == null) ? null : last["arrive"]);
    const arrive = ((__nn(arriveRaw) == null) ? "" : "" + arriveRaw);
    const priceRaw = ((__nn(last) == null) ? null : last["price"]);
    const price = ((__nn(priceRaw) == null) ? "" : "" + priceRaw);
    return new Container({
      "margin": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 8,
        "right": 8,
        "top": 12
      }))),
      "padding": (this.__k1 || (this.__k1 = EdgeInsets.all({
        "value": 12
      }))),
      "decoration": new BoxDecoration({
        "color": (this.__k2 || (this.__k2 = new Color({
          "value": 0xFFFFFFFF
        }))),
        "borderRadius": BorderRadius.circular({
          "radius": 10
        })
      }),
      "child": new Column({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          new Row({
            "children": [
              (this.__k3 || (this.__k3 = new Text({
                "data": "🚄 火车特价",
                "style": new TextStyle({
                  "fontSize": 15,
                  "fontWeight": FontWeight.w700,
                  "color": new Color({
                    "value": 0xFF111111
                  })
                })
              }))),
              (this.__k4 || (this.__k4 = new Spacer({}))),
              new InkWell({
                "onTap": () => { return this.vm.openTrainList(); },
                "child": (this.__k5 || (this.__k5 = new Text({
                  "data": "查全部车次 ›",
                  "style": new TextStyle({
                    "fontSize": 11.5,
                    "color": new Color({
                      "value": 0xFF888888
                    })
                  })
                })))
              })
            ]
          }),
          (this.__k6 || (this.__k6 = new SizedBox({
            "height": 8
          }))),
          new InkWell({
            "onTap": () => { return this.vm.openTrainList(); },
            "child": new Row({
              "children": [
                new Text({
                  "style": (this.__k7 || (this.__k7 = new TextStyle({
                    "color": new Color({
                      "value": 0xFF111111
                    }),
                    "fontSize": 13,
                    "fontWeight": FontWeight.w600
                  }))),
                  "data": this.vm.fromCity + " → " + this.vm.toCity
                }),
                (this.__k8 || (this.__k8 = new SizedBox({
                  "width": 8
                }))),
                new Text({
                  "style": (this.__k9 || (this.__k9 = new TextStyle({
                    "color": new Color({
                      "value": 0xFF666666
                    }),
                    "fontSize": 11.5
                  }))),
                  "data": depart + "—" + arrive
                }),
                (this.__k4 || (this.__k4 = new Spacer({}))),
                new Text({
                  "style": (this.__k10 || (this.__k10 = new TextStyle({
                    "color": new Color({
                      "value": 0xFFE23A1E
                    }),
                    "fontSize": 14,
                    "fontWeight": FontWeight.w700
                  }))),
                  "data": "¥" + price + "起"
                })
              ]
            })
          }),
          (this.__k11 || (this.__k11 = new SizedBox({
            "height": 4
          }))),
          (this.__k12 || (this.__k12 = new Text({
            "data": "当日无直飞，推荐火车中转出行",
            "style": new TextStyle({
              "fontSize": 10.5,
              "color": new Color({
                "value": 0xFF999999
              })
            })
          })))
        ]
      })
    });
  }
}

// 组件 _HotelStrip
export class _HotelStrip extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
  }
  _item(index) {
    const item = this.vm.hotels[index];
    const imageRaw = ((__nn(item) == null) ? null : item["image"]);
    const image = ((__nn(imageRaw) == null) ? "" : "" + imageRaw);
    const nameRaw = ((__nn(item) == null) ? null : item["name"]);
    const name = ((__nn(nameRaw) == null) ? "" : "" + nameRaw);
    const ratingRaw = ((__nn(item) == null) ? null : item["rating"]);
    const rating = ((__nn(ratingRaw) == null) ? "" : "" + ratingRaw);
    const wordRaw = ((__nn(item) == null) ? null : item["ratingWord"]);
    const ratingWord = ((__nn(wordRaw) == null) ? "" : "" + wordRaw);
    const priceRaw = ((__nn(item) == null) ? null : item["price"]);
    const price = ((__nn(priceRaw) == null) ? "" : "" + priceRaw);
    return new InkWell({
      "onTap": () => { return this.vm.openHotel(index); },
      "child": new Container({
        "width": 148,
        "margin": (this.__k0 || (this.__k0 = EdgeInsets.only({
          "right": 8
        }))),
        "decoration": new BoxDecoration({
          "color": (this.__k1 || (this.__k1 = new Color({
            "value": 0xFFFFFFFF
          }))),
          "borderRadius": BorderRadius.circular({
            "radius": 8
          })
        }),
        "child": new Column({
          "crossAxisAlignment": CrossAxisAlignment.start,
          "children": [
            new MpThumb({
              "image": image,
              "width": 148,
              "height": 92,
              "radius": 8
            }),
            new Padding({
              "padding": (this.__k2 || (this.__k2 = EdgeInsets.fromLTRB({
                "bottom": 8,
                "left": 8,
                "right": 8,
                "top": 6
              }))),
              "child": new Column({
                "crossAxisAlignment": CrossAxisAlignment.start,
                "children": [
                  new Text({
                    "maxLines": 1,
                    "overflow": TextOverflow.ellipsis,
                    "style": (this.__k3 || (this.__k3 = new TextStyle({
                      "color": new Color({
                        "value": 0xFF111111
                      }),
                      "fontSize": 12,
                      "fontWeight": FontWeight.w600
                    }))),
                    "data": name
                  }),
                  (this.__k4 || (this.__k4 = new SizedBox({
                    "height": 3
                  }))),
                  new Row({
                    "children": [
                      new Text({
                        "style": (this.__k5 || (this.__k5 = new TextStyle({
                          "color": new Color({
                            "value": 0xFFFF6B00
                          }),
                          "fontSize": 11.5,
                          "fontWeight": FontWeight.w700
                        }))),
                        "data": rating
                      }),
                      (this.__k6 || (this.__k6 = new SizedBox({
                        "width": 3
                      }))),
                      new Text({
                        "style": (this.__k7 || (this.__k7 = new TextStyle({
                          "color": new Color({
                            "value": 0xFFFF6B00
                          }),
                          "fontSize": 10
                        }))),
                        "data": ratingWord
                      }),
                      (this.__k8 || (this.__k8 = new Spacer({}))),
                      new Text({
                        "style": (this.__k9 || (this.__k9 = new TextStyle({
                          "color": new Color({
                            "value": 0xFFE23A1E
                          }),
                          "fontSize": 12,
                          "fontWeight": FontWeight.w700
                        }))),
                        "data": "¥" + price + "起"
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
  build(context) {
    const items = this.vm.hotels;
    const cards = [];
    if ((__nn(items) != null)) {
      const total = ((items.length < 3) ? items.length : 3);
      for (let i = 0; (i < total); (i++)) {
        const index = i;
        cards.add(this._item(index));
      }
    }
    return new Column({
      "crossAxisAlignment": CrossAxisAlignment.start,
      "children": [
        new Padding({
          "padding": (this.__k10 || (this.__k10 = EdgeInsets.fromLTRB({
            "bottom": 8,
            "left": 14,
            "right": 14,
            "top": 12
          }))),
          "child": new Row({
            "children": [
              new Text({
                "style": (this.__k11 || (this.__k11 = new TextStyle({
                  "color": new Color({
                    "value": 0xFF111111
                  }),
                  "fontSize": 15,
                  "fontWeight": FontWeight.w700
                }))),
                "data": this.vm.hotelCity + "·为你推荐"
              }),
              (this.__k8 || (this.__k8 = new Spacer({}))),
              new InkWell({
                "onTap": () => { return this.vm.openHotelList(); },
                "child": (this.__k12 || (this.__k12 = new Text({
                  "data": "查看全部 ›",
                  "style": new TextStyle({
                    "fontSize": 11.5,
                    "color": new Color({
                      "value": 0xFF888888
                    })
                  })
                })))
              })
            ]
          })
        }),
        new SingleChildScrollView({
          "scrollDirection": Axis.horizontal,
          "padding": (this.__k13 || (this.__k13 = EdgeInsets.only({
            "left": 8,
            "right": 8
          }))),
          "child": new Row({
            "children": cards
          })
        })
      ]
    });
  }
}

// 组件 _EntryGrid
export class _EntryGrid extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
  }
  _iconCell(emoji, tint) {
    return new Container({
      "width": 38,
      "height": 38,
      "decoration": new BoxDecoration({
        "color": tint,
        "borderRadius": BorderRadius.circular({
          "radius": 10
        })
      }),
      "alignment": Alignment.center,
      "child": new Text({
        "style": (this.__k0 || (this.__k0 = new TextStyle({
          "fontSize": 19
        }))),
        "data": emoji
      })
    });
  }
  build(context) {
    const checkIn = this.vm.checkInText;
    const tourTitle = this.vm.tourSub;
    const scenicSub = this.vm.scenicSub;
    const hotelSub = this.vm.hotelCity + " · " + checkIn + "入住";
    const trainSub = this.vm.fromCity + " → " + this.vm.toCity;
    return new Padding({
      "padding": (this.__k1 || (this.__k1 = EdgeInsets.fromLTRB({
        "bottom": 2,
        "left": 8,
        "right": 4,
        "top": 10
      }))),
      "child": new Column({
        "children": [
          new Row({
            "children": [
              new Expanded({
                "child": new InkWell({
                  "onTap": () => { return this.vm.openHotelList(); },
                  "borderRadius": BorderRadius.circular({
                    "radius": 10
                  }),
                  "child": new Container({
                    "margin": (this.__k2 || (this.__k2 = EdgeInsets.only({
                      "bottom": 8,
                      "right": 8
                    }))),
                    "padding": (this.__k3 || (this.__k3 = EdgeInsets.all({
                      "value": 12
                    }))),
                    "decoration": new BoxDecoration({
                      "color": (this.__k4 || (this.__k4 = new Color({
                        "value": 0xFFFFFFFF
                      }))),
                      "borderRadius": BorderRadius.circular({
                        "radius": 10
                      })
                    }),
                    "child": new Column({
                      "crossAxisAlignment": CrossAxisAlignment.start,
                      "children": [
                        this._iconCell("🏨", new Color({value: 0xFFFFF1D6})),
                        (this.__k5 || (this.__k5 = new SizedBox({
                          "height": 8
                        }))),
                        (this.__k6 || (this.__k6 = new Text({
                          "data": "酒店民宿",
                          "style": new TextStyle({
                            "fontSize": 14,
                            "fontWeight": FontWeight.w700,
                            "color": new Color({
                              "value": 0xFF111111
                            })
                          })
                        }))),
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
                            "fontSize": 10.5
                          }))),
                          "data": hotelSub
                        })
                      ]
                    })
                  })
                })
              }),
              new Expanded({
                "child": new InkWell({
                  "onTap": () => { return this.vm.openTrainList(); },
                  "borderRadius": BorderRadius.circular({
                    "radius": 10
                  }),
                  "child": new Container({
                    "margin": (this.__k2 || (this.__k2 = EdgeInsets.only({
                      "bottom": 8,
                      "right": 8
                    }))),
                    "padding": (this.__k3 || (this.__k3 = EdgeInsets.all({
                      "value": 12
                    }))),
                    "decoration": new BoxDecoration({
                      "color": (this.__k4 || (this.__k4 = new Color({
                        "value": 0xFFFFFFFF
                      }))),
                      "borderRadius": BorderRadius.circular({
                        "radius": 10
                      })
                    }),
                    "child": new Column({
                      "crossAxisAlignment": CrossAxisAlignment.start,
                      "children": [
                        this._iconCell("🚄", new Color({value: 0xFFE8F0FF})),
                        (this.__k5 || (this.__k5 = new SizedBox({
                          "height": 8
                        }))),
                        (this.__k9 || (this.__k9 = new Text({
                          "data": "机票火车票",
                          "style": new TextStyle({
                            "fontSize": 14,
                            "fontWeight": FontWeight.w700,
                            "color": new Color({
                              "value": 0xFF111111
                            })
                          })
                        }))),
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
                            "fontSize": 10.5
                          }))),
                          "data": trainSub
                        })
                      ]
                    })
                  })
                })
              })
            ]
          }),
          new Row({
            "children": [
              new Expanded({
                "child": new InkWell({
                  "onTap": () => AppNavigator.toast("景点游玩按原型后续接入"),
                  "borderRadius": BorderRadius.circular({
                    "radius": 10
                  }),
                  "child": new Container({
                    "margin": (this.__k2 || (this.__k2 = EdgeInsets.only({
                      "bottom": 8,
                      "right": 8
                    }))),
                    "padding": (this.__k3 || (this.__k3 = EdgeInsets.all({
                      "value": 12
                    }))),
                    "decoration": new BoxDecoration({
                      "color": (this.__k4 || (this.__k4 = new Color({
                        "value": 0xFFFFFFFF
                      }))),
                      "borderRadius": BorderRadius.circular({
                        "radius": 10
                      })
                    }),
                    "child": new Column({
                      "crossAxisAlignment": CrossAxisAlignment.start,
                      "children": [
                        this._iconCell("🎡", new Color({value: 0xFFE9F7EF})),
                        (this.__k5 || (this.__k5 = new SizedBox({
                          "height": 8
                        }))),
                        (this.__k10 || (this.__k10 = new Text({
                          "data": "景点游玩",
                          "style": new TextStyle({
                            "fontSize": 14,
                            "fontWeight": FontWeight.w700,
                            "color": new Color({
                              "value": 0xFF111111
                            })
                          })
                        }))),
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
                            "fontSize": 10.5
                          }))),
                          "data": this.vm.scenicSub
                        })
                      ]
                    })
                  })
                })
              }),
              new Expanded({
                "child": new InkWell({
                  "onTap": () => AppNavigator.toast("旅游度假按原型后续接入"),
                  "borderRadius": BorderRadius.circular({
                    "radius": 10
                  }),
                  "child": new Container({
                    "margin": (this.__k2 || (this.__k2 = EdgeInsets.only({
                      "bottom": 8,
                      "right": 8
                    }))),
                    "padding": (this.__k3 || (this.__k3 = EdgeInsets.all({
                      "value": 12
                    }))),
                    "decoration": new BoxDecoration({
                      "color": (this.__k4 || (this.__k4 = new Color({
                        "value": 0xFFFFFFFF
                      }))),
                      "borderRadius": BorderRadius.circular({
                        "radius": 10
                      })
                    }),
                    "child": new Column({
                      "crossAxisAlignment": CrossAxisAlignment.start,
                      "children": [
                        this._iconCell("🏖", new Color({value: 0xFFFFEDEE})),
                        (this.__k5 || (this.__k5 = new SizedBox({
                          "height": 8
                        }))),
                        (this.__k11 || (this.__k11 = new Text({
                          "data": "旅游度假",
                          "style": new TextStyle({
                            "fontSize": 14,
                            "fontWeight": FontWeight.w700,
                            "color": new Color({
                              "value": 0xFF111111
                            })
                          })
                        }))),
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
                            "fontSize": 10.5
                          }))),
                          "data": this.vm.tourSub
                        })
                      ]
                    })
                  })
                })
              })
            ]
          })
        ]
      })
    });
  }
}

// 组件 _HomeHeader
export class _HomeHeader extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
  }
  build(context) {
    return new Container({
      "decoration": (this.__k0 || (this.__k0 = new BoxDecoration({
        "gradient": new LinearGradient({
          "begin": Alignment.topCenter,
          "end": Alignment.bottomCenter,
          "colors": [
            new Color({
              "value": 0xFFFFE08A
            }),
            new Color({
              "value": 0xFFFFF6CC
            })
          ]
        })
      }))),
      "child": new SafeArea({
        "bottom": false,
        "child": new Padding({
          "padding": (this.__k1 || (this.__k1 = EdgeInsets.fromLTRB({
            "bottom": 12,
            "left": 4,
            "right": 12,
            "top": 2
          }))),
          "child": new Column({
            "crossAxisAlignment": CrossAxisAlignment.start,
            "children": [
              new Row({
                "children": [
                  new IconButton({
                    "onPressed": () => AppNavigator.back(),
                    "icon": (this.__k2 || (this.__k2 = new Icon({
                      "icon": Icons.chevron_left_rounded,
                      "size": 26
                    })))
                  }),
                  (this.__k3 || (this.__k3 = new Text({
                    "data": "酒店旅行",
                    "style": new TextStyle({
                      "fontSize": 18,
                      "fontWeight": FontWeight.w700
                    })
                  }))),
                  (this.__k4 || (this.__k4 = new Spacer({})))
                ]
              }),
              (this.__k5 || (this.__k5 = new SizedBox({
                "height": 4
              }))),
              new Padding({
                "padding": (this.__k6 || (this.__k6 = EdgeInsets.only({
                  "left": 10,
                  "right": 2
                }))),
                "child": new Row({
                  "children": [
                    new Text({
                      "style": (this.__k7 || (this.__k7 = new TextStyle({
                        "fontSize": 16,
                        "fontWeight": FontWeight.w700
                      }))),
                      "data": this.vm.hotelCity
                    }),
                    (this.__k8 || (this.__k8 = new Icon({
                      "icon": Icons.keyboard_arrow_down_rounded,
                      "size": 16
                    }))),
                    (this.__k9 || (this.__k9 = new SizedBox({
                      "width": 8
                    }))),
                    new Expanded({
                      "child": new InkWell({
                        "onTap": () => { return this.vm.openHotelList(); },
                        "child": new Container({
                          "height": 36,
                          "padding": (this.__k10 || (this.__k10 = EdgeInsets.symmetric({
                            "horizontal": 10
                          }))),
                          "decoration": new BoxDecoration({
                            "color": (this.__k11 || (this.__k11 = new Color({
                              "value": 0xFFFFFFFF
                            }))),
                            "borderRadius": BorderRadius.circular({
                              "radius": 18
                            })
                          }),
                          "child": new Row({
                            "children": [
                              (this.__k12 || (this.__k12 = new Icon({
                                "color": new Color({
                                  "value": 0xFF999999
                                }),
                                "icon": Icons.search_rounded,
                                "size": 16
                              }))),
                              (this.__k13 || (this.__k13 = new SizedBox({
                                "width": 5
                              }))),
                              new Expanded({
                                "child": new Text({
                                  "maxLines": 1,
                                  "overflow": TextOverflow.ellipsis,
                                  "style": (this.__k14 || (this.__k14 = new TextStyle({
                                    "color": new Color({
                                      "value": 0xFF666666
                                    }),
                                    "fontSize": 12
                                  }))),
                                  "data": "搜索酒店 / 民宿 / 车次"
                                })
                              }),
                              new Container({
                                "padding": (this.__k15 || (this.__k15 = EdgeInsets.symmetric({
                                  "horizontal": 10,
                                  "vertical": 3
                                }))),
                                "decoration": new BoxDecoration({
                                  "color": MpColors.yellow,
                                  "borderRadius": BorderRadius.circular({
                                    "radius": 12
                                  })
                                }),
                                "child": (this.__k16 || (this.__k16 = new Text({
                                  "data": "搜索",
                                  "style": new TextStyle({
                                    "fontSize": 11,
                                    "fontWeight": FontWeight.w600
                                  })
                                })))
                              })
                            ]
                          })
                        })
                      })
                    })
                  ]
                })
              })
            ]
          })
        })
      })
    });
  }
}

