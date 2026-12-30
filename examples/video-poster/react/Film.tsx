/**
 * Plays your own video file, with a poster from Vumbnail.
 *
 * @see {@link https://vumbnail.com/docs/video-poster/?lang=react Docs}
 * @see {@link https://vumbnail.com/embed-builder/ Build a new one}
 */
export function Film() {
  return (
    <video
      controls
      preload="none"
      width={640}
      height={360}
      poster="https://vumbnail.com/466491.jpg"
      src="/films/caminandes-3.mp4"
    />
  );
}
