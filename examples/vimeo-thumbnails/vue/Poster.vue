<!--
  Shows a video's still picture.

  Docs: https://vumbnail.com/examples/vimeo-thumbnails/?lang=vue
  Build a new one: https://vumbnail.com/embed-builder/
-->
<template>
  <picture>
    <source
      srcset="https://vumbnail.com/466491_small.jpg 100w,
              https://vumbnail.com/466491_medium.jpg 200w,
              https://vumbnail.com/466491.jpg 640w"
      sizes="(max-width: 640px) 100vw, 640px"
    />
    <img
      src="https://vumbnail.com/466491.jpg"
      alt="Drifters of the deep"
      width="640"
      height="360"
      style="width:100%;max-width:640px;height:auto;aspect-ratio:16/9;object-fit:cover"
    />
  </picture>
</template>
