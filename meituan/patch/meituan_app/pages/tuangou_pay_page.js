// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/pages/tuangou_pay_page.dart 自动生成
// 重新生成：dart run build_runner build

import { TuangouStore } from '../viewmodels/tuangou_vm.js';
import { TuangouVm } from '../viewmodels/tuangou_vm.js';
import { MpColors } from '../widgets/mp_ui.js';
import { MpSection } from '../widgets/mp_ui.js';
import { AppNavigator } from '../base/app_navigator.js';
import { Align, Alignment, Border, BorderRadius, BorderSide, BoxDecoration, Center, Color, Colors, Column, Container, CrossAxisAlignment, EdgeInsets, Expanded, FontWeight, Icon, IconButton, Icons, InkWell, ListView, Padding, Row, SafeArea, Scaffold, SizedBox, Spacer, Stack, StatelessWidget, Text, TextStyle } from '../../flutter.js';
import { ChangeNotifierProvider } from '../../packages/provider.js';

const _subHeader = (title) => { return new Container({color: new Color({value: 0xFFFFFFFF}), child: new SafeArea({bottom: false, child: new SizedBox({height: 48, child: new Stack({children: [new Align({alignment: Alignment.centerLeft, child: new IconButton({onPressed: () => { return AppNavigator.back(); }, icon: new Icon({icon: Icons.chevron_left_rounded, size: 28, color: new Color({value: 0xFF1A1A1A})})})}), new Align({alignment: Alignment.center, child: new Text({data: title, style: new TextStyle({fontSize: 16.5, fontWeight: FontWeight.w700})})})]})})})}); };

// 组件 TuangouPayPage
export class TuangouPayPage extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return ChangeNotifierProvider.value({
      "value": TuangouStore.vm,
      "child": (this.__k0 || (this.__k0 = new _PayView({}))),
      "typeArguments": {"T": "TuangouVm"}
    });
  }
}

