# Swift and SwiftUI video thumbnails

A SwiftUI view that loads the picture with `AsyncImage`. It needs iOS 15 or later and no package.

**[Read the full guide on vumbnail.com](https://vumbnail.com/docs/ios/)** or [build an embed for your own video](https://vumbnail.com/embed-builder/).

<img src="https://vumbnail.com/466491.jpg" alt="A pink jellyfish in deep blue water" width="480">

Picture: [Drifters of the deep](https://vimeo.com/466491), Eugenia Loli, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).

## Copy this

From [VideoThumb.swift](VideoThumb.swift):

```swift
import SwiftUI

/// Shows a video's thumbnail in a 16:9 box.
///
/// - [Docs](https://vumbnail.com/docs/ios/)
/// - [Build a new one](https://vumbnail.com/embed-builder/)
struct VideoThumb: View {
    /// The Vimeo or YouTube video id.
    let id: String
    /// The video's title, for screen readers.
    let title: String

    var body: some View {
        AsyncImage(url: URL(string: "https://vumbnail.com/\(id).jpg")) { image in
            image.resizable().scaledToFill()
        } placeholder: {
            Color.gray.opacity(0.2)
        }
        .frame(width: 320, height: 180)
        .clipped()
        .accessibilityLabel(title)
    }
}
```

## Files here

- [VideoThumb.swift](VideoThumb.swift)
- [VideoList.swift](VideoList.swift)

## What the guide covers

- [Take an id and a title](https://vumbnail.com/docs/ios/#view)
- [Fill, frame, then clip](https://vumbnail.com/docs/ios/#size)
- [Show something while it loads](https://vumbnail.com/docs/ios/#placeholder)
- [Label it for VoiceOver](https://vumbnail.com/docs/ios/#label)
- [Use it in a list](https://vumbnail.com/docs/ios/#use)

## What goes wrong

- **The failure view never shows for a missing video.** Vumbnail sends a black picture, and that is a valid image. See [errors and missing videos](https://vumbnail.com/docs/missing-videos/).
- **Apps do not say which site they belong to.** A paid plan matches a site name, so it cannot match an app that way. [Ask on the help board](https://github.com/ThatGuySam/vumbnail/discussions) first if you need pictures without a watermark in an app.

## More Swift examples

- [Quickstart](../quickstart/README.md): [swift/Poster.swift](../quickstart/swift/Poster.swift)
- [Image addresses and sizes](../addresses/README.md): [swift/Addresses.swift](../addresses/swift/Addresses.swift)
- [Unlisted and private videos](../private-videos/README.md): [swift/UnlistedVideo.swift](../private-videos/swift/UnlistedVideo.swift)
- [A page of videos](../page-of-videos/README.md): [swift/VideoGrid.swift](../page-of-videos/swift/VideoGrid.swift)
- [Click to play](../click-to-play/README.md): [swift/ClickToPlay.swift](../click-to-play/swift/ClickToPlay.swift)
- [Poster on your own video](../video-poster/README.md): [swift/Film.swift](../video-poster/swift/Film.swift)
- [YouTube thumbnails](../youtube-thumbnails/README.md): [swift/YouTubeThumb.swift](../youtube-thumbnails/swift/YouTubeThumb.swift)
- [Vimeo thumbnails](../vimeo-thumbnails/README.md): [swift/Poster.swift](../vimeo-thumbnails/swift/Poster.swift)
- [Unlisted Vimeo thumbnails](../unlisted-vimeo-thumbnails/README.md): [swift/UnlistedVideo.swift](../unlisted-vimeo-thumbnails/swift/UnlistedVideo.swift)
- [Performance and caching](../performance/README.md): [swift/VideoFeed.swift](../performance/swift/VideoFeed.swift)
- [Errors and missing videos](../missing-videos/README.md): [swift/VideoExists.swift](../missing-videos/swift/VideoExists.swift)

## Official docs

- [Apple: AsyncImage](https://developer.apple.com/documentation/swiftui/asyncimage)

## Where next

- Next example: [Kotlin](../android/README.md)
- [All examples](../README.md)
- [About this repository](../../README.md)
- [Vumbnail docs](https://vumbnail.com/docs/)
- [Ask a question](https://github.com/ThatGuySam/vumbnail/discussions)
