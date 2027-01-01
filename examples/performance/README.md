# Performance and caching

What to set on your page, how long pictures are kept, and what happens when one changes.

**[Read the full guide on vumbnail.com](https://vumbnail.com/docs/performance/)** or [build an embed for your own video](https://vumbnail.com/embed-builder/).

<img src="https://vumbnail.com/466491.jpg" alt="A pink jellyfish in deep blue water" width="480">

Picture: [Drifters of the deep](https://vimeo.com/466491), Eugenia Loli, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).

## Copy this

From [html/page.html](html/page.html):

```html
<!--
  The first picture loads at once and the rest wait.

  Docs: https://vumbnail.com/docs/performance/
  Build a new one: https://vumbnail.com/embed-builder/
-->

<!-- Top of the page -->
<img
  src="https://vumbnail.com/466491.jpg"
  alt="Drifters of the deep"
  width="640"
  height="360"
  fetchpriority="high"
>

<!-- Further down the page -->
<img
  src="https://vumbnail.com/238843230.jpg"
  alt="The Daily Dweebs"
  width="640"
  height="360"
  loading="lazy"
>
```

## Files here

| Platform | Files |
| --- | --- |
| [HTML](../html/README.md) | [html/page.html](html/page.html) |
| [React](../react/README.md) | [react/Page.tsx](react/Page.tsx) |
| [Next.js](../nextjs/README.md) | [nextjs/page.tsx](nextjs/page.tsx) |
| [Vue](../vue/README.md) | [vue/Page.vue](vue/Page.vue) |
| [Astro](../astro/README.md) | [astro/index.astro](astro/index.astro) |
| [Swift](../ios/README.md) | [swift/VideoFeed.swift](swift/VideoFeed.swift) |
| [Kotlin](../android/README.md) | [kotlin/VideoFeed.kt](kotlin/VideoFeed.kt) |
| [Flutter](../flutter/README.md) | [flutter/video_feed.dart](flutter/video_feed.dart) |
| [React Native](../react-native/README.md) | [react-native/VideoFeed.tsx](react-native/VideoFeed.tsx) |
| [WordPress](../wordpress/README.md) | [wordpress/theme-template.php](wordpress/theme-template.php) |
| [Shopify](../shopify/README.md) | [shopify/theme-section.liquid](shopify/theme-section.liquid) |

## What the guide covers

- [Load the top picture right away](https://vumbnail.com/docs/performance/#first)
- [Let the rest wait](https://vumbnail.com/docs/performance/#lazy)
- [Hold the space](https://vumbnail.com/docs/performance/#size)
- [How long browsers keep a picture](https://vumbnail.com/docs/performance/#cache)
- [When a video's picture changes](https://vumbnail.com/docs/performance/#changes)

## What goes wrong

- **The player is what makes the page slow.** A picture does not help if the player loads with it. Use [click to play](https://vumbnail.com/docs/click-to-play/).

## Where next

- Next example: [Errors and missing videos](../missing-videos/README.md)
- [All examples](../README.md)
- [About this repository](../../README.md)
- [Vumbnail docs](https://vumbnail.com/docs/)
- [Ask a question](https://github.com/ThatGuySam/vumbnail/discussions)
