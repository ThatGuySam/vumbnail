# The older website

An Astro site with a few Vue components. It is an earlier version of [vumbnail.com](https://vumbnail.com/). Run it with `pnpm install` and `pnpm dev` from the [top of the repository](../README.md#what-is-in-this-repository).

## Folders here

| Folder | What you will find |
| --- | --- |
| [pages](pages) | One file for each page: home, pricing, embed builder and examples |
| [components](components) | The home page samples, the embed builder and the menus |
| [layouts](layouts) | The frame around every page |
| [styles](styles) | Global CSS and Tailwind |

`types.d.ts` holds the types that the [server](../api/README.md) shares. `yt-dlp` is a copy of the [yt-dlp](https://github.com/yt-dlp/yt-dlp) program.

## Good places to start

- [components/srcdoc-iframe-builder.vue](components/srcdoc-iframe-builder.vue) writes the lighter embed code. The live version is the [embed builder](https://vumbnail.com/embed-builder/).
- [components/home-examples.vue](components/home-examples.vue) writes the samples on the home page for the visitor's own videos. For current code, use the [examples](../examples/README.md).
- [pages/examples/[...slug].astro](pages/examples/%5B...slug%5D.astro) makes a page from each README in the examples folder. The folder's name becomes the address, so keep one README for each example.

## Where next

- [Helpers](../helpers/README.md) that these pages use
- [Vumbnail docs](https://vumbnail.com/docs/), the current guides
- [About this repository](../README.md)
