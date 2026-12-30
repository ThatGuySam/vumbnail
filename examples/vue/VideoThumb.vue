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
