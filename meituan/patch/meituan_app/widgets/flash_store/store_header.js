// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/widgets/flash_store/store_header.dart 自动生成
// 重新生成：dart run build_runner build

import { FlashStoreVm } from '../../viewmodels/flash_store_vm.js';
import { AppNavigator } from '../../base/app_navigator.js';
import { MpThumb } from '../mp_ui.js';
import { Alignment, Border, BorderRadius, BoxDecoration, Color, Colors, Column, Container, CrossAxisAlignment, EdgeInsets, Expanded, FontWeight, Icon, IconButton, Icons, LinearGradient, Padding, Positioned, Radius, Row, SafeArea, SizedBox, Spacer, Stack, StatelessWidget, Text, TextOverflow, TextStyle } from '../../../flutter.js';

// 组件 TopSearchBar
export class TopSearchBar extends StatelessWidget {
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
          "begin": Alignment.topLeft,
          "end": Alignment.bottomRight,
          "colors": [
            new Color({
              "value": 0xFF7A3E1A
            }),
            new Color({
              "value": 0xFFAE7047
            }),
            new Color({
              "value": 0xFFD9AE86
            })
          ]
        })
      }))),
      "child": new SafeArea({
        "bottom": false,
        "child": new Padding({
          "padding": (this.__k1 || (this.__k1 = EdgeInsets.fromLTRB({
            "bottom": 10,
            "left": 6,
            "right": 8,
            "top": 6
          }))),
          "child": new Row({
            "children": [
              new IconButton({
                "onPressed": () => AppNavigator.back(),
                "icon": (this.__k2 || (this.__k2 = new Icon({
                  "color": Colors.white,
                  "icon": Icons.chevron_left_rounded,
                  "size": 26
                })))
              }),
              new Expanded({
                "child": new Container({
                  "height": 34,
                  "padding": (this.__k3 || (this.__k3 = EdgeInsets.symmetric({
                    "horizontal": 12
                  }))),
                  "decoration": new BoxDecoration({
                    "color": (this.__k4 || (this.__k4 = new Color({
                      "value": 0xD9FFFFFF
                    }))),
                    "borderRadius": BorderRadius.circular({
                      "radius": 17
                    })
                  }),
                  "child": new Row({
                    "children": [
                      (this.__k5 || (this.__k5 = new Text({
                        "data": "🔍",
                        "style": new TextStyle({
                          "fontSize": 12
                        })
                      }))),
                      (this.__k6 || (this.__k6 = new SizedBox({
                        "width": 6
                      }))),
                      new Expanded({
                        "child": new Text({
                          "maxLines": 1,
                          "overflow": TextOverflow.ellipsis,
                          "style": (this.__k7 || (this.__k7 = new TextStyle({
                            "color": new Color({
                              "value": 0xFF8C8C8C
                            }),
                            "fontSize": 12
                          }))),
                          "data": this.vm.searchHint
                        })
                      })
                    ]
                  })
                })
              }),
              (this.__k8 || (this.__k8 = new SizedBox({
                "width": 10
              }))),
              (this.__k9 || (this.__k9 = new Text({
                "data": "💬",
                "style": new TextStyle({
                  "fontSize": 16
                })
              }))),
              (this.__k8 || (this.__k8 = new SizedBox({
                "width": 10
              }))),
              (this.__k10 || (this.__k10 = new Text({
                "data": "🛍️",
                "style": new TextStyle({
                  "fontSize": 16
                })
              }))),
              (this.__k11 || (this.__k11 = new SizedBox({
                "width": 8
              }))),
              (this.__k12 || (this.__k12 = new Text({
                "data": "···",
                "style": new TextStyle({
                  "fontSize": 13,
                  "color": Colors.white
                })
              })))
            ]
          })
        })
      })
    });
  }
}

