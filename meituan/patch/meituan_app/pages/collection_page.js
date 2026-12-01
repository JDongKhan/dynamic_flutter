// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/pages/collection_page.dart 自动生成
// 重新生成：dart run build_runner build

import { CollectionStore } from '../viewmodels/collection_vm.js';
import { CollectionVm } from '../viewmodels/collection_vm.js';
import { MpColors } from '../widgets/mp_ui.js';
import { AppNavigator } from '../base/app_navigator.js';
import { MpSubHeader } from '../widgets/mp_ui.js';
import { MpThumb } from '../widgets/mp_ui.js';
import { collectionSources } from '../viewmodels/collection_vm.js';
import { BorderRadius, BoxDecoration, Center, Color, Colors, Column, Container, CrossAxisAlignment, EdgeInsets, Expanded, FontWeight, InkWell, ListView, Padding, Row, Scaffold, SizedBox, Spacer, StatefulWidget, StatelessWidget, Text, TextAlign, TextDecoration, TextOverflow, TextStyle, double } from '../../flutter.js';
import { ChangeNotifierProvider } from '../../packages/provider.js';

// 组件 CollectionPage
export class CollectionPage extends StatefulWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.cat = (args && args.cat !== undefined) ? args.cat : "";
  }
  initState() {
    super.initState();
    CollectionStore.vm.load(this.cat);
  }
  build(context) {
    return ChangeNotifierProvider.value({
      "value": CollectionStore.vm,
      "child": new _CollectionView({
        "cat": this.cat
      }),
      "typeArguments": {"T": "CollectionVm"}
    });
  }
}

// 组件 _CollectionView
export class _CollectionView extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.cat = (args && args.cat !== undefined) ? args.cat : '';
  }
  build(context) {
    const vm = context.watch({ typeArguments: {"T": "CollectionVm"} });
    const title = (vm.title.isEmpty ? "分类" : vm.title);
    return new Scaffold({
      "backgroundColor": MpColors.bg,
      "body": new Column({
        "children": [
          new MpSubHeader({
            "title": title,
            "subtitle": vm.subtitle.isEmpty ? null : vm.subtitle,
            "background": Colors.white
          }),
          new Expanded({
            "child": this._body(vm)
          })
        ]
      })
    });
  }
  _body(vm) {
    if (vm.loading) {
      return (this.__k0 || (this.__k0 = new Center({
        "child": new Text({
          "style": new TextStyle({
            "fontSize": 12,
            "color": MpColors.sub
          }),
          "data": "加载中…"
        })
      })));
    }
    if (vm.failed) {
      return new Center({
        "child": new Padding({
          "padding": (this.__k1 || (this.__k1 = EdgeInsets.all({
            "value": 24
          }))),
          "child": new Text({
            "textAlign": TextAlign.center,
            "style": (this.__k2 || (this.__k2 = new TextStyle({
              "color": MpColors.sub,
              "fontSize": 12
            }))),
            "data": "「" + this.cat + "」的数据没读到（assets/api/…json），演示版本请检查补丁包资源。"
          })
        })
      });
    }
    return new ListView({
      "padding": (this.__k3 || (this.__k3 = EdgeInsets.only({
        "bottom": 24
      }))),
      "children": [
        ...(vm.hero.isNotEmpty ? [new _Hero({
            "image": vm.hero
          })] : []),
        new _SectionList({
          "data": vm.sections
        }),
        new _NoteCard({
          "data": vm.notes
        })
      ]
    });
  }
}

// 组件 _NoteCard
export class _NoteCard extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.data = (args && args.data !== undefined) ? args.data : null;
  }
  build(context) {
    if (((__nn(this.data) == null) || (this.data.length === 0))) {
      return (this.__k0 || (this.__k0 = SizedBox.shrink({})));
    }
    return new Container({
      "margin": (this.__k1 || (this.__k1 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 10,
        "right": 10,
        "top": 10
      }))),
      "padding": (this.__k2 || (this.__k2 = EdgeInsets.fromLTRB({
        "bottom": 12,
        "left": 12,
        "right": 12,
        "top": 10
      }))),
      "decoration": new BoxDecoration({
        "color": Colors.white,
        "borderRadius": BorderRadius.circular({
          "radius": 12
        })
      }),
      "child": new Column({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          (this.__k3 || (this.__k3 = new Text({
            "data": "说明",
            "style": new TextStyle({
              "fontSize": 12,
              "fontWeight": FontWeight.w700,
              "color": MpColors.ink
            })
          }))),
          ...(() => { var out = []; for (let i = 0; (i < this.data.length); (i++)) { out.push.apply(out, [new _NoteLine({
                  "text": "" + this.data[i]
                })]); } return out; })()
        ]
      })
    });
  }
}

