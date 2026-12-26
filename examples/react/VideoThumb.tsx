type VideoThumbProps = { id: string; title: string };

export function VideoThumb({ id, title }: VideoThumbProps) {
  return (
    <img
      src={`https://vumbnail.com/${id}.jpg`}
      alt={title}
      width={640}
      height={360}
      loading="lazy"
      style={{
        aspectRatio: "16 / 9",
        objectFit: "cover",
        width: "100%",
        height: "auto",
      }}
    />
  );
}
