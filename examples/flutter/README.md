# Flutter video thumbnails

One widget for iOS, Android and the web. It needs no package.

**[Read the full guide on vumbnail.com](https://vumbnail.com/docs/flutter/)** or [build an embed for your own video](https://vumbnail.com/embed-builder/).

<img src="https://vumbnail.com/466491.jpg" alt="A pink jellyfish in deep blue water" width="480">

Picture: [Drifters of the deep](https://vimeo.com/466491), Eugenia Loli, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).

## Copy this

From [video_thumb.dart](video_thumb.dart):

```dart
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
```

## Files here

- [video_thumb.dart](video_thumb.dart)

## What the guide covers

- [Load the picture](https://vumbnail.com/docs/flutter/#load)
- [Give it a shape](https://vumbnail.com/docs/flutter/#size)
- [Label it](https://vumbnail.com/docs/flutter/#label)
- [Keep the web build working](https://vumbnail.com/docs/flutter/#web)

## What goes wrong

- **The error handler never runs for a missing video.** Vumbnail sends a black picture, and that is a valid image. See [errors and missing videos](https://vumbnail.com/docs/missing-videos/).
- **Pictures load in debug but not in an Android release.** Add the `android.permission.INTERNET` permission to `android/app/src/main/AndroidManifest.xml`. The debug build can have it when the release does not.
- **Apps do not say which site they belong to.** A paid plan matches a site name, so it cannot match an app that way. [Ask on the help board](https://github.com/ThatGuySam/vumbnail/discussions) first if you need pictures without a watermark in an app.

## More Flutter examples

- [Quickstart](../quickstart/README.md): [flutter/poster.dart](../quickstart/flutter/poster.dart)
- [Image addresses and sizes](../addresses/README.md): [flutter/addresses.dart](../addresses/flutter/addresses.dart)
- [Unlisted and private videos](../private-videos/README.md): [flutter/unlisted_video.dart](../private-videos/flutter/unlisted_video.dart)
- [A page of videos](../page-of-videos/README.md): [flutter/video_grid.dart](../page-of-videos/flutter/video_grid.dart)
- [Click to play](../click-to-play/README.md): [flutter/click_to_play.dart](../click-to-play/flutter/click_to_play.dart)
- [Poster on your own video](../video-poster/README.md): [flutter/film.dart](../video-poster/flutter/film.dart)
- [YouTube thumbnails](../youtube-thumbnails/README.md): [flutter/youtube_thumb.dart](../youtube-thumbnails/flutter/youtube_thumb.dart)
- [Vimeo thumbnails](../vimeo-thumbnails/README.md): [flutter/poster.dart](../vimeo-thumbnails/flutter/poster.dart)
- [Unlisted Vimeo thumbnails](../unlisted-vimeo-thumbnails/README.md): [flutter/unlisted_video.dart](../unlisted-vimeo-thumbnails/flutter/unlisted_video.dart)
- [Performance and caching](../performance/README.md): [flutter/video_feed.dart](../performance/flutter/video_feed.dart)
- [Errors and missing videos](../missing-videos/README.md): [flutter/video_exists.dart](../missing-videos/flutter/video_exists.dart)

## Official docs

- [Flutter: Image.network](https://api.flutter.dev/flutter/widgets/Image/Image.network.html)
- [Flutter: images on the web](https://docs.flutter.dev/platform-integration/web/web-images)

## Where next

- Next example: [React Native](../react-native/README.md)
- [All examples](../README.md)
- [About this repository](../../README.md)
- [Vumbnail docs](https://vumbnail.com/docs/)
- [Ask a question](https://github.com/ThatGuySam/vumbnail/discussions)
