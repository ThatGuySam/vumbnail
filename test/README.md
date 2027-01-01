# Tests

Tests for the older [server](../api/README.md), written with Vitest.

| File | What it checks | Needs |
| --- | --- | --- |
| [prebuild/url-handling.test.ts](prebuild/url-handling.test.ts) | Which video, size and file ending an address means | Nothing |
| [prebuild/parse-video-url.test.ts](prebuild/parse-video-url.test.ts) | That a harmful video link can't hang the server, and ordinary links still work | Nothing |
| [prebuild/video-reference-input.test.ts](prebuild/video-reference-input.test.ts) | Typing in the website's video box | Nothing |
| [prebuild/node-version.test.ts](prebuild/node-version.test.ts) | That `.nvmrc` matches `package.json` | Nothing |
| [prebuild/image.test.ts](prebuild/image.test.ts) | That pictures are found on Vimeo and YouTube | Internet access to both sites |
| [postbuild/error.test.ts](postbuild/error.test.ts) | The reply for an address it cannot read | The [server's settings](../api/README.md#settings-it-needs) |
| [postbuild/home-styles.test.ts](postbuild/home-styles.test.ts) | That the home page keeps its heading styles | A finished `pnpm build` |
| [python/test_format_errors.py](python/test_format_errors.py) | That a bad format gets a 400 reply from both Python endpoints | Python, with `requirements.txt` installed |
| [animated.js](animated.js) | Older video tests. They use AVA, which is not part of the test commands. | |

Run these from the top of the repository:

```sh
pnpm test-prebuild
pnpm test-postbuild
python -m unittest discover test/python
```

`url-handling.test.ts` is also the quickest way to see [which addresses the server understands](../helpers/url.ts).

## Where next

- [Helpers](../helpers/README.md), the code under test
- [Every address the live site answers](https://vumbnail.com/docs/addresses/)
- [About this repository](../README.md)
