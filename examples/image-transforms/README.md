# How to use Vumbnail with image transforms

Use a Vumbnail address as the source image for Next.js, Astro or Cloudflare, and let them resize it.

**[Read the full guide on vumbnail.com](https://vumbnail.com/examples/image-transforms/)** or [build an embed for your own video](https://vumbnail.com/embed-builder/).

<img src="https://vumbnail.com/466491.jpg" alt="A pink jellyfish in deep blue water" width="480">

Picture: [Drifters of the deep](https://vimeo.com/466491), Eugenia Loli, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).

## Copy this

From [nextjs/VideoThumb.tsx](nextjs/VideoThumb.tsx):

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
 * Shows a thumbnail that Next.js resizes.
 *
 * @see {@link https://vumbnail.com/examples/image-transforms/ Docs}
 * @see {@link https://vumbnail.com/embed-builder/ Build a new one}
 */
export function VideoThumb({ id, title }: VideoThumbProps) {
  return (
    <Image
      src={`https://vumbnail.com/${id}.jpg`}
      alt={title}
      width={640}
      height={360}
      sizes="(max-width: 640px) 100vw, 640px"
      style={{ width: "100%", maxWidth: 640, height: "auto", aspectRatio: "16 / 9", objectFit: "cover" }}
    />
  );
}
```

## Files here

| Platform | Files |
| --- | --- |
| [Next.js](../nextjs/README.md) | [nextjs/VideoThumb.tsx](nextjs/VideoThumb.tsx)<br>[nextjs/next.config.ts](nextjs/next.config.ts) |
| [Astro](../astro/README.md) | [astro/VideoThumb.astro](astro/VideoThumb.astro)<br>[astro/astro.config.ts](astro/astro.config.ts) |
| [HTML](../html/README.md) | [html/cloudflare.html](html/cloudflare.html) |

## What the guide covers

- [Allow vumbnail.com](https://vumbnail.com/examples/image-transforms/#allow)
- [Use the address as the source](https://vumbnail.com/examples/image-transforms/#source)
- [Ask for 640 wide or less](https://vumbnail.com/examples/image-transforms/#size)
- [Check that you need this](https://vumbnail.com/examples/image-transforms/#need)

## What goes wrong

- **An old picture will not go away.** The transform keeps its own copy. Clear that tool's cache or wait for the copy to expire.
- **You are building an app.** Apps load the picture directly and size it themselves. See the guides for [Swift](https://vumbnail.com/docs/ios/), [Kotlin](https://vumbnail.com/docs/android/), [Flutter](https://vumbnail.com/docs/flutter/) and [React Native](https://vumbnail.com/docs/react-native/).

## Official docs

- [Next.js: Image component](https://nextjs.org/docs/app/api-reference/components/image)
- [Astro: images](https://docs.astro.build/en/guides/images/)
- [Cloudflare: source origins](https://developers.cloudflare.com/images/optimization/transformations/sources/)

## Where next

- Next example: [Lighter YouTube embed](../srcdoc-iframe-for-lighthouse/README.md)
- [All examples](../README.md)
- [About this repository](../../README.md)
- [Vumbnail docs](https://vumbnail.com/docs/)
- [Ask a question](https://github.com/ThatGuySam/vumbnail/discussions)
