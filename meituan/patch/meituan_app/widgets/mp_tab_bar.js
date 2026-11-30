// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/widgets/mp_tab_bar.dart 自动生成
// 重新生成：dart run build_runner build

import { AppNavigator } from '../base/app_navigator.js';
import { MpRoutes } from '../base/app_navigator.js';
import { Alignment, BorderRadius, BoxDecoration, Clip, Color, Column, Container, EdgeInsets, Expanded, FontWeight, Icon, Icons, InkWell, MainAxisSize, Padding, Positioned, Row, SafeArea, SizedBox, Stack, StatelessWidget, Text, TextStyle } from '../../flutter.js';

// 组件 MpTabBar
export class MpTabBar extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.active = (args && args.active !== undefined) ? args.active : '';
    this.dark = (args && args.dark !== undefined) ? args.dark : false;
  }
  build(context) {
    return new Container({
      "color": this.dark ? (this.__k0 || (this.__k0 = new Color({
        "value": 0xF2141414
      }))) : (this.__k1 || (this.__k1 = new Color({
        "value": 0xFFFFFFFF
      }))),
      "child": new SafeArea({
        "top": false,
        "minimum": (this.__k2 || (this.__k2 = EdgeInsets.only({
          "bottom": 8
        }))),
        "child": new Padding({
          "padding": (this.__k3 || (this.__k3 = EdgeInsets.fromLTRB({
            "bottom": 0,
            "left": 4,
            "right": 4,
            "top": 6
          }))),
          "child": new Row({
            "children": [
              new _TabItem({
                "route": MpRoutes.home,
                "label": "推荐",
                "icon": Icons.home_rounded,
                "active": (this.active === MpRoutes.home),
                "dark": this.dark
              }),
              new _TabItem({
                "route": MpRoutes.video,
                "label": "视频",
                "icon": Icons.play_circle_outline_rounded,
                "active": (this.active === MpRoutes.video),
                "dark": this.dark,
                "badge": "1"
              }),
              new _TabItem({
                "route": MpRoutes.message,
                "label": "消息",
                "icon": Icons.chat_bubble_outline_rounded,
                "active": (this.active === MpRoutes.message),
                "dark": this.dark
              }),
              new _TabItem({
                "route": MpRoutes.cart,
                "label": "购物车",
                "icon": Icons.shopping_cart_outlined,
                "active": (this.active === MpRoutes.cart),
                "dark": this.dark
              }),
              new _TabItem({
                "route": MpRoutes.mine,
                "label": "我的",
                "icon": Icons.person_outline_rounded,
                "active": (this.active === MpRoutes.mine),
                "dark": this.dark
              })
            ]
          })
        })
      })
    });
  }
}

// 组件 _TabItem
export class _TabItem extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.route = (args && args.route !== undefined) ? args.route : '';
    this.label = (args && args.label !== undefined) ? args.label : '';
    this.icon = (args && args.icon !== undefined) ? args.icon : null;
    this.active = (args && args.active !== undefined) ? args.active : false;
    this.dark = (args && args.dark !== undefined) ? args.dark : false;
    this.badge = (args && args.badge !== undefined) ? args.badge : null;
  }
  _open() {
    if ((!this.active)) {
      AppNavigator.openTab(this.route);
    }
  }
  build(context) {
    const color = (this.dark ? ((this.active ? new Color({value: 0xFFFFFFFF}) : new Color({value: 0xD9FFFFFF}))) : ((this.active ? new Color({value: 0xFF111111}) : new Color({value: 0xFF555555}))));
    return new Expanded({
      "child": new InkWell({
        "onTap": () => { return this._open(); },
        "child": new Column({
          "mainAxisSize": MainAxisSize.min,
          "children": [
            new Stack({
              "clipBehavior": Clip.none,
              "children": [
                new Container({
                  "width": this.active ? 40 : 30,
                  "height": 26,
                  "decoration": new BoxDecoration({
                    "color": this.active ? (this.__k0 || (this.__k0 = new Color({
                      "value": 0xFFFFD400
                    }))) : (this.__k1 || (this.__k1 = new Color({
                      "value": 0x00000000
                    }))),
                    "borderRadius": BorderRadius.circular({
                      "radius": 13
                    })
                  }),
                  "child": new Icon({
                    "size": 21,
                    "color": this.active ? (this.__k2 || (this.__k2 = new Color({
                      "value": 0xFF111111
                    }))) : color,
                    "icon": this.icon
                  })
                }),
                ...((__nn(this.badge) != null) ? [new Positioned({
                    "top": (-4),
                    "right": 2,
                    "child": new Container({
                      "padding": (this.__k3 || (this.__k3 = EdgeInsets.symmetric({
                        "horizontal": 4
                      }))),
                      "height": 14,
                      "decoration": new BoxDecoration({
                        "color": (this.__k4 || (this.__k4 = new Color({
                          "value": 0xFFFF3B2F
                        }))),
                        "borderRadius": BorderRadius.circular({
                          "radius": 7
                        })
                      }),
                      "alignment": Alignment.center,
                      "child": new Text({
                        "style": (this.__k5 || (this.__k5 = new TextStyle({
                          "color": new Color({
                            "value": 0xFFFFFFFF
                          }),
                          "fontSize": 9,
                          "height": 1
                        }))),
                        "data": this.badge
                      })
                    })
                  })] : [])
              ]
            }),
            (this.__k6 || (this.__k6 = new SizedBox({
              "height": 2
            }))),
            new Text({
              "style": new TextStyle({
                "fontSize": 10.5,
                "fontWeight": this.active ? FontWeight.w600 : FontWeight.w400,
                "color": color
              }),
              "data": this.label
            })
          ]
        })
      })
    });
  }
}

