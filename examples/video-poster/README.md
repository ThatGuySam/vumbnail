# Poster on your own video

Use the picture as the first frame of a video you host yourself, when the same film is also on Vimeo or YouTube.

**[Read the full guide on vumbnail.com](https://vumbnail.com/docs/video-poster/)** or [build an embed for your own video](https://vumbnail.com/embed-builder/).

<img src="https://vumbnail.com/466491.jpg" alt="A pink jellyfish in deep blue water" width="480">

Picture: [Drifters of the deep](https://vimeo.com/466491), Eugenia Loli, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).

## Copy this

From [html/film.html](html/film.html):

```html
<!--
  Plays your own video file, with a poster from Vumbnail.

  Docs: https://vumbnail.com/docs/video-poster/
  Build a new one: https://vumbnail.com/embed-builder/
-->
<video
  controls
  preload="none"
  width="640"
  height="360"
  poster="https://vumbnail.com/466491.jpg"
  src="/films/caminandes-3.mp4"
></video>
```

## Files here

| Platform | Files |
| --- | --- |
| [HTML](../html/README.md) | [html/film.html](html/film.html) |
| [React](../react/README.md) | [react/Film.tsx](react/Film.tsx) |
| [Next.js](../nextjs/README.md) | [nextjs/Film.tsx](nextjs/Film.tsx) |
| [Vue](../vue/README.md) | [vue/Film.vue](vue/Film.vue) |
| [Astro](../astro/README.md) | [astro/Film.astro](astro/Film.astro) |
| [Swift](../ios/README.md) | [swift/Film.swift](swift/Film.swift) |
| [Kotlin](../android/README.md) | [kotlin/Film.kt](kotlin/Film.kt) |
| [Flutter](../flutter/README.md) | [flutter/film.dart](flutter/film.dart) |
| [React Native](../react-native/README.md) | [react-native/Film.tsx](react-native/Film.tsx) |
| [WordPress](../wordpress/README.md) | [wordpress/theme-template.php](wordpress/theme-template.php) |
| [Shopify](../shopify/README.md) | [shopify/film.liquid](shopify/film.liquid) |

## What the guide covers

- [Set the poster](https://vumbnail.com/docs/video-poster/#poster)
- [Leave the video alone until then](https://vumbnail.com/docs/video-poster/#preload)
- [Bring your own video file](https://vumbnail.com/docs/video-poster/#file)

## What goes wrong

- **All the posters load at once.** On the web, a poster cannot load lazily. For a page of many videos, use [click to play](https://vumbnail.com/docs/click-to-play/).
- **The poster has no label.** On the web, the `poster` attribute has no alt text. Put the video's title in a heading beside it.

## Where next

- Next example: [YouTube thumbnails](../youtube-thumbnails/README.md)
- [All examples](../README.md)
- [About this repository](../../README.md)
- [Vumbnail docs](https://vumbnail.com/docs/)
- [Ask a question](https://github.com/ThatGuySam/vumbnail/discussions)
