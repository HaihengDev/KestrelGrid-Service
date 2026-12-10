import 'package:material_ui/material_ui.dart';

class StartScreen extends StatelessWidget {
  const StartScreen({key}) : super(key: key);

  @override
  Widget build(context) {
    return Container(
      width: double.infinity,
      height: double.infinity,
      decoration: BoxDecoration(color: Color.fromRGBO(248, 250, 252, 1)),
      child: Center(
        child: Column(
          spacing: 24,
          mainAxisSize: MainAxisSize.min,
          children: [
            Image.asset('assets/icons/logo-container.png'),

            Column(
              children: [
                Text(
                  'Gear Up',
                  style: TextStyle(
                    color: Color.fromARGB(255, 15, 23, 42),
                    fontSize: 36,
                    fontWeight: FontWeight.w700,
                  ),
                ),
                Text(
                  'Your Setup, Upgraded',
                  style: TextStyle(
                    color: Color.fromARGB(255, 100, 116, 139),
                    fontSize: 14,
                    fontWeight: FontWeight.w500,
                  ),
                ),
              ],
            ),

            OutlinedButton(
              onPressed: () {},
              style: OutlinedButton.styleFrom(
                backgroundColor: Color.fromRGBO(37, 99, 234, 1),
                foregroundColor: Colors.white,
              ),
              child: Row(
                mainAxisSize: MainAxisSize.min,
                children: [
                  Text(
                    'Go to app',
                    style: TextStyle(fontWeight: FontWeight.bold),
                  ),
                  SizedBox(width: 8),
                  Icon(Icons.arrow_right_alt),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}
