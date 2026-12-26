import 'package:flutter/material.dart';

class Poster extends StatelessWidget {
  const Poster({super.key});

  @override
  Widget build(BuildContext context) {
    return AspectRatio(
      aspectRatio: 16 / 9,
      child: LayoutBuilder(builder: (context, box) {
        final pixels = box.maxWidth * MediaQuery.devicePixelRatioOf(context);
        final suffix = pixels <= 100 ? '_small' : pixels <= 200 ? '_medium' : '';
        return Image.network(
          'https://vumbnail.com/466491$suffix.jpg',
          fit: BoxFit.cover,
          semanticLabel: 'Drifters of the deep',
          webHtmlElementStrategy: WebHtmlElementStrategy.fallback,
        );
      }),
    );
  }
}
