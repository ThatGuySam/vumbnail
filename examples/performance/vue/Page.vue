<!--
  Lists videos. The first picture loads at once and the rest wait.

  Docs: https://vumbnail.com/docs/performance/?lang=vue
  Build a new one: https://vumbnail.com/embed-builder/
-->
<template>
  <!-- Top of the page -->
  <img
    src="https://vumbnail.com/466491.jpg"
    alt="Drifters of the deep"
    width="640"
    height="360"
    fetchpriority="high"
  />

  <!-- Further down the page -->
  <img
    src="https://vumbnail.com/238843230.jpg"
    alt="The Daily Dweebs"
    width="640"
    height="360"
    loading="lazy"
  />
</template>
