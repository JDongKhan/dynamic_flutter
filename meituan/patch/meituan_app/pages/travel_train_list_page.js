// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/pages/travel_train_list_page.dart 自动生成
// 重新生成：dart run build_runner build

import { TravelVm } from '../viewmodels/travel_vm.js';
import { TravelStore } from '../viewmodels/travel_vm.js';
import { MpColors } from '../widgets/mp_ui.js';
import { AppNavigator } from '../base/app_navigator.js';
import { Axis, Border, BorderRadius, BoxDecoration, Center, Color, Column, Container, CrossAxisAlignment, DecoratedBox, EdgeInsets, Expanded, FontWeight, Icon, IconButton, Icons, InkWell, ListView, MainAxisAlignment, MainAxisSize, Padding, Row, SafeArea, Scaffold, SingleChildScrollView, SizedBox, StatelessWidget, Text, TextStyle, Wrap } from '../../flutter.js';
import { ChangeNotifierProvider } from '../../packages/provider.js';

// 组件 TravelTrainListPage
export class TravelTrainListPage extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return ChangeNotifierProvider.value({
      "value": TravelStore.vm,
      "child": (this.__k0 || (this.__k0 = new _TrainListView({}))),
      "typeArguments": {"T": "TravelVm"}
    });
  }
}

// 组件 _TrainListView
export class _TrainListView extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    const vm = context.watch({ typeArguments: {"T": "TravelVm"} });
    if ((vm.trainOptions == null)) {
      return new Scaffold({
        "backgroundColor": MpColors.bg,
        "body": new Center({
          "child": new InkWell({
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
          })
        })
      });
    }
    const options = vm.trainOptions;
    const children = [new Padding({
        "padding": (this.__k1 || (this.__k1 = EdgeInsets.fromLTRB({
          "bottom": 0,
          "left": 14,
          "right": 14,
          "top": 10
        }))),
        "child": new Row({
          "children": [
            (this.__k2 || (this.__k2 = new Expanded({
              "child": new SizedBox({
                "height": 1,
                "child": new DecoratedBox({
                  "decoration": new BoxDecoration({
                    "color": new Color({
                      "value": 0xFFE6E6E6
                    })
                  })
                })
              })
            }))),
            (this.__k3 || (this.__k3 = new SizedBox({
              "width": 8
            }))),
            new Text({
              "style": (this.__k4 || (this.__k4 = new TextStyle({
                "color": new Color({
                  "value": 0xFF888888
                }),
                "fontSize": 11.5
              }))),
              "data": vm.trainHeadline
            }),
            (this.__k3 || (this.__k3 = new SizedBox({
              "width": 8
            }))),
            (this.__k2 || (this.__k2 = new Expanded({
              "child": new SizedBox({
                "height": 1,
                "child": new DecoratedBox({
                  "decoration": new BoxDecoration({
                    "color": new Color({
                      "value": 0xFFE6E6E6
                    })
                  })
                })
              })
            })))
          ]
        })
      }), new Padding({
        "padding": (this.__k1 || (this.__k1 = EdgeInsets.fromLTRB({
          "bottom": 0,
          "left": 14,
          "right": 14,
          "top": 10
        }))),
        "child": new Row({
          "children": [
            (this.__k5 || (this.__k5 = new Text({
              "data": "🔄",
              "style": new TextStyle({
                "fontSize": 14
              })
            }))),
            (this.__k6 || (this.__k6 = new SizedBox({
              "width": 4
            }))),
            new Text({
              "style": (this.__k7 || (this.__k7 = new TextStyle({
                "color": new Color({
                  "value": 0xFF111111
                }),
                "fontSize": 15,
                "fontWeight": FontWeight.w700
              }))),
              "data": vm.trainSection
            })
          ]
        })
      })];
    if ((__nn(options) != null)) {
      for (let i = 0; (i < options.length); (i++)) {
        const index = i;
        if ((index === 4)) {
          children.add(new _AiTip({
            "text": vm.trainAiTip
          }));
        }
        children.add(new _TrainCard({
          "vm": vm,
          "index": index
        }));
      }
    }
    return new Scaffold({
      "backgroundColor": MpColors.bg,
      "body": new Column({
        "children": [
          new _TrainListHeader({
            "vm": vm
          }),
          new Expanded({
            "child": new ListView({
              "padding": (this.__k8 || (this.__k8 = EdgeInsets.only({
                "bottom": 16
              }))),
              "children": children
            })
          })
        ]
      })
    });
  }
}

