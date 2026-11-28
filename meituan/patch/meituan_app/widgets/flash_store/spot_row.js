// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/widgets/flash_store/spot_row.dart 自动生成
// 重新生成：dart run build_runner build

import { FlashStoreVm } from '../../viewmodels/flash_store_vm.js';
import { Alignment, BorderRadius, BoxDecoration, BoxFit, ClipRRect, Color, Colors, Column, Container, CrossAxisAlignment, EdgeInsets, Expanded, FontWeight, Image, LinearGradient, Padding, Positioned, Row, SizedBox, Stack, StatelessWidget, Text, TextDecoration, TextSpan, TextStyle, double } from '../../../flutter.js';

// 组件 SpotRow
export class SpotRow extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
  }
  _deals() {
    const out = [];
    for (let i = 0; (i < this.vm.deals.length); (i++)) {
      if ((i > 0)) {
        out.add((this.__k0 || (this.__k0 = new SizedBox({
          "width": 6
        }))));
      }
      const cell = this.vm.deals[i];
      out.add(new Expanded({
        "child": new DealCell({
          "data": cell
        })
      }));
    }
    return out;
  }
  build(context) {
    return new Padding({
      "padding": (this.__k1 || (this.__k1 = EdgeInsets.fromLTRB({
        "bottom": 0,
        "left": 8,
        "right": 8,
        "top": 8
      }))),
      "child": new Row({
        "crossAxisAlignment": CrossAxisAlignment.start,
        "children": [
          new Expanded({
            "flex": 5,
            "child": new Container({
              "padding": (this.__k2 || (this.__k2 = EdgeInsets.fromLTRB({
                "bottom": 8,
                "left": 10,
                "right": 10,
                "top": 8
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
                    "data": "天天低价",
                    "style": new TextStyle({
                      "fontSize": 15,
                      "fontWeight": FontWeight.w800
                    })
                  }))),
                  (this.__k4 || (this.__k4 = new SizedBox({
                    "height": 6
                  }))),
                  new Row({
                    "crossAxisAlignment": CrossAxisAlignment.end,
                    "children": this._deals()
                  })
                ]
              })
            })
          }),
          (this.__k5 || (this.__k5 = new SizedBox({
            "width": 8
          }))),
          new Expanded({
            "flex": 4,
            "child": new SeasonCard({
              "vm": this.vm
            })
          })
        ]
      })
    });
  }
}

// 组件 DealCell
export class DealCell extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.data = (args && args.data !== undefined) ? args.data : new Map();
  }
  build(context) {
    const image = "" + __nn(__idx(this.data, "image"));
    const price = "" + __nn(__idx(this.data, "price"));
    const old = "" + __nn(__idx(this.data, "old"));
    return new Column({
      "crossAxisAlignment": CrossAxisAlignment.start,
      "children": [
        new ClipRRect({
          "borderRadius": BorderRadius.circular({
            "radius": 8
          }),
          "child": Image.asset({
            "width": 58,
            "height": 58,
            "fit": BoxFit.cover,
            "name": image
          })
        }),
        (this.__k0 || (this.__k0 = new SizedBox({
          "height": 4
        }))),
        Text.rich({
          "textSpan": new TextSpan({
            "children": [
              new TextSpan({
                "text": price,
                "style": (this.__k1 || (this.__k1 = new TextStyle({
                  "color": new Color({
                    "value": 0xFFFF3B2F
                  }),
                  "fontSize": 12.5,
                  "fontWeight": FontWeight.w800
                })))
              }),
              new TextSpan({
                "text": " " + old,
                "style": (this.__k2 || (this.__k2 = new TextStyle({
                  "color": new Color({
                    "value": 0xFFA6A6A6
                  }),
                  "decoration": TextDecoration.lineThrough,
                  "fontSize": 9,
                  "fontWeight": FontWeight.w400
                })))
              })
            ]
          })
        })
      ]
    });
  }
}

// 组件 SeasonCard
export class SeasonCard extends StatelessWidget {
  constructor(args) {
    super(args);
    this.__applyProps(args);
  }
  __applyProps(args) {
    this.vm = (args && args.vm !== undefined) ? args.vm : null;
  }
  build(context) {
    return new ClipRRect({
      "borderRadius": BorderRadius.circular({
        "radius": 12
      }),
      "child": new Stack({
        "children": [
          Image.asset({
            "width": double.infinity,
            "height": 112,
            "fit": BoxFit.cover,
            "name": this.vm.seasonImage
          }),
          Positioned.fill({
            "child": new Container({
              "padding": (this.__k0 || (this.__k0 = EdgeInsets.fromLTRB({
                "bottom": 8,
                "left": 10,
                "right": 10,
                "top": 10
              }))),
              "decoration": (this.__k1 || (this.__k1 = new BoxDecoration({
                "gradient": new LinearGradient({
                  "begin": Alignment.centerLeft,
                  "end": Alignment.centerRight,
                  "colors": [
                    new Color({
                      "value": 0xCC8B1220
                    }),
                    new Color({
                      "value": 0x228B1220
                    })
                  ]
                })
              }))),
              "child": new Column({
                "crossAxisAlignment": CrossAxisAlignment.start,
                "children": [
                  new Text({
                    "style": (this.__k2 || (this.__k2 = new TextStyle({
                      "color": Colors.white,
                      "fontSize": 13,
                      "fontWeight": FontWeight.w800
                    }))),
                    "data": this.vm.seasonTitle
                  }),
                  (this.__k3 || (this.__k3 = new SizedBox({
                    "height": 2
                  }))),
                  new Text({
                    "style": (this.__k4 || (this.__k4 = new TextStyle({
                      "color": new Color({
                        "value": 0xFFFFE0C7
                      }),
                      "fontSize": 10
                    }))),
                    "data": this.vm.seasonSub
                  })
                ]
              })
            })
          })
        ]
      })
    });
  }
}

