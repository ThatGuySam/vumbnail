# Next.js video thumbnails

One small component built on `next/image`. It takes a video id and needs no config.

**[Read the full guide on vumbnail.com](https://vumbnail.com/docs/nextjs/)** or [build an embed for your own video](https://vumbnail.com/embed-builder/).

<img src="https://vumbnail.com/Y-rmzh0PI3c_maxresdefault.jpg" alt="A rainbow cloud over a dark hill, with the title Cosmos Laundromat" width="480">

Picture: [Cosmos Laundromat: First Cycle](https://www.youtube.com/watch?v=Y-rmzh0PI3c), Blender Foundation, gooseberry.blender.org, [CC BY](https://creativecommons.org/licenses/by/4.0/).

## Copy this

From [VideoThumb.tsx](VideoThumb.tsx):

```tsx
import Image from "next/image";

/** The video to show. */
type VideoThumbProps = {
  /** The Vimeo or YouTube video id. */
  id: string;
  /** The video's title, for screen readers. */
  title: string;
};

/**
 * Shows a video's thumbnail in a 16:9 box.
 *
 * @see {@link https://vumbnail.com/docs/nextjs/ Docs}
 * @see {@link https://vumbnail.com/embed-builder/ Build a new one}
 */
export function VideoThumb({ id, title }: VideoThumbProps) {
  return (
    <Image
      unoptimized
      src={`https://vumbnail.com/${id}.jpg`}
      alt={title}
      width={640}
      height={360}
      style={{
        aspectRatio: "16 / 9",
        objectFit: "cover",
        width: "100%",
        height: "auto",
      }}
    />
  );
}
```

## Files here

- [VideoThumb.tsx](VideoThumb.tsx)
- [page.tsx](page.tsx)
- [next.config.ts](next.config.ts)

## What the guide covers

- [Take an id and a title](https://vumbnail.com/docs/nextjs/#props)
- [Crop once, for both sites](https://vumbnail.com/docs/nextjs/#crop)
- [Use it](https://vumbnail.com/docs/nextjs/#use)
- [Skip the optimizer](https://vumbnail.com/docs/nextjs/#optimizer)
- [If you keep the optimizer](https://vumbnail.com/docs/nextjs/#config)

## What goes wrong

- **The picture sometimes fails to load.** Take out `crossOrigin`. Many replies have no cross-origin header.
- **`onError` never runs for a missing video.** Vumbnail sends a black picture with status 200. See [errors and missing videos](https://vumbnail.com/docs/missing-videos/).

## More Next.js examples

- [Quickstart](../quickstart/README.md): [nextjs/Poster.tsx](../quickstart/nextjs/Poster.tsx)
- [Image addresses and sizes](../addresses/README.md): [nextjs/Addresses.tsx](../addresses/nextjs/Addresses.tsx)
- [Unlisted and private videos](../private-videos/README.md): [nextjs/UnlistedVideo.tsx](../private-videos/nextjs/UnlistedVideo.tsx)
- [A page of videos](../page-of-videos/README.md): [nextjs/VideoGrid.tsx](../page-of-videos/nextjs/VideoGrid.tsx)
- [Click to play](../click-to-play/README.md): [nextjs/VideoPlayer.tsx](../click-to-play/nextjs/VideoPlayer.tsx)
- [Poster on your own video](../video-poster/README.md): [nextjs/Film.tsx](../video-poster/nextjs/Film.tsx)
- [YouTube thumbnails](../youtube-thumbnails/README.md): [nextjs/YouTubeThumb.tsx](../youtube-thumbnails/nextjs/YouTubeThumb.tsx)
- [Vimeo thumbnails](../vimeo-thumbnails/README.md): [nextjs/Poster.tsx](../vimeo-thumbnails/nextjs/Poster.tsx)
- [Unlisted Vimeo thumbnails](../unlisted-vimeo-thumbnails/README.md): [nextjs/UnlistedVideo.tsx](../unlisted-vimeo-thumbnails/nextjs/UnlistedVideo.tsx)
- [Image transforms](../image-transforms/README.md): [nextjs/VideoThumb.tsx](../image-transforms/nextjs/VideoThumb.tsx), [nextjs/next.config.ts](../image-transforms/nextjs/next.config.ts)
- [Performance and caching](../performance/README.md): [nextjs/page.tsx](../performance/nextjs/page.tsx)
- [Errors and missing videos](../missing-videos/README.md): [nextjs/check-server.ts](../missing-videos/nextjs/check-server.ts), [nextjs/check-browser.js](../missing-videos/nextjs/check-browser.js)

## Official docs

- [Next.js: Image component](https://nextjs.org/docs/app/api-reference/components/image)
- [Next.js: image guide](https://nextjs.org/docs/app/getting-started/images)

## Where next

- Next example: [Vue](../vue/README.md)
- [All examples](../README.md)
- [About this repository](../../README.md)
- [Vumbnail docs](https://vumbnail.com/docs/)
- [Ask a question](https://github.com/ThatGuySam/vumbnail/discussions)
