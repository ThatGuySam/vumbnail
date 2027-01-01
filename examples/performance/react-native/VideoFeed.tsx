import { FlatList, Image } from "react-native";

/** One video. */
type Video = {
  /** The Vimeo or YouTube video id. */
  id: string;
  /** The video's title, for screen readers. */
  title: string;
};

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

/**
 * Lists videos. The first picture loads at once and the rest wait.
 *
 * @see {@link https://vumbnail.com/docs/performance/?lang=native Docs}
 * @see {@link https://vumbnail.com/embed-builder/ Build a new one}
 */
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
