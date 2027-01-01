# API: the older image server

Vercel functions that answer an address such as `/466491.jpg` with a picture. The live [vumbnail.com](https://vumbnail.com/) has moved on from this code, so read it to learn how it worked. To show a thumbnail, [use the examples](../examples/README.md) instead.

## Files here

| File | What it does |
| --- | --- |
| [v2/media.ts](v2/media.ts) | Main entry point. Reads the address, then sends an image or a short video clip. |
| [v2/ytdl.py](v2/ytdl.py) | Python endpoints, `/api/info` and `/api/version`, built on youtube-dl. |
| [video.js](video.js) | The first version, for Vimeo only. `vercel.json` no longer builds it. |

## How a request moves

1. [vercel.json](../vercel.json) sends every address that has no file of its own to `v2/media.ts`.
2. [helpers/url.ts](../helpers/url.ts) works out the site, the video id, the size and the file ending.
3. [helpers/get-thumbnail-url.ts](../helpers/get-thumbnail-url.ts) finds the picture on Vimeo or YouTube.
4. [helpers/send-response.ts](../helpers/send-response.ts) sends it with cache headers, or sends the "not found" picture.

Video endings, `.mp4` and `.webm`, go through [helpers/get-clip-from-video-url.ts](../helpers/get-clip-from-video-url.ts) and FFmpeg instead. That part does not work at the moment, and the live site does not offer those endings on its public addresses.

## Settings it needs

| Name | Used for |
| --- | --- |
| `SENTRY_DSN` | Error reports. The function will not start without it. |
| `PRIVATE_VIDEO_API_HOST` | The https address of the [video lookup service](../apps/vumbnail-video/README.md), with no slash at the end. The function will not start without it. |
| `VERCEL_URL` | The site's own address. Vercel sets it for you. |

## Where next

- [Helpers](../helpers/README.md), where most of the logic is
- [Tests](../test/README.md)
- [Every address the live site answers](https://vumbnail.com/docs/addresses/)
- [About this repository](../README.md)
