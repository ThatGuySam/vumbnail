<div align="center">

# Vumbnail

**Turn any Vimeo or YouTube link into its thumbnail, with one image address.**

No account. No key. No script.

[Examples](examples/README.md) · [Docs](https://vumbnail.com/docs/) · [Embed builder](https://vumbnail.com/embed-builder/) · [Pricing](https://vumbnail.com/pricing/) · [Get help](https://github.com/ThatGuySam/vumbnail/discussions)

<a href="https://vumbnail.com/"><img src="https://vumbnail.com/demo.gif?v=3" alt="Links from Vimeo, YouTube, Google Drive and Dropbox are pasted one after another. Each time, the video id in the neon address changes and the big window plays a moving thumbnail." width="800"></a>

<sub>Still thumbnails (<code>.jpg</code>) work today for Vimeo and YouTube. Moving ones (<code>.gif</code> and <code>.mp4</code>), and Google Drive and Dropbox links, are in private beta.</sub>

**[Try it with your own video](https://vumbnail.com/)**

</div>

## Quick start

Take the id from the video's link. Put it after `vumbnail.com/` and add `.jpg`.

```html
<!--
  Docs: https://vumbnail.com/docs/quickstart/
  Build a new one: https://vumbnail.com/embed-builder/
-->
<picture>
  <source
    srcset="
      https://vumbnail.com/466491_medium.jpg 200w,
      https://vumbnail.com/466491.jpg 640w"
    sizes="200px"
  >
  <img
    src="https://vumbnail.com/466491.jpg"
    alt="Drifters of the deep"
    width="200"
    height="113"
    style="object-fit: cover"
  >
</picture>
```

Each screen gets the smallest file that still looks sharp: 6 KB on a standard screen, 33 KB on a high-resolution one. To show it bigger, change `sizes`, `width` and `height`.

| Video link | Thumbnail |
| --- | --- |
| `vimeo.com/466491` | [`/466491.jpg`](https://vumbnail.com/466491.jpg) |
| `youtu.be/Y-rmzh0PI3c` | [`/Y-rmzh0PI3c.jpg`](https://vumbnail.com/Y-rmzh0PI3c.jpg) |

## Find your code

**By platform**

| Web | Apps | Site builders |
| --- | --- | --- |
| [HTML](examples/html/README.md) | [SwiftUI](examples/ios/README.md) | [WordPress](examples/wordpress/README.md) |
| [React](examples/react/README.md) | [Jetpack Compose](examples/android/README.md) | [Shopify](examples/shopify/README.md) |
| [Next.js](examples/nextjs/README.md) | [Flutter](examples/flutter/README.md) | [Webflow](examples/webflow/README.md) |
| [Vue](examples/vue/README.md) | [React Native](examples/react-native/README.md) | [Squarespace](examples/squarespace/README.md) |
| [Astro](examples/astro/README.md) | | [Email](examples/email/README.md) |

**By what you want to build**

| I want to | Example |
| --- | --- |
| Show many videos on one page | [A page of videos](examples/page-of-videos/README.md) |
| Load the player only after a click | [Click to play](examples/click-to-play/README.md) |
| Fix a slow YouTube embed | [Lighter YouTube embed](examples/srcdoc-iframe-for-lighthouse/README.md) |
| Add a poster to a video I host | [Video poster](examples/video-poster/README.md) |
| Show a picture when a link is shared | [Link previews](examples/link-previews-and-servers/README.md) |
| Use an unlisted Vimeo video | [Unlisted Vimeo thumbnails](examples/unlisted-vimeo-thumbnails/README.md) |

[See all examples](examples/README.md)

## Or build it without code

Paste a link in the [embed builder](https://vumbnail.com/embed-builder/), check the preview and copy the HTML.

<a href="https://vumbnail.com/embed-builder/"><img src=".github/assets/demo-builder.gif" alt="In the embed builder, someone types a YouTube link. The preview changes to that video, and they press Copy HTML." width="700"></a>

## Sizes

Add an ending to the id to change the size. Each link opens a real one.

| Vimeo | Size |
| --- | --- |
| [`466491.jpg`](https://vumbnail.com/466491.jpg) | 640 × 360 at most |
| [`466491_medium.jpg`](https://vumbnail.com/466491_medium.jpg) | 200 × 150, sides cut off |
| [`466491_small.jpg`](https://vumbnail.com/466491_small.jpg) | 100 × 75, sides cut off |

| YouTube | Size |
| --- | --- |
| [`ID.jpg`](https://vumbnail.com/Y-rmzh0PI3c.jpg) | 480 × 360, black bars on wide videos |
| [`ID_mqdefault.jpg`](https://vumbnail.com/Y-rmzh0PI3c_mqdefault.jpg) | 320 × 180 |
| [`ID_maxresdefault.jpg`](https://vumbnail.com/Y-rmzh0PI3c_maxresdefault.jpg) | 1280 × 720, when YouTube has one |

[Every address and size](examples/addresses/README.md) has the full list, and the ones that look right but do nothing.

## Good to know

- Vumbnail sends still JPEGs for Vimeo and YouTube only.
- Private and password-protected videos do not work.
- A missing video sends [a black picture, not an error](examples/missing-videos/README.md).
- Pictures can carry a vumbnail.com watermark. A [paid plan](https://vumbnail.com/pricing/) removes it. See [limits and fair use](https://vumbnail.com/docs/limits/).

## Use it with a coding agent

Install the [Vumbnail skill](https://github.com/ThatGuySam/vumbnail-skills):

```sh
npx skills add \
  ThatGuySam/vumbnail-skills \
  --skill vumbnail
```

Then ask for what you want:

```text
Use Vumbnail to add a
thumbnail for
https://vimeo.com/466491
to this page. Link it
to the video.
```

Agents can also read [llms.txt](https://vumbnail.com/docs/llms.txt), or [every docs page in one file](https://vumbnail.com/docs/llms-full.txt).

## What is in this repository

| Folder | What you will find |
| --- | --- |
| [examples](examples/README.md) | Code to copy. **Most people want this one.** |
| [api](api/README.md) | The older image and video server |
| [helpers](helpers/README.md) | How that server reads an address and finds a picture |
| [src](src/README.md) | The older website, built with Astro and Vue |
| [apps/vumbnail-video](apps/vumbnail-video/README.md) | A small Python service that looks up video files |
| [workers/vumbnail-canary](workers/vumbnail-canary/README.md) | A Cloudflare Worker that forwards requests to a test site |
| [scripts](scripts/README.md) | Makes the "video not found" picture |
| [test](test/README.md) | Tests for the older server |
| [public](public) | Files the older website serves as they are, such as its icon |

The examples are kept up to date with vumbnail.com. The other folders are an older version of the website and server. They are here to read and learn from, and the live service has moved on from them.

<details>
<summary>Run the older website</summary>

You need Node 22 and pnpm 10.

```sh
pnpm install
pnpm dev
```

Then open `http://localhost:4321`. This runs the website only. The [api README](api/README.md) covers the server and its settings. Pushes to this repository do not deploy anywhere. The `git.deploymentEnabled` setting in each `vercel.json` turns that off.

</details>

## Get help

- [Ask a question or share what you made](https://github.com/ThatGuySam/vumbnail/discussions)
- [Report a bug or a mistake in an example](https://github.com/ThatGuySam/vumbnail/issues)
- [Suggest a change](.github/CONTRIBUTING.md)

## Licence

The code in [examples](examples/README.md) is free to use under the [MIT licence](examples/LICENSE). The rest of this repository is here to read, with all rights reserved. The Vumbnail name and logo are not covered.

The demos show [Drifters of the deep](https://vimeo.com/466491) by Eugenia Loli, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/), and three films by the Blender Foundation: [Big Buck Bunny](https://peach.blender.org/about/) and [Tears of Steel](https://mango.blender.org/sharing/), both [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/), and [Cosmos Laundromat](https://www.youtube.com/watch?v=Y-rmzh0PI3c), [CC BY](https://creativecommons.org/licenses/by/4.0/). The other pictures are credited at the foot of [vumbnail.com](https://vumbnail.com/).

Made by [Sam Carlton](https://github.com/ThatGuySam).
