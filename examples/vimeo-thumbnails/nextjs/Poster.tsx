import Image from "next/image";

/**
 * Shows a video's still picture.
 *
 * @see {@link https://vumbnail.com/examples/vimeo-thumbnails/?lang=next Docs}
 * @see {@link https://vumbnail.com/embed-builder/ Build a new one}
 */
export function Poster() {
  return (
    <picture>
      <source
        srcSet="https://vumbnail.com/466491_small.jpg 100w,
                https://vumbnail.com/466491_medium.jpg 200w,
                https://vumbnail.com/466491.jpg 640w"
        sizes="(max-width: 640px) 100vw, 640px"
      />
      <Image
        unoptimized
        src="https://vumbnail.com/466491.jpg"
        alt="Drifters of the deep"
        width={640}
        height={360}
        loading="eager"
        style={{ width: "100%", maxWidth: 640, height: "auto", aspectRatio: "16 / 9", objectFit: "cover" }}
      />
    </picture>
  );
}
