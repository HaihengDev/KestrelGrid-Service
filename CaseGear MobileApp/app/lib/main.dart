import 'package:material_ui/material_ui.dart';

class MyApp extends StatelessWidget {
  const MyApp({key}) : super(key: key);

  @override
  Widget build(context) {
    return MaterialApp(
      home: Scaffold(body: Center(child: Text('Hello, Flutter'))),
    );
  }
}

void main() {}
