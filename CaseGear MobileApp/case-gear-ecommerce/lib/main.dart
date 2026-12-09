import 'package:material_ui/material_ui.dart';
import 'package:case_gear_ecommerce_app/screens/start_screen.dart';

class MyApp extends StatelessWidget {
  const MyApp({key}) : super(key: key);

  @override
  Widget build(context) {
    return MaterialApp(
      debugShowCheckedModeBanner: false,
      home: Scaffold(body: Center(child: StartScreen())),
    );
  }
}

void main() {
  runApp(const MyApp());
}
