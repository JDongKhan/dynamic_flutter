// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/pages/profile_page.dart 自动生成
// 重新生成：dart run build_runner build

import { SimpleVm } from '../viewmodels/simple_vm.js';
import { MpColors } from '../widgets/mp_ui.js';
import { MpSubHeader } from '../widgets/mp_ui.js';
import { MpSection } from '../widgets/mp_ui.js';
import { MpTag } from '../widgets/mp_ui.js';
import { AppNavigator } from '../base/app_navigator.js';
import { MessageDetailStore } from '../viewmodels/message_detail_vm.js';
import { SimpleStore } from '../viewmodels/simple_vm.js';
import { Alignment, Border, BorderRadius, BoxDecoration, BoxShape, Color, Column, Container, CrossAxisAlignment, EdgeInsets, Expanded, FontWeight, FractionallySizedBox, Icon, Icons, InkWell, LinearGradient, ListView, Padding, Row, Scaffold, SizedBox, Spacer, StatelessWidget, Text, TextStyle } from '../../flutter.js';
import { ChangeNotifierProvider } from '../../packages/provider.js';

const _open = (title, subtitle, body, cta) => { if ((cta === "联系客服")) {
    MessageDetailStore.vm.open(title, subtitle, "刚刚", "chat");
  } else {
    SimpleStore.vm.open(title, subtitle, body, cta);
  } };
const _tapService = (label, title, subtitle, body, cta) => { if ((label === "设置")) {
    AppNavigator.openSettings();
    return;
  }
  _open(title, subtitle, ((body === "") ? "客服会话可直接进入消息详情。" : body), cta); };

// 组件 ProfilePage
export class ProfilePage extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return new ChangeNotifierProvider({
      "create": (_) => { return new SimpleVm(); },
      "child": (this.__k0 || (this.__k0 = new _ProfileView({}))),
      "typeArguments": {"T": "SimpleVm"}
    });
  }
}

// 组件 _ProfileView
export class _ProfileView extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return new Scaffold({
      "backgroundColor": MpColors.bg,
      "body": new Column({
        "children": [
          (this.__k0 || (this.__k0 = new MpSubHeader({
            "background": new Color({
              "value": 0xFFFFFFFF
            }),
            "title": "个人中心"
          }))),
          new Expanded({
            "child": new ListView({
              "padding": EdgeInsets.zero,
              "children": [
                (this.__k1 || (this.__k1 = new _ProfileHeader({}))),
                (this.__k2 || (this.__k2 = new _AssetRow({}))),
                new _ServiceGrid({}),
                (this.__k3 || (this.__k3 = new _MemberRights({}))),
                (this.__k4 || (this.__k4 = new SizedBox({
                  "height": 10
                })))
              ]
            })
          })
        ]
      })
    });
  }
}

