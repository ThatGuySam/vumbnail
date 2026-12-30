# Vumbnail

Turn a Vimeo or YouTube video id into its thumbnail. Put the id in an image address and you are done. There is no account and no key.

```html
<img src="https://vumbnail.com/466491.jpg" alt="Drifters of the deep" width="640" height="360">
```

<img src="https://vumbnail.com/466491.jpg" alt="A pink jellyfish in deep blue water" width="480">

Picture: [Drifters of the deep](https://vimeo.com/466491), Eugenia Loli, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).

**[Try it with your own video on vumbnail.com](https://vumbnail.com/)**, or read the [docs](https://vumbnail.com/docs/).

## Pick your platform

Each link opens a README with code to copy.

| For | Examples |
| --- | --- |
| Web | [HTML](examples/html/README.md), [React](examples/react/README.md), [Next.js](examples/nextjs/README.md), [Vue](examples/vue/README.md), [Astro](examples/astro/README.md) |
| Apps | [SwiftUI](examples/ios/README.md), [Jetpack Compose](examples/android/README.md), [Flutter](examples/flutter/README.md), [React Native](examples/react-native/README.md) |
| Site builders | [WordPress](examples/wordpress/README.md), [Shopify](examples/shopify/README.md), [Webflow](examples/webflow/README.md), [Squarespace](examples/squarespace/README.md) |
| Anywhere else | [Email](examples/email/README.md), [link previews and servers](examples/link-previews-and-servers/README.md) |

Or start from what you want to build:

- [A page of videos](examples/page-of-videos/README.md)
- [A picture that plays the video when clicked](examples/click-to-play/README.md)
- [A lighter YouTube embed, for a better Lighthouse score](examples/srcdoc-iframe-for-lighthouse/README.md)
- [A poster for a video you host](examples/video-poster/README.md)
- [All examples](examples/README.md)

To skip the code, use the [embed builder](https://vumbnail.com/embed-builder/).

## Addresses and sizes

| After `vumbnail.com/` | Picture |
| --- | --- |
| `VIMEO_ID.jpg` | 640 by 360 at most |
| `VIMEO_ID_medium.jpg` | 200 by 150, sides cut off |
| `VIMEO_ID_small.jpg` | 100 by 75, sides cut off |
| `VIMEO_ID:HASH.jpg` | An [unlisted Vimeo video](examples/unlisted-vimeo-thumbnails/README.md) |
| `YOUTUBE_ID.jpg` | 480 by 360, with black bars on wide videos |
| `YOUTUBE_ID_mqdefault.jpg` | 320 by 180, no bars |
| `YOUTUBE_ID_maxresdefault.jpg` | 1280 by 720, when YouTube has one |

[Every address and size](examples/addresses/README.md) has the full list, and the ones that look right but do nothing.

## Good to know first

- Vumbnail sends still JPEGs for Vimeo and YouTube only.
- Private and password-protected videos do not work.
- A missing video sends [a black picture, not an error](examples/missing-videos/README.md).
- Pictures can carry a vumbnail.com watermark. A [paid plan](https://vumbnail.com/pricing/) removes it. See [limits and fair use](https://vumbnail.com/docs/limits/).

## Use it with a coding agent

Install the [Vumbnail skill](https://github.com/ThatGuySam/vumbnail-skills):

```sh
npx skills add ThatGuySam/vumbnail-skills --skill vumbnail
```

Then ask for what you want:

```text
Use Vumbnail to add a thumbnail for https://vimeo.com/466491 to this page. Link it to the video.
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

### Run the older website

You need Node 20 and pnpm 10.

```sh
pnpm install
pnpm dev
```

Then open `http://localhost:4321`. This runs the website only. The [api README](api/README.md) covers the server and its settings. New deploys to Vercel were failing as of December 2026, so there is no deploy button for now.

## Get help

- [Ask a question or share what you made](https://github.com/ThatGuySam/vumbnail/discussions)
- [Report a bug or a mistake in an example](https://github.com/ThatGuySam/vumbnail/issues)

## Licence

The code in [examples](examples/README.md) is free to use under the [MIT licence](examples/LICENSE). The rest of this repository is here to read, with all rights reserved. The Vumbnail name and logo are not covered.

Made by [Sam Carlton](https://github.com/ThatGuySam).
