// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/components/riverpod_component.dart 自动生成
// 重新生成：dart run build_runner build

import { Card, Colors, Column, EdgeInsets, ElevatedButton, FontWeight, MainAxisSize, Padding, SizedBox, StatelessWidget, Text, TextStyle, Wrap, WrapAlignment, int } from '../../flutter.js';
import { Consumer, Provider, ProviderScope, StateProvider } from '../../packages/flutter_riverpod.js';

export const counterProvider = new StateProvider({_createFn: (ref) => { return 0; }, typeArguments: {"T": "int"}});
export const doubleCounterProvider = new Provider({_createFn: (ref) => { return (ref.watch(counterProvider) * 2); }, typeArguments: {"State": "int"}});

// 组件 RiverpodCard
export class RiverpodCard extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return new Card({
      "child": new Padding({
        "padding": (this.__k0 || (this.__k0 = EdgeInsets.all({
          "value": 16
        }))),
        "child": new ProviderScope({
          "child": new Column({
            "mainAxisSize": MainAxisSize.min,
            "children": [
              new Consumer({
                "builder": (context, ref, child) => {
                  var count = ref.watch(counterProvider);
                  return new Text({
                    "style": (this.__k1 || (this.__k1 = new TextStyle({
                      "color": Colors.orange,
                      "fontSize": 20,
                      "fontWeight": FontWeight.bold
                    }))),
                    "data": "Consumer：count = " + count
                  });
                }
              }),
              (this.__k2 || (this.__k2 = new SizedBox({
                "height": 8
              }))),
              new Consumer({
                "builder": (context, ref, child) => {
                  var doubled = ref.watch(doubleCounterProvider);
                  return new Text({
                    "style": (this.__k3 || (this.__k3 = new TextStyle({
                      "color": Colors.green,
                      "fontSize": 20,
                      "fontWeight": FontWeight.bold
                    }))),
                    "data": "Provider 派生：count × 2 = " + doubled
                  });
                }
              }),
              (this.__k4 || (this.__k4 = new SizedBox({
                "height": 12
              }))),
              new Wrap({
                "alignment": WrapAlignment.center,
                "spacing": 12,
                "runSpacing": 8,
                "children": [
                  new Consumer({
                    "builder": (context, ref, child) => {
                      return new ElevatedButton({
                        "onPressed": () => { return (ref.read(counterProvider.notifier).state++); },
                        "child": (this.__k5 || (this.__k5 = new Text({
                          "data": "+1"
                        })))
                      });
                    }
                  }),
                  new Consumer({
                    "builder": (context, ref, child) => {
                      return new ElevatedButton({
                        "onPressed": () => { return (ref.read(counterProvider.notifier).state = 0); },
                        "child": (this.__k6 || (this.__k6 = new Text({
                          "data": "Reset"
                        })))
                      });
                    }
                  })
                ]
              }),
              (this.__k4 || (this.__k4 = new SizedBox({
                "height": 12
              }))),
              (this.__k7 || (this.__k7 = new Text({
                "data": "ref.watch 在 build 期间登记依赖：count 变化只重建订阅它的" + " Consumer；ref.read 不订阅",
                "style": new TextStyle({
                  "fontSize": 14,
                  "color": Colors.blue
                })
              })))
            ]
          })
        })
      })
    });
  }
}

