import 'package:flutter/material.dart';
import 'package:url_launcher/url_launcher.dart';

typedef Video = ({String id, String title, String link});

/// Shows a grid of videos. Each picture opens its video.
///
/// See also:
///
///  * [Docs](https://vumbnail.com/docs/page-of-videos/?lang=flutter)
///  * [Build a new one](https://vumbnail.com/embed-builder/)
class VideoGrid extends StatelessWidget {
  const VideoGrid({super.key, required this.videos});

  final List<Video> videos;

  @override
  Widget build(BuildContext context) {
    return GridView.builder(
      gridDelegate: const SliverGridDelegateWithMaxCrossAxisExtent(
        maxCrossAxisExtent: 320,
        mainAxisSpacing: 16,
        crossAxisSpacing: 16,
        childAspectRatio: 16 / 9,
      ),
      itemCount: videos.length,
      itemBuilder: (context, index) => _tile(videos[index]),
    );
  }

  Widget _tile(Video video) {
    return InkWell(
      onTap: () => launchUrl(Uri.parse(video.link)),
      child: Image.network(
        'https://vumbnail.com/${video.id}.jpg',
        fit: BoxFit.cover,
        semanticLabel: 'Watch ${video.title}',
      ),
    );
  }
}
