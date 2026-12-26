import { FlatList, Image } from "react-native";

type Video = { id: string; title: string };

function Thumbnail({ id, title }: Video) {
  return (
    <Image
      source={{ uri: `https://vumbnail.com/${id}.jpg` }}
      style={{ width: "100%", aspectRatio: 16 / 9 }}
      resizeMode="cover"
      alt={title}
    />
  );
}

export function VideoFeed({ videos }: { videos: Video[] }) {
  return (
    <FlatList
      data={videos}
      initialNumToRender={3}
      keyExtractor={(video) => video.id}
      renderItem={({ item }) => <Thumbnail {...item} />}
    />
  );
}
