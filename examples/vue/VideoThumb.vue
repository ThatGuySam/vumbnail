<script setup lang="ts">
defineProps<{ id: string; title: string }>();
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
