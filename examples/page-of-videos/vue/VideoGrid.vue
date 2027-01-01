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
