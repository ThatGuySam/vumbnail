import Image from "next/image";

// https://www.youtube.com/watch?v=Y-rmzh0PI3c
const id = "Y-rmzh0PI3c";

/**
 * Shows a YouTube video's thumbnail.
 *
 * @see {@link https://vumbnail.com/examples/youtube-thumbnails/?lang=next Docs}
 * @see {@link https://vumbnail.com/embed-builder/ Build a new one}
 */
export function YouTubeThumb() {
  return (
    <picture>
      <source
        srcSet={`https://vumbnail.com/${id}_mqdefault.jpg 320w, https://vumbnail.com/${id}.jpg 480w`}
        sizes="(max-width: 480px) 100vw, 480px"
      />
      <Image
        unoptimized
        src={`https://vumbnail.com/${id}.jpg`}
        alt="Cosmos Laundromat"
        width={480}
        height={270}
        style={{ width: "100%", maxWidth: 480, height: "auto", aspectRatio: "16 / 9", objectFit: "cover" }}
      />
    </picture>
  );
}
