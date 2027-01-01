# Email video thumbnails

Most mail programs will not play a video. Send its picture and link it to the video.

**[Read the full guide on vumbnail.com](https://vumbnail.com/docs/email/)** or [build an embed for your own video](https://vumbnail.com/embed-builder/).

<img src="https://vumbnail.com/466491.jpg" alt="A pink jellyfish in deep blue water" width="480">

Picture: [Drifters of the deep](https://vimeo.com/466491), Eugenia Loli, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).

## Copy this

From [message.html](message.html):

```html
<!--
  A poster that opens the video. Email apps cannot play it.

  Docs: https://vumbnail.com/docs/email/
  Build a new one: https://vumbnail.com/embed-builder/
-->
<a href="https://vimeo.com/466491">
  <img
    src="https://vumbnail.com/466491.jpg"
    alt="Watch Drifters of the deep"
    width="600"
    style="display:block;width:100%;max-width:600px;height:auto;border:0"
  >
</a>
```

## Files here

- [message.html](message.html)

## What the guide covers

- [Link the picture](https://vumbnail.com/docs/email/#link)
- [Write the label for people who block pictures](https://vumbnail.com/docs/email/#alt)
- [Set the width twice](https://vumbnail.com/docs/email/#width)
- [For YouTube, pick a size without bars](https://vumbnail.com/docs/email/#youtube)

## What goes wrong

- **The picture does not change after sending.** Mail services often fetch a picture once and keep their own copy.
- **You pay, but the picture may still get a watermark.** Those services fetch it from their own servers and send no site name. A paid plan cannot match them. [Ask on the help board](https://github.com/ThatGuySam/vumbnail/discussions) before a large mailing.
- **You sent an unlisted video.** Its hash is in the picture's address, so every reader has it. Use a public video, or host the picture yourself.

## Official docs

- [Gmail: how images are shown](https://support.google.com/mail/answer/145919)

## Where next

- Next example: [Swift](../ios/README.md)
- [All examples](../README.md)
- [About this repository](../../README.md)
- [Vumbnail docs](https://vumbnail.com/docs/)
- [Ask a question](https://github.com/ThatGuySam/vumbnail/discussions)
