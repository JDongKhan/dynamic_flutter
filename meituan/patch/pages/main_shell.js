// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/pages/main_shell.dart 自动生成
// 重新生成：dart run build_runner build

import { MpRoutes } from '../base/app_navigator.js';
import { MpTabHost } from '../base/mp_tab_host.js';
import { MpTabBar } from '../widgets/mp_tab_bar.js';
import { Color, Scaffold, SizedBox, Stack, StackFit, StatefulWidget, Visibility } from '../flutter.js';

// 组件 MainShell
export class MainShell extends StatefulWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
    this._built = [false, false, false, false, false];
    this._index = 0;
  }
  __applyProps(args) {
    this.active = (args && args.active !== undefined) ? args.active : MpRoutes.home;
  }
  initState() {
    super.initState();
    this._index = MainShell._tabs.indexOf(this.active);
    if ((this._index < 0)) {
      this._index = 0;
    }
    this._built[this._index] = true;
  }
  didUpdateWidget(oldWidget) {
    super.didUpdateWidget(oldWidget);
    const i = MainShell._tabs.indexOf(this.active);
    if (((i >= 0) && (i !== this._index))) {
      this.setState(() => {
        this._index = i;
        this._built[i] = true;
      });
    }
  }
  build(context) {
    return new Scaffold({
      "backgroundColor": (this.__k0 || (this.__k0 = new Color({
        "value": 0xFFF5F5F5
      }))),
      "body": new Stack({
        "fit": StackFit.expand,
        "children": [
          ...(() => { var out = []; for (let i = 0; (i < MainShell._tabs.length); (i++)) { out.push.apply(out, [new Visibility({
                  "visible": (__nn(i) === __nn(this._index)),
                  "maintainState": true,
                  "maintainAnimation": false,
                  "child": this._built[i] ? new MpTabHost({
                    "route": MainShell._tabs[i]
                  }) : (this.__k1 || (this.__k1 = SizedBox.shrink({})))
                })]); } return out; })()
        ]
      }),
      "bottomNavigationBar": new MpTabBar({
        "active": MainShell._tabs[this._index],
        "dark": (MainShell._tabs[this._index] === MpRoutes.video)
      })
    });
  }
}
MainShell._tabs = [MpRoutes.home, MpRoutes.video, MpRoutes.message, MpRoutes.cart, MpRoutes.mine];

