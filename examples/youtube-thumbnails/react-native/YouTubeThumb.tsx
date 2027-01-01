import { Image } from "react-native";

// https://www.youtube.com/watch?v=Y-rmzh0PI3c
const id = "Y-rmzh0PI3c";

/**
 * Shows a YouTube video's thumbnail.
 *
 * @see {@link https://vumbnail.com/examples/youtube-thumbnails/?lang=native Docs}
 * @see {@link https://vumbnail.com/embed-builder/ Build a new one}
 */
export function YouTubeThumb() {
  return (
    <Image
      source={{ uri: `https://vumbnail.com/${id}.jpg` }}
      style={{ width: "100%", aspectRatio: 16 / 9 }}
      resizeMode="cover"
      alt="Cosmos Laundromat"
    />
  );
}
