// GENERATED CODE - DO NOT EDIT
// 由 dynamic_flutter_generator 从 lib/pages/movie_detail_page.dart 自动生成
// 重新生成：dart run build_runner build

import { MovieShowVm } from '../viewmodels/movie_show_vm.js';
import { MovieShowStore } from '../viewmodels/movie_show_vm.js';
import { MovieFilmHeader } from '../widgets/movie_show/movie_film_header.js';
import { MovieCinemaList } from '../widgets/movie_show/movie_cinema_list.js';
import { ChangeNotifierProvider } from '../../packages/provider.js';
import { Color, EdgeInsets, ListView, Scaffold, SizedBox, StatelessWidget } from '../../flutter.js';

// 组件 MovieDetailPage
export class MovieDetailPage extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    return ChangeNotifierProvider.value({
      "value": MovieShowStore.vm,
      "child": (this.__k0 || (this.__k0 = new MovieDetailView({}))),
      "typeArguments": {"T": "MovieShowVm"}
    });
  }
}

// 组件 MovieDetailView
export class MovieDetailView extends StatelessWidget {
  constructor(args) {
    super(args);
  }
  build(context) {
    const vm = context.watch({ typeArguments: {"T": "MovieShowVm"} });
    return new Scaffold({
      "backgroundColor": (this.__k0 || (this.__k0 = new Color({
        "value": 0xFF16281E
      }))),
      "body": new ListView({
        "padding": EdgeInsets.zero,
        "children": [
          new MovieFilmHeader({
            "vm": vm
          }),
          new MovieCinemaList({
            "vm": vm
          }),
          (this.__k1 || (this.__k1 = new SizedBox({
            "height": 8
          })))
        ]
      })
    });
  }
}

