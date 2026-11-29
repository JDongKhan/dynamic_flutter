// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/pages/permission_settings_page.dart 自动生成
// 重新生成：dart run build_runner build

import { PermissionSettingsVm } from '../viewmodels/permission_settings_vm.js';
import { MpColors } from '../widgets/mp_ui.js';
import { MpSubHeader } from '../widgets/mp_ui.js';
import { MpSection } from '../widgets/mp_ui.js';
import { Alignment, BorderRadius, BoxDecoration, Color, Column, Container, CrossAxisAlignment, EdgeInsets, Expanded, FontWeight, ListView, Padding, Row, Scaffold, SizedBox, StatelessWidget, Switch, Text, TextStyle } from '../../flutter.js';
import { ChangeNotifierProvider } from '../../packages/provider.js';

// 组件 PermissionSettingsPage
export class PermissionSettingsPage extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return new ChangeNotifierProvider({
      "create": (_) => { return new PermissionSettingsVm(); },
      "child": (this.__k0 || (this.__k0 = new _PermissionSettingsView({}))),
      "typeArguments": {"T": "PermissionSettingsVm"}
    });
  }
}

// 组件 _PermissionSettingsView
export class _PermissionSettingsView extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  _rows(vm) {
    const out = [];
    for (let i = 0; (i < vm.items.length); (i++)) {
      if ((i > 0)) {
        out.add((this.__k0 || (this.__k0 = new _PermissionDivider({}))));
      }
      const item = vm.items[i];
      out.add(this._row(item, i, vm));
    }
    return out;
  }
  _row(item, index, vm) {
    const emoji = "" + __nn(__idx(item, "emoji"));
    const title = "" + __nn(__idx(item, "title"));
    const desc = "" + __nn(__idx(item, "desc"));
    const enabled = (__idx(item, "enabled") === true);
    return new Padding({
      "padding": (this.__k1 || (this.__k1 = EdgeInsets.symmetric({
        "vertical": 8
      }))),
      "child": new Row({
        "children": [
          new Container({
            "width": 30,
            "height": 30,
            "decoration": new BoxDecoration({
              "color": (this.__k2 || (this.__k2 = new Color({
                "value": 0xFFF7F7F7
              }))),
              "borderRadius": BorderRadius.circular({
                "radius": 8
              })
            }),
            "alignment": Alignment.center,
            "child": new Text({
              "style": (this.__k3 || (this.__k3 = new TextStyle({
                "fontSize": 16
              }))),
              "data": emoji
            })
          }),
          (this.__k4 || (this.__k4 = new SizedBox({
            "width": 10
          }))),
          new Expanded({
            "child": new Column({
              "crossAxisAlignment": CrossAxisAlignment.start,
              "children": [
                new Text({
                  "style": (this.__k5 || (this.__k5 = new TextStyle({
                    "color": new Color({
                      "value": 0xFF222222
                    }),
                    "fontSize": 13,
                    "fontWeight": FontWeight.w600
                  }))),
                  "data": title
                }),
                (this.__k6 || (this.__k6 = new SizedBox({
                  "height": 2
                }))),
                new Text({
                  "style": (this.__k7 || (this.__k7 = new TextStyle({
                    "color": new Color({
                      "value": 0xFF999999
                    }),
                    "fontSize": 10.5
                  }))),
                  "data": desc
                })
              ]
            })
          }),
          new Switch({
            "value": enabled,
            "activeTrackColor": MpColors.yellow,
            "onChanged": (_) => { return vm.toggle(index); }
          })
        ]
      })
    });
  }
  build(context) {
    const vm = context.watch({ typeArguments: {"T": "PermissionSettingsVm"} });
    return new Scaffold({
      "backgroundColor": MpColors.bg,
      "body": new Column({
        "children": [
          (this.__k8 || (this.__k8 = new MpSubHeader({
            "background": new Color({
              "value": 0xFFFFFFFF
            }),
            "title": "权限设置"
          }))),
          new Expanded({
            "child": new ListView({
              "padding": (this.__k9 || (this.__k9 = EdgeInsets.only({
                "bottom": 20
              }))),
              "children": [
                new MpSection({
                  "padding": (this.__k10 || (this.__k10 = EdgeInsets.fromLTRB({
                    "bottom": 2,
                    "left": 14,
                    "right": 14,
                    "top": 2
                  }))),
                  "child": new Column({
                    "children": this._rows(vm)
                  })
                }),
                (this.__k11 || (this.__k11 = new Padding({
                  "child": new Text({
                    "style": new TextStyle({
                      "fontSize": 10.5,
                      "color": new Color({
                        "value": 0xFF999999
                      })
                    }),
                    "data": "演示版本：开关仅保存在本地，不会申请或修改系统权限。"
                  }),
                  "padding": EdgeInsets.fromLTRB({
                    "left": 16,
                    "top": 14,
                    "right": 16,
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

// 组件 _PermissionDivider
export class _PermissionDivider extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return new Container({
      "height": 0.5,
      "color": (this.__k0 || (this.__k0 = new Color({
        "value": 0xFFF2F2F2
      })))
    });
  }
}

