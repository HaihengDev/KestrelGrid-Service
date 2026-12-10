import 'package:material_ui/material_ui.dart';

class SignUpScreen extends StatelessWidget {
  const SignUpScreen({key}) : super(key: key);

  @override
  Widget build(context) {
    return SafeArea(
      child: Container(
        width: double.infinity,
        height: double.infinity,
        decoration: BoxDecoration(color: Color.fromRGBO(248, 250, 252, 1)),
        padding: EdgeInsets.symmetric(horizontal: 24),
        child: Column(
          spacing: 16,
          mainAxisSize: MainAxisSize.min,
          children: [
            Column(
              children: [
                Align(
                  alignment: AlignmentGeometry.topLeft,
                  child: Image.asset('assets/icons/logo-container.png'),
                ),
                SizedBox(height: 16),
                Align(
                  alignment: AlignmentGeometry.topLeft,
                  child: Text(
                    'Welcome Back',
                    style: TextStyle(
                      fontSize: 24,
                      fontWeight: FontWeight.bold,
                      color: Color.fromRGBO(15, 23, 42, 1),
                    ),
                  ),
                ),
                Align(
                  alignment: AlignmentGeometry.topLeft,
                  child: Text(
                    'Sign in to customize your tech space',
                    style: TextStyle(
                      fontSize: 14,
                      color: Color.fromRGBO(100, 116, 139, 1),
                    ),
                  ),
                ),
              ],
            ),

            Column(
              children: [
                Align(
                  alignment: AlignmentGeometry.topLeft,
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        'Email Addresses',
                        style: TextStyle(
                          fontSize: 12,
                          fontWeight: FontWeight.bold,
                        ),
                      ),
                      SizedBox(height: 8),
                      TextField(
                        decoration: InputDecoration(
                          filled: true,
                          fillColor: Color.fromRGBO(241, 245, 249, 1),
                          border: OutlineInputBorder(
                            borderSide: BorderSide.none,
                            borderRadius: BorderRadius.circular(8),
                          ),
                        ),
                      ),
                    ],
                  ),
                ),
                SizedBox(height: 10),
                Align(
                  alignment: AlignmentGeometry.topLeft,
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        'Password',
                        style: TextStyle(
                          color: Color.fromRGBO(15, 23, 42, 1),
                          fontSize: 12,
                          fontWeight: FontWeight.bold,
                        ),
                      ),
                      SizedBox(height: 10),
                      TextField(
                        decoration: InputDecoration(
                          filled: true,
                          fillColor: Color.fromRGBO(241, 245, 249, 1),
                          border: OutlineInputBorder(
                            borderSide: BorderSide.none,
                            borderRadius: BorderRadius.circular(8),
                          ),
                        ),
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ],
        ),
      ),
    );
  }
}
