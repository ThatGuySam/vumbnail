import { FlatList, Image, Linking, Pressable, useWindowDimensions } from "react-native";

type Video = { id: string; title: string; href: string };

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
