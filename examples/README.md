# Video thumbnail examples

Copy and paste code that shows a Vimeo or YouTube thumbnail with [Vumbnail](https://vumbnail.com/). All you need is the video's id. There is no account and no key.

```html
<img src="https://vumbnail.com/466491.jpg" alt="Drifters of the deep" width="640" height="360">
```

Every folder has a README with the code, its files and a link to the full guide on vumbnail.com. New here? Start with [your first picture](quickstart/README.md). To skip the code, [build an embed](https://vumbnail.com/embed-builder/).

## Find your platform

| For | Examples |
| --- | --- |
| Web | [HTML](html/README.md), [React](react/README.md), [Next.js](nextjs/README.md), [Vue](vue/README.md), [Astro](astro/README.md) |
| Apps | [Swift and SwiftUI](ios/README.md), [Kotlin and Jetpack Compose](android/README.md), [Flutter](flutter/README.md), [React Native](react-native/README.md) |
| Site builders | [WordPress](wordpress/README.md), [Shopify](shopify/README.md) |
| Other | [Webflow](webflow/README.md), [Squarespace](squarespace/README.md), [Email](email/README.md), [Link previews and servers](link-previews-and-servers/README.md) |

## Start

- [Quickstart](quickstart/README.md): Put a Vimeo or YouTube id in an address and get the video's still picture. No account, no key and no script.

## Addresses

- [Image addresses and sizes](addresses/README.md): Every address Vumbnail answers, the size it sends, and the ones that look right but do nothing.
- [Unlisted and private videos](private-videos/README.md): Unlisted Vimeo videos work when you add the hash from their share link. Private and password-protected videos do not.

## Uses

- [A page of videos](page-of-videos/README.md): A grid of pictures that link to their videos. No player loads, so a long page asks for one small file per video.
- [Click to play](click-to-play/README.md): Show a picture first. Load the video player only when someone presses it.
- [Poster on your own video](video-poster/README.md): Use the picture as the first frame of a video you host yourself, when the same film is also on Vimeo or YouTube.

## Walkthroughs

- [YouTube thumbnails](youtube-thumbnails/README.md): Get a YouTube thumbnail from the video id with one image address. Copy the code for your platform.
- [Vimeo thumbnails](vimeo-thumbnails/README.md): Get a Vimeo thumbnail from the video id, with no API key and no extra request. Copy the code for your platform.
- [Unlisted Vimeo thumbnails](unlisted-vimeo-thumbnails/README.md): Get the thumbnail for an unlisted Vimeo video by adding the hash from its share link to the image address.
- [Image transforms](image-transforms/README.md): Use a Vumbnail address as the source image for Next.js, Astro or Cloudflare, and let them resize it.
- [Lighter YouTube embed](srcdoc-iframe-for-lighthouse/README.md): Fix the Reduce unused JavaScript warning for YouTube videos in Lighthouse by loading the player only after a click.

## Good to know

- [Performance and caching](performance/README.md): What to set on your page, how long pictures are kept, and what happens when one changes.
- [Errors and missing videos](missing-videos/README.md): When Vumbnail cannot find a video, it sends a black picture with status 200. Your page sees no error.

## How the folders work

- Each folder is one page of the [Vumbnail docs](https://vumbnail.com/docs/).
- Inside it is one folder for each language, such as `react` or `swift`. A folder for one platform holds its files directly.
- A comment in each file links to its guide and to the embed builder.
- The numbered files, such as `01-html.js`, are older templates that nothing here uses now.

## Found a mistake?

[Open an issue](https://github.com/ThatGuySam/vumbnail/issues). Please do not edit these files here. A script writes them from the docs, so the next update would undo your change.

## Licence

You can use the code in this folder under the [MIT licence](LICENSE). It does not cover the Vumbnail name and logo, or the videos and pictures shown, which belong to their owners.

[Back to the repository README](../README.md)
