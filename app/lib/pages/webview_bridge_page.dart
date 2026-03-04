import 'package:flutter/material.dart';
import 'package:webview_flutter/webview_flutter.dart';
import 'dart:io' show Platform;

class WebViewBridgeExample extends StatefulWidget {
  const WebViewBridgeExample({super.key});

  @override
  State<WebViewBridgeExample> createState() => _WebViewBridgeExampleState();
}

class _WebViewBridgeExampleState extends State<WebViewBridgeExample> {
  WebViewController? _controller;
  int _selectedIndex = 0;

  // ຖານ URL ສໍາລັບແຕ່ລະໜ້າ
  // Base URLs for each page
  String get _baseUrl {
    if (Platform.isAndroid) return 'http://10.0.2.2:5173';
    return 'http://localhost:5173';
  }

  // ລິ້ງທັງໝົດ
  // All links
  List<String> get _urls => [
    _baseUrl,
    'https://www.google.com',
    'https://www.youtube.com',
    'https://odsc.gov.la/',
  ];

  @override
  void initState() {
    super.initState();
    _initController();
  }

  void _initController() {
    try {
      _controller = WebViewController()
        ..setJavaScriptMode(JavaScriptMode.unrestricted)
        ..setBackgroundColor(const Color(0x00000000))
        ..addJavaScriptChannel(
          'ToFlutter',
          onMessageReceived: (JavaScriptMessage message) {
            ScaffoldMessenger.of(context).showSnackBar(
              SnackBar(content: Text('Received: ${message.message}')),
            );
          },
        )
        ..loadRequest(Uri.parse(_urls[_selectedIndex]));
    } catch (e) {
      // WebView not supported in this environment (e.g. tests)
    }
  }

  void _onItemTapped(int index) {
    setState(() {
      _selectedIndex = index;
    });
    _controller?.loadRequest(Uri.parse(_urls[index]));
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('React ↔ Flutter Bridge'),
        backgroundColor: Colors.blueAccent,
      ),
      body: _controller != null
          ? WebViewWidget(controller: _controller!)
          : const Center(child: Text('WebView Placeholder')),
      // ປຸ່ມ FAB ຮູບແບບສອງປຸ່ມ
      // Multi-button FAB area
      floatingActionButton: FloatingActionButton.extended(
        heroTag: "send",
        onPressed: () {
          _controller?.runJavaScript(
            'messageFromFlutter("Hello from Flutter!")',
          );
        },
        label: const Text('Send to React'),
        icon: const Icon(Icons.send),
        backgroundColor: Colors.green,
      ),
      // ແຖບເມນູລຸ່ມ
      // Bottom Navigation Bar
      bottomNavigationBar: BottomNavigationBar(
        type: BottomNavigationBarType.fixed, // Fixed to support 4+ items
        items: const <BottomNavigationBarItem>[
          BottomNavigationBarItem(icon: Icon(Icons.home), label: 'Home'),
          BottomNavigationBarItem(icon: Icon(Icons.search), label: 'Google'),
          BottomNavigationBarItem(
            icon: Icon(Icons.video_library),
            label: 'YouTube',
          ),
          BottomNavigationBarItem(icon: Icon(Icons.language), label: 'ODSC'),
        ],
        currentIndex: _selectedIndex,
        selectedItemColor: Colors.blueAccent,
        onTap: _onItemTapped,
      ),
    );
  }
}
