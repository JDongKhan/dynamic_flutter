// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/pages/video_page.dart 自动生成
// 重新生成：dart run build_runner build

import { MpApi } from '../base/api_client.js';
import { AppNavigator } from '../base/app_navigator.js';
import { MpRoutes } from '../base/app_navigator.js';
import { MpVideo } from '../base/mp_video.js';
import { Alignment, Axis, BorderRadius, BoxDecoration, Center, Color, Column, Container, CrossAxisAlignment, DecoratedBox, EdgeInsets, Expanded, FontWeight, Icon, Icons, InkWell, Padding, PageView, Positioned, Row, SafeArea, Scaffold, SizedBox, Spacer, Stack, StackFit, StatefulWidget, StatelessWidget, Text, TextOverflow, TextStyle } from '../flutter.js';

// 组件 VideoPage
export class VideoPage extends StatefulWidget {
  constructor(args) {
    super(args);
    this._data = null;
    this._failed = false;
    this._tab = 0;
  }
  initState() {
    super.initState();
    this._load();
  }
  async _load() {
    const data = await MpApi.get("assets/api/video/feed.json");
    if ((!!this.__unmounted)) {
      return;
    }
    this.setState(() => {
      this._data = data;
      this._failed = (__nn(data) == null);
      this._tab = ((__nn(data) == null) ? 0 : data["activeTab"]);
    });
  }
  build(context) {
    if ((__nn(this._data) == null)) {
      return new Scaffold({
        "backgroundColor": (this.__k0 || (this.__k0 = new Color({
          "value": 0xFF000000
        }))),
        "body": new Center({
          "child": this._failed ? new InkWell({
            "onTap": () => this._load(),
            "child": (this.__k1 || (this.__k1 = new Padding({
              "child": new Text({
                "style": new TextStyle({
                  "fontSize": 13,
                  "color": new Color({
                    "value": 0xB3FFFFFF
                  })
                }),
                "data": "数据加载失败，点此重试"
              }),
              "padding": EdgeInsets.all({
                "value": 16
              })
            })))
          }) : (this.__k2 || (this.__k2 = new Text({
            "data": "加载中…",
            "style": new TextStyle({
              "fontSize": 13,
              "color": new Color({
                "value": 0xB3FFFFFF
              })
            })
          })))
        })
      });
    }
    const items = this._data["items"];
    return new Scaffold({
      "backgroundColor": (this.__k0 || (this.__k0 = new Color({
        "value": 0xFF000000
      }))),
      "body": new Stack({
        "children": [
          new PageView({
            "scrollDirection": Axis.vertical,
            "children": [
              ...(() => { var out = []; for (let i = 0; (i < items.length); (i++)) { out.push.apply(out, [new _VideoItem({
                      "data": items[i]
                    })]); } return out; })()
            ]
          }),
          new _VideoTop({
            "tabs": this._data["tabs"],
            "active": this._tab,
            "onTap": (i) => { this.setState(() => {
                this._tab = i;
              }); }
          })
        ]
      })
    });
  }
}

