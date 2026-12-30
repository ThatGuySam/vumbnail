# HTML video thumbnails

Four ways to put a video's picture on a page with nothing but HTML and CSS.

**[Read the full guide on vumbnail.com](https://vumbnail.com/docs/html/)** or [build an embed for your own video](https://vumbnail.com/embed-builder/).

<img src="https://vumbnail.com/466491.jpg" alt="A pink jellyfish in deep blue water" width="480">

Picture: [Drifters of the deep](https://vimeo.com/466491), Eugenia Loli, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).

## Files here

- [pictures.html](pictures.html)

## What the guide covers

- [Fill the column](https://vumbnail.com/docs/html/#column)
- [Crop a YouTube picture](https://vumbnail.com/docs/html/#crop)
- [Fill a small box](https://vumbnail.com/docs/html/#srcset)
- [Use it as a background](https://vumbnail.com/docs/html/#background)

## What goes wrong

- **The picture fails only when `crossorigin` is set.** Take the attribute out. Many replies have no cross-origin header, so the browser throws the picture away.
- **The page jumps as pictures load.** The width and height are missing. Add both, even when CSS sets the final size.

## More HTML examples

- [Quickstart](../quickstart/README.md): [html/index.html](../quickstart/html/index.html)
- [Image addresses and sizes](../addresses/README.md): [html/addresses.html](../addresses/html/addresses.html)
- [Unlisted and private videos](../private-videos/README.md): [html/unlisted.html](../private-videos/html/unlisted.html)
- [A page of videos](../page-of-videos/README.md): [html/videos.html](../page-of-videos/html/videos.html)
- [Click to play](../click-to-play/README.md): [html/player.html](../click-to-play/html/player.html)
- [Poster on your own video](../video-poster/README.md): [html/film.html](../video-poster/html/film.html)
- [YouTube thumbnails](../youtube-thumbnails/README.md): [html/youtube.html](../youtube-thumbnails/html/youtube.html)
- [Vimeo thumbnails](../vimeo-thumbnails/README.md): [html/vimeo.html](../vimeo-thumbnails/html/vimeo.html)
- [Unlisted Vimeo thumbnails](../unlisted-vimeo-thumbnails/README.md): [html/unlisted.html](../unlisted-vimeo-thumbnails/html/unlisted.html)
- [Image transforms](../image-transforms/README.md): [html/cloudflare.html](../image-transforms/html/cloudflare.html)
- [Lighter YouTube embed](../srcdoc-iframe-for-lighthouse/README.md): [embed.html](../srcdoc-iframe-for-lighthouse/embed.html)
- [Performance and caching](../performance/README.md): [html/page.html](../performance/html/page.html)
- [Errors and missing videos](../missing-videos/README.md): [html/check-server.ts](../missing-videos/html/check-server.ts), [html/check-browser.js](../missing-videos/html/check-browser.js)

## Official docs

- [MDN: the image element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/img)
- [MDN: responsive images](https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Responsive_images)
- [MDN: object-fit](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/object-fit)

## Where next

- Next example: [React](../react/README.md)
- [All examples](../README.md)
- [About this repository](../../README.md)
- [Vumbnail docs](https://vumbnail.com/docs/)
- [Ask a question](https://github.com/ThatGuySam/vumbnail/discussions)
