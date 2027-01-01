<script setup lang="ts">
import { ref } from "vue";

/**
 * Shows a video's poster and loads the player only when someone presses play.
 *
 * @see {@link https://vumbnail.com/docs/click-to-play/?lang=vue Docs}
 * @see {@link https://vumbnail.com/embed-builder/ Build a new one}
 */
defineProps<{
  /** The Vimeo video id. */
  id: string;
  /** The video's title, for screen readers. */
  title: string;
}>();
const playing = ref(false);
</script>

<template>
  <iframe
    v-if="playing"
    :src="`https://player.vimeo.com/video/${id}?autoplay=1`"
    :title="title"
    width="640"
    height="360"
    allow="autoplay; fullscreen; picture-in-picture"
  />
  <button v-else class="play" type="button" :aria-label="`Play ${title}`" @click="playing = true">
    <img :src="`https://vumbnail.com/${id}.jpg`" alt="" width="640" height="360" />
    <svg viewBox="0 0 64 64" width="64" height="64" aria-hidden="true">
      <circle cx="32" cy="32" r="32" fill="#000" fill-opacity="0.7" />
      <path d="M25 20v24l21-12z" fill="#fff" />
    </svg>
  </button>
</template>

<style scoped>
.play {
  display: inline-grid;
  padding: 0;
  border: 0;
  background: none;
  cursor: pointer;
}
.play > * { grid-area: 1 / 1; }
.play img { max-width: 100%; height: auto; }
.play svg { place-self: center; }
</style>