// 组件 _NoteLine
export class _NoteLine extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.text = (args && args.text !== undefined) ? args.text : '';
  }
  build(context) {
    return new Padding({
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.only({
        "top": 6
      }))),
      "child": new Row({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          (this.__k1 || (this.__k1 = new Text({
            "data": "· ",
            "style": new TextStyle({
              "fontSize": 10.5,
              "color": MpColors.sub
            })
          }))),
          new Expanded({
            "child": new Text({
              "style": (this.__k2 || (this.__k2 = new TextStyle({
                "color": MpColors.sub,
                "fontSize": 10.5,
                "height": 1.45
              }))),
              "data": this.text
            })
          })
        ]
      })
    });
  }
}

// 组件 _SectionList
export class _SectionList extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.data = (args && args.data !== undefined) ? args.data : null;
  }
  build(context) {
    if ((__nn(this.data) == null)) {
      return (this.__k0 || (this.__k0 = SizedBox.shrink({})));
    }
    return new Column({
      "children": [
        ...(() => { var out = []; for (let i = 0; (i < this.data.length); (i++)) { out.push.apply(out, [new _SectionCard({
                "data": this.data[i]
              })]); } return out; })()
      ]
    });
  }
}

// 组件 _SectionCard
export class _SectionCard extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.data = (args && args.data !== undefined) ? args.data : null;
  }
  build(context) {
    return new Container({
      "margin": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 10,
        "right": 10,
        "top": 10
      }))),
      "padding": (this.__k1 || (this.__k1 = EdgeInsets.only({
        "bottom": 6
      }))),
      "decoration": new BoxDecoration({
        "color": Colors.white,
        "borderRadius": BorderRadius.circular({
          "radius": 12
        })
      }),
      "child": new Column({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          new Padding({
            "padding": (this.__k2 || (this.__k2 = EdgeInsets.fromLTRB({
              "bottom": 2,
              "left": 12,
              "right": 12,
              "top": 12
            }))),
            "child": new Text({
              "style": (this.__k3 || (this.__k3 = new TextStyle({
                "color": MpColors.ink,
                "fontSize": 14,
                "fontWeight": FontWeight.w700
              }))),
              "data": "" + this.data["title"]
            })
          }),
          new _ItemList({
            "data": this.data["items"]
          })
        ]
      })
    });
  }
}

// 组件 _ItemList
export class _ItemList extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.data = (args && args.data !== undefined) ? args.data : null;
  }
  build(context) {
    const items = ((__as(this.data, "List?")) ?? []);
    if (items.isEmpty) {
      return (this.__k0 || (this.__k0 = SizedBox.shrink({})));
    }
    return new Column({
      "children": [
        ...(() => { var out = []; for (let i = 0; (i < items.length); (i++)) { out.push.apply(out, [new _ItemRow({
                "data": items[i]
              })]); } return out; })()
      ]
    });
  }
}

