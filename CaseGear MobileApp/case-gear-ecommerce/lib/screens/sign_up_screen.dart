import 'package:case_gear_ecommerce_app/widgets/button_sign.dart';
import 'package:material_ui/material_ui.dart';
import 'package:case_gear_ecommerce_app/widgets/text_field_sign.dart';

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
          children: [
            Column(
              children: [
                Align(
                  alignment: AlignmentGeometry.topLeft,
                  child: Image.asset(
                    'assets/icons/logo-container.png',
                    width: 60,
                  ),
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

            SizedBox(height: 16),
            Column(
              children: [
                TextFieldSign(
                  label: 'Email Addresses',
                  placeholder: 'name@domain.com',
                ),
                SizedBox(height: 10),
                TextFieldSign(label: 'Password', placeholder: '••••••••'),
              ],
            ),
            Container(
              alignment: Alignment.bottomRight,
              child: TextButton(
                onPressed: () {},
                child: Text(
                  'Forgot Password?',
                  style: TextStyle(
                    color: Color(0xFF2563EB),
                    fontWeight: FontWeight(600),
                  ),
                ),
              ),
            ),
            SizedBox(height: 60),
            ButtonSign(label: 'Sign in'),
            SizedBox(height: 20),
            Text('or continue with'),
            SizedBox(height: 20),
            ButtonSign(
              label: 'Google',
              icon: const Icon(Icons.g_mobiledata_rounded),
              bgColor: Colors.transparent,
              fColor: Colors.black,
            ),
            SizedBox(height: 60),
            Row(
              mainAxisSize: MainAxisSize.min,
              children: [
                Text('Don\'t have an account?'),
                TextButton(
                  onPressed: () {},
                  child: Text(
                    'Sign up',
                    style: TextStyle(
                      color: const Color(0xFF2563EB),
                      fontWeight: FontWeight(600),
                    ),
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
