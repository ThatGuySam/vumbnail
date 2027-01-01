# Errors and missing videos

When Vumbnail cannot find a video, it sends a black picture with status 200. Your page sees no error.

**[Read the full guide on vumbnail.com](https://vumbnail.com/docs/missing-videos/)** or [build an embed for your own video](https://vumbnail.com/embed-builder/).

<img src="https://vumbnail.com/9999999999.jpg" alt="A black picture with a faint folder, sent when a video is not found" width="480">

## Copy this

From [html/check-server.ts](html/check-server.ts):

```ts
/**
 * Downloads a video's picture. Returns null when there is none.
 *
 * @see {@link https://vumbnail.com/docs/missing-videos/ Docs}
 * @see {@link https://vumbnail.com/embed-builder/ Build a new one}
 */
export async function getThumbnail(id: string): Promise<Uint8Array | null> {
  const response = await fetch(`https://vumbnail.com/${id}.jpg`);
  const name = response.headers.get("content-disposition") ?? "";
  if (!response.ok || name.includes("error.jpg") || name.includes("locked.jpg")) {
    return null;
  }
  return new Uint8Array(await response.arrayBuffer());
}
```

## Files here

| Platform | Files |
| --- | --- |
| [HTML](../html/README.md) | [html/check-server.ts](html/check-server.ts)<br>[html/check-browser.js](html/check-browser.js) |
| [React](../react/README.md) | [react/check-server.ts](react/check-server.ts)<br>[react/check-browser.js](react/check-browser.js) |
| [Next.js](../nextjs/README.md) | [nextjs/check-server.ts](nextjs/check-server.ts)<br>[nextjs/check-browser.js](nextjs/check-browser.js) |
| [Vue](../vue/README.md) | [vue/check-server.ts](vue/check-server.ts)<br>[vue/check-browser.js](vue/check-browser.js) |
| [Astro](../astro/README.md) | [astro/check-server.ts](astro/check-server.ts)<br>[astro/check-browser.js](astro/check-browser.js) |
| [Swift](../ios/README.md) | [swift/VideoExists.swift](swift/VideoExists.swift) |
| [Kotlin](../android/README.md) | [kotlin/VideoExists.kt](kotlin/VideoExists.kt) |
| [Flutter](../flutter/README.md) | [flutter/video_exists.dart](flutter/video_exists.dart) |
| [React Native](../react-native/README.md) | [react-native/videoExists.ts](react-native/videoExists.ts) |
| [WordPress](../wordpress/README.md) | [wordpress/video-exists.php](wordpress/video-exists.php) |
| [Shopify](../shopify/README.md) | [shopify/check-browser.js](shopify/check-browser.js) |

## What the guide covers

- [Read the reply's file name](https://vumbnail.com/docs/missing-videos/#server)
- [Check in a browser](https://vumbnail.com/docs/missing-videos/#browser)
- [Why a video is not found](https://vumbnail.com/docs/missing-videos/#why)
- [A removed video can linger](https://vumbnail.com/docs/missing-videos/#removed)
- [When you do get an error code](https://vumbnail.com/docs/missing-videos/#codes)

## What goes wrong

- **A new video stays black.** Vumbnail remembers a failed lookup for a while. If you asked for the picture before the video was public, wait and try again.

## Where next

- [All examples](../README.md)
- [About this repository](../../README.md)
- [Vumbnail docs](https://vumbnail.com/docs/)
- [Ask a question](https://github.com/ThatGuySam/vumbnail/discussions)
