# Link previews and servers video thumbnails

Use the picture when someone shares your page, or fetch it from your own server.

**[Read the full guide on vumbnail.com](https://vumbnail.com/docs/link-previews-and-servers/)** or [build an embed for your own video](https://vumbnail.com/embed-builder/).

<img src="https://vumbnail.com/466491.jpg" alt="A pink jellyfish in deep blue water" width="480">

Picture: [Drifters of the deep](https://vimeo.com/466491), Eugenia Loli, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).

## Copy this

From [html/head.html](html/head.html):

```html
<!--
  The picture people see when they share the page.

  Docs: https://vumbnail.com/docs/link-previews-and-servers/
  Build a new one: https://vumbnail.com/embed-builder/
-->
<meta property="og:image" content="https://vumbnail.com/466491.jpg">
<meta property="og:image:width" content="640">
<meta property="og:image:height" content="360">
<meta property="og:image:alt" content="Drifters of the deep">
<meta name="twitter:card" content="summary_large_image">
```

## Files here

| Platform | Files |
| --- | --- |
| [HTML](../html/README.md) | [html/head.html](html/head.html)<br>[html/thumbnail.ts](html/thumbnail.ts) |
| [React](../react/README.md) | [react/VideoMeta.tsx](react/VideoMeta.tsx)<br>[react/thumbnail.ts](react/thumbnail.ts) |
| [Next.js](../nextjs/README.md) | [nextjs/page.tsx](nextjs/page.tsx)<br>[nextjs/thumbnail.ts](nextjs/thumbnail.ts) |
| [Vue](../vue/README.md) | [vue/video.vue](vue/video.vue)<br>[vue/thumbnail.ts](vue/thumbnail.ts) |
| [Astro](../astro/README.md) | [astro/Layout.astro](astro/Layout.astro)<br>[astro/thumbnail.ts](astro/thumbnail.ts) |
| [WordPress](../wordpress/README.md) | [wordpress/og-image.php](wordpress/og-image.php)<br>[wordpress/thumbnail.php](wordpress/thumbnail.php) |
| [Shopify](../shopify/README.md) | [shopify/theme.liquid](shopify/theme.liquid) |

## What the guide covers

- [Add Open Graph tags](https://vumbnail.com/docs/link-previews-and-servers/#og)
- [Fetch it from a server](https://vumbnail.com/docs/link-previews-and-servers/#fetch)
- [Check that the video exists](https://vumbnail.com/docs/link-previews-and-servers/#check)
- [Keep the result](https://vumbnail.com/docs/link-previews-and-servers/#store)

## What goes wrong

- **A shared link shows an old picture.** Social apps keep their own copy. Most have a page where you can ask for a refresh.
- **Reading the header fails in a browser.** Do this check on a server. In a browser, many replies have no cross-origin header, so the script is blocked.

## Official docs

- [Open Graph protocol](https://ogp.me/)
- [Facebook: images in link shares](https://developers.facebook.com/docs/sharing/webmasters/images/)

## Where next

- Next example: [Performance and caching](../performance/README.md)
- [All examples](../README.md)
- [About this repository](../../README.md)
- [Vumbnail docs](https://vumbnail.com/docs/)
- [Ask a question](https://github.com/ThatGuySam/vumbnail/discussions)
