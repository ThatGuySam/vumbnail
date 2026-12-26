import Image from "next/image";

type VideoThumbProps = { id: string; title: string };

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