// 组件 _MemberRights
export class _MemberRights extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return new MpSection({
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
        "bottom": 12,
        "left": 12,
        "right": 12,
        "top": 12
      }))),
      "child": new Column({
        "children": [
          new Row({
            "children": [
              (this.__k1 || (this.__k1 = new Text({
                "data": "会员权益",
                "style": new TextStyle({
                  "fontSize": 13.5,
                  "fontWeight": FontWeight.w700
                })
              }))),
              (this.__k2 || (this.__k2 = new Spacer({}))),
              new Text({
                "style": (this.__k3 || (this.__k3 = new TextStyle({
                  "color": new Color({
                    "value": 0xFF999999
                  }),
                  "fontSize": 10.5
                }))),
                "data": "查看 11 项"
              })
            ]
          }),
          (this.__k4 || (this.__k4 = new SizedBox({
            "height": 6
          }))),
          this._right("🎁", "惊喜多选 1", "每月 1 次，可选 3 选 1 的会员礼包"),
          this._right("💰", "会员神券包", "每月 6 张神券，外卖 / 到店都能用"),
          this._right("🕒", "延迟退房", "酒店订单可延迟至 14:00 退房")
        ]
      })
    });
  }
  _right(emoji, title, desc) {
    return new InkWell({
      "onTap": () => { return _open("会员权益", title, desc + "。开通会员后自动生效，可在权益详情里查看使用规则。", "返回首页"); },
      "child": new Padding({
        "padding": (this.__k5 || (this.__k5 = EdgeInsets.symmetric({
          "vertical": 9
        }))),
        "child": new Row({
          "children": [
            new Text({
              "style": (this.__k6 || (this.__k6 = new TextStyle({
                "fontSize": 18
              }))),
              "data": emoji
            }),
            (this.__k7 || (this.__k7 = new SizedBox({
              "width": 10
            }))),
            new Expanded({
              "child": new Column({
                "crossAxisAlignment": CrossAxisAlignment.start,
                "children": [
                  new Text({
                    "style": (this.__k8 || (this.__k8 = new TextStyle({
                      "fontSize": 12.5,
                      "fontWeight": FontWeight.w600
                    }))),
                    "data": title
                  }),
                  (this.__k9 || (this.__k9 = new SizedBox({
                    "height": 2
                  }))),
                  new Text({
                    "style": (this.__k3 || (this.__k3 = new TextStyle({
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
            (this.__k10 || (this.__k10 = new Icon({
              "color": new Color({
                "value": 0xFFCCCCCC
              }),
              "icon": Icons.chevron_right,
              "size": 16
            })))
          ]
        })
      })
    });
  }
}

// 组件 _ServiceGrid
export class _ServiceGrid extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return new MpSection({
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
        "bottom": 6,
        "left": 12,
        "right": 12,
        "top": 12
      }))),
      "child": new Column({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          new Row({
            "children": [
              (this.__k1 || (this.__k1 = new Text({
                "data": "常用服务",
                "style": new TextStyle({
                  "fontSize": 13.5,
                  "fontWeight": FontWeight.w700
                })
              }))),
              (this.__k2 || (this.__k2 = new Spacer({}))),
              new InkWell({
                "onTap": () => { return _open("全部服务", "18 项常用服务", "演示版本开放了常用的 8 项，其余服务整理中。", "返回首页"); },
                "child": (this.__k3 || (this.__k3 = new Row({
                  "children": [
                    new Text({
                      "style": new TextStyle({
                        "fontSize": 10.5,
                        "color": new Color({
                          "value": 0xFF999999
                        })
                      }),
                      "data": "全部服务"
                    }),
                    new Icon({
                      "size": 14,
                      "color": new Color({
                        "value": 0xFF999999
                      }),
                      "icon": Icons.chevron_right
                    })
                  ]
                })))
              })
            ]
          }),
          (this.__k4 || (this.__k4 = new SizedBox({
            "height": 12
          }))),
          new Row({
            "children": [
              this._item("📍", "地址管理", "收货地址", "地址管理", "管理常用收货地址与配送偏好，配送范围内的地址下单更快。", ""),
              this._item("⭐", "我的收藏", "收藏", "收藏夹", "收藏的店铺与套餐会同步到这里，方便下次直接下单。", ""),
              this._item("🕘", "浏览记录", "浏览记录", "浏览记录", "近期浏览过的店铺、套餐与商品都在这里，最多保留 90 天。", ""),
              this._item("🧾", "发票助手", "发票", "发票助手", "可开票订单会显示在发票助手里，支持抬头管理与批量开票。", "")
            ]
          }),
          (this.__k5 || (this.__k5 = new SizedBox({
            "height": 14
          }))),
          new Row({
            "children": [
              this._item("🎧", "客服中心", "客服", "客服中心", "", "联系客服"),
              this._item("⚙️", "设置", "设置", "设置", "消息通知、隐私、清除缓存资源与版本信息都在设置里。", ""),
              this._item("👥", "邀请好友", "邀请好友", "邀请好友", "邀请好友下单，双方各得 15 元券包，邀请记录可在此查看。", ""),
              this._item("ℹ️", "关于美团", "关于", "关于美团", "本 App 是 dynamic_flutter 的示例工程，用于演示热更新与原生混合渲染。", "")
            ]
          }),
          (this.__k6 || (this.__k6 = new SizedBox({
            "height": 8
          })))
        ]
      })
    });
  }
  _item(emoji, label, title, subtitle, body, cta) {
    return new Expanded({
      "child": new InkWell({
        "onTap": () => { return _tapService(label, title, subtitle, body, cta); },
        "child": new Padding({
          "padding": (this.__k7 || (this.__k7 = EdgeInsets.symmetric({
            "vertical": 8
          }))),
          "child": new Column({
            "children": [
              new Text({
                "style": (this.__k8 || (this.__k8 = new TextStyle({
                  "fontSize": 22
                }))),
                "data": emoji
              }),
              (this.__k9 || (this.__k9 = new SizedBox({
                "height": 5
              }))),
              new Text({
                "style": (this.__k10 || (this.__k10 = new TextStyle({
                  "color": new Color({
                    "value": 0xFF333333
                  }),
                  "fontSize": 11
                }))),
                "data": label
              })
            ]
          })
        })
      })
    });
  }
}

// 组件 _AssetRow
export class _AssetRow extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return new MpSection({
      "margin": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 8,
        "right": 8,
        "top": 8
      }))),
      "padding": (this.__k1 || (this.__k1 = EdgeInsets.fromLTRB({
        "bottom": 14,
        "left": 6,
        "right": 6,
        "top": 14
      }))),
      "child": new Row({
        "children": [
          this._cell("12", "红包", "红包", "红包 / 抵用券", "您有 3 个红包将在 7 天内过期，下单时勾选即可抵扣。"),
          this._cell("8", "优惠券", "优惠券", "优惠券包", "共 8 张可用券，其中 2 张为本单专享，下单页会自动选最优。"),
          this._cell("25", "美团币", "美团币", "美团币明细", "美团币可在下单时抵扣现金，100 币 = 1 元，评价订单还能继续赚。")
        ]
      })
    });
  }
  _cell(amount, unit, title, subtitle, body) {
    return new Expanded({
      "child": new InkWell({
        "onTap": () => { return _open(title, subtitle, body, "返回首页"); },
        "child": new Column({
          "children": [
            new Text({
              "style": (this.__k2 || (this.__k2 = new TextStyle({
                "fontSize": 19,
                "fontWeight": FontWeight.w800
              }))),
              "data": amount
            }),
            (this.__k3 || (this.__k3 = new SizedBox({
              "height": 2
            }))),
            new Text({
              "style": (this.__k4 || (this.__k4 = new TextStyle({
                "color": new Color({
                  "value": 0xFF888888
                }),
                "fontSize": 10.5
              }))),
              "data": unit
            })
          ]
        })
      })
    });
  }
}

