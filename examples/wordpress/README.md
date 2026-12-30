# WordPress video thumbnails

Paste the picture's address into an Image block. Use HTML or a shortcode for more control.

**[Read the full guide on vumbnail.com](https://vumbnail.com/docs/wordpress/)** or [build an embed for your own video](https://vumbnail.com/embed-builder/).

<img src="https://vumbnail.com/466491.jpg" alt="A pink jellyfish in deep blue water" width="480">

Picture: [Drifters of the deep](https://vimeo.com/466491), Eugenia Loli, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).

## Copy this

From [custom-html-block.html](custom-html-block.html):

```html
<!--
  Shows a video's thumbnail.

  Docs: https://vumbnail.com/docs/wordpress/
  Build a new one: https://vumbnail.com/embed-builder/
-->
<img
  src="https://vumbnail.com/466491.jpg"
  alt="Drifters of the deep"
  width="640"
  height="360"
  loading="lazy"
>
```

## Files here

- [custom-html-block.html](custom-html-block.html)
- [video-thumbs.php](video-thumbs.php)
- [your-post.txt](your-post.txt)

## What the guide covers

- [Without code: an Image block](https://vumbnail.com/docs/wordpress/#image)
- [Or paste a tag in a Custom HTML block](https://vumbnail.com/docs/wordpress/#block)
- [Or add a shortcode with a small plugin](https://vumbnail.com/docs/wordpress/#shortcode)
- [Register it on init](https://vumbnail.com/docs/wordpress/#register)
- [Check the id first](https://vumbnail.com/docs/wordpress/#check)
- [Escape at the last moment](https://vumbnail.com/docs/wordpress/#escape)
- [Use it in a post](https://vumbnail.com/docs/wordpress/#use)

## What goes wrong

- **An old picture will not go away.** Some image plugins fetch pictures and keep their own copy. Clear the plugin's cache.
- **You pay, but the watermark is still there.** A plugin that fetches from your server sends no site name. Your plan can match the server's fixed public IP address in its place.
- **A YouTube picture has black bars.** Add `style="aspect-ratio: 16 / 9; object-fit: cover"` to the image tag.

## More WordPress examples

- [Quickstart](../quickstart/README.md): [wordpress/custom-html-block.html](../quickstart/wordpress/custom-html-block.html)
- [Image addresses and sizes](../addresses/README.md): [wordpress/custom-html-block.html](../addresses/wordpress/custom-html-block.html)
- [Unlisted and private videos](../private-videos/README.md): [wordpress/custom-html-block.html](../private-videos/wordpress/custom-html-block.html)
- [A page of videos](../page-of-videos/README.md): [wordpress/video-grid.php](../page-of-videos/wordpress/video-grid.php), [wordpress/style.css](../page-of-videos/wordpress/style.css)
- [Click to play](../click-to-play/README.md): [wordpress/click-to-play.php](../click-to-play/wordpress/click-to-play.php), [wordpress/play.css](../click-to-play/wordpress/play.css), [wordpress/play.js](../click-to-play/wordpress/play.js)
- [Poster on your own video](../video-poster/README.md): [wordpress/theme-template.php](../video-poster/wordpress/theme-template.php)
- [YouTube thumbnails](../youtube-thumbnails/README.md): [wordpress/custom-html-block.html](../youtube-thumbnails/wordpress/custom-html-block.html)
- [Vimeo thumbnails](../vimeo-thumbnails/README.md): [wordpress/custom-html-block.html](../vimeo-thumbnails/wordpress/custom-html-block.html)
- [Unlisted Vimeo thumbnails](../unlisted-vimeo-thumbnails/README.md): [wordpress/custom-html-block.html](../unlisted-vimeo-thumbnails/wordpress/custom-html-block.html)
- [Performance and caching](../performance/README.md): [wordpress/theme-template.php](../performance/wordpress/theme-template.php)
- [Errors and missing videos](../missing-videos/README.md): [wordpress/video-exists.php](../missing-videos/wordpress/video-exists.php)

## Official docs

- [WordPress: Image block](https://wordpress.org/documentation/article/image-block/)
- [WordPress: Custom HTML block](https://wordpress.org/documentation/article/custom-html/)
- [WordPress: add_shortcode](https://developer.wordpress.org/reference/functions/add_shortcode/)

## Where next

- Next example: [Shopify](../shopify/README.md)
- [All examples](../README.md)
- [About this repository](../../README.md)
- [Vumbnail docs](https://vumbnail.com/docs/)
- [Ask a question](https://github.com/ThatGuySam/vumbnail/discussions)
