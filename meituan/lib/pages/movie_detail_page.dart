import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../viewmodels/movie_show_vm.dart';
import '../widgets/movie_show/movie_cinema_list.dart';
import '../widgets/movie_show/movie_film_header.dart';

/// 影片详情 + 影院排期（`/movie/detail`，原型 `img/5.jpg`）：深绿背景，红包占位卡、
/// 影片信息、日期页签、影院列表。
@PatchEntry()
class MovieDetailPage extends StatelessWidget {
  const MovieDetailPage({super.key});

  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider<MovieShowVm>.value(
      value: MovieShowStore.vm,
      child: const MovieDetailView(),
    );
  }
}

class MovieDetailView extends StatelessWidget {
  const MovieDetailView({super.key});

  @override
  Widget build(BuildContext context) {
    final vm = context.watch<MovieShowVm>();
    return Scaffold(
      backgroundColor: const Color(0xFF16281E),
      body: ListView(
        padding: EdgeInsets.zero,
        children: [
          MovieFilmHeader(vm: vm),
          MovieCinemaList(vm: vm),
          const SizedBox(height: 8),
        ],
      ),
    );
  }
}
