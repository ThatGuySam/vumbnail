# Image addresses and sizes

Every address Vumbnail answers, the size it sends, and the ones that look right but do nothing.

**[Read the full guide on vumbnail.com](https://vumbnail.com/docs/addresses/)** or [build an embed for your own video](https://vumbnail.com/embed-builder/).

<img src="https://vumbnail.com/466491.jpg" alt="A pink jellyfish in deep blue water" width="480">

Picture: [Drifters of the deep](https://vimeo.com/466491), Eugenia Loli, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).

## Copy this

From [html/addresses.html](html/addresses.html):

```html
<!--
  Every kind of picture address, one of each.

  Docs: https://vumbnail.com/docs/addresses/
  Build a new one: https://vumbnail.com/embed-builder/
-->

<!-- Vimeo, 640 by 360 -->
<img src="https://vumbnail.com/466491.jpg"
  width="640" height="360" alt="Drifters of the deep">

<!-- Vimeo, cut to 4:3 -->
<img src="https://vumbnail.com/466491_medium.jpg"
  width="200" height="150" alt="Drifters of the deep">
<img src="https://vumbnail.com/466491_small.jpg"
  width="100" height="75" alt="Drifters of the deep">

<!-- YouTube, 480 by 360, bars cropped off -->
<img src="https://vumbnail.com/Y-rmzh0PI3c.jpg"
  width="640" height="360" alt="Cosmos Laundromat"
  style="aspect-ratio: 16 / 9; object-fit: cover">

<!-- YouTube, 320 by 180, no bars -->
<img src="https://vumbnail.com/Y-rmzh0PI3c_mqdefault.jpg"
  width="320" height="180" alt="Cosmos Laundromat">

<!-- YouTube playlist, first video -->
<img src="https://vumbnail.com/playlist?list=PLAYLIST_ID.jpg"
  width="480" height="360" alt="First video in the playlist">

<!-- A whole link works too -->
<img src="https://vumbnail.com/https://vimeo.com/466491"
  width="640" height="360" alt="Drifters of the deep">
```

## Files here

| Platform | Files |
| --- | --- |
| [HTML](../html/README.md) | [html/addresses.html](html/addresses.html) |
| [React](../react/README.md) | [react/Addresses.tsx](react/Addresses.tsx) |
| [Next.js](../nextjs/README.md) | [nextjs/Addresses.tsx](nextjs/Addresses.tsx) |
| [Vue](../vue/README.md) | [vue/Addresses.vue](vue/Addresses.vue) |
| [Astro](../astro/README.md) | [astro/Addresses.astro](astro/Addresses.astro) |
| [Swift](../ios/README.md) | [swift/Addresses.swift](swift/Addresses.swift) |
| [Kotlin](../android/README.md) | [kotlin/Addresses.kt](kotlin/Addresses.kt) |
| [Flutter](../flutter/README.md) | [flutter/addresses.dart](flutter/addresses.dart) |
| [React Native](../react-native/README.md) | [react-native/addresses.ts](react-native/addresses.ts) |
| [WordPress](../wordpress/README.md) | [wordpress/custom-html-block.html](wordpress/custom-html-block.html) |
| [Shopify](../shopify/README.md) | [shopify/custom-liquid-block.liquid](shopify/custom-liquid-block.liquid) |

## What the guide covers

- [Vimeo](https://vumbnail.com/docs/addresses/#vimeo)
- [Small Vimeo pictures](https://vumbnail.com/docs/addresses/#small)
- [YouTube](https://vumbnail.com/docs/addresses/#youtube)
- [Other YouTube sizes](https://vumbnail.com/docs/addresses/#youtube-sizes)
- [YouTube playlists](https://vumbnail.com/docs/addresses/#playlist)
- [A whole link in the address](https://vumbnail.com/docs/addresses/#link)
- [What does not work](https://vumbnail.com/docs/addresses/#not-working)

## What goes wrong

- **The large YouTube picture is black.** YouTube never made one for that video. Vumbnail does not fall back to a smaller size.
- **The picture is soft on a large screen.** A Vimeo picture has 640 pixels across and no more. Show it at 640 wide or less, or 320 on a sharp phone screen.

## Where next

- Next example: [Unlisted and private videos](../private-videos/README.md)
- [All examples](../README.md)
- [About this repository](../../README.md)
- [Vumbnail docs](https://vumbnail.com/docs/)
- [Ask a question](https://github.com/ThatGuySam/vumbnail/discussions)