// 组件 _ItemRow
export class _ItemRow extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.data = (args && args.data !== undefined) ? args.data : null;
  }
  build(context) {
    const title = "" + this.data["title"];
    const desc = "" + this.data["desc"];
    const price = "" + this.data["price"];
    const origin = "" + this.data["origin"];
    const tag = "" + this.data["tag"];
    const action = "" + this.data["action"];
    return new InkWell({
      "onTap": () => { return this._open(title, desc); },
      "child": new Padding({
        "padding": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
          "bottom": 10,
          "left": 12,
          "right": 12,
          "top": 10
        }))),
        "child": new Row({
          "crossAxisAlignment": CrossAxisAlignment.start,
          "children": [
            new MpThumb({
              "image": "" + this.data["image"],
              "width": 76,
              "height": 76,
              "radius": 10
            }),
            (this.__k1 || (this.__k1 = new SizedBox({
              "width": 10
            }))),
            new Expanded({
              "child": new Column({
                "crossAxisAlignment": CrossAxisAlignment.start,
                "children": [
                  new Text({
                    "maxLines": 2,
                    "overflow": TextOverflow.ellipsis,
                    "style": (this.__k2 || (this.__k2 = new TextStyle({
                      "color": MpColors.ink,
                      "fontSize": 13.5,
                      "fontWeight": FontWeight.w600,
                      "height": 1.25
                    }))),
                    "data": title
                  }),
                  ...((desc.isNotEmpty && (desc !== "null")) ? [new Padding({
                      "padding": (this.__k3 || (this.__k3 = EdgeInsets.only({
                        "top": 4
                      }))),
                      "child": new Text({
                        "maxLines": 2,
                        "overflow": TextOverflow.ellipsis,
                        "style": (this.__k4 || (this.__k4 = new TextStyle({
                          "color": MpColors.sub,
                          "fontSize": 10.5,
                          "height": 1.3
                        }))),
                        "data": desc
                      })
                    })] : []),
                  (this.__k5 || (this.__k5 = new SizedBox({
                    "height": 8
                  }))),
                  new Row({
                    "children": [
                      new Text({
                        "style": (this.__k6 || (this.__k6 = new TextStyle({
                          "color": MpColors.red,
                          "fontSize": 15,
                          "fontWeight": FontWeight.w700
                        }))),
                        "data": price
                      }),
                      ...((origin.isNotEmpty && (origin !== "null")) ? [new Padding({
                          "padding": (this.__k7 || (this.__k7 = EdgeInsets.only({
                            "left": 6
                          }))),
                          "child": new Text({
                            "style": (this.__k8 || (this.__k8 = new TextStyle({
                              "color": MpColors.sub,
                              "decoration": TextDecoration.lineThrough,
                              "fontSize": 10.5
                            }))),
                            "data": origin
                          })
                        })] : []),
                      (this.__k9 || (this.__k9 = new Spacer({}))),
                      new _Tag({
                        "text": tag
                      }),
                      new _ActionButton({
                        "label": action,
                        "onTap": () => { return this._open(title, desc); }
                      })
                    ]
                  })
                ]
              })
            })
          ]
        })
      })
    });
  }
  _open(title, desc) {
    AppNavigator.toast("「" + title + "」详情页接入中，演示版本先展示列表");
  }
}

// 组件 _ActionButton
export class _ActionButton extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.label = (args && args.label !== undefined) ? args.label : '';
    this.onTap = (args && args.onTap !== undefined) ? args.onTap : null;
  }
  build(context) {
    return new InkWell({
      "onTap": this.onTap,
      "borderRadius": BorderRadius.circular({
        "radius": 20
      }),
      "child": new Container({
        "padding": (this.__k0 || (this.__k0 = EdgeInsets.symmetric({
          "horizontal": 10,
          "vertical": 5
        }))),
        "decoration": new BoxDecoration({
          "color": MpColors.yellow,
          "borderRadius": BorderRadius.circular({
            "radius": 20
          })
        }),
        "child": new Text({
          "style": (this.__k1 || (this.__k1 = new TextStyle({
            "color": MpColors.ink,
            "fontSize": 11,
            "fontWeight": FontWeight.w700,
            "height": 1.2
          }))),
          "data": (this.label.isEmpty || (this.label === "null")) ? "去看看" : this.label
        })
      })
    });
  }
}

// 组件 _Tag
export class _Tag extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.text = (args && args.text !== undefined) ? args.text : '';
  }
  build(context) {
    if ((this.text.isEmpty || (this.text === "null"))) {
      return (this.__k0 || (this.__k0 = SizedBox.shrink({})));
    }
    return new Container({
      "margin": (this.__k1 || (this.__k1 = EdgeInsets.only({
        "right": 6
      }))),
      "padding": (this.__k2 || (this.__k2 = EdgeInsets.symmetric({
        "horizontal": 5,
        "vertical": 2
      }))),
      "decoration": new BoxDecoration({
        "color": MpColors.yellowSoft,
        "borderRadius": BorderRadius.circular({
          "radius": 4
        })
      }),
      "child": new Text({
        "style": (this.__k3 || (this.__k3 = new TextStyle({
          "color": new Color({
            "value": 0xFFA66A00
          }),
          "fontSize": 9.5,
          "fontWeight": FontWeight.w600,
          "height": 1.2
        }))),
        "data": this.text
      })
    });
  }
}

// 组件 _Hero
export class _Hero extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.image = (args && args.image !== undefined) ? args.image : '';
  }
  build(context) {
    return new Padding({
      "padding": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 10,
        "right": 10,
        "top": 10
      }))),
      "child": new MpThumb({
        "image": this.image,
        "width": double.infinity,
        "height": 132,
        "radius": 12
      })
    });
  }
}

