# Kotlin and Jetpack Compose video thumbnails

A Compose function that loads the picture with Coil 3.

**[Read the full guide on vumbnail.com](https://vumbnail.com/docs/android/)** or [build an embed for your own video](https://vumbnail.com/embed-builder/).

<img src="https://vumbnail.com/466491.jpg" alt="A pink jellyfish in deep blue water" width="480">

Picture: [Drifters of the deep](https://vimeo.com/466491), Eugenia Loli, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).

## Copy this

From [VideoThumb.kt](VideoThumb.kt):

```kotlin
import androidx.compose.foundation.layout.aspectRatio
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.layout.ContentScale
import coil3.compose.AsyncImage

/**
 * Shows a video's thumbnail in a 16:9 box.
 *
 * - [Docs](https://vumbnail.com/docs/android/)
 * - [Build a new one](https://vumbnail.com/embed-builder/)
 */
@Composable
fun VideoThumb(id: String, title: String) {
    AsyncImage(
        model = "https://vumbnail.com/$id.jpg",
        contentDescription = title,
        contentScale = ContentScale.Crop,
        modifier = Modifier.fillMaxWidth().aspectRatio(16f / 9f),
    )
}
```

## Files here

- [VideoThumb.kt](VideoThumb.kt)
- [build.gradle.kts](build.gradle.kts)
- [AndroidManifest.xml](AndroidManifest.xml)

## What the guide covers

- [Add Coil, with its network part](https://vumbnail.com/docs/android/#coil)
- [Allow internet access](https://vumbnail.com/docs/android/#internet)
- [Take an id and a title](https://vumbnail.com/docs/android/#view)
- [Crop to 16 by 9](https://vumbnail.com/docs/android/#crop)

## What goes wrong

- **Coil's error picture never shows for a missing video.** Vumbnail sends a black picture, and that is a valid image. See [errors and missing videos](https://vumbnail.com/docs/missing-videos/).
- **Apps do not say which site they belong to.** A paid plan matches a site name, so it cannot match an app that way. [Ask on the help board](https://github.com/ThatGuySam/vumbnail/discussions) first if you need pictures without a watermark in an app.

## More Kotlin examples

- [Quickstart](../quickstart/README.md): [kotlin/Poster.kt](../quickstart/kotlin/Poster.kt)
- [Image addresses and sizes](../addresses/README.md): [kotlin/Addresses.kt](../addresses/kotlin/Addresses.kt)
- [Unlisted and private videos](../private-videos/README.md): [kotlin/UnlistedVideo.kt](../private-videos/kotlin/UnlistedVideo.kt)
- [A page of videos](../page-of-videos/README.md): [kotlin/VideoGrid.kt](../page-of-videos/kotlin/VideoGrid.kt)
- [Click to play](../click-to-play/README.md): [kotlin/ClickToPlay.kt](../click-to-play/kotlin/ClickToPlay.kt)
- [Poster on your own video](../video-poster/README.md): [kotlin/Film.kt](../video-poster/kotlin/Film.kt)
- [YouTube thumbnails](../youtube-thumbnails/README.md): [kotlin/YouTubeThumb.kt](../youtube-thumbnails/kotlin/YouTubeThumb.kt)
- [Vimeo thumbnails](../vimeo-thumbnails/README.md): [kotlin/Poster.kt](../vimeo-thumbnails/kotlin/Poster.kt)
- [Unlisted Vimeo thumbnails](../unlisted-vimeo-thumbnails/README.md): [kotlin/UnlistedVideo.kt](../unlisted-vimeo-thumbnails/kotlin/UnlistedVideo.kt)
- [Performance and caching](../performance/README.md): [kotlin/VideoFeed.kt](../performance/kotlin/VideoFeed.kt)
- [Errors and missing videos](../missing-videos/README.md): [kotlin/VideoExists.kt](../missing-videos/kotlin/VideoExists.kt)

## Official docs

- [Android: loading images](https://developer.android.com/develop/ui/compose/graphics/images/loading)
- [Coil: Compose](https://coil-kt.github.io/coil/compose/)
- [Coil: network images](https://coil-kt.github.io/coil/network/)

## Where next

- Next example: [Flutter](../flutter/README.md)
- [All examples](../README.md)
- [About this repository](../../README.md)
- [Vumbnail docs](https://vumbnail.com/docs/)
- [Ask a question](https://github.com/ThatGuySam/vumbnail/discussions)
