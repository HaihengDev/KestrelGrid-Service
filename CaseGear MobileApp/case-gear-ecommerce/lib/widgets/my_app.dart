import 'package:material_ui/material_ui.dart';
import 'package:case_gear_ecommerce_app/screens/sign_up_screen.dart';

class MyApp extends StatelessWidget {
  const MyApp({key}) : super(key: key);

  @override
  Widget build(context) {
    return MaterialApp(
      theme: ThemeData(scaffoldBackgroundColor: Color(0xFFF5F5F5)),
      debugShowCheckedModeBanner: false,
      home: Scaffold(
        body: Center(
          child: SignUpScreen(),
        ),
      ),
    );
  }
}
