# Canary Worker

A small Cloudflare Worker that passes every request on to a test copy of the older Vumbnail site. It is a short, readable example of a Worker that answers with another site. The live [vumbnail.com](https://vumbnail.com/) does not need it.

## Files here

| File | What it does |
| --- | --- |
| [src/index.js](src/index.js) | Changes the host in the address, then fetches it |
| [package.json](package.json) | Build and local run commands. The code comes from 2022, so expect to update its packages. |

## Where next

- [Cloudflare: respond with another site](https://developers.cloudflare.com/workers/examples/respond-with-another-site/)
- [Vumbnail examples](../../examples/README.md)
- [About this repository](../../README.md)
