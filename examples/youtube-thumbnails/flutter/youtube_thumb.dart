import 'package:flutter/material.dart';

// https://www.youtube.com/watch?v=Y-rmzh0PI3c
const _id = 'Y-rmzh0PI3c';

/// Shows a YouTube video's thumbnail.
///
/// See also:
///
///  * [Docs](https://vumbnail.com/examples/youtube-thumbnails/?lang=flutter)
///  * [Build a new one](https://vumbnail.com/embed-builder/)
class YouTubeThumb extends StatelessWidget {
  const YouTubeThumb({super.key});

  @override
  Widget build(BuildContext context) {
    return AspectRatio(
      aspectRatio: 16 / 9,
      child: Image.network(
        'https://vumbnail.com/$_id.jpg',
        fit: BoxFit.cover,
        semanticLabel: 'Cosmos Laundromat',
        webHtmlElementStrategy: WebHtmlElementStrategy.fallback,
      ),
    );
  }
}
