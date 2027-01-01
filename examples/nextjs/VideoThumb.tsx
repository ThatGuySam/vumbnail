import Image from "next/image";

/** The video to show. */
type VideoThumbProps = {
  /** The Vimeo or YouTube video id. */
  id: string;
  /** The video's title, for screen readers. */
  title: string;
};

/**
 * Shows a video's thumbnail in a 16:9 box.
 *
 * @see {@link https://vumbnail.com/docs/nextjs/ Docs}
 * @see {@link https://vumbnail.com/embed-builder/ Build a new one}
 */
export function VideoThumb({ id, title }: VideoThumbProps) {
  return (
    <Image
      unoptimized
      src={`https://vumbnail.com/${id}.jpg`}
      alt={title}
      width={640}
      height={360}
      style={{
        aspectRatio: "16 / 9",
        objectFit: "cover",
        width: "100%",
        height: "auto",
      }}
    />
  );
}