// 组件 _TrainListHeader
export class _TrainListHeader extends StatelessWidget {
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
      "child": new SafeArea({
        "bottom": false,
        "child": new Padding({
          "padding": (this.__k1 || (this.__k1 = EdgeInsets.only({
            "top": 12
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
                  new Expanded({
                    "child": new Center({
                      "child": new InkWell({
                        "onTap": () => { return this.vm.toggleSwapTip(); },
                        "child": new Row({
                          "mainAxisSize": MainAxisSize.min,
                          "children": [
                            new Text({
                              "style": (this.__k3 || (this.__k3 = new TextStyle({
                                "color": new Color({
                                  "value": 0xFF111111
                                }),
                                "fontSize": 18,
                                "fontWeight": FontWeight.w700
                              }))),
                              "data": this.vm.fromCity
                            }),
                            (this.__k4 || (this.__k4 = new Padding({
                              "child": new Icon({
                                "size": 18,
                                "icon": Icons.arrow_right_alt_rounded
                              }),
                              "padding": EdgeInsets.symmetric({
                                "horizontal": 4
                              })
                            }))),
                            new Text({
                              "style": (this.__k3 || (this.__k3 = new TextStyle({
                                "color": new Color({
                                  "value": 0xFF111111
                                }),
                                "fontSize": 18,
                                "fontWeight": FontWeight.w700
                              }))),
                              "data": this.vm.toCity
                            }),
                            (this.__k5 || (this.__k5 = new Icon({
                              "icon": Icons.keyboard_arrow_down_rounded,
                              "size": 16
                            })))
                          ]
                        })
                      })
                    })
                  }),
                  (this.__k6 || (this.__k6 = new Padding({
                    "child": new Column({
                      "mainAxisSize": MainAxisSize.min,
                      "children": [
                        new Icon({
                          "size": 19,
                          "color": new Color({
                            "value": 0xFF333333
                          }),
                          "icon": Icons.calendar_month_outlined
                        }),
                        new Icon({
                          "size": 13,
                          "color": new Color({
                            "value": 0xFF333333
                          }),
                          "icon": Icons.keyboard_arrow_down_rounded
                        })
                      ]
                    }),
                    "padding": EdgeInsets.fromLTRB({
                      "left": 6,
                      "top": 0,
                      "right": 12,
                      "bottom": 0
                    })
                  })))
                ]
              }),
              ...(this.vm.swapTipOpen ? [new Padding({
                  "padding": (this.__k7 || (this.__k7 = EdgeInsets.fromLTRB({
                    "bottom": 6,
                    "left": 14,
                    "right": 14,
                    "top": 0
                  }))),
                  "child": new Container({
                    "padding": (this.__k8 || (this.__k8 = EdgeInsets.symmetric({
                      "horizontal": 8,
                      "vertical": 4
                    }))),
                    "decoration": new BoxDecoration({
                      "color": (this.__k9 || (this.__k9 = new Color({
                        "value": 0xFFFFF6CC
                      }))),
                      "borderRadius": BorderRadius.circular({
                        "radius": 6
                      })
                    }),
                    "child": new Text({
                      "style": (this.__k10 || (this.__k10 = new TextStyle({
                        "color": new Color({
                          "value": 0xFF7A5B00
                        }),
                        "fontSize": 10.5
                      }))),
                      "data": "已支持点击 ⇄ 互换出发到达城市 · " + this.vm.swapTip
                    })
                  })
                })] : []),
              new _TrainDates({
                "vm": this.vm
              })
            ]
          })
        })
      })
    });
  }
}

