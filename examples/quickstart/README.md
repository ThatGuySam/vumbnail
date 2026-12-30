# Your first picture

Put a Vimeo or YouTube id in an address and get the video's still picture. No account, no key and no script.

**[Read the full guide on vumbnail.com](https://vumbnail.com/docs/quickstart/)** or [build an embed for your own video](https://vumbnail.com/embed-builder/).

<img src="https://vumbnail.com/466491.jpg" alt="A pink jellyfish in deep blue water" width="480">

Picture: [Drifters of the deep](https://vimeo.com/466491), Eugenia Loli, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).

## Copy this

From [html/index.html](html/index.html):

```html
<!--
  Shows a video's still picture.

  Docs: https://vumbnail.com/docs/quickstart/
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
| [HTML](../html/README.md) | [html/index.html](html/index.html) |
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

- [Find the video id](https://vumbnail.com/docs/quickstart/#id)
- [Put it in an address](https://vumbnail.com/docs/quickstart/#address)
- [Set the size](https://vumbnail.com/docs/quickstart/#size)
- [Say which video it is](https://vumbnail.com/docs/quickstart/#alt)

## What goes wrong

- **You see a black picture with a faint folder.** Vumbnail could not find the video. It may be unlisted, private or removed. See [errors and missing videos](https://vumbnail.com/docs/missing-videos/).
- **You see black bars.** That is a YouTube picture. Its file is 4 by 3. Crop it to 16 by 9.
- **You get a 404.** Check that the address ends in `.jpg`. Addresses that end in `.png`, `.webp` or `.mp4` do not work.

## Where next

- Next example: [Image addresses and sizes](../addresses/README.md)
- [All examples](../README.md)
- [About this repository](../../README.md)
- [Vumbnail docs](https://vumbnail.com/docs/)
- [Ask a question](https://github.com/ThatGuySam/vumbnail/discussions)
