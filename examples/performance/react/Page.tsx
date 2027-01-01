/**
 * Lists videos. The first picture loads at once and the rest wait.
 *
 * @see {@link https://vumbnail.com/docs/performance/?lang=react Docs}
 * @see {@link https://vumbnail.com/embed-builder/ Build a new one}
 */
export function Page() {
  return (
    <>
      {/* Top of the page */}
      <img
        src="https://vumbnail.com/466491.jpg"
        alt="Drifters of the deep"
        width={640}
        height={360}
        fetchPriority="high"
      />

      {/* Further down the page */}
      <img
        src="https://vumbnail.com/238843230.jpg"
        alt="The Daily Dweebs"
        width={640}
        height={360}
        loading="lazy"
      />
    </>
  );
}
