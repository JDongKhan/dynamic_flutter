// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/pages/movie_cinema_page.dart 自动生成
// 重新生成：dart run build_runner build

import { MovieShowVm } from '../viewmodels/movie_show_vm.js';
import { MovieShowStore } from '../viewmodels/movie_show_vm.js';
import { CinemaHeader } from '../widgets/movie_show/cinema_header.js';
import { ShowtimeList } from '../widgets/movie_show/showtime_list.js';
import { ChangeNotifierProvider } from '../../packages/provider.js';
import { Color, EdgeInsets, ListView, Scaffold, SizedBox, StatelessWidget } from '../../flutter.js';

// 组件 MovieCinemaPage
export class MovieCinemaPage extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return ChangeNotifierProvider.value({
      "value": MovieShowStore.vm,
      "child": (this.__k0 || (this.__k0 = new MovieCinemaView({}))),
      "typeArguments": {"T": "MovieShowVm"}
    });
  }
}

// 组件 MovieCinemaView
export class MovieCinemaView extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    const vm = context.watch({ typeArguments: {"T": "MovieShowVm"} });
    return new Scaffold({
      "backgroundColor": (this.__k0 || (this.__k0 = new Color({
        "value": 0xFFF4F4F4
      }))),
      "body": new ListView({
        "padding": EdgeInsets.zero,
        "children": [
          new CinemaHeader({
            "vm": vm
          }),
          (this.__k1 || (this.__k1 = new SizedBox({
            "height": 8
          }))),
          new ShowtimeList({
            "vm": vm
          })
        ]
      })
    });
  }
}

