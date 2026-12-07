// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/components/navigation_detail.dart 自动生成
// 重新生成：dart run build_runner build

import { AppRoutes } from '../base/app_router.js';
import { Colors, Column, CrossAxisAlignment, ElevatedButton, FontWeight, Future, Navigator, OutlinedButton, SizedBox, StatefulWidget, Text, TextStyle, Wrap } from '../../flutter.js';

// 组件 NavigationDetail
export class NavigationDetail extends StatefulWidget {
  constructor(args) {
    super(args);
    this._lastResult = "（还没有从目标页返回）";
    this._pushes = 0;
  }
  _routeArgs() {
    if ((!kInJsRuntime)) {
      return new Map();
    }
    return new Map([["component", "NavigationTargetDetail"], ["entry", "components/navigation_target_detail.js"]]);
  }
  async _pushByInstance() {
    this.setState(() => {
      this._pushes += 1;
    });
    const result = await Navigator.of(this.context).pushNamed(AppRoutes.navigationTarget, { "arguments": this._routeArgs(), typeArguments: {"T": "String"} });
    if ((!!this.__unmounted)) {
      return;
    }
    this.setState(() => {
      this._lastResult = (result ?? "（目标页未返回结果）");
    });
  }
  async _pushByStatic() {
    this.setState(() => {
      this._pushes += 1;
    });
    const result = await Navigator.pushNamed(this.context, AppRoutes.navigationTarget, { "arguments": this._routeArgs(), typeArguments: {"T": "String"} });
    if ((!!this.__unmounted)) {
      return;
    }
    this.setState(() => {
      this._lastResult = (result ?? "（目标页未返回结果）");
    });
  }
  build(context) {
    return new Column({
      "crossAxisAlignment": CrossAxisAlignment.start,
      "children": [
        (this.__k0 || (this.__k0 = new Text({
          "data": "Navigator 命名路由",
          "style": new TextStyle({
            "fontWeight": FontWeight.bold
          })
        }))),
        (this.__k1 || (this.__k1 = new SizedBox({
          "height": 4
        }))),
        (this.__k2 || (this.__k2 = new Text({
          "data": "pushNamed 推入宿主命名路由，pop 关闭当前页；结果经 Future 回到调用处。",
          "style": new TextStyle({
            "fontSize": 12,
            "color": Colors.black54
          })
        }))),
        (this.__k3 || (this.__k3 = new SizedBox({
          "height": 12
        }))),
        new Wrap({
          "spacing": 8,
          "runSpacing": 8,
          "children": [
            new ElevatedButton({
              "onPressed": () => this._pushByInstance(),
              "child": (this.__k4 || (this.__k4 = new Text({
                "data": "Navigator.of(context).pushNamed"
              })))
            }),
            new ElevatedButton({
              "onPressed": () => this._pushByStatic(),
              "child": (this.__k5 || (this.__k5 = new Text({
                "data": "Navigator.pushNamed"
              })))
            }),
            new OutlinedButton({
              "onPressed": () => { return Navigator.of(context).pop(); },
              "child": (this.__k6 || (this.__k6 = new Text({
                "data": "Navigator.pop 关闭本页"
              })))
            })
          ]
        }),
        (this.__k7 || (this.__k7 = new SizedBox({
          "height": 10
        }))),
        new Text({
          "style": (this.__k8 || (this.__k8 = new TextStyle({
            "fontSize": 12
          }))),
          "data": "推入次数：" + this._pushes
        }),
        new Text({
          "style": (this.__k8 || (this.__k8 = new TextStyle({
            "fontSize": 12
          }))),
          "data": "目标页返回：" + this._lastResult
        })
      ]
    });
  }
}

