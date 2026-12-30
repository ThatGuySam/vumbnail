# Vue video thumbnails

A single-file component that takes a video id and a title.

**[Read the full guide on vumbnail.com](https://vumbnail.com/docs/vue/)** or [build an embed for your own video](https://vumbnail.com/embed-builder/).

<img src="https://vumbnail.com/466491.jpg" alt="A pink jellyfish in deep blue water" width="480">

Picture: [Drifters of the deep](https://vimeo.com/466491), Eugenia Loli, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).

## Copy this

From [VideoThumb.vue](VideoThumb.vue):

```vue
<script setup lang="ts">
/**
 * Shows a video's thumbnail in a 16:9 box.
 *
 * @see {@link https://vumbnail.com/docs/vue/ Docs}
 * @see {@link https://vumbnail.com/embed-builder/ Build a new one}
 */
defineProps<{
  /** The Vimeo or YouTube video id. */
  id: string;
  /** The video's title, for screen readers. */
  title: string;
}>();
</script>

<template>
  <img
    :src="`https://vumbnail.com/${id}.jpg`"
    :alt="title"
    width="640"
    height="360"
    loading="lazy"
    class="thumb"
  />
</template>

<style scoped>
.thumb {
  width: 100%;
  height: auto;
  aspect-ratio: 16 / 9;
  object-fit: cover;
}
</style>
```

## Files here

- [VideoThumb.vue](VideoThumb.vue)
- [App.vue](App.vue)

## What the guide covers

- [Take an id and a title](https://vumbnail.com/docs/vue/#props)
- [Build the address](https://vumbnail.com/docs/vue/#address)
- [Crop to 16 by 9](https://vumbnail.com/docs/vue/#crop)
- [Use it](https://vumbnail.com/docs/vue/#use)

## What goes wrong

- **`@error` never runs for a missing video.** Vumbnail sends a black picture with status 200. See [errors and missing videos](https://vumbnail.com/docs/missing-videos/).

## More Vue examples

- [Quickstart](../quickstart/README.md): [vue/Poster.vue](../quickstart/vue/Poster.vue)
- [Image addresses and sizes](../addresses/README.md): [vue/Addresses.vue](../addresses/vue/Addresses.vue)
- [Unlisted and private videos](../private-videos/README.md): [vue/UnlistedVideo.vue](../private-videos/vue/UnlistedVideo.vue)
- [A page of videos](../page-of-videos/README.md): [vue/VideoGrid.vue](../page-of-videos/vue/VideoGrid.vue)
- [Click to play](../click-to-play/README.md): [vue/VideoPlayer.vue](../click-to-play/vue/VideoPlayer.vue)
- [Poster on your own video](../video-poster/README.md): [vue/Film.vue](../video-poster/vue/Film.vue)
- [YouTube thumbnails](../youtube-thumbnails/README.md): [vue/YouTubeThumb.vue](../youtube-thumbnails/vue/YouTubeThumb.vue)
- [Vimeo thumbnails](../vimeo-thumbnails/README.md): [vue/Poster.vue](../vimeo-thumbnails/vue/Poster.vue)
- [Unlisted Vimeo thumbnails](../unlisted-vimeo-thumbnails/README.md): [vue/UnlistedVideo.vue](../unlisted-vimeo-thumbnails/vue/UnlistedVideo.vue)
- [Performance and caching](../performance/README.md): [vue/Page.vue](../performance/vue/Page.vue)
- [Errors and missing videos](../missing-videos/README.md): [vue/check-server.ts](../missing-videos/vue/check-server.ts), [vue/check-browser.js](../missing-videos/vue/check-browser.js)

## Official docs

- [Vue: attribute bindings](https://vuejs.org/guide/essentials/template-syntax.html#attribute-bindings)
- [Vue: props](https://vuejs.org/guide/components/props.html)
- [Vue: scoped styles](https://vuejs.org/api/sfc-css-features.html)

## Where next

- Next example: [Astro](../astro/README.md)
- [All examples](../README.md)
- [About this repository](../../README.md)
- [Vumbnail docs](https://vumbnail.com/docs/)
- [Ask a question](https://github.com/ThatGuySam/vumbnail/discussions)
