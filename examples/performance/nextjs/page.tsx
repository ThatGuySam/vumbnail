import Image from "next/image";

/**
 * Lists videos. The first picture loads at once and the rest wait.
 *
 * @see {@link https://vumbnail.com/docs/performance/?lang=next Docs}
 * @see {@link https://vumbnail.com/embed-builder/ Build a new one}
 */
export default function Page() {
  return (
    <>
      {/* Top of the page */}
      <Image
        unoptimized
        src="https://vumbnail.com/466491.jpg"
        alt="Drifters of the deep"
        width={640}
        height={360}
        loading="eager"
        fetchPriority="high"
      />

      {/* Further down. Lazy is what next/image does by default. */}
      <Image
        unoptimized
        src="https://vumbnail.com/238843230.jpg"
        alt="The Daily Dweebs"
        width={640}
        height={360}
      />
    </>
  );
}
