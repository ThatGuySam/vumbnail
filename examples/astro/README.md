# Astro video thumbnails

A component that writes a plain image tag at build time and sends no script to the browser.

**[Read the full guide on vumbnail.com](https://vumbnail.com/docs/astro/)** or [build an embed for your own video](https://vumbnail.com/embed-builder/).

<img src="https://vumbnail.com/466491.jpg" alt="A pink jellyfish in deep blue water" width="480">

Picture: [Drifters of the deep](https://vimeo.com/466491), Eugenia Loli, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).

## Copy this

From [VideoThumb.astro](VideoThumb.astro):

```astro
---
/**
 * Shows a video's thumbnail in a 16:9 box.
 *
 * @see {@link https://vumbnail.com/docs/astro/ Docs}
 * @see {@link https://vumbnail.com/embed-builder/ Build a new one}
 */
interface Props {
  /** The Vimeo or YouTube video id. */
  id: string;
  /** The video's title, for screen readers. */
  title: string;
}
const { id, title } = Astro.props;
---

<img
  src={`https://vumbnail.com/${id}.jpg`}
  alt={title}
  width="640"
  height="360"
  loading="lazy"
/>

<style>
  img {
    width: 100%;
    height: auto;
    aspect-ratio: 16 / 9;
    object-fit: cover;
  }
</style>
```

## Files here

- [VideoThumb.astro](VideoThumb.astro)
- [index.astro](index.astro)

## What the guide covers

- [Take an id and a title](https://vumbnail.com/docs/astro/#props)
- [Write a plain image tag](https://vumbnail.com/docs/astro/#address)
- [Crop to 16 by 9](https://vumbnail.com/docs/astro/#crop)
- [Use it](https://vumbnail.com/docs/astro/#use)

## What goes wrong

- **The picture is black in the built site.** The video was not found. The build gives no warning, because Vumbnail replies with status 200. Use the [server check](https://vumbnail.com/docs/missing-videos/) in your build if this matters.

## More Astro examples

- [Quickstart](../quickstart/README.md): [astro/Poster.astro](../quickstart/astro/Poster.astro)
- [Image addresses and sizes](../addresses/README.md): [astro/Addresses.astro](../addresses/astro/Addresses.astro)
- [Unlisted and private videos](../private-videos/README.md): [astro/UnlistedVideo.astro](../private-videos/astro/UnlistedVideo.astro)
- [A page of videos](../page-of-videos/README.md): [astro/VideoGrid.astro](../page-of-videos/astro/VideoGrid.astro)
- [Click to play](../click-to-play/README.md): [astro/VideoPlayer.astro](../click-to-play/astro/VideoPlayer.astro)
- [Poster on your own video](../video-poster/README.md): [astro/Film.astro](../video-poster/astro/Film.astro)
- [YouTube thumbnails](../youtube-thumbnails/README.md): [astro/YouTubeThumb.astro](../youtube-thumbnails/astro/YouTubeThumb.astro)
- [Vimeo thumbnails](../vimeo-thumbnails/README.md): [astro/Poster.astro](../vimeo-thumbnails/astro/Poster.astro)
- [Unlisted Vimeo thumbnails](../unlisted-vimeo-thumbnails/README.md): [astro/UnlistedVideo.astro](../unlisted-vimeo-thumbnails/astro/UnlistedVideo.astro)
- [Image transforms](../image-transforms/README.md): [astro/VideoThumb.astro](../image-transforms/astro/VideoThumb.astro), [astro/astro.config.ts](../image-transforms/astro/astro.config.ts)
- [Performance and caching](../performance/README.md): [astro/index.astro](../performance/astro/index.astro)
- [Errors and missing videos](../missing-videos/README.md): [astro/check-server.ts](../missing-videos/astro/check-server.ts), [astro/check-browser.js](../missing-videos/astro/check-browser.js)

## Official docs

- [Astro: images](https://docs.astro.build/en/guides/images/)
- [Astro: component props](https://docs.astro.build/en/basics/astro-components/)

## Where next

- Next example: [WordPress](../wordpress/README.md)
- [All examples](../README.md)
- [About this repository](../../README.md)
- [Vumbnail docs](https://vumbnail.com/docs/)
- [Ask a question](https://github.com/ThatGuySam/vumbnail/discussions)
