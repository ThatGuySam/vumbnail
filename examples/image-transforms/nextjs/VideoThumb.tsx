import Image from "next/image";

/** The video to show. */
type VideoThumbProps = {
  /** The Vimeo or YouTube video id. */
  id: string;
  /** The video's title, for screen readers. */
  title: string;
};

/**
 * Shows a thumbnail that Next.js resizes.
 *
 * @see {@link https://vumbnail.com/examples/image-transforms/ Docs}
 * @see {@link https://vumbnail.com/embed-builder/ Build a new one}
 */
export function VideoThumb({ id, title }: VideoThumbProps) {
  return (
    <Image
      src={`https://vumbnail.com/${id}.jpg`}
      alt={title}
      width={640}
      height={360}
      sizes="(max-width: 640px) 100vw, 640px"
      style={{ width: "100%", maxWidth: 640, height: "auto", aspectRatio: "16 / 9", objectFit: "cover" }}
    />
  );
}
