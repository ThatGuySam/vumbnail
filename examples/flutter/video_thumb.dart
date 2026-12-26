import 'package:flutter/material.dart';

class VideoThumb extends StatelessWidget {
  const VideoThumb({super.key, required this.id, required this.title});

  final String id;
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
