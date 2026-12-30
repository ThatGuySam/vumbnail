# Tests

Tests for the older [server](../api/README.md), written with Vitest.

| File | What it checks | Needs |
| --- | --- | --- |
| [prebuild/url-handling.test.ts](prebuild/url-handling.test.ts) | Which video, size and file ending an address means | Nothing |
| [prebuild/image.test.ts](prebuild/image.test.ts) | That pictures are found on Vimeo and YouTube | Internet access to both sites |
| [postbuild/error.test.ts](postbuild/error.test.ts) | The reply for an address it cannot read | The [server's settings](../api/README.md#settings-it-needs) |
| [animated.js](animated.js) | Older video tests. They use AVA, which is not part of the test commands. | |

Run these from the top of the repository:

```sh
pnpm test-prebuild
pnpm test-postbuild
```

`url-handling.test.ts` is also the quickest way to see [which addresses the server understands](../helpers/url.ts).

## Where next

- [Helpers](../helpers/README.md), the code under test
- [Every address the live site answers](https://vumbnail.com/docs/addresses/)
- [About this repository](../README.md)
