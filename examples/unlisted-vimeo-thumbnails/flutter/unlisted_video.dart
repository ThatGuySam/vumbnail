import 'package:flutter/material.dart';
import 'package:url_launcher/url_launcher.dart';

// Share link: https://vimeo.com/VIDEO_ID/HASH
const _id = 'VIDEO_ID';
const _hash = 'HASH';

/// Shows an unlisted video's poster and its player.
///
/// See also:
///
///  * [Docs](https://vumbnail.com/examples/unlisted-vimeo-thumbnails/?lang=flutter)
///  * [Build a new one](https://vumbnail.com/embed-builder/)
class UnlistedVideo extends StatelessWidget {
  const UnlistedVideo({super.key});

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        Image.network(
          'https://vumbnail.com/$_id:$_hash.jpg',
          semanticLabel: 'Describe the video',
        ),
        TextButton(
          onPressed: () => launchUrl(
            Uri.parse('https://player.vimeo.com/video/$_id?h=$_hash'),
          ),
          child: const Text('Watch the video'),
        ),
      ],
    );
  }
}
