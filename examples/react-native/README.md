# React Native video thumbnails

One component for iOS and Android. It needs no package.

**[Read the full guide on vumbnail.com](https://vumbnail.com/docs/react-native/)** or [build an embed for your own video](https://vumbnail.com/embed-builder/).

<img src="https://vumbnail.com/466491.jpg" alt="A pink jellyfish in deep blue water" width="480">

Picture: [Drifters of the deep](https://vimeo.com/466491), Eugenia Loli, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).

## Copy this

From [VideoThumb.tsx](VideoThumb.tsx):

```tsx
import { Image } from "react-native";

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
 * @see {@link https://vumbnail.com/docs/react-native/ Docs}
 * @see {@link https://vumbnail.com/embed-builder/ Build a new one}
 */
export function VideoThumb({ id, title }: VideoThumbProps) {
  return (
    <Image
      source={{ uri: `https://vumbnail.com/${id}.jpg` }}
      style={{ width: "100%", aspectRatio: 16 / 9 }}
      resizeMode="cover"
      alt={title}
    />
  );
}
```

## Files here

- [VideoThumb.tsx](VideoThumb.tsx)

## What the guide covers

- [Load the picture](https://vumbnail.com/docs/react-native/#load)
- [Give it a shape](https://vumbnail.com/docs/react-native/#size)
- [Label it](https://vumbnail.com/docs/react-native/#label)

## What goes wrong

- **The error handler never runs for a missing video.** Vumbnail sends a black picture, and that is a valid image. See [errors and missing videos](https://vumbnail.com/docs/missing-videos/).
- **Apps do not say which site they belong to.** A paid plan matches a site name, so it cannot match an app that way. [Ask on the help board](https://github.com/ThatGuySam/vumbnail/discussions) first if you need pictures without a watermark in an app.

## More React Native examples

- [Quickstart](../quickstart/README.md): [react-native/Poster.tsx](../quickstart/react-native/Poster.tsx)
- [Image addresses and sizes](../addresses/README.md): [react-native/addresses.ts](../addresses/react-native/addresses.ts)
- [Unlisted and private videos](../private-videos/README.md): [react-native/UnlistedVideo.tsx](../private-videos/react-native/UnlistedVideo.tsx)
- [A page of videos](../page-of-videos/README.md): [react-native/VideoGrid.tsx](../page-of-videos/react-native/VideoGrid.tsx)
- [Click to play](../click-to-play/README.md): [react-native/VideoPlayer.tsx](../click-to-play/react-native/VideoPlayer.tsx)
- [Poster on your own video](../video-poster/README.md): [react-native/Film.tsx](../video-poster/react-native/Film.tsx)
- [YouTube thumbnails](../youtube-thumbnails/README.md): [react-native/YouTubeThumb.tsx](../youtube-thumbnails/react-native/YouTubeThumb.tsx)
- [Vimeo thumbnails](../vimeo-thumbnails/README.md): [react-native/Poster.tsx](../vimeo-thumbnails/react-native/Poster.tsx)
- [Unlisted Vimeo thumbnails](../unlisted-vimeo-thumbnails/README.md): [react-native/UnlistedVideo.tsx](../unlisted-vimeo-thumbnails/react-native/UnlistedVideo.tsx)
- [Performance and caching](../performance/README.md): [react-native/VideoFeed.tsx](../performance/react-native/VideoFeed.tsx)
- [Errors and missing videos](../missing-videos/README.md): [react-native/videoExists.ts](../missing-videos/react-native/videoExists.ts)

## Official docs

- [React Native: Image](https://reactnative.dev/docs/image)
- [React Native: network images](https://reactnative.dev/docs/images#network-images)

## Where next

- Next example: [Link previews and servers](../link-previews-and-servers/README.md)
- [All examples](../README.md)
- [About this repository](../../README.md)
- [Vumbnail docs](https://vumbnail.com/docs/)
- [Ask a question](https://github.com/ThatGuySam/vumbnail/discussions)
