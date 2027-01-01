# How to fix “Reduce unused JavaScript” on YouTube videos

Fix the Reduce unused JavaScript warning for YouTube videos in Lighthouse by loading the player only after a click.

**[Read the full guide on vumbnail.com](https://vumbnail.com/examples/srcdoc-iframe-for-lighthouse/)** or [build an embed for your own video](https://vumbnail.com/embed-builder/).

<img src="https://vumbnail.com/Y-rmzh0PI3c_maxresdefault.jpg" alt="A rainbow cloud over a dark hill, with the title Cosmos Laundromat" width="480">

Picture: [Cosmos Laundromat: First Cycle](https://www.youtube.com/watch?v=Y-rmzh0PI3c), Blender Foundation, gooseberry.blender.org, [CC BY](https://creativecommons.org/licenses/by/4.0/).

## Copy this

From [embed.html](embed.html):

```html
<!--
  Shows a video's poster and loads the player only when someone presses play.

  Docs: https://vumbnail.com/examples/srcdoc-iframe-for-lighthouse/
  Build a new one: https://vumbnail.com/embed-builder/
-->
<iframe
  title="Cosmos Laundromat"
  width="640"
  height="360"
  style="display: block; width: 100%; max-width: 640px; height: auto; aspect-ratio: 16/9; border: 0"
  allow="autoplay; fullscreen; picture-in-picture"
  allowfullscreen
  srcdoc="
    <style>
      body { margin: 0 }
      a { display: grid; place-items: center; height: 100vh }
      img { position: absolute; width: 100%; height: 100%; object-fit: cover }
      svg { position: relative; padding: 12px 20px; background: #ff4936; color: #1d0810 }
    </style>
    <a
      href='https://www.youtube-nocookie.com/embed/Y-rmzh0PI3c?autoplay=1&amp;mute=1&amp;playsinline=1'
      referrerpolicy='strict-origin-when-cross-origin'
      aria-label='Play Cosmos Laundromat'
    >
      <img src='https://vumbnail.com/Y-rmzh0PI3c.jpg' alt=''>
      <svg width='24' height='24' viewBox='0 0 24 24' aria-hidden='true'>
        <path fill='currentColor' d='M5 2L22 12 5 22Z'/>
      </svg>
    </a>
  "
></iframe>
```

## Files here

- [embed.html](embed.html)

## What the guide covers

- [Why Lighthouse complains](https://vumbnail.com/examples/srcdoc-iframe-for-lighthouse/#why)
- [Fill the iframe yourself](https://vumbnail.com/examples/srcdoc-iframe-for-lighthouse/#frame)
- [Show the video's picture](https://vumbnail.com/examples/srcdoc-iframe-for-lighthouse/#poster)
- [Link to the real player](https://vumbnail.com/examples/srcdoc-iframe-for-lighthouse/#player)
- [Compare the two](https://vumbnail.com/examples/srcdoc-iframe-for-lighthouse/#compare)
- [Get the code for your video](https://vumbnail.com/examples/srcdoc-iframe-for-lighthouse/#build)

## What goes wrong

- **The video needs a second press.** The browser blocked autoplay. This is up to the browser's [autoplay rules](https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Autoplay).
- **YouTube shows error 153.** YouTube was not told which site the player is on. Look for a `no-referrer` or `same-origin` referrer policy on your page and change it to `strict-origin-when-cross-origin`.
- **The code breaks when you edit it.** Everything inside `srcdoc` sits between double quotes. Use single quotes in there.

## Where next

- Next example: [HTML](../html/README.md)
- [All examples](../README.md)
- [About this repository](../../README.md)
- [Vumbnail docs](https://vumbnail.com/docs/)
- [Ask a question](https://github.com/ThatGuySam/vumbnail/discussions)
