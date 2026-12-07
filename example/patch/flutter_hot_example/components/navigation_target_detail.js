// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/components/navigation_target_detail.dart 自动生成
// 重新生成：dart run build_runner build

import { AppBar, Center, Colors, Column, ElevatedButton, MainAxisSize, Navigator, Scaffold, SizedBox, StatelessWidget, Text } from '../../flutter.js';

// 组件 NavigationTargetDetail
export class NavigationTargetDetail extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return new Scaffold({
      "appBar": new AppBar({
        "title": (this.__k0 || (this.__k0 = new Text({
          "data": "Navigator 目标页"
        }))),
        "backgroundColor": Colors.white
      }),
      "body": new Center({
        "child": new Column({
          "mainAxisSize": MainAxisSize.min,
          "children": [
            (this.__k1 || (this.__k1 = new Text({
              "data": "这是由 Navigator.pushNamed 推入的目标页"
            }))),
            (this.__k2 || (this.__k2 = new SizedBox({
              "height": 12
            }))),
            new ElevatedButton({
              "onPressed": () => { return Navigator.of(context).pop("目标页结果"); },
              "child": (this.__k3 || (this.__k3 = new Text({
                "data": "Navigator.pop('目标页结果')"
              })))
            })
          ]
        })
      })
    });
  }
}

