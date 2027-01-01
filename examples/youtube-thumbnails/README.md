# How to show YouTube thumbnails with Vumbnail

Get a YouTube thumbnail from the video id with one image address. Copy the code for your platform.

**[Read the full guide on vumbnail.com](https://vumbnail.com/examples/youtube-thumbnails/)** or [build an embed for your own video](https://vumbnail.com/embed-builder/).

<img src="https://vumbnail.com/Y-rmzh0PI3c_maxresdefault.jpg" alt="A rainbow cloud over a dark hill, with the title Cosmos Laundromat" width="480">

Picture: [Cosmos Laundromat: First Cycle](https://www.youtube.com/watch?v=Y-rmzh0PI3c), Blender Foundation, gooseberry.blender.org, [CC BY](https://creativecommons.org/licenses/by/4.0/).

## Copy this

From [html/youtube.html](html/youtube.html):

```html
<!-- https://www.youtube.com/watch?v=Y-rmzh0PI3c -->
<!--
  Shows a YouTube video's thumbnail.

  Docs: https://vumbnail.com/examples/youtube-thumbnails/
  Build a new one: https://vumbnail.com/embed-builder/
-->
<img
  src="https://vumbnail.com/Y-rmzh0PI3c.jpg"
  srcset="https://vumbnail.com/Y-rmzh0PI3c_mqdefault.jpg 320w,
          https://vumbnail.com/Y-rmzh0PI3c.jpg 480w"
  sizes="(max-width: 480px) 100vw, 480px"
  alt="Cosmos Laundromat"
  width="480"
  height="270"
  style="width:100%;max-width:480px;height:auto;aspect-ratio:16/9;object-fit:cover"
>
```

## Files here

| Platform | Files |
| --- | --- |
| [HTML](../html/README.md) | [html/youtube.html](html/youtube.html) |
| [React](../react/README.md) | [react/YouTubeThumb.tsx](react/YouTubeThumb.tsx) |
| [Next.js](../nextjs/README.md) | [nextjs/YouTubeThumb.tsx](nextjs/YouTubeThumb.tsx) |
| [Vue](../vue/README.md) | [vue/YouTubeThumb.vue](vue/YouTubeThumb.vue) |
| [Astro](../astro/README.md) | [astro/YouTubeThumb.astro](astro/YouTubeThumb.astro) |
| [Swift](../ios/README.md) | [swift/YouTubeThumb.swift](swift/YouTubeThumb.swift) |
| [Kotlin](../android/README.md) | [kotlin/YouTubeThumb.kt](kotlin/YouTubeThumb.kt) |
| [Flutter](../flutter/README.md) | [flutter/youtube_thumb.dart](flutter/youtube_thumb.dart) |
| [React Native](../react-native/README.md) | [react-native/YouTubeThumb.tsx](react-native/YouTubeThumb.tsx) |
| [WordPress](../wordpress/README.md) | [wordpress/custom-html-block.html](wordpress/custom-html-block.html) |
| [Shopify](../shopify/README.md) | [shopify/custom-liquid-block.liquid](shopify/custom-liquid-block.liquid) |

## What the guide covers

- [Find the video id](https://vumbnail.com/examples/youtube-thumbnails/#id)
- [Put it in an address](https://vumbnail.com/examples/youtube-thumbnails/#address)
- [Crop off the black bars](https://vumbnail.com/examples/youtube-thumbnails/#crop)
- [Say which video it is](https://vumbnail.com/examples/youtube-thumbnails/#alt)
- [Offer a smaller file](https://vumbnail.com/examples/youtube-thumbnails/#sizes)
- [Or ask YouTube directly](https://vumbnail.com/examples/youtube-thumbnails/#direct)

## What goes wrong

- **`_large`, `_medium` and `_small` all look the same.** Those endings are for Vimeo. On YouTube they send the normal 480 by 360 picture.
- **The picture is black.** The video is private or removed, or YouTube never made that size. See [errors and missing videos](https://vumbnail.com/docs/missing-videos/).

## Where next

- Next example: [Vimeo thumbnails](../vimeo-thumbnails/README.md)
- [All examples](../README.md)
- [About this repository](../../README.md)
- [Vumbnail docs](https://vumbnail.com/docs/)
- [Ask a question](https://github.com/ThatGuySam/vumbnail/discussions)
