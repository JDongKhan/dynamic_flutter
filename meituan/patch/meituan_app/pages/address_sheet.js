// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/pages/address_sheet.dart 自动生成
// 重新生成：dart run build_runner build

import { AddressSheetVm } from '../viewmodels/address_sheet_vm.js';
import { AppNavigator } from '../base/app_navigator.js';
import { Border, BorderRadius, BorderSide, BoxDecoration, Color, Column, Container, CrossAxisAlignment, EdgeInsets, Expanded, FontWeight, Icon, Icons, InkWell, MainAxisSize, Padding, Radius, Row, SafeArea, SizedBox, StatelessWidget, Text, TextStyle } from '../../flutter.js';
import { ChangeNotifierProvider } from '../../packages/provider.js';

// 组件 AddressSheet
export class AddressSheet extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.addresses = (args && args.addresses !== undefined) ? args.addresses : null;
    this.selected = (args && args.selected !== undefined) ? args.selected : 0;
  }
  build(context) {
    return new ChangeNotifierProvider({
      "create": (_) => { return new AddressSheetVm({addresses: this.addresses, selected: this.selected}); },
      "child": (this.__k0 || (this.__k0 = new _AddressSheetView({}))),
      "typeArguments": {"T": "AddressSheetVm"}
    });
  }
}

// 组件 _AddressSheetView
export class _AddressSheetView extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    const vm = context.watch({ typeArguments: {"T": "AddressSheetVm"} });
    const addresses = vm.addresses;
    return new Container({
      "decoration": (this.__k0 || (this.__k0 = new BoxDecoration({
        "borderRadius": BorderRadius.vertical({
          "top": Radius.circular({
            "radius": 16
          })
        }),
        "color": new Color({
          "value": 0xFFFFFFFF
        })
      }))),
      "child": new SafeArea({
        "top": false,
        "child": new Column({
          "mainAxisSize": MainAxisSize.min,
          "children": [
            new Padding({
              "padding": (this.__k1 || (this.__k1 = EdgeInsets.fromLTRB({
                "bottom": 6,
                "left": 16,
                "right": 12,
                "top": 14
              }))),
              "child": new Row({
                "children": [
                  (this.__k2 || (this.__k2 = new Expanded({
                    "child": new Text({
                      "style": new TextStyle({
                        "fontSize": 14,
                        "fontWeight": FontWeight.w700
                      }),
                      "data": "选择收货地址"
                    })
                  }))),
                  new InkWell({
                    "onTap": () => AppNavigator.closeAddressSheet((-1)),
                    "child": (this.__k3 || (this.__k3 = new Icon({
                      "color": new Color({
                        "value": 0xFF999999
                      }),
                      "icon": Icons.close_rounded,
                      "size": 18
                    })))
                  })
                ]
              })
            }),
            ...(() => { var out = []; for (let i = 0; (i < addresses.length); (i++)) { out.push.apply(out, [new InkWell({
                    "onTap": () => { return vm.pick(i); },
                    "child": new Container({
                      "padding": (this.__k4 || (this.__k4 = EdgeInsets.symmetric({
                        "horizontal": 16,
                        "vertical": 13
                      }))),
                      "decoration": (this.__k5 || (this.__k5 = new BoxDecoration({
                        "border": new Border({
                          "top": new BorderSide({
                            "color": new Color({
                              "value": 0xFFF2F2F2
                            }),
                            "width": 0.5
                          })
                        })
                      }))),
                      "child": new Row({
                        "children": [
                          new Expanded({
                            "child": new Column({
                              "crossAxisAlignment": CrossAxisAlignment.start,
                              "children": [
                                new Text({
                                  "style": (this.__k6 || (this.__k6 = new TextStyle({
                                    "fontSize": 13,
                                    "fontWeight": FontWeight.w600
                                  }))),
                                  "data": "" + addresses[i]["name"]
                                }),
                                (this.__k7 || (this.__k7 = new SizedBox({
                                  "height": 3
                                }))),
                                new Text({
                                  "style": (this.__k8 || (this.__k8 = new TextStyle({
                                    "color": new Color({
                                      "value": 0xFF999999
                                    }),
                                    "fontSize": 11
                                  }))),
                                  "data": "" + addresses[i]["detail"]
                                })
                              ]
                            })
                          }),
                          ...((i === vm.selectedIndex) ? [(this.__k9 || (this.__k9 = new Icon({
                              "color": new Color({
                                "value": 0xFFFFB300
                              }),
                              "icon": Icons.check_rounded,
                              "size": 18
                            })))] : [(this.__k10 || (this.__k10 = new SizedBox({
                              "width": 18
                            })))])
                        ]
                      })
                    })
                  })]); } return out; })(),
            (this.__k11 || (this.__k11 = new SizedBox({
              "height": 8
            })))
          ]
        })
      })
    });
  }
}

