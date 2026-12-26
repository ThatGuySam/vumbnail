import 'package:http/http.dart' as http;

Future<bool> videoExists(String id) async {
  final reply = await http.get(Uri.parse('https://vumbnail.com/$id.jpg'));
  final name = reply.headers['content-disposition'] ?? '';
  return reply.statusCode == 200 &&
      !name.contains('error.jpg') &&
      !name.contains('locked.jpg');
}
