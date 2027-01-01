<!--
  Shows a YouTube video's thumbnail.

  Docs: https://vumbnail.com/examples/youtube-thumbnails/?lang=vue
  Build a new one: https://vumbnail.com/embed-builder/
-->
<template>
  <!-- https://www.youtube.com/watch?v=Y-rmzh0PI3c -->
  <img
    src="https://vumbnail.com/Y-rmzh0PI3c.jpg"
    srcset="https://vumbnail.com/Y-rmzh0PI3c_mqdefault.jpg 320w,
            https://vumbnail.com/Y-rmzh0PI3c.jpg 480w"
    sizes="(max-width: 480px) 100vw, 480px"
    alt="Cosmos Laundromat"
    width="480"
    height="270"
    style="width:100%;max-width:480px;height:auto;aspect-ratio:16/9;object-fit:cover"
  />
</template>
