// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/widgets/mp_ui.dart 自动生成
// 重新生成：dart run build_runner build

import { AppNavigator } from '../base/app_navigator.js';
import { SimpleStore } from '../viewmodels/simple_vm.js';
import { MpRoutes } from '../base/app_navigator.js';
import { Alignment, Axis, Border, BorderRadius, BoxDecoration, BoxFit, ClipRRect, Color, Column, Container, EdgeInsets, Expanded, FontWeight, Icon, IconButton, Icons, Image, InkWell, MainAxisSize, Padding, Row, SafeArea, SingleChildScrollView, SizedBox, Spacer, StatelessWidget, Text, TextStyle } from '../../flutter.js';

const _kMainTabRoutes = [MpRoutes.home, MpRoutes.video, MpRoutes.message, MpRoutes.cart, MpRoutes.mine];

// 模型 MpColors
export class MpColors {
  constructor() {
  }
  // 命名构造 MpColors._
  static _(args) {
    const __o = new MpColors(args);
    return __o;
  }
}
MpColors.yellow = new Color({value: 0xFFFFD400});
MpColors.yellowSoft = new Color({value: 0xFFFFF4C9});
MpColors.ink = new Color({value: 0xFF111111});
MpColors.sub = new Color({value: 0xFF8B8B8B});
MpColors.line = new Color({value: 0xFFF1F1F1});
MpColors.bg = new Color({value: 0xFFF5F5F5});
MpColors.red = new Color({value: 0xFFFF3B2F});
MpColors.orange = new Color({value: 0xFFFF6B00});
MpColors.green = new Color({value: 0xFF00B96B});
MpColors.blue = new Color({value: 0xFF2F7BFF});

// 组件 MpSection
export class MpSection extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.child = (args && args.child !== undefined) ? args.child : null;
    this.padding = (args && args.padding !== undefined) ? args.padding : EdgeInsets.all({value: 12});
    this.margin = (args && args.margin !== undefined) ? args.margin : EdgeInsets.fromLTRB({left: 8, top: 8, right: 8, bottom: 0});
    this.radius = (args && args.radius !== undefined) ? args.radius : 12;
  }
  build(context) {
    return new Container({
      "margin": this.margin,
      "padding": this.padding,
      "decoration": new BoxDecoration({
        "color": (this.__k0 || (this.__k0 = new Color({
          "value": 0xFFFFFFFF
        }))),
        "borderRadius": BorderRadius.circular({
          "radius": this.radius
        })
      }),
      "child": this.child
    });
  }
}

// 组件 MpTag
export class MpTag extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.text = (args && args.text !== undefined) ? args.text : '';
    this.bg = (args && args.bg !== undefined) ? args.bg : new Color({value: 0xFFFFF1E6});
    this.fg = (args && args.fg !== undefined) ? args.fg : new Color({value: 0xFFFF6B00});
    this.fontSize = (args && args.fontSize !== undefined) ? args.fontSize : 10;
  }
  build(context) {
    return new Container({
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.symmetric({
        "horizontal": 5,
        "vertical": 1
      }))),
      "decoration": new BoxDecoration({
        "color": this.bg,
        "borderRadius": BorderRadius.circular({
          "radius": 4
        })
      }),
      "child": new Text({
        "style": new TextStyle({
          "fontSize": this.fontSize,
          "color": this.fg,
          "fontWeight": FontWeight.w500
        }),
        "data": this.text
      })
    });
  }
}

// 组件 MpThumb
export class MpThumb extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.image = (args && args.image !== undefined) ? args.image : '';
    this.width = (args && args.width !== undefined) ? args.width : 0;
    this.height = (args && args.height !== undefined) ? args.height : 0;
    this.radius = (args && args.radius !== undefined) ? args.radius : 8;
  }
  build(context) {
    return new ClipRRect({
      "borderRadius": BorderRadius.circular({
        "radius": this.radius
      }),
      "child": Image.asset({
        "width": this.width,
        "height": this.height,
        "fit": BoxFit.cover,
        "name": this.image
      })
    });
  }
}

// 组件 MpSubHeader
export class MpSubHeader extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.title = (args && args.title !== undefined) ? args.title : '';
    this.background = (args && args.background !== undefined) ? args.background : null;
    this.titleColor = (args && args.titleColor !== undefined) ? args.titleColor : new Color({value: 0xFF111111});
    this.subtitle = (args && args.subtitle !== undefined) ? args.subtitle : null;
    this.subtitleColor = (args && args.subtitleColor !== undefined) ? args.subtitleColor : null;
    this.trailing = (args && args.trailing !== undefined) ? args.trailing : null;
    this.bottom = (args && args.bottom !== undefined) ? args.bottom : null;
  }
  build(context) {
    return new Container({
      "color": this.background,
      "child": new SafeArea({
        "bottom": false,
        "child": new Column({
          "children": [
            new Padding({
              "padding": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
                "bottom": 8,
                "left": 8,
                "right": 12,
                "top": 4
              }))),
              "child": new Row({
                "children": [
                  new IconButton({
                    "onPressed": () => AppNavigator.back(),
                    "icon": new Icon({
                      "size": 28,
                      "color": this.titleColor,
                      "icon": Icons.chevron_left_rounded
                    })
                  }),
                  new Text({
                    "style": new TextStyle({
                      "fontSize": 18,
                      "fontWeight": FontWeight.w700,
                      "color": this.titleColor
                    }),
                    "data": this.title
                  }),
                  ...((__nn(this.subtitle) != null) ? [new Padding({
                      "padding": (this.__k1 || (this.__k1 = EdgeInsets.only({
                        "left": 6
                      }))),
                      "child": new Text({
                        "style": new TextStyle({
                          "fontSize": 12,
                          "color": (this.subtitleColor ?? this.titleColor)
                        }),
                        "data": this.subtitle
                      })
                    })] : []),
                  (this.__k2 || (this.__k2 = new Spacer({}))),
                  ...((this.trailing) != null ? [this.trailing] : [])
                ]
              })
            }),
            ...((this.bottom) != null ? [this.bottom] : [])
          ]
        })
      })
    });
  }
}