// 组件 _TrainDates
export class _TrainDates extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
  }
  _date(i) {
    const item = this.vm.trainDates[i];
    const on = (i === this.vm.dateIndex);
    return new InkWell({
      "onTap": () => { return this.vm.pickDate(i); },
      "child": new Container({
        "width": 62,
        "margin": (this.__k0 || (this.__k0 = EdgeInsets.only({
          "right": 6
        }))),
        "padding": (this.__k1 || (this.__k1 = EdgeInsets.symmetric({
          "vertical": 6
        }))),
        "decoration": new BoxDecoration({
          "color": on ? MpColors.yellow : (this.__k2 || (this.__k2 = new Color({
            "value": 0xFFFFFFFF
          }))),
          "borderRadius": BorderRadius.circular({
            "radius": 8
          })
        }),
        "child": new Column({
          "children": [
            new Text({
              "style": new TextStyle({
                "fontSize": 10.5,
                "color": on ? (this.__k3 || (this.__k3 = new Color({
                  "value": 0xFF5A4300
                }))) : (this.__k4 || (this.__k4 = new Color({
                  "value": 0xFF888888
                })))
              }),
              "data": "" + item["week"]
            }),
            new Text({
              "style": new TextStyle({
                "fontSize": 12,
                "fontWeight": FontWeight.w700,
                "color": on ? (this.__k5 || (this.__k5 = new Color({
                  "value": 0xFF111111
                }))) : (this.__k6 || (this.__k6 = new Color({
                  "value": 0xFF555555
                })))
              }),
              "data": "" + item["day"]
            }),
            new Text({
              "style": new TextStyle({
                "fontSize": 9.5,
                "color": on ? (this.__k3 || (this.__k3 = new Color({
                  "value": 0xFF5A4300
                }))) : (this.__k7 || (this.__k7 = new Color({
                  "value": 0xFFAAAAAA
                })))
              }),
              "data": "" + item["price"]
            })
          ]
        })
      })
    });
  }
  build(context) {
    const rows = [];
    const dates = this.vm.trainDates;
    if ((__nn(dates) != null)) {
      for (let i = 0; (i < dates.length); (i++)) {
        rows.add(this._date(i));
      }
    }
    return new Container({
      "color": (this.__k2 || (this.__k2 = new Color({
        "value": 0xFFFFFFFF
      }))),
      "child": new SingleChildScrollView({
        "scrollDirection": Axis.horizontal,
        "padding": (this.__k8 || (this.__k8 = EdgeInsets.fromLTRB({
          "bottom": 10,
          "left": 10,
          "right": 10,
          "top": 2
        }))),
        "child": new Row({
          "children": rows
        })
      })
    });
  }
}