// 组件 _PayView
export class _PayView extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    const vm = context.watch({ typeArguments: {"T": "TuangouVm"} });
    if ((!vm.ready)) {
      return new Scaffold({
        "backgroundColor": MpColors.bg,
        "body": new Center({
          "child": vm.failed ? new InkWell({
            "onTap": () => { return vm.load(); },
            "child": (this.__k0 || (this.__k0 = new Padding({
              "child": new Text({
                "style": new TextStyle({
                  "fontSize": 13,
                  "color": new Color({
                    "value": 0xFF888888
                  })
                }),
                "data": "数据加载失败，点此重试"
              }),
              "padding": EdgeInsets.all({
                "value": 16
              })
            })))
          }) : (this.__k1 || (this.__k1 = new Text({
            "data": "加载中…",
            "style": new TextStyle({
              "fontSize": 13,
              "color": new Color({
                "value": 0xFF888888
              })
            })
          })))
        })
      });
    }
    if ((vm.detail == null)) {
      return new Scaffold({
        "backgroundColor": MpColors.bg,
        "body": new Column({
          "children": [
            _subHeader("收银台"),
            (this.__k2 || (this.__k2 = new Expanded({
              "child": new Center({
                "child": new Text({
                  "style": new TextStyle({
                    "fontSize": 13,
                    "color": new Color({
                      "value": 0xFF888888
                    })
                  }),
                  "data": "订单信息已失效，请返回团购重新选择"
                })
              })
            })))
          ]
        })
      });
    }
    const children = [];
    children.add(this._amount(vm));
    children.add(this._methods(vm));
    children.add(this._hint());
    return new Scaffold({
      "backgroundColor": MpColors.bg,
      "body": new Column({
        "children": [
          _subHeader("收银台"),
          new Expanded({
            "child": new ListView({
              "padding": (this.__k3 || (this.__k3 = EdgeInsets.only({
                "bottom": 10
              }))),
              "children": children
            })
          }),
          this._payBar(vm)
        ]
      })
    });
  }
  _amount(vm) {
    const payable = vm.payableText;
    const saved = vm.savedText;
    return new MpSection({
      "margin": (this.__k4 || (this.__k4 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 8,
        "right": 8,
        "top": 8
      }))),
      "padding": (this.__k5 || (this.__k5 = EdgeInsets.fromLTRB({
        "bottom": 14,
        "left": 12,
        "right": 12,
        "top": 14
      }))),
      "child": new Column({
        "children": [
          (this.__k6 || (this.__k6 = new Text({
            "data": "待支付",
            "style": new TextStyle({
              "fontSize": 11.5,
              "color": new Color({
                "value": 0xFF999999
              })
            })
          }))),
          (this.__k7 || (this.__k7 = new SizedBox({
            "height": 4
          }))),
          new Text({
            "style": (this.__k8 || (this.__k8 = new TextStyle({
              "fontSize": 28,
              "fontWeight": FontWeight.w800
            }))),
            "data": "¥" + payable
          }),
          (this.__k7 || (this.__k7 = new SizedBox({
            "height": 4
          }))),
          new Text({
            "style": (this.__k9 || (this.__k9 = new TextStyle({
              "color": new Color({
                "value": 0xFFE23E5C
              }),
              "fontSize": 10.5
            }))),
            "data": "已优惠 ¥" + saved + " · " + vm.payTitle
          })
        ]
      })
    });
  }
  _methods(vm) {
    const rows = [];
    rows.add(this._payRow(vm, "wechat", "💚", "微信支付", "推荐使用"));
    rows.add(this._payRow(vm, "alipay", "🅰️", "支付宝", ""));
    rows.add(this._payRow(vm, "balance", "💰", "美团余额", "余额不足时可充值"));
    return new MpSection({
      "margin": (this.__k4 || (this.__k4 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 8,
        "right": 8,
        "top": 8
      }))),
      "padding": (this.__k10 || (this.__k10 = EdgeInsets.fromLTRB({
        "bottom": 4,
        "left": 12,
        "right": 12,
        "top": 4
      }))),
      "child": new Column({
        "children": rows
      })
    });
  }
  _payRow(vm, id, emoji, title, desc) {
    const on = (vm.payId === id);
    const mark = (on ? Icons.check_circle : Icons.radio_button_unchecked);
    const markColor = (on ? new Color({value: 0xFFE23E5C}) : new Color({value: 0xFFCCCCCC}));
    return new InkWell({
      "onTap": () => { return vm.selectPay(id); },
      "child": new Container({
        "padding": (this.__k11 || (this.__k11 = EdgeInsets.symmetric({
          "vertical": 11
        }))),
        "decoration": (this.__k12 || (this.__k12 = new BoxDecoration({
          "border": new Border({
            "top": new BorderSide({
              "color": new Color({
                "value": 0xFFF4F4F4
              }),
              "width": 0.5
            })
          })
        }))),
        "child": new Row({
          "children": [
            new Container({
              "width": 26,
              "height": 26,
              "decoration": new BoxDecoration({
                "color": (this.__k13 || (this.__k13 = new Color({
                  "value": 0xFFF7F7F7
                }))),
                "borderRadius": BorderRadius.circular({
                  "radius": 7
                })
              }),
              "alignment": Alignment.center,
              "child": new Text({
                "style": (this.__k14 || (this.__k14 = new TextStyle({
                  "fontSize": 14
                }))),
                "data": emoji
              })
            }),
            (this.__k15 || (this.__k15 = new SizedBox({
              "width": 9
            }))),
            new Expanded({
              "child": new Column({
                "crossAxisAlignment": CrossAxisAlignment.start,
                "children": [
                  new Text({
                    "style": (this.__k14 || (this.__k14 = new TextStyle({
                      "fontSize": 14
                    }))),
                    "data": title
                  }),
                  ...((desc !== "") ? [new Text({
                      "style": (this.__k16 || (this.__k16 = new TextStyle({
                        "color": new Color({
                          "value": 0xFF999999
                        }),
                        "fontSize": 10
                      }))),
                      "data": desc
                    })] : [])
                ]
              })
            }),
            new Icon({
              "size": 19,
              "color": markColor,
              "icon": mark
            })
          ]
        })
      })
    });
  }
  _hint() {
    return (this.__k17 || (this.__k17 = new Padding({
      "child": new Text({
        "style": new TextStyle({
          "fontSize": 10,
          "color": new Color({
            "value": 0xFF999999
          }),
          "height": 1.5
        }),
        "data": "支付即视为同意《美团特价团购买须知》：券码有效期 30 天，未核销可随时退。"
      }),
      "padding": EdgeInsets.fromLTRB({
        "left": 14,
        "top": 10,
        "right": 14,
        "bottom": 0
      })
    })));
  }
  _payBar(vm) {
    const payable = vm.payableText;
    return new Container({
      "color": (this.__k18 || (this.__k18 = new Color({
        "value": 0xFFFFFFFF
      }))),
      "padding": (this.__k19 || (this.__k19 = EdgeInsets.fromLTRB({
        "bottom": 8,
        "left": 14,
        "right": 12,
        "top": 8
      }))),
      "child": new SafeArea({
        "top": false,
        "child": new Row({
          "children": [
            new Text({
              "style": (this.__k20 || (this.__k20 = new TextStyle({
                "fontSize": 20,
                "fontWeight": FontWeight.w800
              }))),
              "data": "¥" + payable
            }),
            (this.__k21 || (this.__k21 = new Spacer({}))),
            new InkWell({
              "onTap": () => { return vm.pay(); },
              "borderRadius": BorderRadius.circular({
                "radius": 22
              }),
              "child": new Container({
                "padding": (this.__k22 || (this.__k22 = EdgeInsets.symmetric({
                  "horizontal": 40,
                  "vertical": 12
                }))),
                "decoration": new BoxDecoration({
                  "color": (this.__k23 || (this.__k23 = new Color({
                    "value": 0xFFE23E5C
                  }))),
                  "borderRadius": BorderRadius.circular({
                    "radius": 22
                  })
                }),
                "child": (this.__k24 || (this.__k24 = new Text({
                  "data": "立即支付",
                  "style": new TextStyle({
                    "fontSize": 15,
                    "fontWeight": FontWeight.w700,
                    "color": Colors.white
                  })
                })))
              })
            })
          ]
        })
      })
    });
  }
}

