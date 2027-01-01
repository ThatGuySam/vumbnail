// Share link: https://vimeo.com/VIDEO_ID/HASH
const id = "VIDEO_ID";
const hash = "HASH";

/**
 * Shows an unlisted video's poster and its player.
 *
 * @see {@link https://vumbnail.com/examples/unlisted-vimeo-thumbnails/?lang=react Docs}
 * @see {@link https://vumbnail.com/embed-builder/ Build a new one}
 */
export function UnlistedVideo() {
  return (
    <>
      <img
        src={`https://vumbnail.com/${id}:${hash}.jpg`}
        alt="Describe the video"
        width={640}
        height={360}
      />
      <iframe
        src={`https://player.vimeo.com/video/${id}?h=${hash}`}
        title="Describe the video"
        width={640}
        height={360}
        allow="fullscreen; picture-in-picture"
      />
    </>
  );
}