// 组件 _TrainCard
export class _TrainCard extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
    this.index = (args && args.index !== undefined) ? args.index : 0;
  }
  _leg(i) {
    const option = this.vm.trainOptions[this.index];
    const legs = option["legs"];
    const leg = legs[i];
    const stock = "" + leg["stock"];
    const scarce = (stock === "1张");
    return new Padding({
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.only({
        "right": 6,
        "top": 4
      }))),
      "child": new Container({
        "padding": (this.__k1 || (this.__k1 = EdgeInsets.symmetric({
          "horizontal": 5,
          "vertical": 2
        }))),
        "decoration": new BoxDecoration({
          "color": (this.__k2 || (this.__k2 = new Color({
            "value": 0xFFF7F7F7
          }))),
          "borderRadius": BorderRadius.circular({
            "radius": 4
          })
        }),
        "child": new Row({
          "mainAxisSize": MainAxisSize.min,
          "children": [
            new Text({
              "style": (this.__k3 || (this.__k3 = new TextStyle({
                "color": new Color({
                  "value": 0xFF333333
                }),
                "fontSize": 10
              }))),
              "data": (i + 1) + " " + leg["code"]
            }),
            (this.__k4 || (this.__k4 = new SizedBox({
              "width": 3
            }))),
            new Text({
              "style": (this.__k5 || (this.__k5 = new TextStyle({
                "color": new Color({
                  "value": 0xFF777777
                }),
                "fontSize": 10
              }))),
              "data": "" + leg["seat"]
            }),
            (this.__k4 || (this.__k4 = new SizedBox({
              "width": 3
            }))),
            new Text({
              "style": new TextStyle({
                "fontSize": 10,
                "color": scarce ? (this.__k6 || (this.__k6 = new Color({
                  "value": 0xFFE23A1E
                }))) : (this.__k7 || (this.__k7 = new Color({
                  "value": 0xFF00A870
                })))
              }),
              "data": stock
            })
          ]
        })
      })
    });
  }
  _stationPill(name) {
    return new Container({
      "padding": (this.__k8 || (this.__k8 = EdgeInsets.symmetric({
        "horizontal": 5,
        "vertical": 1
      }))),
      "decoration": new BoxDecoration({
        "border": Border.all({
          "color": (this.__k9 || (this.__k9 = new Color({
            "value": 0xFFDEDEDE
          }))),
          "width": 0.6
        }),
        "color": (this.__k10 || (this.__k10 = new Color({
          "value": 0xFFFFFFFF
        }))),
        "borderRadius": BorderRadius.circular({
          "radius": 3
        })
      }),
      "child": new Text({
        "style": (this.__k11 || (this.__k11 = new TextStyle({
          "color": new Color({
            "value": 0xFF555555
          }),
          "fontSize": 9.5
        }))),
        "data": name
      })
    });
  }
  _transferStations(text) {
    const row = [];
    const parts = text.split("|");
    for (let i = 0; (i < parts.length); (i++)) {
      if ((i > 0)) {
        row.add((this.__k12 || (this.__k12 = new SizedBox({
          "width": 4
        }))));
      }
      row.add(this._stationPill(parts[i]));
    }
    return row;
  }
  build(context) {
    const option = this.vm.trainOptions[this.index];
    const tag = "" + option["tag"];
    const next = "" + option["arriveNext"];
    const kind = "" + option["kind"];
    const transfer = "" + option["transfer"];
    const duration = "" + option["duration"];
    const transferTime = "" + option["transferTime"];
    const depart = "" + option["depart"];
    const arrive = "" + option["arrive"];
    const fromStation = "" + option["fromStation"];
    const toStation = "" + option["toStation"];
    const price = "" + option["price"];
    const stations = this._transferStations(transfer);
    const legs = [];
    const legData = option["legs"];
    if ((__nn(legData) != null)) {
      for (let i = 0; (i < legData.length); (i++)) {
        legs.add(this._leg(i));
      }
    }
    return new Container({
      "margin": (this.__k13 || (this.__k13 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 8,
        "right": 8,
        "top": 8
      }))),
      "decoration": new BoxDecoration({
        "color": (this.__k10 || (this.__k10 = new Color({
          "value": 0xFFFFFFFF
        }))),
        "borderRadius": BorderRadius.circular({
          "radius": 8
        })
      }),
      "child": new InkWell({
        "onTap": () => { return this.vm.openTrain(this.index); },
        "child": new Column({
          "crossAxisAlignment": CrossAxisAlignment.start,
          "children": [
            ...((tag !== "") ? [new Padding({
                "padding": (this.__k14 || (this.__k14 = EdgeInsets.only({
                  "left": 10,
                  "top": 6
                }))),
                "child": new Container({
                  "padding": (this.__k8 || (this.__k8 = EdgeInsets.symmetric({
                    "horizontal": 5,
                    "vertical": 1
                  }))),
                  "decoration": new BoxDecoration({
                    "color": (this.__k15 || (this.__k15 = new Color({
                      "value": 0xFFFFF1B8
                    }))),
                    "borderRadius": BorderRadius.circular({
                      "radius": 3
                    })
                  }),
                  "child": new Text({
                    "style": (this.__k16 || (this.__k16 = new TextStyle({
                      "color": new Color({
                        "value": 0xFF7A5B00
                      }),
                      "fontSize": 9.5,
                      "fontWeight": FontWeight.w600
                    }))),
                    "data": tag
                  })
                })
              })] : []),
            new Padding({
              "padding": (this.__k17 || (this.__k17 = EdgeInsets.fromLTRB({
                "bottom": 8,
                "left": 10,
                "right": 10,
                "top": 6
              }))),
              "child": new Column({
                "crossAxisAlignment": CrossAxisAlignment.start,
                "children": [
                  new Row({
                    "crossAxisAlignment": CrossAxisAlignment.center,
                    "children": [
                      new Column({
                        "crossAxisAlignment": CrossAxisAlignment.start,
                        "children": [
                          new Text({
                            "style": (this.__k18 || (this.__k18 = new TextStyle({
                              "color": new Color({
                                "value": 0xFF111111
                              }),
                              "fontSize": 18,
                              "fontWeight": FontWeight.w700,
                              "height": 1.1
                            }))),
                            "data": depart
                          }),
                          new Text({
                            "style": (this.__k19 || (this.__k19 = new TextStyle({
                              "color": new Color({
                                "value": 0xFF888888
                              }),
                              "fontSize": 10
                            }))),
                            "data": fromStation
                          })
                        ]
                      }),
                      new Expanded({
                        "child": new Column({
                          "children": [
                            new Text({
                              "style": (this.__k20 || (this.__k20 = new TextStyle({
                                "color": new Color({
                                  "value": 0xFF999999
                                }),
                                "fontSize": 9.5
                              }))),
                              "data": duration
                            }),
                            (this.__k21 || (this.__k21 = new SizedBox({
                              "height": 2
                            }))),
                            new Row({
                              "mainAxisAlignment": MainAxisAlignment.center,
                              "children": stations
                            }),
                            (this.__k21 || (this.__k21 = new SizedBox({
                              "height": 2
                            }))),
                            new Text({
                              "style": (this.__k20 || (this.__k20 = new TextStyle({
                                "color": new Color({
                                  "value": 0xFF999999
                                }),
                                "fontSize": 9.5
                              }))),
                              "data": transferTime
                            })
                          ]
                        })
                      }),
                      new Column({
                        "crossAxisAlignment": CrossAxisAlignment.end,
                        "children": [
                          new Row({
                            "crossAxisAlignment": CrossAxisAlignment.start,
                            "children": [
                              new Text({
                                "style": (this.__k18 || (this.__k18 = new TextStyle({
                                  "color": new Color({
                                    "value": 0xFF111111
                                  }),
                                  "fontSize": 18,
                                  "fontWeight": FontWeight.w700,
                                  "height": 1.1
                                }))),
                                "data": arrive
                              }),
                              ...((next !== "") ? [new Text({
                                  "style": (this.__k22 || (this.__k22 = new TextStyle({
                                    "color": new Color({
                                      "value": 0xFFE23A1E
                                    }),
                                    "fontSize": 9,
                                    "fontWeight": FontWeight.w600
                                  }))),
                                  "data": next
                                })] : [])
                            ]
                          }),
                          new Text({
                            "style": (this.__k19 || (this.__k19 = new TextStyle({
                              "color": new Color({
                                "value": 0xFF888888
                              }),
                              "fontSize": 10
                            }))),
                            "data": toStation
                          })
                        ]
                      }),
                      (this.__k23 || (this.__k23 = new SizedBox({
                        "width": 8
                      }))),
                      new Row({
                        "crossAxisAlignment": CrossAxisAlignment.end,
                        "children": [
                          (this.__k24 || (this.__k24 = new Padding({
                            "child": new Text({
                              "style": new TextStyle({
                                "fontSize": 10,
                                "color": new Color({
                                  "value": 0xFFE23A1E
                                }),
                                "fontWeight": FontWeight.w600
                              }),
                              "data": "¥"
                            }),
                            "padding": EdgeInsets.only({
                              "bottom": 2
                            })
                          }))),
                          new Text({
                            "style": (this.__k25 || (this.__k25 = new TextStyle({
                              "color": new Color({
                                "value": 0xFFE23A1E
                              }),
                              "fontSize": 15,
                              "fontWeight": FontWeight.w700
                            }))),
                            "data": price
                          })
                        ]
                      })
                    ]
                  }),
                  (this.__k26 || (this.__k26 = new SizedBox({
                    "height": 5
                  }))),
                  new Row({
                    "children": [
                      new Text({
                        "style": (this.__k27 || (this.__k27 = new TextStyle({
                          "color": new Color({
                            "value": 0xFF666666
                          }),
                          "fontSize": 10
                        }))),
                        "data": kind
                      }),
                      new Container({
                        "width": 1,
                        "height": 10,
                        "margin": (this.__k28 || (this.__k28 = EdgeInsets.fromLTRB({
                          "bottom": 0,
                          "left": 6,
                          "right": 6,
                          "top": 0
                        }))),
                        "color": (this.__k29 || (this.__k29 = new Color({
                          "value": 0xFFE0E0E0
                        })))
                      }),
                      new Expanded({
                        "child": new Wrap({
                          "children": legs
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

// 组件 _AiTip
export class _AiTip extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.text = (args && args.text !== undefined) ? args.text : '';
  }
  build(context) {
    return new Container({
      "margin": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 8,
        "right": 8,
        "top": 8
      }))),
      "padding": (this.__k1 || (this.__k1 = EdgeInsets.symmetric({
        "horizontal": 10,
        "vertical": 7
      }))),
      "decoration": new BoxDecoration({
        "color": (this.__k2 || (this.__k2 = new Color({
          "value": 0xFFF1F4FF
        }))),
        "borderRadius": BorderRadius.circular({
          "radius": 8
        })
      }),
      "child": new Row({
        "children": [
          (this.__k3 || (this.__k3 = new Text({
            "data": "🤖",
            "style": new TextStyle({
              "fontSize": 12
            })
          }))),
          (this.__k4 || (this.__k4 = new SizedBox({
            "width": 5
          }))),
          new Expanded({
            "child": new Text({
              "style": (this.__k5 || (this.__k5 = new TextStyle({
                "color": new Color({
                  "value": 0xFF4A5F8C
                }),
                "fontSize": 11
              }))),
              "data": this.text
            })
          }),
          (this.__k6 || (this.__k6 = new Text({
            "data": "去选择",
            "style": new TextStyle({
              "fontSize": 11,
              "color": new Color({
                "value": 0xFF2F5BD8
              }),
              "fontWeight": FontWeight.w600
            })
          })))
        ]
      })
    });
  }
}

