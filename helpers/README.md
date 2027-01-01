# Helpers

Shared code for the older [server](../api/README.md) and [website](../src/README.md). Start with `url.ts` and `get-thumbnail-url.ts`. They hold the two main ideas: reading an address, and finding the picture.

## For the server

| File | What it does |
| --- | --- |
| [url.ts](url.ts) | Turns an address into a site, video id, size and file ending |
| [parse-video-url.ts](parse-video-url.ts) | Reads a full video link, and stops harmful ones from hanging the server |
| [get-thumbnail-url.ts](get-thumbnail-url.ts) | Lists the sizes and finds the picture on Vimeo or YouTube |
| [get-ffmpeg-url.ts](get-ffmpeg-url.ts) | Asks the [video lookup service](../apps/vumbnail-video/README.md) for a file FFmpeg can read |
| [get-clip-from-video-url.ts](get-clip-from-video-url.ts) | Makes a short clip with FFmpeg |
| [send-response.ts](send-response.ts) | Sends the result with cache headers, or the "not found" picture |
| [performance.js](performance.js) | Logs how long each clip takes |
| [constants.ts](constants.ts) | The file endings it knows |
| [utils.ts](utils.ts) | Small text helpers |
| [get-vercel-url.ts](get-vercel-url.ts) | The site's own address on Vercel |
| [sentry-init.ts](sentry-init.ts) | Starts error reports |

## For the website

| File | What it does |
| --- | --- |
| [map-examples-to-page.ts](map-examples-to-page.ts) | Turns each README in [examples](../examples/README.md) into a page |
| [highlighter.js](highlighter.js) | Colours code samples with Shiki |
| [video-references.js](video-references.js) | Remembers the visitor's last video links in their browser |

`env.d.ts` and `yt-dlp.d.ts` hold types only.

## Where next

- [Tests for the address rules](../test/README.md)
- [Every address the live site answers](https://vumbnail.com/docs/addresses/)
- [About this repository](../README.md)
