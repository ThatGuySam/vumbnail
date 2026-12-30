import 'package:flutter/material.dart';
import 'package:webview_flutter/webview_flutter.dart';

/// Shows a video's poster and loads the player only when someone presses play.
///
/// See also:
///
///  * [Docs](https://vumbnail.com/docs/click-to-play/?lang=flutter)
///  * [Build a new one](https://vumbnail.com/embed-builder/)
class ClickToPlay extends StatefulWidget {
  const ClickToPlay({super.key, required this.id, required this.title});

  final String id;
  final String title;

  @override
  State<ClickToPlay> createState() => _ClickToPlayState();
}

class _ClickToPlayState extends State<ClickToPlay> {
  WebViewController? _player;

  void _play() {
    final address = 'https://player.vimeo.com/video/${widget.id}?autoplay=1';
    setState(() {
      _player = WebViewController()
        ..setJavaScriptMode(JavaScriptMode.unrestricted)
        ..loadRequest(Uri.parse(address));
    });
  }

  @override
  Widget build(BuildContext context) {
    final player = _player;
    return AspectRatio(
      aspectRatio: 16 / 9,
      child: player != null ? WebViewWidget(controller: player) : _poster(),
    );
  }

  Widget _poster() {
    return MergeSemantics(
      child: Semantics(
        button: true,
        label: 'Play ${widget.title}',
        child: InkWell(
          onTap: _play,
          child: Stack(
            fit: StackFit.expand,
            children: [
              Image.network(
                'https://vumbnail.com/${widget.id}.jpg',
                fit: BoxFit.cover,
                excludeFromSemantics: true,
              ),
              const Center(
                child: CircleAvatar(
                  radius: 32,
                  backgroundColor: Colors.black54,
                  child: Icon(Icons.play_arrow, color: Colors.white, size: 40),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
