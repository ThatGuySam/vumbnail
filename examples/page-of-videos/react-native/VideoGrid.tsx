import { FlatList, Image, Linking, Pressable, useWindowDimensions } from "react-native";

/** One video. */
type Video = {
  /** The Vimeo or YouTube video id. */
  id: string;
  /** The video's title, for screen readers. */
  title: string;
  /** The page the picture opens. */
  href: string;
};

/**
 * Shows a grid of videos. Each picture opens its video.
 *
 * @see {@link https://vumbnail.com/docs/page-of-videos/?lang=native Docs}
 * @see {@link https://vumbnail.com/embed-builder/ Build a new one}
 */
export function VideoGrid({ videos }: { videos: Video[] }) {
  const { width } = useWindowDimensions();
  const columns = Math.max(1, Math.floor(width / 240));

  return (
    <FlatList
      key={columns}
      numColumns={columns}
      data={videos}
      keyExtractor={(video) => video.id}
      renderItem={({ item }) => (
        <Pressable
          accessibilityRole="link"
          accessibilityLabel={`Watch ${item.title}`}
          onPress={() => Linking.openURL(item.href)}
          style={{ width: width / columns, padding: 8 }}
        >
          <Image
            source={{ uri: `https://vumbnail.com/${item.id}.jpg` }}
            style={{ width: "100%", aspectRatio: 16 / 9 }}
            resizeMode="cover"
          />
        </Pressable>
      )}
    />
  );
}
