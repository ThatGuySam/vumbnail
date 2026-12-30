/**
 * Adds the picture people see when they share the page. React 19 moves these
 * tags into the head.
 *
 * @see {@link https://vumbnail.com/docs/link-previews-and-servers/?lang=react Docs}
 * @see {@link https://vumbnail.com/embed-builder/ Build a new one}
 */
export function VideoMeta({ id, title }: { id: string; title: string }) {
  return (
    <>
      <meta property="og:image" content={`https://vumbnail.com/${id}.jpg`} />
      <meta property="og:image:width" content="640" />
      <meta property="og:image:height" content="360" />
      <meta property="og:image:alt" content={title} />
      <meta name="twitter:card" content="summary_large_image" />
    </>
  );
}
