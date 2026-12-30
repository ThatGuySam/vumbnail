# How to show Vimeo thumbnails with Vumbnail

Get a Vimeo thumbnail from the video id, with no API key and no extra request. Copy the code for your platform.

**[Read the full guide on vumbnail.com](https://vumbnail.com/examples/vimeo-thumbnails/)** or [build an embed for your own video](https://vumbnail.com/embed-builder/).

<img src="https://vumbnail.com/466491.jpg" alt="A pink jellyfish in deep blue water" width="480">

Picture: [Drifters of the deep](https://vimeo.com/466491), Eugenia Loli, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).

## Copy this

From [html/vimeo.html](html/vimeo.html):

```html
<!--
  Shows a video's still picture.

  Docs: https://vumbnail.com/examples/vimeo-thumbnails/
  Build a new one: https://vumbnail.com/embed-builder/
-->
<picture>
  <source
    srcset="https://vumbnail.com/466491_small.jpg 100w,
            https://vumbnail.com/466491_medium.jpg 200w,
            https://vumbnail.com/466491.jpg 640w"
    sizes="(max-width: 640px) 100vw, 640px"
  >
  <img
    src="https://vumbnail.com/466491.jpg"
    alt="Drifters of the deep"
    width="640"
    height="360"
    style="width:100%;max-width:640px;height:auto;aspect-ratio:16/9;object-fit:cover"
  >
</picture>
```

## Files here

| Platform | Files |
| --- | --- |
| [HTML](../html/README.md) | [html/vimeo.html](html/vimeo.html) |
| [React](../react/README.md) | [react/Poster.tsx](react/Poster.tsx) |
| [Next.js](../nextjs/README.md) | [nextjs/Poster.tsx](nextjs/Poster.tsx) |
| [Vue](../vue/README.md) | [vue/Poster.vue](vue/Poster.vue) |
| [Astro](../astro/README.md) | [astro/Poster.astro](astro/Poster.astro) |
| [Swift](../ios/README.md) | [swift/Poster.swift](swift/Poster.swift) |
| [Kotlin](../android/README.md) | [kotlin/Poster.kt](kotlin/Poster.kt) |
| [Flutter](../flutter/README.md) | [flutter/poster.dart](flutter/poster.dart) |
| [React Native](../react-native/README.md) | [react-native/Poster.tsx](react-native/Poster.tsx) |
| [WordPress](../wordpress/README.md) | [wordpress/custom-html-block.html](wordpress/custom-html-block.html) |
| [Shopify](../shopify/README.md) | [shopify/custom-liquid-block.liquid](shopify/custom-liquid-block.liquid) |

## What the guide covers

- [Find the video id](https://vumbnail.com/examples/vimeo-thumbnails/#id)
- [Put it in an address](https://vumbnail.com/examples/vimeo-thumbnails/#address)
- [Set the size](https://vumbnail.com/examples/vimeo-thumbnails/#size)
- [Say which video it is](https://vumbnail.com/examples/vimeo-thumbnails/#alt)

## What goes wrong

- **You see a black picture with a faint folder.** The video is unlisted, private or removed. An [unlisted video](https://vumbnail.com/examples/unlisted-vimeo-thumbnails/) works once you add its hash.
- **The picture is soft on a large screen.** The file has 640 pixels across and no more. Show it at 640 wide or less.

## Where next

- Next example: [Unlisted Vimeo thumbnails](../unlisted-vimeo-thumbnails/README.md)
- [All examples](../README.md)
- [About this repository](../../README.md)
- [Vumbnail docs](https://vumbnail.com/docs/)
- [Ask a question](https://github.com/ThatGuySam/vumbnail/discussions)
