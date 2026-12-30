/**
 * Every kind of picture address, one of each.
 *
 * @see {@link https://vumbnail.com/docs/addresses/?lang=react Docs}
 * @see {@link https://vumbnail.com/embed-builder/ Build a new one}
 */
export function Addresses() {
  return (
    <>
      {/* Vimeo, 640 by 360 */}
      <img
        src="https://vumbnail.com/466491.jpg"
        width={640} height={360} alt="Drifters of the deep"
      />
      {/* Vimeo, cut to 4:3 */}
      <img
        src="https://vumbnail.com/466491_medium.jpg"
        width={200} height={150} alt="Drifters of the deep"
      />
      <img
        src="https://vumbnail.com/466491_small.jpg"
        width={100} height={75} alt="Drifters of the deep"
      />
      {/* YouTube, 480 by 360, bars cropped off */}
      <img
        src="https://vumbnail.com/Y-rmzh0PI3c.jpg"
        width={640} height={360} alt="Cosmos Laundromat"
        style={{ aspectRatio: "16 / 9", objectFit: "cover" }}
      />
      {/* YouTube, 320 by 180, no bars */}
      <img
        src="https://vumbnail.com/Y-rmzh0PI3c_mqdefault.jpg"
        width={320} height={180} alt="Cosmos Laundromat"
      />
      {/* YouTube playlist, first video */}
      <img
        src="https://vumbnail.com/playlist?list=PLAYLIST_ID.jpg"
        width={480} height={360} alt="First video in the playlist"
      />
      {/* A whole link works too */}
      <img
        src="https://vumbnail.com/https://vimeo.com/466491"
        width={640} height={360} alt="Drifters of the deep"
      />
    </>
  );
}
