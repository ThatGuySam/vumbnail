# A page of videos

A grid of pictures that link to their videos. No player loads, so a long page asks for one small file per video.

**[Read the full guide on vumbnail.com](https://vumbnail.com/docs/page-of-videos/)** or [build an embed for your own video](https://vumbnail.com/embed-builder/).

<img src="https://vumbnail.com/466491.jpg" alt="A pink jellyfish in deep blue water" width="480">

Picture: [Drifters of the deep](https://vimeo.com/466491), Eugenia Loli, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).

## Copy this

From [vue/VideoGrid.vue](vue/VideoGrid.vue):

```vue
<script setup lang="ts">
/**
 * Shows a grid of videos. Each picture opens its video.
 *
 * @see {@link https://vumbnail.com/docs/page-of-videos/?lang=vue Docs}
 * @see {@link https://vumbnail.com/embed-builder/ Build a new one}
 */
const videos = [
  { id: "466491", title: "Drifters of the deep", href: "https://vimeo.com/466491" },
  { id: "Y-rmzh0PI3c", title: "Cosmos Laundromat", href: "https://www.youtube.com/watch?v=Y-rmzh0PI3c" },
  { id: "238843230", title: "The Daily Dweebs", href: "https://vimeo.com/238843230" },
];
</script>

<template>
  <ul class="videos">
    <li v-for="video in videos" :key="video.id">
      <a :href="video.href">
        <img
          :src="`https://vumbnail.com/${video.id}.jpg`"
          :alt="`Watch ${video.title}`"
          width="640"
          height="360"
          loading="lazy"
        />
      </a>
    </li>
  </ul>
</template>

<style scoped>
.videos {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(240px, 100%), 1fr));
  gap: 16px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.videos img {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 16 / 9;
  object-fit: cover;
}
</style>
```

## Files here

| Platform | Files |
| --- | --- |
| [HTML](../html/README.md) | [html/videos.html](html/videos.html) |
| [React](../react/README.md) | [react/VideoGrid.tsx](react/VideoGrid.tsx) |
| [Next.js](../nextjs/README.md) | [nextjs/VideoGrid.tsx](nextjs/VideoGrid.tsx) |
| [Vue](../vue/README.md) | [vue/VideoGrid.vue](vue/VideoGrid.vue) |
| [Astro](../astro/README.md) | [astro/VideoGrid.astro](astro/VideoGrid.astro) |
| [Swift](../ios/README.md) | [swift/VideoGrid.swift](swift/VideoGrid.swift) |
| [Kotlin](../android/README.md) | [kotlin/VideoGrid.kt](kotlin/VideoGrid.kt) |
| [Flutter](../flutter/README.md) | [flutter/video_grid.dart](flutter/video_grid.dart) |
| [React Native](../react-native/README.md) | [react-native/VideoGrid.tsx](react-native/VideoGrid.tsx) |
| [WordPress](../wordpress/README.md) | [wordpress/video-grid.php](wordpress/video-grid.php)<br>[wordpress/style.css](wordpress/style.css) |
| [Shopify](../shopify/README.md) | [shopify/product-videos.liquid](shopify/product-videos.liquid) |

## What the guide covers

- [Link each picture to its video](https://vumbnail.com/docs/page-of-videos/#link)
- [Let the grid pick its columns](https://vumbnail.com/docs/page-of-videos/#grid)
- [Give every picture the same shape](https://vumbnail.com/docs/page-of-videos/#crop)
- [Load pictures as people scroll](https://vumbnail.com/docs/page-of-videos/#lazy)

## What goes wrong

- **One tile is black.** That video was not found. A browser gets no error for it. See [errors and missing videos](https://vumbnail.com/docs/missing-videos/).
- **A very wide film still has thin bars.** The film itself is wider than 16 by 9. Use a wider box, such as 2.35 by 1, for that one.

## Where next

- Next example: [Click to play](../click-to-play/README.md)
- [All examples](../README.md)
- [About this repository](../../README.md)
- [Vumbnail docs](https://vumbnail.com/docs/)
- [Ask a question](https://github.com/ThatGuySam/vumbnail/discussions)