// 组件 _VideoTop
export class _VideoTop extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.tabs = (args && args.tabs !== undefined) ? args.tabs : null;
    this.active = (args && args.active !== undefined) ? args.active : 0;
    this.onTap = (args && args.onTap !== undefined) ? args.onTap : null;
  }
  build(context) {
    return new SafeArea({
      "bottom": false,
      "child": new Column({
        "children": [
          new Padding({
            "padding": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
              "bottom": 0,
              "left": 12,
              "right": 14,
              "top": 4
            }))),
            "child": new Row({
              "children": [
                new InkWell({
                  "onTap": () => AppNavigator.openTab(MpRoutes.home),
                  "child": (this.__k1 || (this.__k1 = new Icon({
                    "color": new Color({
                      "value": 0xFFFFFFFF
                    }),
                    "icon": Icons.chevron_left_rounded,
                    "size": 28
                  })))
                }),
                (this.__k2 || (this.__k2 = new SizedBox({
                  "width": 10
                }))),
                ...(() => { var out = []; for (let i = 0; (i < this.tabs.length); (i++)) { out.push.apply(out, [new InkWell({
                        "onTap": () => this.onTap(i),
                        "child": new Padding({
                          "padding": (this.__k3 || (this.__k3 = EdgeInsets.symmetric({
                            "horizontal": 8
                          }))),
                          "child": new Column({
                            "children": [
                              new Text({
                                "style": new TextStyle({
                                  "fontSize": (__nn(i) === __nn(this.active)) ? 16 : 14,
                                  "fontWeight": (__nn(i) === __nn(this.active)) ? FontWeight.w700 : FontWeight.w400,
                                  "color": (__nn(i) === __nn(this.active)) ? (this.__k4 || (this.__k4 = new Color({
                                    "value": 0xFFFFFFFF
                                  }))) : (this.__k5 || (this.__k5 = new Color({
                                    "value": 0xBFFFFFFF
                                  })))
                                }),
                                "data": "" + this.tabs[i]
                              }),
                              (this.__k6 || (this.__k6 = new SizedBox({
                                "height": 2
                              }))),
                              new SizedBox({
                                "width": 18,
                                "height": 3,
                                "child": new DecoratedBox({
                                  "decoration": new BoxDecoration({
                                    "color": (__nn(i) === __nn(this.active)) ? (this.__k4 || (this.__k4 = new Color({
                                      "value": 0xFFFFFFFF
                                    }))) : (this.__k7 || (this.__k7 = new Color({
                                      "value": 0x00000000
                                    })))
                                  })
                                })
                              })
                            ]
                          })
                        })
                      })]); } return out; })(),
                (this.__k8 || (this.__k8 = new Spacer({}))),
                (this.__k9 || (this.__k9 = new Icon({
                  "color": new Color({
                    "value": 0xFFFFFFFF
                  }),
                  "icon": Icons.search_rounded,
                  "size": 23
                })))
              ]
            })
          })
        ]
      })
    });
  }
}

// 组件 _VideoItem
export class _VideoItem extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.data = (args && args.data !== undefined) ? args.data : null;
  }
  build(context) {
    return new Stack({
      "fit": StackFit.expand,
      "children": [
        new MpVideo({
          "url": "" + this.data["url"],
          "cover": "" + this.data["cover"],
          "autoPlay": true,
          "loop": true
        }),
        new Positioned({
          "left": 14,
          "right": 14,
          "bottom": 26,
          "child": new _VideoBottom({
            "data": this.data
          })
        })
      ]
    });
  }
}

