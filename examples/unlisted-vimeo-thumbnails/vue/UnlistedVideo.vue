<script setup lang="ts">
// Share link: https://vimeo.com/VIDEO_ID/HASH
/**
 * An unlisted video's id and the hash from its share link.
 *
 * @see {@link https://vumbnail.com/examples/unlisted-vimeo-thumbnails/?lang=vue Docs}
 * @see {@link https://vumbnail.com/embed-builder/ Build a new one}
 */
const id = "VIDEO_ID";
const hash = "HASH";
</script>

<template>
  <img
    :src="`https://vumbnail.com/${id}:${hash}.jpg`"
    alt="Describe the video"
    width="640"
    height="360"
  />
  <iframe
    :src="`https://player.vimeo.com/video/${id}?h=${hash}`"
    title="Describe the video"
    width="640"
    height="360"
    allow="fullscreen; picture-in-picture"
  />
</template>
