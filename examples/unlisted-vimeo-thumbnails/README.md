# How to show unlisted Vimeo thumbnails with Vumbnail

Get the thumbnail for an unlisted Vimeo video by adding the hash from its share link to the image address.

**[Read the full guide on vumbnail.com](https://vumbnail.com/examples/unlisted-vimeo-thumbnails/)** or [build an embed for your own video](https://vumbnail.com/embed-builder/).

<img src="https://vumbnail.com/692839122:3144c3edfc.jpg" alt="Small boats moored off a pebble beach" width="480">

## Copy this

From [html/unlisted.html](html/unlisted.html):

```html
<!-- Share link: https://vimeo.com/VIDEO_ID/HASH -->

<!--
  Shows an unlisted video's poster and its player.

  Docs: https://vumbnail.com/examples/unlisted-vimeo-thumbnails/
  Build a new one: https://vumbnail.com/embed-builder/
-->
<img
  src="https://vumbnail.com/VIDEO_ID:HASH.jpg"
  alt="Describe the video"
  width="640"
  height="360"
  loading="lazy"
>

<iframe
  src="https://player.vimeo.com/video/VIDEO_ID?h=HASH"
  title="Describe the video"
  width="640"
  height="360"
  allow="fullscreen; picture-in-picture"
></iframe>
```

## Files here

| Platform | Files |
| --- | --- |
| [HTML](../html/README.md) | [html/unlisted.html](html/unlisted.html) |
| [React](../react/README.md) | [react/UnlistedVideo.tsx](react/UnlistedVideo.tsx) |
| [Next.js](../nextjs/README.md) | [nextjs/UnlistedVideo.tsx](nextjs/UnlistedVideo.tsx) |
| [Vue](../vue/README.md) | [vue/UnlistedVideo.vue](vue/UnlistedVideo.vue) |
| [Astro](../astro/README.md) | [astro/UnlistedVideo.astro](astro/UnlistedVideo.astro) |
| [Swift](../ios/README.md) | [swift/UnlistedVideo.swift](swift/UnlistedVideo.swift) |
| [Kotlin](../android/README.md) | [kotlin/UnlistedVideo.kt](kotlin/UnlistedVideo.kt) |
| [Flutter](../flutter/README.md) | [flutter/unlisted_video.dart](flutter/unlisted_video.dart) |
| [React Native](../react-native/README.md) | [react-native/UnlistedVideo.tsx](react-native/UnlistedVideo.tsx) |
| [WordPress](../wordpress/README.md) | [wordpress/custom-html-block.html](wordpress/custom-html-block.html) |
| [Shopify](../shopify/README.md) | [shopify/custom-liquid-block.liquid](shopify/custom-liquid-block.liquid) |

## What the guide covers

- [Copy both parts of the share link](https://vumbnail.com/examples/unlisted-vimeo-thumbnails/#hash)
- [Join them with a colon](https://vumbnail.com/examples/unlisted-vimeo-thumbnails/#address)
- [Give the player the hash too](https://vumbnail.com/examples/unlisted-vimeo-thumbnails/#player)
- [Know that the hash is visible](https://vumbnail.com/examples/unlisted-vimeo-thumbnails/#public)

## What goes wrong

- **You see the black picture.** The hash is missing or in the wrong place. `VIDEO_ID.jpg?h=HASH` does not work. Use the colon.

## Where next

- Next example: [Image transforms](../image-transforms/README.md)
- [All examples](../README.md)
- [About this repository](../../README.md)
- [Vumbnail docs](https://vumbnail.com/docs/)
- [Ask a question](https://github.com/ThatGuySam/vumbnail/discussions)
