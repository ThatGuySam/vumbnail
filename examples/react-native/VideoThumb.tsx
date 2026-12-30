import { Image } from "react-native";

/** The video to show. */
type VideoThumbProps = {
  /** The Vimeo or YouTube video id. */
  id: string;
  /** The video's title, for screen readers. */
  title: string;
};

/**
 * Shows a video's thumbnail in a 16:9 box.
 *
 * @see {@link https://vumbnail.com/docs/react-native/ Docs}
 * @see {@link https://vumbnail.com/embed-builder/ Build a new one}
 */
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
