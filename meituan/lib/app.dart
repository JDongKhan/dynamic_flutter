import 'package:flutter/material.dart';

import 'base/app_routes.dart';
import 'widgets/mp_ui.dart';

/// 全局 Navigator key：宿主路由能力（AppNavigator）与 JS 页面共用。
final GlobalKey<NavigatorState> appNavigatorKey = GlobalKey<NavigatorState>();

class MeituanApp extends StatelessWidget {
  const MeituanApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: '乐享生活',
      debugShowCheckedModeBanner: false,
      navigatorKey: appNavigatorKey,
      theme: ThemeData(
        useMaterial3: true,
        colorScheme: ColorScheme.fromSeed(seedColor: MpColors.yellow),
        scaffoldBackgroundColor: MpColors.bg,
      ),
      // 根路由 '/' 在 app_routes 中等价于首页，避免 initialRoute 深链生成两份首页。
      initialRoute: '/mine',
      onGenerateRoute: appOnGenerateRoute,
    );
  }
}
