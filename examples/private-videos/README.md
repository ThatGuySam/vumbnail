# Unlisted and private videos

Unlisted Vimeo videos work when you add the hash from their share link. Private and password-protected videos do not.

**[Read the full guide on vumbnail.com](https://vumbnail.com/docs/private-videos/)** or [build an embed for your own video](https://vumbnail.com/embed-builder/).

## Copy this

From [html/unlisted.html](html/unlisted.html):

```html
<!-- Share link: https://vimeo.com/VIDEO_ID/HASH -->

<!--
  Shows an unlisted video's poster and its player.

  Docs: https://vumbnail.com/docs/private-videos/
  Build a new one: https://vumbnail.com/embed-builder/
-->
<img
  src="https://vumbnail.com/VIDEO_ID:HASH.jpg"
  alt="Describe the video"
  width="640"
  height="360"
  loading="lazy"
>

<iframe
  src="https://player.vimeo.com/video/VIDEO_ID?h=HASH"
  title="Describe the video"
  width="640"
  height="360"
  allow="fullscreen; picture-in-picture"
></iframe>
```

## Files here

| Platform | Files |
| --- | --- |
| [HTML](../html/README.md) | [html/unlisted.html](html/unlisted.html) |
| [React](../react/README.md) | [react/UnlistedVideo.tsx](react/UnlistedVideo.tsx) |
| [Next.js](../nextjs/README.md) | [nextjs/UnlistedVideo.tsx](nextjs/UnlistedVideo.tsx) |
| [Vue](../vue/README.md) | [vue/UnlistedVideo.vue](vue/UnlistedVideo.vue) |
| [Astro](../astro/README.md) | [astro/UnlistedVideo.astro](astro/UnlistedVideo.astro) |
| [Swift](../ios/README.md) | [swift/UnlistedVideo.swift](swift/UnlistedVideo.swift) |
| [Kotlin](../android/README.md) | [kotlin/UnlistedVideo.kt](kotlin/UnlistedVideo.kt) |
| [Flutter](../flutter/README.md) | [flutter/unlisted_video.dart](flutter/unlisted_video.dart) |
| [React Native](../react-native/README.md) | [react-native/UnlistedVideo.tsx](react-native/UnlistedVideo.tsx) |
| [WordPress](../wordpress/README.md) | [wordpress/custom-html-block.html](wordpress/custom-html-block.html) |
| [Shopify](../shopify/README.md) | [shopify/custom-liquid-block.liquid](shopify/custom-liquid-block.liquid) |

## What the guide covers

- [Find the hash](https://vumbnail.com/docs/private-videos/#hash)
- [Join them with a colon](https://vumbnail.com/docs/private-videos/#address)
- [The player wants it another way](https://vumbnail.com/docs/private-videos/#player)
- [The hash becomes public](https://vumbnail.com/docs/private-videos/#public)
- [What works](https://vumbnail.com/docs/private-videos/#what-works)

## What goes wrong

- **You see the black picture.** Check for `?h=` in the address. `VIDEO_ID.jpg?h=HASH` does not work. Use the colon form.
- **It stays black after you make the video public.** Vumbnail remembers a failed lookup for a while. No set time is published.

## Where next

- Next example: [A page of videos](../page-of-videos/README.md)
- [All examples](../README.md)
- [About this repository](../../README.md)
- [Vumbnail docs](https://vumbnail.com/docs/)
- [Ask a question](https://github.com/ThatGuySam/vumbnail/discussions)
