import 'package:flutter/material.dart';
import 'package:video_player/video_player.dart';

/// Plays your own video file, with a poster from Vumbnail.
///
/// See also:
///
///  * [Docs](https://vumbnail.com/docs/video-poster/?lang=flutter)
///  * [Build a new one](https://vumbnail.com/embed-builder/)
class Film extends StatefulWidget {
  const Film({super.key});

  @override
  State<Film> createState() => _FilmState();
}

class _FilmState extends State<Film> {
  static final _file = Uri.parse('https://example.com/films/caminandes-3.mp4');
  VideoPlayerController? _video;

  Future<void> _play() async {
    if (_video != null) return;
    final video = _video = VideoPlayerController.networkUrl(_file);
    await video.initialize();
    if (!mounted) return;
    setState(() {});
    await video.play();
  }

  @override
  void dispose() {
    _video?.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final video = _video;
    final ready = video != null && video.value.isInitialized;
    return AspectRatio(
      aspectRatio: 16 / 9,
      child: ready
          ? VideoPlayer(video)
          : InkWell(
              onTap: _play,
              child: Image.network(
                'https://vumbnail.com/466491.jpg',
                semanticLabel: 'Play Drifters of the deep',
              ),
            ),
    );
  }
}