// 组件 _VideoBottom
export class _VideoBottom extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.data = (args && args.data !== undefined) ? args.data : null;
  }
  build(context) {
    const tags = this.data["tags"];
    return new Column({
      "crossAxisAlignment": CrossAxisAlignment.start,
      "children": [
        new Row({
          "children": [
            new Container({
              "width": 20,
              "height": 20,
              "decoration": new BoxDecoration({
                "color": (this.__k0 || (this.__k0 = new Color({
                  "value": 0x38FFFFFF
                }))),
                "borderRadius": BorderRadius.circular({
                  "radius": 5
                })
              }),
              "alignment": Alignment.center,
              "child": (this.__k1 || (this.__k1 = new Icon({
                "color": new Color({
                  "value": 0xFFFFFFFF
                }),
                "icon": Icons.play_arrow_rounded,
                "size": 14
              })))
            }),
            (this.__k2 || (this.__k2 = new SizedBox({
              "width": 6
            }))),
            new Expanded({
              "child": new Text({
                "maxLines": 1,
                "overflow": TextOverflow.ellipsis,
                "style": (this.__k3 || (this.__k3 = new TextStyle({
                  "color": new Color({
                    "value": 0xFFFFFFFF
                  }),
                  "fontSize": 15,
                  "fontWeight": FontWeight.w700
                }))),
                "data": "" + this.data["title"]
              })
            }),
            (this.__k2 || (this.__k2 = new SizedBox({
              "width": 6
            }))),
            ...(() => { var out = []; for (let i = 0; (i < tags.length); (i++)) { out.push.apply(out, [new Padding({
                    "padding": (this.__k4 || (this.__k4 = EdgeInsets.only({
                      "left": 4
                    }))),
                    "child": new _VideoTag({
                      "text": "" + tags[i]
                    })
                  })]); } return out; })()
          ]
        }),
        (this.__k5 || (this.__k5 = new SizedBox({
          "height": 8
        }))),
        new Row({
          "children": [
            new Text({
              "style": (this.__k6 || (this.__k6 = new TextStyle({
                "color": new Color({
                  "value": 0xD9FFFFFF
                }),
                "fontSize": 12
              }))),
              "data": "" + this.data["subtitle"]
            }),
            (this.__k7 || (this.__k7 = new SizedBox({
              "width": 8
            }))),
            new Text({
              "style": (this.__k8 || (this.__k8 = new TextStyle({
                "color": new Color({
                  "value": 0x99FFFFFF
                }),
                "fontSize": 11
              }))),
              "data": "" + this.data["author"]
            }),
            (this.__k9 || (this.__k9 = new Spacer({}))),
            new Text({
              "style": (this.__k10 || (this.__k10 = new TextStyle({
                "color": new Color({
                  "value": 0xE6FFFFFF
                }),
                "fontSize": 11
              }))),
              "data": "♥ " + this.data["likes"]
            })
          ]
        }),
        (this.__k11 || (this.__k11 = new SizedBox({
          "height": 10
        }))),
        new Container({
          "padding": (this.__k12 || (this.__k12 = EdgeInsets.symmetric({
            "horizontal": 12,
            "vertical": 10
          }))),
          "decoration": new BoxDecoration({
            "color": (this.__k13 || (this.__k13 = new Color({
              "value": 0x22FFFFFF
            }))),
            "borderRadius": BorderRadius.circular({
              "radius": 10
            })
          }),
          "child": new Row({
            "children": [
              (this.__k14 || (this.__k14 = new Expanded({
                "child": new Text({
                  "style": new TextStyle({
                    "fontSize": 13,
                    "color": new Color({
                      "value": 0xFFFFFFFF
                    })
                  }),
                  "data": "点击观看完整短剧"
                })
              }))),
              new Container({
                "padding": (this.__k15 || (this.__k15 = EdgeInsets.symmetric({
                  "horizontal": 12,
                  "vertical": 5
                }))),
                "decoration": new BoxDecoration({
                  "color": (this.__k0 || (this.__k0 = new Color({
                    "value": 0x38FFFFFF
                  }))),
                  "borderRadius": BorderRadius.circular({
                    "radius": 14
                  })
                }),
                "child": (this.__k16 || (this.__k16 = new Text({
                  "data": "看全集",
                  "style": new TextStyle({
                    "fontSize": 12,
                    "color": new Color({
                      "value": 0xFFFFFFFF
                    })
                  })
                })))
              })
            ]
          })
        })
      ]
    });
  }
}

// 组件 _VideoTag
export class _VideoTag extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.text = (args && args.text !== undefined) ? args.text : '';
  }
  build(context) {
    return new Container({
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.symmetric({
        "horizontal": 7,
        "vertical": 2
      }))),
      "decoration": new BoxDecoration({
        "color": (this.__k1 || (this.__k1 = new Color({
          "value": 0x28FFFFFF
        }))),
        "borderRadius": BorderRadius.circular({
          "radius": 10
        })
      }),
      "child": new Text({
        "style": (this.__k2 || (this.__k2 = new TextStyle({
          "color": new Color({
            "value": 0xE6FFFFFF
          }),
          "fontSize": 10
        }))),
        "data": this.text
      })
    });
  }
}

