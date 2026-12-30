# Webflow video thumbnails

Paste an image tag into a Code Embed element, then fill in the id from your CMS.

**[Read the full guide on vumbnail.com](https://vumbnail.com/docs/webflow/)** or [build an embed for your own video](https://vumbnail.com/embed-builder/).

<img src="https://vumbnail.com/466491.jpg" alt="A pink jellyfish in deep blue water" width="480">

Picture: [Drifters of the deep](https://vimeo.com/466491), Eugenia Loli, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).

## Copy this

From [code-embed.html](code-embed.html):

```html
<!-- Code Embed element, inside a Collection List -->
<!--
  Shows the thumbnail for each item's video.

  Docs: https://vumbnail.com/docs/webflow/
  Build a new one: https://vumbnail.com/embed-builder/
-->
<img
  src="https://vumbnail.com/VIDEO_ID.jpg"
  alt=""
  width="640"
  height="360"
  loading="lazy"
>
```

## Files here

- [code-embed.html](code-embed.html)

## What the guide covers

- [Add a Code Embed](https://vumbnail.com/docs/webflow/#webflow)
- [Swap in your field](https://vumbnail.com/docs/webflow/#field)

## What goes wrong

- **There is no way to pick a field.** The embed must be on a Collection page or inside a Collection List. A static page has no fields to offer.
- **A YouTube picture has black bars.** Add `style="width: 100%; height: auto; aspect-ratio: 16 / 9; object-fit: cover"` to the image tag.
- **You saved the picture and uploaded it.** That works too. It will not change if the video's picture changes later.

## Official docs

- [Webflow: Code Embed](https://help.webflow.com/hc/en-us/articles/33961332238611-Custom-code-embed)
- [Webflow: CMS fields in embeds](https://help.webflow.com/hc/en-us/articles/33961390851731-Use-dynamic-data-in-custom-code-embeds)

## Where next

- Next example: [Squarespace](../squarespace/README.md)
- [All examples](../README.md)
- [About this repository](../../README.md)
- [Vumbnail docs](https://vumbnail.com/docs/)
- [Ask a question](https://github.com/ThatGuySam/vumbnail/discussions)
