# Shopify video thumbnails

Show a picture for each Vimeo or YouTube video in a product's media. This is theme code. There is no Vumbnail app in the Shopify App Store.

**[Read the full guide on vumbnail.com](https://vumbnail.com/docs/shopify/)** or [build an embed for your own video](https://vumbnail.com/embed-builder/).

<img src="https://vumbnail.com/466491.jpg" alt="A pink jellyfish in deep blue water" width="480">

Picture: [Drifters of the deep](https://vimeo.com/466491), Eugenia Loli, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).

## Copy this

From [product-videos.liquid](product-videos.liquid):

```liquid
{% comment %}
  Shows a thumbnail for each of a product's videos.

  Docs: https://vumbnail.com/docs/shopify/
  Build a new one: https://vumbnail.com/embed-builder/
{% endcomment %}
{% assign videos = product.media | where: 'media_type', 'external_video' %}
{% for video in videos %}
  <img
    src="https://vumbnail.com/{{ video.external_id }}.jpg"
    alt="{{ video.alt | escape }}"
    width="640"
    height="360"
    loading="lazy"
    style="width: 100%; height: auto; aspect-ratio: 16 / 9; object-fit: cover"
  >
{% endfor %}
```

## Files here

- [product-videos.liquid](product-videos.liquid)

## What the guide covers

- [Choose where the code goes](https://vumbnail.com/docs/shopify/#place)
- [Find the product's videos](https://vumbnail.com/docs/shopify/#find)
- [Use the id Shopify gives you](https://vumbnail.com/docs/shopify/#address)
- [Reuse the media's alt text](https://vumbnail.com/docs/shopify/#alt)
- [Crop for YouTube](https://vumbnail.com/docs/shopify/#crop)

## What goes wrong

- **Nothing shows.** The product has no Vimeo or YouTube video in its media. A video file uploaded to Shopify is a different type.

## More Shopify examples

- [Quickstart](../quickstart/README.md): [shopify/custom-liquid-block.liquid](../quickstart/shopify/custom-liquid-block.liquid)
- [Image addresses and sizes](../addresses/README.md): [shopify/custom-liquid-block.liquid](../addresses/shopify/custom-liquid-block.liquid)
- [Unlisted and private videos](../private-videos/README.md): [shopify/custom-liquid-block.liquid](../private-videos/shopify/custom-liquid-block.liquid)
- [A page of videos](../page-of-videos/README.md): [shopify/product-videos.liquid](../page-of-videos/shopify/product-videos.liquid)
- [Click to play](../click-to-play/README.md): [shopify/click-to-play.liquid](../click-to-play/shopify/click-to-play.liquid)
- [Poster on your own video](../video-poster/README.md): [shopify/film.liquid](../video-poster/shopify/film.liquid)
- [YouTube thumbnails](../youtube-thumbnails/README.md): [shopify/custom-liquid-block.liquid](../youtube-thumbnails/shopify/custom-liquid-block.liquid)
- [Vimeo thumbnails](../vimeo-thumbnails/README.md): [shopify/custom-liquid-block.liquid](../vimeo-thumbnails/shopify/custom-liquid-block.liquid)
- [Unlisted Vimeo thumbnails](../unlisted-vimeo-thumbnails/README.md): [shopify/custom-liquid-block.liquid](../unlisted-vimeo-thumbnails/shopify/custom-liquid-block.liquid)
- [Performance and caching](../performance/README.md): [shopify/theme-section.liquid](../performance/shopify/theme-section.liquid)
- [Errors and missing videos](../missing-videos/README.md): [shopify/check-browser.js](../missing-videos/shopify/check-browser.js)

## Official docs

- [Shopify: external_video](https://shopify.dev/docs/api/liquid/objects/external_video)
- [Shopify: product media](https://shopify.dev/docs/api/liquid/objects/media)
- [Shopify: edit theme code](https://help.shopify.com/en/manual/online-store/themes/theme-structure/extend/edit-theme-code)

## Where next

- Next example: [Webflow](../webflow/README.md)
- [All examples](../README.md)
- [About this repository](../../README.md)
- [Vumbnail docs](https://vumbnail.com/docs/)
- [Ask a question](https://github.com/ThatGuySam/vumbnail/discussions)
