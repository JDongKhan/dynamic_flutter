// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/widgets/flash_store/shelf_section.dart 自动生成
// 重新生成：dart run build_runner build

import { FlashStoreVm } from '../../viewmodels/flash_store_vm.js';
import { Alignment, AspectRatio, BorderRadius, BoxDecoration, BoxFit, BoxShape, ClipRRect, Color, Colors, Column, Container, CrossAxisAlignment, EdgeInsets, Expanded, FontWeight, Icon, Icons, Image, InkWell, LinearGradient, Padding, Radius, Row, SizedBox, Spacer, StatelessWidget, Text, TextDecoration, TextOverflow, TextStyle } from '../../../flutter.js';

// 组件 ShelfSection
export class ShelfSection extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
    this.shelf = (args && args.shelf !== undefined) ? args.shelf : 0;
  }
  _grid() {
    const data = this.vm.shelves[this.shelf];
    const items = __nn(__idx(data, "items"));
    const rows = Math.trunc(((items.length + 2)) / 3);
    const out = [];
    for (let r = 0; (r < rows); (r++)) {
      const start = (r * 3);
      if ((r > 0)) {
        out.add((this.__k0 || (this.__k0 = new SizedBox({
          "height": 12
        }))));
      }
      out.add(new Row({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": this._cells(start, items)
      }));
    }
    return out;
  }
  _cells(start, items) {
    const out = [];
    for (let i = start; (i < (start + 3)); (i++)) {
      if ((i >= items.length)) {
        break;
      }
      if ((i > start)) {
        out.add((this.__k1 || (this.__k1 = new SizedBox({
          "width": 8
        }))));
      }
      const cell = items[i];
      const pos = i;
      out.add(new Expanded({
        "child": new ProductCell({
          "vm": this.vm,
          "data": cell,
          "shelf": this.shelf,
          "pos": pos
        })
      }));
    }
    return out;
  }
  build(context) {
    const data = this.vm.shelves[this.shelf];
    const title = "" + __nn(__idx(data, "title"));
    return new Container({
      "margin": (this.__k2 || (this.__k2 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 8,
        "right": 8,
        "top": 8
      }))),
      "decoration": new BoxDecoration({
        "color": Colors.white,
        "borderRadius": BorderRadius.circular({
          "radius": 12
        })
      }),
      "child": new Column({
        "children": [
          new Container({
            "padding": (this.__k3 || (this.__k3 = EdgeInsets.fromLTRB({
              "bottom": 8,
              "left": 10,
              "right": 10,
              "top": 8
            }))),
            "decoration": (this.__k4 || (this.__k4 = new BoxDecoration({
              "borderRadius": BorderRadius.vertical({
                "top": Radius.circular({
                  "radius": 12
                })
              }),
              "gradient": new LinearGradient({
                "colors": [
                  new Color({
                    "value": 0xFFFFDCE2
                  }),
                  new Color({
                    "value": 0xFFFFF7F8
                  })
                ]
              })
            }))),
            "child": new Row({
              "children": [
                new Text({
                  "style": (this.__k5 || (this.__k5 = new TextStyle({
                    "color": new Color({
                      "value": 0xFFC0392B
                    }),
                    "fontSize": 15,
                    "fontWeight": FontWeight.w800
                  }))),
                  "data": title
                }),
                (this.__k6 || (this.__k6 = new Spacer({}))),
                (this.__k7 || (this.__k7 = new Text({
                  "data": "全部",
                  "style": new TextStyle({
                    "fontSize": 11,
                    "color": new Color({
                      "value": 0xFFB5807F
                    })
                  })
                }))),
                (this.__k8 || (this.__k8 = new Icon({
                  "color": new Color({
                    "value": 0xFFB5807F
                  }),
                  "icon": Icons.chevron_right,
                  "size": 13
                })))
              ]
            })
          }),
          new Padding({
            "padding": (this.__k9 || (this.__k9 = EdgeInsets.fromLTRB({
              "bottom": 10,
              "left": 8,
              "right": 8,
              "top": 10
            }))),
            "child": new Column({
              "children": this._grid()
            })
          })
        ]
      })
    });
  }
}

