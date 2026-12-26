// React 19 moves these into the page's head.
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
