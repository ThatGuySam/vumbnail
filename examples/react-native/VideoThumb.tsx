import { Image } from "react-native";

type VideoThumbProps = { id: string; title: string };

export function VideoThumb({ id, title }: VideoThumbProps) {
  return (
    <Image
      source={{ uri: `https://vumbnail.com/${id}.jpg` }}
      style={{ width: "100%", aspectRatio: 16 / 9 }}
      resizeMode="cover"
      alt={title}
    />
  );
}
