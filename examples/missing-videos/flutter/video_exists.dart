import 'package:http/http.dart' as http;

/// Checks whether a video has a picture.
///
/// See also:
///
///  * [Docs](https://vumbnail.com/docs/missing-videos/?lang=flutter)
///  * [Build a new one](https://vumbnail.com/embed-builder/)
Future<bool> videoExists(String id) async {
  final reply = await http.get(Uri.parse('https://vumbnail.com/$id.jpg'));
  final name = reply.headers['content-disposition'] ?? '';
  return reply.statusCode == 200 &&
      !name.contains('error.jpg') &&
      !name.contains('locked.jpg');
}