// 组件 ProductCell
export class ProductCell extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
    this.data = (args && args.data !== undefined) ? args.data : new Map();
    this.shelf = (args && args.shelf !== undefined) ? args.shelf : 0;
    this.pos = (args && args.pos !== undefined) ? args.pos : 0;
  }
  build(context) {
    const image = "" + __nn(__idx(this.data, "image"));
    const name = "" + __nn(__idx(this.data, "name"));
    const price = __nn(__idx(this.data, "price"));
    const old = __nn(__idx(this.data, "old"));
    const priceText = price.toStringAsFixed(1);
    const oldText = old.toStringAsFixed(1);
    const tag = "" + __nn(__idx(this.data, "tag"));
    return new Column({
      "crossAxisAlignment": CrossAxisAlignment.start,
      "children": [
        new ClipRRect({
          "borderRadius": BorderRadius.circular({
            "radius": 8
          }),
          "child": new AspectRatio({
            "aspectRatio": 1,
            "child": Image.asset({
              "fit": BoxFit.cover,
              "name": image
            })
          })
        }),
        (this.__k0 || (this.__k0 = new SizedBox({
          "height": 5
        }))),
        new Text({
          "maxLines": 2,
          "overflow": TextOverflow.ellipsis,
          "style": (this.__k1 || (this.__k1 = new TextStyle({
            "fontSize": 12,
            "fontWeight": FontWeight.w700,
            "height": 1.2
          }))),
          "data": name
        }),
        (this.__k2 || (this.__k2 = new SizedBox({
          "height": 3
        }))),
        new Row({
          "children": [
            (this.__k3 || (this.__k3 = new Text({
              "data": "✅",
              "style": new TextStyle({
                "fontSize": 8
              })
            }))),
            (this.__k4 || (this.__k4 = new SizedBox({
              "width": 2
            }))),
            (this.__k5 || (this.__k5 = new Text({
              "data": "坏必赔",
              "style": new TextStyle({
                "fontSize": 9,
                "color": new Color({
                  "value": 0xFF8C8C8C
                })
              })
            })))
          ]
        }),
        (this.__k6 || (this.__k6 = new SizedBox({
          "height": 2
        }))),
        new Row({
          "crossAxisAlignment": CrossAxisAlignment.end,
          "children": [
            new Text({
              "style": (this.__k7 || (this.__k7 = new TextStyle({
                "color": new Color({
                  "value": 0xFFFF3B2F
                }),
                "fontSize": 9,
                "fontWeight": FontWeight.w700
              }))),
              "data": "¥"
            }),
            new Text({
              "style": (this.__k8 || (this.__k8 = new TextStyle({
                "color": new Color({
                  "value": 0xFFFF3B2F
                }),
                "fontSize": 15,
                "fontWeight": FontWeight.w800
              }))),
              "data": priceText
            }),
            ...((tag !== "") ? [new Container({
                "margin": (this.__k9 || (this.__k9 = EdgeInsets.only({
                  "bottom": 2,
                  "left": 3
                }))),
                "padding": (this.__k10 || (this.__k10 = EdgeInsets.symmetric({
                  "horizontal": 3,
                  "vertical": 1
                }))),
                "decoration": new BoxDecoration({
                  "color": (this.__k11 || (this.__k11 = new Color({
                    "value": 0xFFE8542F
                  }))),
                  "borderRadius": BorderRadius.circular({
                    "radius": 2
                  })
                }),
                "child": new Text({
                  "style": (this.__k12 || (this.__k12 = new TextStyle({
                    "color": Colors.white,
                    "fontSize": 7.5
                  }))),
                  "data": tag
                })
              })] : []),
            (this.__k13 || (this.__k13 = new Spacer({}))),
            new InkWell({
              "onTap": () => { return this.vm.addShelf(this.shelf, this.pos); },
              "child": new Container({
                "width": 22,
                "height": 22,
                "decoration": (this.__k14 || (this.__k14 = new BoxDecoration({
                  "color": new Color({
                    "value": 0xFFFFD400
                  }),
                  "shape": BoxShape.circle
                }))),
                "alignment": Alignment.center,
                "child": (this.__k15 || (this.__k15 = new Icon({
                  "color": new Color({
                    "value": 0xFF3A2D00
                  }),
                  "icon": Icons.add,
                  "size": 15
                })))
              })
            })
          ]
        }),
        (this.__k6 || (this.__k6 = new SizedBox({
          "height": 2
        }))),
        new Text({
          "style": (this.__k16 || (this.__k16 = new TextStyle({
            "color": new Color({
              "value": 0xFFA6A6A6
            }),
            "decoration": TextDecoration.lineThrough,
            "fontSize": 9.5
          }))),
          "data": "¥" + oldText
        })
      ]
    });
  }
}