// 组件 ShopCard
export class ShopCard extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
  }
  build(context) {
    const coupon0 = this.vm.coupons[0];
    const coupon1 = this.vm.coupons[1];
    return new Container({
      "margin": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 8,
        "right": 8,
        "top": 8
      }))),
      "padding": (this.__k1 || (this.__k1 = EdgeInsets.fromLTRB({
        "bottom": 8,
        "left": 10,
        "right": 10,
        "top": 10
      }))),
      "decoration": new BoxDecoration({
        "color": Colors.white,
        "borderRadius": BorderRadius.circular({
          "radius": 14
        })
      }),
      "child": new Column({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          new Row({
            "crossAxisAlignment": CrossAxisAlignment.start,
            "children": [
              new Stack({
                "children": [
                  new MpThumb({
                    "image": this.vm.shopThumb,
                    "width": 58,
                    "height": 58,
                    "radius": 8
                  }),
                  new Positioned({
                    "left": 0,
                    "bottom": 0,
                    "child": new Container({
                      "padding": (this.__k2 || (this.__k2 = EdgeInsets.symmetric({
                        "horizontal": 4,
                        "vertical": 1
                      }))),
                      "decoration": (this.__k3 || (this.__k3 = new BoxDecoration({
                        "borderRadius": BorderRadius.only({
                          "bottomLeft": Radius.circular({
                            "radius": 8
                          }),
                          "topRight": Radius.circular({
                            "radius": 6
                          })
                        }),
                        "color": new Color({
                          "value": 0xCCFF4B2B
                        })
                      }))),
                      "child": new Text({
                        "style": (this.__k4 || (this.__k4 = new TextStyle({
                          "color": Colors.white,
                          "fontSize": 7.5
                        }))),
                        "data": this.vm.shopThumbBadge
                      })
                    })
                  })
                ]
              }),
              (this.__k5 || (this.__k5 = new SizedBox({
                "width": 9
              }))),
              new Expanded({
                "child": new Column({
                  "crossAxisAlignment": CrossAxisAlignment.start,
                  "children": [
                    new Row({
                      "children": [
                        new Container({
                          "padding": (this.__k6 || (this.__k6 = EdgeInsets.symmetric({
                            "horizontal": 4,
                            "vertical": 1.5
                          }))),
                          "decoration": new BoxDecoration({
                            "color": (this.__k7 || (this.__k7 = new Color({
                              "value": 0xFFFFF3E0
                            }))),
                            "borderRadius": BorderRadius.circular({
                              "radius": 3
                            })
                          }),
                          "child": new Text({
                            "style": (this.__k8 || (this.__k8 = new TextStyle({
                              "color": new Color({
                                "value": 0xFFB26A00
                              }),
                              "fontSize": 9,
                              "fontWeight": FontWeight.w600
                            }))),
                            "data": this.vm.shopBrand
                          })
                        }),
                        (this.__k9 || (this.__k9 = new SizedBox({
                          "width": 5
                        }))),
                        new Expanded({
                          "child": new Text({
                            "maxLines": 1,
                            "overflow": TextOverflow.ellipsis,
                            "style": (this.__k10 || (this.__k10 = new TextStyle({
                              "fontSize": 16,
                              "fontWeight": FontWeight.w800
                            }))),
                            "data": this.vm.shopName
                          })
                        }),
                        (this.__k11 || (this.__k11 = new SizedBox({
                          "width": 4
                        }))),
                        new Container({
                          "padding": (this.__k12 || (this.__k12 = EdgeInsets.symmetric({
                            "horizontal": 5,
                            "vertical": 2
                          }))),
                          "decoration": new BoxDecoration({
                            "color": (this.__k13 || (this.__k13 = new Color({
                              "value": 0xFFF6F0E2
                            }))),
                            "borderRadius": BorderRadius.circular({
                              "radius": 8
                            })
                          }),
                          "child": new Text({
                            "style": (this.__k14 || (this.__k14 = new TextStyle({
                              "color": new Color({
                                "value": 0xFF8A6D3B
                              }),
                              "fontSize": 8.5
                            }))),
                            "data": this.vm.shopNotice
                          })
                        })
                      ]
                    }),
                    (this.__k15 || (this.__k15 = new SizedBox({
                      "height": 6
                    }))),
                    new Row({
                      "children": [
                        new Metric({
                          "label": "综合分",
                          "value": this.vm.shopScore,
                          "caret": true
                        }),
                        (this.__k16 || (this.__k16 = new VDivider({}))),
                        new Metric({
                          "label": "月售",
                          "value": this.vm.shopSold,
                          "caret": false
                        }),
                        (this.__k16 || (this.__k16 = new VDivider({}))),
                        new Metric({
                          "label": "商家自配",
                          "value": "30分钟",
                          "caret": false
                        })
                      ]
                    })
                  ]
                })
              })
            ]
          }),
          (this.__k17 || (this.__k17 = new SizedBox({
            "height": 9
          }))),
          new Row({
            "children": [
              new CouponChip({
                "data": coupon0
              }),
              (this.__k18 || (this.__k18 = new SizedBox({
                "width": 8
              }))),
              new CouponChip({
                "data": coupon1
              }),
              (this.__k19 || (this.__k19 = new Spacer({}))),
              new Container({
                "padding": (this.__k20 || (this.__k20 = EdgeInsets.symmetric({
                  "horizontal": 4,
                  "vertical": 2
                }))),
                "decoration": new BoxDecoration({
                  "color": (this.__k21 || (this.__k21 = new Color({
                    "value": 0xFFF5F5F5
                  }))),
                  "borderRadius": BorderRadius.circular({
                    "radius": 8
                  })
                }),
                "child": (this.__k22 || (this.__k22 = new Text({
                  "data": "更多∨",
                  "style": new TextStyle({
                    "fontSize": 9,
                    "color": new Color({
                      "value": 0xFF7A7A7A
                    })
                  })
                })))
              })
            ]
          }),
          (this.__k23 || (this.__k23 = new SizedBox({
            "height": 8
          }))),
          new Container({
            "padding": (this.__k24 || (this.__k24 = EdgeInsets.symmetric({
              "horizontal": 6,
              "vertical": 2
            }))),
            "decoration": new BoxDecoration({
              "color": (this.__k25 || (this.__k25 = new Color({
                "value": 0xFFFFFFFF
              }))),
              "borderRadius": BorderRadius.circular({
                "radius": 3
              }),
              "border": Border.all({
                "color": (this.__k26 || (this.__k26 = new Color({
                  "value": 0xFFFFD0D0
                })))
              })
            }),
            "child": new Text({
              "style": (this.__k27 || (this.__k27 = new TextStyle({
                "color": new Color({
                  "value": 0xFFFF3B2F
                }),
                "fontSize": 9.5
              }))),
              "data": this.vm.newTag
            })
          })
        ]
      })
    });
  }
}

