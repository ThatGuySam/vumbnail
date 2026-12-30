# Click to play

Show a picture first. Load the video player only when someone presses it.

**[Read the full guide on vumbnail.com](https://vumbnail.com/docs/click-to-play/)** or [build an embed for your own video](https://vumbnail.com/embed-builder/).

<img src="https://vumbnail.com/466491.jpg" alt="A pink jellyfish in deep blue water" width="480">

Picture: [Drifters of the deep](https://vimeo.com/466491), Eugenia Loli, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).

## Copy this

From [html/player.html](html/player.html):

```html
<style>
  .play {
    display: inline-grid;
    padding: 0;
    border: 0;
    background: none;
    cursor: pointer;
  }
  .play > * { grid-area: 1 / 1; }
  .play img { max-width: 100%; height: auto; }
  .play svg { place-self: center; }
</style>

<!--
  Shows a video's poster and loads the player only when someone presses play.

  Docs: https://vumbnail.com/docs/click-to-play/
  Build a new one: https://vumbnail.com/embed-builder/
-->
<button
  class="play"
  type="button"
  data-player="https://player.vimeo.com/video/466491?autoplay=1"
  aria-label="Play Drifters of the deep"
>
  <img src="https://vumbnail.com/466491.jpg" alt=""
    width="640" height="360">
  <svg viewBox="0 0 64 64" width="64" height="64" aria-hidden="true">
    <circle cx="32" cy="32" r="32" fill="#000" fill-opacity="0.7" />
    <path d="M25 20v24l21-12z" fill="#fff" />
  </svg>
</button>

<script>
  document.addEventListener("click", function (event) {
    const button = event.target.closest("[data-player]");
    if (!button) return;
    const player = document.createElement("iframe");
    player.src = button.dataset.player;
    player.title = button.getAttribute("aria-label");
    player.width = "640";
    player.height = "360";
    player.allow = "autoplay; fullscreen; picture-in-picture";
    button.replaceWith(player);
    player.focus();
  });
</script>
```

## Files here

| Platform | Files |
| --- | --- |
| [HTML](../html/README.md) | [html/player.html](html/player.html) |
| [React](../react/README.md) | [react/VideoPlayer.tsx](react/VideoPlayer.tsx) |
| [Next.js](../nextjs/README.md) | [nextjs/VideoPlayer.tsx](nextjs/VideoPlayer.tsx) |
| [Vue](../vue/README.md) | [vue/VideoPlayer.vue](vue/VideoPlayer.vue) |
| [Astro](../astro/README.md) | [astro/VideoPlayer.astro](astro/VideoPlayer.astro) |
| [Swift](../ios/README.md) | [swift/ClickToPlay.swift](swift/ClickToPlay.swift) |
| [Kotlin](../android/README.md) | [kotlin/ClickToPlay.kt](kotlin/ClickToPlay.kt) |
| [Flutter](../flutter/README.md) | [flutter/click_to_play.dart](flutter/click_to_play.dart) |
| [React Native](../react-native/README.md) | [react-native/VideoPlayer.tsx](react-native/VideoPlayer.tsx) |
| [WordPress](../wordpress/README.md) | [wordpress/click-to-play.php](wordpress/click-to-play.php)<br>[wordpress/play.css](wordpress/play.css)<br>[wordpress/play.js](wordpress/play.js) |
| [Shopify](../shopify/README.md) | [shopify/click-to-play.liquid](shopify/click-to-play.liquid) |

## What the guide covers

- [Make the picture a button](https://vumbnail.com/docs/click-to-play/#poster)
- [Draw a play mark](https://vumbnail.com/docs/click-to-play/#mark)
- [Name the player's address](https://vumbnail.com/docs/click-to-play/#player)
- [Swap in the player on a press](https://vumbnail.com/docs/click-to-play/#swap)

## What goes wrong

- **The picture shows but the player says the video is unavailable.** The video's owner can limit which sites may play it. That setting is on Vimeo, not here.
- **A phone asks for a second press.** Some browsers block a video that starts with sound. The player then waits for its own play button.

## Where next

- Next example: [Poster on your own video](../video-poster/README.md)
- [All examples](../README.md)
- [About this repository](../../README.md)
- [Vumbnail docs](https://vumbnail.com/docs/)
- [Ask a question](https://github.com/ThatGuySam/vumbnail/discussions)
