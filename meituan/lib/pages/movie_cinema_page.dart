import 'package:dynamic_flutter_annotations/dynamic_flutter_annotations.dart';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../viewmodels/movie_show_vm.dart';
import '../widgets/movie_show/cinema_header.dart';
import '../widgets/movie_show/showtime_list.dart';

/// 影院详情 + 场次购票（`/movie/cinema`，原型 `img/6.jpg`）：店名/地址、观影套餐与领券、
/// 影片横滑条、日期与场次列表。
@PatchEntry()
class MovieCinemaPage extends StatelessWidget {
  const MovieCinemaPage({super.key});

  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider<MovieShowVm>.value(
      value: MovieShowStore.vm,
      child: const MovieCinemaView(),
    );
  }
}

class MovieCinemaView extends StatelessWidget {
  const MovieCinemaView({super.key});

  @override
  Widget build(BuildContext context) {
    final vm = context.watch<MovieShowVm>();
    return Scaffold(
      backgroundColor: const Color(0xFFF4F4F4),
      body: ListView(
        padding: EdgeInsets.zero,
        children: [
          CinemaHeader(vm: vm),
          const SizedBox(height: 8),
          ShowtimeList(vm: vm),
        ],
      ),
    );
  }
}
