# Scripts

| File | What it does |
| --- | --- |
| [error-media.ts](error-media.ts) | Draws the "video not found" picture and saves it as SVG, PNG and MP4 in [public/media](../public/media) |

Run it from the top of the repository, only when you change the drawing:

```sh
pnpm exec tsx scripts/error-media.ts
```

The drawing itself is in [helpers/send-response.ts](../helpers/send-response.ts), next to the code that sends it.

## Where next

- [How to spot a missing video in your own code](../examples/missing-videos/README.md)
- [Errors and missing videos on vumbnail.com](https://vumbnail.com/docs/missing-videos/)
- [About this repository](../README.md)