// 组件 VDivider
export class VDivider extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return new Container({
      "width": 1,
      "height": 22,
      "margin": (this.__k0 || (this.__k0 = EdgeInsets.symmetric({
        "horizontal": 14
      }))),
      "color": (this.__k1 || (this.__k1 = new Color({
        "value": 0xFFF0F0F0
      })))
    });
  }
}

// 组件 Metric
export class Metric extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.label = (args && args.label !== undefined) ? args.label : '';
    this.value = (args && args.value !== undefined) ? args.value : '';
    this.caret = (args && args.caret !== undefined) ? args.caret : false;
  }
  build(context) {
    return new Column({
      "crossAxisAlignment": CrossAxisAlignment.start,
      "children": [
        new Text({
          "style": (this.__k0 || (this.__k0 = new TextStyle({
            "color": new Color({
              "value": 0xFF9A9A9A
            }),
            "fontSize": 9.5
          }))),
          "data": this.label
        }),
        (this.__k1 || (this.__k1 = new SizedBox({
          "height": 1
        }))),
        new Row({
          "children": [
            new Text({
              "style": (this.__k2 || (this.__k2 = new TextStyle({
                "color": new Color({
                  "value": 0xFF333333
                }),
                "fontSize": 12.5,
                "fontWeight": FontWeight.w700
              }))),
              "data": this.value
            }),
            ...(this.caret ? [(this.__k3 || (this.__k3 = new Icon({
                "color": new Color({
                  "value": 0xFFB5B5B5
                }),
                "icon": Icons.chevron_right,
                "size": 12
              })))] : [])
          ]
        })
      ]
    });
  }
}

// 组件 CouponChip
export class CouponChip extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.data = (args && args.data !== undefined) ? args.data : new Map();
  }
  build(context) {
    const amount = "" + __nn(__idx(this.data, "amount"));
    const desc = "" + __nn(__idx(this.data, "desc"));
    const action = "" + __nn(__idx(this.data, "action"));
    const done = (__idx(this.data, "done") === true);
    return new Container({
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
        "bottom": 3,
        "left": 5,
        "right": 8,
        "top": 3
      }))),
      "decoration": new BoxDecoration({
        "color": (this.__k1 || (this.__k1 = new Color({
          "value": 0xFFFFF2F3
        }))),
        "borderRadius": BorderRadius.circular({
          "radius": 6
        }),
        "border": Border.all({
          "color": (this.__k2 || (this.__k2 = new Color({
            "value": 0xFFFFC7CE
          })))
        })
      }),
      "child": new Row({
        "children": [
          new Container({
            "padding": (this.__k3 || (this.__k3 = EdgeInsets.symmetric({
              "horizontal": 3,
              "vertical": 1
            }))),
            "decoration": new BoxDecoration({
              "color": (this.__k4 || (this.__k4 = new Color({
                "value": 0xFFFF5B6E
              }))),
              "borderRadius": BorderRadius.circular({
                "radius": 3
              })
            }),
            "child": (this.__k5 || (this.__k5 = new Text({
              "data": "神券",
              "style": new TextStyle({
                "fontSize": 8,
                "color": Colors.white
              })
            })))
          }),
          (this.__k6 || (this.__k6 = new SizedBox({
            "width": 4
          }))),
          new Text({
            "style": (this.__k7 || (this.__k7 = new TextStyle({
              "color": new Color({
                "value": 0xFFFF3B2F
              }),
              "fontSize": 13,
              "fontWeight": FontWeight.w800
            }))),
            "data": amount
          }),
          (this.__k8 || (this.__k8 = new SizedBox({
            "width": 3
          }))),
          new Text({
            "style": (this.__k9 || (this.__k9 = new TextStyle({
              "color": new Color({
                "value": 0xFF8C8C8C
              }),
              "fontSize": 9
            }))),
            "data": desc
          }),
          (this.__k10 || (this.__k10 = new SizedBox({
            "width": 6
          }))),
          new Text({
            "style": new TextStyle({
              "fontSize": 9.5,
              "fontWeight": FontWeight.w600,
              "color": done ? (this.__k11 || (this.__k11 = new Color({
                "value": 0xFFB5B5B5
              }))) : (this.__k12 || (this.__k12 = new Color({
                "value": 0xFFFF3B2F
              })))
            }),
            "data": action
          })
        ]
      })
    });
  }
}

