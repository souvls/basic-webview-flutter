import 'package:flutter/material.dart';
import 'package:app/pages/webview_bridge_page.dart';

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return const MaterialApp(home: WebViewBridgeExample());
  }
}
