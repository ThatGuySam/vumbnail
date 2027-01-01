# React video thumbnails

One small component that takes a video id. It needs no package.

**[Read the full guide on vumbnail.com](https://vumbnail.com/docs/react/)** or [build an embed for your own video](https://vumbnail.com/embed-builder/).

<img src="https://vumbnail.com/Y-rmzh0PI3c_maxresdefault.jpg" alt="A rainbow cloud over a dark hill, with the title Cosmos Laundromat" width="480">

Picture: [Cosmos Laundromat: First Cycle](https://www.youtube.com/watch?v=Y-rmzh0PI3c), Blender Foundation, gooseberry.blender.org, [CC BY](https://creativecommons.org/licenses/by/4.0/).

## Copy this

From [VideoThumb.tsx](VideoThumb.tsx):

```tsx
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
 * @see {@link https://vumbnail.com/docs/react/ Docs}
 * @see {@link https://vumbnail.com/embed-builder/ Build a new one}
 */
export function VideoThumb({ id, title }: VideoThumbProps) {
  return (
    <img
      src={`https://vumbnail.com/${id}.jpg`}
      alt={title}
      width={640}
      height={360}
      loading="lazy"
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
- [Page.tsx](Page.tsx)

## What the guide covers

- [Take an id and a title](https://vumbnail.com/docs/react/#props)
- [Crop once, for both sites](https://vumbnail.com/docs/react/#crop)
- [Use it](https://vumbnail.com/docs/react/#use)

## What goes wrong

- **The picture sometimes fails to load.** Take out `crossOrigin`. Many replies have no cross-origin header.
- **`onError` never runs for a missing video.** Vumbnail sends a black picture with status 200. See [errors and missing videos](https://vumbnail.com/docs/missing-videos/).

## More React examples

- [Quickstart](../quickstart/README.md): [react/Poster.tsx](../quickstart/react/Poster.tsx)
- [Image addresses and sizes](../addresses/README.md): [react/Addresses.tsx](../addresses/react/Addresses.tsx)
- [Unlisted and private videos](../private-videos/README.md): [react/UnlistedVideo.tsx](../private-videos/react/UnlistedVideo.tsx)
- [A page of videos](../page-of-videos/README.md): [react/VideoGrid.tsx](../page-of-videos/react/VideoGrid.tsx)
- [Click to play](../click-to-play/README.md): [react/VideoPlayer.tsx](../click-to-play/react/VideoPlayer.tsx)
- [Poster on your own video](../video-poster/README.md): [react/Film.tsx](../video-poster/react/Film.tsx)
- [YouTube thumbnails](../youtube-thumbnails/README.md): [react/YouTubeThumb.tsx](../youtube-thumbnails/react/YouTubeThumb.tsx)
- [Vimeo thumbnails](../vimeo-thumbnails/README.md): [react/Poster.tsx](../vimeo-thumbnails/react/Poster.tsx)
- [Unlisted Vimeo thumbnails](../unlisted-vimeo-thumbnails/README.md): [react/UnlistedVideo.tsx](../unlisted-vimeo-thumbnails/react/UnlistedVideo.tsx)
- [Performance and caching](../performance/README.md): [react/Page.tsx](../performance/react/Page.tsx)
- [Errors and missing videos](../missing-videos/README.md): [react/check-server.ts](../missing-videos/react/check-server.ts), [react/check-browser.js](../missing-videos/react/check-browser.js)

## Official docs

- [React: common props and style](https://react.dev/reference/react-dom/components/common)
- [React: passing props](https://react.dev/learn/passing-props-to-a-component)

## Where next

- Next example: [Next.js](../nextjs/README.md)
- [All examples](../README.md)
- [About this repository](../../README.md)
- [Vumbnail docs](https://vumbnail.com/docs/)
- [Ask a question](https://github.com/ThatGuySam/vumbnail/discussions)
