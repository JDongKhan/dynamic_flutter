// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/pages/main_shell.dart 自动生成
// 重新生成：dart run build_runner build

import { MpRoutes } from '../base/app_navigator.js';
import { MainShellVm } from '../viewmodels/main_shell_vm.js';
import { MpTabHost } from '../base/mp_tab_host.js';
import { MpTabBar } from '../widgets/mp_tab_bar.js';
import { ChangeNotifierProvider } from '../../packages/provider.js';
import { Color, Scaffold, SizedBox, Stack, StackFit, StatelessWidget, Visibility } from '../../flutter.js';

// 组件 MainShell
export class MainShell extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.active = (args && args.active !== undefined) ? args.active : MpRoutes.home;
  }
  build(context) {
    return new ChangeNotifierProvider({
      "create": (_) => { return new MainShellVm(); },
      "child": new _MainShellView({
        "active": this.active
      }),
      "typeArguments": {"T": "MainShellVm"}
    });
  }
}

// 组件 _MainShellView
export class _MainShellView extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.active = (args && args.active !== undefined) ? args.active : '';
  }
  build(context) {
    const vm = context.watch({ typeArguments: {"T": "MainShellVm"} });
    const tabs = MainShellVm.tabs;
    const index = vm.indexOf(this.active);
    vm.markBuilt(index);
    return new Scaffold({
      "backgroundColor": (this.__k0 || (this.__k0 = new Color({
        "value": 0xFFF5F5F5
      }))),
      "body": new Stack({
        "fit": StackFit.expand,
        "children": [
          ...(() => { var out = []; for (let i = 0; (i < tabs.length); (i++)) { out.push.apply(out, [new Visibility({
                  "visible": (__nn(i) === __nn(index)),
                  "maintainState": true,
                  "maintainAnimation": false,
                  "child": vm.built[i] ? new MpTabHost({
                    "route": tabs[i]
                  }) : (this.__k1 || (this.__k1 = SizedBox.shrink({})))
                })]); } return out; })()
        ]
      }),
      "bottomNavigationBar": new MpTabBar({
        "active": tabs[index],
        "dark": (tabs[index] === MpRoutes.video)
      })
    });
  }
}

