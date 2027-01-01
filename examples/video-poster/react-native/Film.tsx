import { useVideoPlayer, VideoView } from "expo-video";
import { useState } from "react";
import { Image, Pressable } from "react-native";

const file = "https://example.com/films/caminandes-3.mp4";
const frame = { width: "100%", aspectRatio: 16 / 9 } as const;

/**
 * Plays your own video file, with a poster from Vumbnail.
 *
 * @see {@link https://vumbnail.com/docs/video-poster/?lang=native Docs}
 * @see {@link https://vumbnail.com/embed-builder/ Build a new one}
 */
export function Film() {
  const [started, setStarted] = useState(false);

  if (started) {
    return <FilmPlayer />;
  }

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Play Drifters of the deep"
      onPress={() => setStarted(true)}
    >
      <Image source={{ uri: "https://vumbnail.com/466491.jpg" }} style={frame} />
    </Pressable>
  );
}

function FilmPlayer() {
  const player = useVideoPlayer(file, (film) => {
    film.play();
  });
  return <VideoView player={player} style={frame} />;
}
