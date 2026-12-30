import 'package:flutter/material.dart';

/// Shows a video's thumbnail in a 16:9 box.
///
/// See also:
///
///  * [Docs](https://vumbnail.com/docs/flutter/)
///  * [Build a new one](https://vumbnail.com/embed-builder/)
class VideoThumb extends StatelessWidget {
  const VideoThumb({super.key, required this.id, required this.title});

  /// The Vimeo or YouTube video id.
  final String id;

  /// The video's title, for screen readers.
  final String title;

  @override
  Widget build(BuildContext context) {
    return AspectRatio(
      aspectRatio: 16 / 9,
      child: Image.network(
        'https://vumbnail.com/$id.jpg',
        fit: BoxFit.cover,
        semanticLabel: title,
        webHtmlElementStrategy: WebHtmlElementStrategy.fallback,
      ),
    );
  }
}
