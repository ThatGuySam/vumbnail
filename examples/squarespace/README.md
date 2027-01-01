# Squarespace video thumbnails

Paste a linked picture into a Code block. It uses no script and no player.

**[Read the full guide on vumbnail.com](https://vumbnail.com/docs/squarespace/)** or [build an embed for your own video](https://vumbnail.com/embed-builder/).

<img src="https://vumbnail.com/466491.jpg" alt="A pink jellyfish in deep blue water" width="480">

Picture: [Drifters of the deep](https://vimeo.com/466491), Eugenia Loli, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).

## Copy this

From [code-block.html](code-block.html):

```html
<!-- Code block, mode set to HTML -->
<!--
  Shows a video's thumbnail. It opens the video.

  Docs: https://vumbnail.com/docs/squarespace/
  Build a new one: https://vumbnail.com/embed-builder/
-->
<a href="https://vimeo.com/466491">
  <img
    src="https://vumbnail.com/466491.jpg"
    alt="Watch Drifters of the deep"
    width="640"
    height="360"
    loading="lazy"
  >
</a>
```

## Files here

- [code-block.html](code-block.html)

## What the guide covers

- [Add a Code block](https://vumbnail.com/docs/squarespace/#squarespace)

## What goes wrong

- **The page shows the code and not the picture.** Turn off **Display Source** and set the mode to **HTML**. The other modes always show code as text.
- **Nothing shows while you are logged in.** Squarespace can hide code blocks from you while you edit. Click **Preview in Safe Mode**, or open the page in a private window.
- **A YouTube picture has black bars.** Add `style="width: 100%; height: auto; aspect-ratio: 16 / 9; object-fit: cover"` to the image tag.

## Official docs

- [Squarespace: Code blocks](https://support.squarespace.com/hc/en-us/articles/206543167-Code-blocks)

## Where next

- Next example: [Email](../email/README.md)
- [All examples](../README.md)
- [About this repository](../../README.md)
- [Vumbnail docs](https://vumbnail.com/docs/)
- [Ask a question](https://github.com/ThatGuySam/vumbnail/discussions)
