import 'package:material_ui/material_ui.dart';

class ButtonSign extends StatelessWidget {
  const ButtonSign({
    super.key,
    required this.label,
    this.icon,
    this.bgColor = const Color(0xFF2563EB),
    this.fColor = Colors.white,
  });

  final String label;
  final Icon? icon;
  final Color? bgColor;
  final Color? fColor;

  @override
  Widget build(BuildContext context) {
    return SizedBox(
      width: double.infinity,
      child: OutlinedButton.icon(
        onPressed: () {},
        style: OutlinedButton.styleFrom(
          backgroundColor: bgColor,
          foregroundColor: fColor,
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(10),
          ),
        ),
        icon: icon,
        label: Text(label),
      ),
    );
  }
}
