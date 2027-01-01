import 'package:flutter/material.dart';

typedef Video = ({String id, String title});

/// Lists videos. The first picture loads at once and the rest wait.
///
/// See also:
///
///  * [Docs](https://vumbnail.com/docs/performance/?lang=flutter)
///  * [Build a new one](https://vumbnail.com/embed-builder/)
class VideoFeed extends StatelessWidget {
  const VideoFeed({super.key, required this.videos});

  final List<Video> videos;

  @override
  Widget build(BuildContext context) {
    return ListView.builder(
      itemCount: videos.length,
      itemBuilder: (context, index) => _thumbnail(videos[index]),
    );
  }

  Widget _thumbnail(Video video) {
    return AspectRatio(
      aspectRatio: 16 / 9,
      child: Image.network(
        'https://vumbnail.com/${video.id}.jpg',
        fit: BoxFit.cover,
        semanticLabel: video.title,
      ),
    );
  }
}