// 组件 _ProfileHeader
export class _ProfileHeader extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return new Container({
      "decoration": (this.__k0 || (this.__k0 = new BoxDecoration({
        "gradient": new LinearGradient({
          "begin": Alignment.topCenter,
          "end": Alignment.bottomCenter,
          "colors": [
            new Color({
              "value": 0xFFFFE05A
            }),
            new Color({
              "value": 0xFFFFF6DA
            })
          ]
        })
      }))),
      "padding": (this.__k1 || (this.__k1 = EdgeInsets.fromLTRB({
        "bottom": 16,
        "left": 14,
        "right": 14,
        "top": 12
      }))),
      "child": new Column({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          new Row({
            "children": [
              new Container({
                "width": 62,
                "height": 62,
                "decoration": new BoxDecoration({
                  "color": (this.__k2 || (this.__k2 = new Color({
                    "value": 0xFFFFFFFF
                  }))),
                  "shape": BoxShape.circle,
                  "border": Border.all({
                    "color": (this.__k3 || (this.__k3 = new Color({
                      "value": 0xFFFFD400
                    }))),
                    "width": 2
                  })
                }),
                "alignment": Alignment.center,
                "child": (this.__k4 || (this.__k4 = new Text({
                  "data": "🐨",
                  "style": new TextStyle({
                    "fontSize": 32
                  })
                })))
              }),
              (this.__k5 || (this.__k5 = new SizedBox({
                "width": 12
              }))),
              new Expanded({
                "child": new Column({
                  "crossAxisAlignment": CrossAxisAlignment.start,
                  "children": [
                    (this.__k6 || (this.__k6 = new Row({
                      "children": [
                        new Text({
                          "style": new TextStyle({
                            "fontSize": 17,
                            "fontWeight": FontWeight.w700
                          }),
                          "data": "MNM7745825"
                        }),
                        new SizedBox({
                          "width": 6
                        }),
                        new MpTag({
                          "text": "黄金会员",
                          "bg": new Color({
                            "value": 0xFFC69A4F
                          }),
                          "fg": new Color({
                            "value": 0xFFFFF2CF
                          })
                        })
                      ]
                    }))),
                    (this.__k7 || (this.__k7 = new SizedBox({
                      "height": 6
                    }))),
                    (this.__k8 || (this.__k8 = new Text({
                      "data": "成长值 2090 / 5000 · 距黑金还差 2910",
                      "style": new TextStyle({
                        "fontSize": 10.5,
                        "color": new Color({
                          "value": 0xFF7A5C00
                        })
                      })
                    })))
                  ]
                })
              }),
              new InkWell({
                "onTap": () => { return _open("账号资料", "昵称 / 头像 / 手机号", "账号资料页用于修改昵称、头像、绑定手机号与收货偏好，目前演示版本仅开放展示。", "返回首页"); },
                "child": new Container({
                  "padding": (this.__k9 || (this.__k9 = EdgeInsets.symmetric({
                    "horizontal": 10,
                    "vertical": 5
                  }))),
                  "decoration": new BoxDecoration({
                    "color": (this.__k10 || (this.__k10 = new Color({
                      "value": 0x33FFFFFF
                    }))),
                    "borderRadius": BorderRadius.circular({
                      "radius": 13
                    })
                  }),
                  "child": (this.__k11 || (this.__k11 = new Text({
                    "data": "编辑资料",
                    "style": new TextStyle({
                      "fontSize": 11,
                      "color": new Color({
                        "value": 0xFF5C4400
                      })
                    })
                  })))
                })
              })
            ]
          }),
          (this.__k12 || (this.__k12 = new SizedBox({
            "height": 12
          }))),
          new Container({
            "height": 8,
            "decoration": new BoxDecoration({
              "color": (this.__k10 || (this.__k10 = new Color({
                "value": 0x33FFFFFF
              }))),
              "borderRadius": BorderRadius.circular({
                "radius": 4
              })
            }),
            "alignment": Alignment.centerLeft,
            "child": new FractionallySizedBox({
              "widthFactor": 0.42,
              "child": new Container({
                "decoration": new BoxDecoration({
                  "color": (this.__k13 || (this.__k13 = new Color({
                    "value": 0xFFC69A4F
                  }))),
                  "borderRadius": BorderRadius.circular({
                    "radius": 4
                  })
                })
              })
            })
          })
        ]
      })
    });
  }
}