// 组件 MpSubNav
export class MpSubNav extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.items = (args && args.items !== undefined) ? args.items : [];
    this.active = (args && args.active !== undefined) ? args.active : 0;
    this.targets = (args && args.targets !== undefined) ? args.targets : null;
  }
  _labelOf(index) {
    const parts = this.items[index].split("|");
    return ((parts.length > 1) ? parts[1] : ((parts.isEmpty ? "" : parts[0])));
  }
  _go(index) {
    const routes = this.targets;
    if (((__nn(routes) == null) || (index >= routes.length))) {
      return;
    }
    const route = routes[index];
    if (route.isEmpty) {
      const label = this._labelOf(index);
      SimpleStore.vm.open(label, label, "「" + label + "」入口已接入路由，演示版本用说明页承接，方便演示点击链路。", "返回");
      return;
    }
    if ((index === this.active)) {
      return;
    }
    if (_kMainTabRoutes.contains(route)) {
      AppNavigator.openTab(route);
      return;
    }
    AppNavigator.openPage(route);
  }
  build(context) {
    return new Container({
      "color": (this.__k0 || (this.__k0 = new Color({
        "value": 0xFFFFFFFF
      }))),
      "padding": (this.__k1 || (this.__k1 = EdgeInsets.fromLTRB({
        "bottom": 8,
        "left": 2,
        "right": 2,
        "top": 7
      }))),
      "child": new Row({
        "children": [
          ...(() => { var out = []; for (let i = 0; (i < this.items.length); (i++)) { out.push.apply(out, [new Expanded({
                  "child": this._navItem(i)
                })]); } return out; })()
        ]
      })
    });
  }
  _navItem(index) {
    const parts = this.items[index].split("|");
    const icon = (parts.isNotEmpty ? parts[0] : "⦿");
    const label = ((parts.length > 1) ? parts[1] : "");
    const on = (index === this.active);
    return new InkWell({
      "onTap": () => { return this._go(index); },
      "child": new Column({
        "mainAxisSize": MainAxisSize.min,
        "children": [
          new Container({
            "width": 30,
            "height": 26,
            "decoration": new BoxDecoration({
              "color": on ? MpColors.yellow : (this.__k2 || (this.__k2 = new Color({
                "value": 0x00000000
              }))),
              "borderRadius": BorderRadius.circular({
                "radius": 13
              })
            }),
            "alignment": Alignment.center,
            "child": new Text({
              "style": (this.__k3 || (this.__k3 = new TextStyle({
                "fontSize": 16
              }))),
              "data": icon
            })
          }),
          (this.__k4 || (this.__k4 = new SizedBox({
            "height": 3
          }))),
          new Text({
            "style": new TextStyle({
              "fontSize": 10,
              "color": on ? (this.__k5 || (this.__k5 = new Color({
                "value": 0xFF111111
              }))) : (this.__k6 || (this.__k6 = new Color({
                "value": 0xFF666666
              }))),
              "fontWeight": on ? FontWeight.w600 : FontWeight.w400
            }),
            "data": label
          })
        ]
      })
    });
  }
}

// 组件 MpChipRow
export class MpChipRow extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.labels = (args && args.labels !== undefined) ? args.labels : [];
    this.active = (args && args.active !== undefined) ? args.active : 0;
    this.onTap = (args && args.onTap !== undefined) ? args.onTap : null;
  }
  _select(index) {
    const callback = this.onTap;
    if ((__nn(callback) == null)) {
      return;
    }
    callback(index);
  }
  _chipItem(i) {
    const on = (i === this.active);
    const bg = (on ? MpColors.yellowSoft : new Color({value: 0xFFFFFFFF}));
    const borderColor = (on ? new Color({value: 0xFFFFE07A}) : new Color({value: 0xFFE9E9E9}));
    const labelColor = (on ? new Color({value: 0xFF7A5B00}) : new Color({value: 0xFF444444}));
    const weight = (on ? FontWeight.w600 : FontWeight.w400);
    const label = this.labels[i];
    return new InkWell({
      "onTap": () => { return this._select(i); },
      "borderRadius": BorderRadius.circular({
        "radius": 16
      }),
      "child": new Container({
        "margin": (this.__k0 || (this.__k0 = EdgeInsets.only({
          "right": 8
        }))),
        "padding": (this.__k1 || (this.__k1 = EdgeInsets.symmetric({
          "horizontal": 12,
          "vertical": 7
        }))),
        "decoration": new BoxDecoration({
          "color": bg,
          "borderRadius": BorderRadius.circular({
            "radius": 16
          }),
          "border": Border.all({
            "color": borderColor,
            "width": 0.6
          })
        }),
        "child": new Text({
          "style": new TextStyle({
            "fontSize": 12,
            "color": labelColor,
            "fontWeight": weight
          }),
          "data": label
        })
      })
    });
  }
  build(context) {
    const chips = [];
    for (let i = 0; (i < this.labels.length); (i++)) {
      chips.add(this._chipItem(i));
    }
    return new SingleChildScrollView({
      "scrollDirection": Axis.horizontal,
      "padding": (this.__k2 || (this.__k2 = EdgeInsets.symmetric({
        "horizontal": 8,
        "vertical": 8
      }))),
      "child": new Row({
        "children": chips
      })
    });
  }
}

