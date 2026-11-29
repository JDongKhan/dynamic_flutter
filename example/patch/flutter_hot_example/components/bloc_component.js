// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/components/bloc_component.dart 自动生成
// 重新生成：dart run build_runner build

import { BlocBuilder, BlocListener, BlocProvider } from '../../packages/flutter_bloc.js';
import { Card, Colors, Column, EdgeInsets, ElevatedButton, FontWeight, MainAxisSize, Padding, SizedBox, StatefulWidget, Text, TextStyle, Wrap, WrapAlignment, int } from '../../flutter.js';
import { Cubit } from '../../packages/bloc.js';

// 模型 CounterCubit
export class CounterCubit extends Cubit {
  constructor(args) {
    super(args);
  }
  increment() {
    this.emit((this.state + 1));
  }
  reset() {
    this.emit(0);
  }
}

// 组件 BlocCard
export class BlocCard extends StatefulWidget {
  constructor(args) {
    super(args);
    this._cubit = new CounterCubit({initialState: 0});
    this._listened = 0;
  }
  build(context) {
    return new Card({
      "child": new Padding({
        "padding": (this.__k0 || (this.__k0 = EdgeInsets.all({
          "value": 16
        }))),
        "child": BlocProvider.value({
          "value": this._cubit,
          "child": new Column({
            "mainAxisSize": MainAxisSize.min,
            "children": [
              new BlocBuilder({
                "bloc": this._cubit,
                "builder": (context, state) => {
                  return new Text({
                    "style": (this.__k1 || (this.__k1 = new TextStyle({
                      "color": Colors.orange,
                      "fontSize": 20,
                      "fontWeight": FontWeight.bold
                    }))),
                    "data": "BlocBuilder：state = " + state
                  });
                },
                "typeArguments": {"B": "CounterCubit", "S": "int"}
              }),
              (this.__k2 || (this.__k2 = new SizedBox({
                "height": 12
              }))),
              new Wrap({
                "alignment": WrapAlignment.center,
                "spacing": 12,
                "runSpacing": 8,
                "children": [
                  new ElevatedButton({
                    "onPressed": () => { return this._cubit.increment(); },
                    "child": (this.__k3 || (this.__k3 = new Text({
                      "data": "+1"
                    })))
                  }),
                  new ElevatedButton({
                    "onPressed": () => { return this._cubit.reset(); },
                    "child": (this.__k4 || (this.__k4 = new Text({
                      "data": "Reset"
                    })))
                  })
                ]
              }),
              (this.__k2 || (this.__k2 = new SizedBox({
                "height": 12
              }))),
              new BlocListener({
                "bloc": this._cubit,
                "listener": (context, state) => { this.setState(() => {
                    this._listened++;
                  }); },
                "child": new Text({
                  "style": (this.__k5 || (this.__k5 = new TextStyle({
                    "color": Colors.green,
                    "fontSize": 20,
                    "fontWeight": FontWeight.bold
                  }))),
                  "data": "BlocListener：listener 执行 " + this._listened + " 次"
                }),
                "typeArguments": {"B": "CounterCubit", "S": "int"}
              }),
              (this.__k2 || (this.__k2 = new SizedBox({
                "height": 12
              }))),
              (this.__k6 || (this.__k6 = new Text({
                "data": "Cubit.emit 同时驱动 BlocBuilder 重建与 BlocListener 回调；" + "实例由 State 持有，BlocProvider.value 不负责释放",
                "style": new TextStyle({
                  "fontSize": 14,
                  "color": Colors.blue
                })
              })))
            ]
          }),
          "typeArguments": {"T": "CounterCubit"}
        })
      })
    });
  }
  dispose() {
    this._cubit.close();
    super.dispose();
  }
}

