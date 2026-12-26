import { useState } from "react";
import { Image, Pressable, StyleSheet, View } from "react-native";
import { WebView } from "react-native-webview";

type VideoPlayerProps = { id: string; title: string };

export function VideoPlayer({ id, title }: VideoPlayerProps) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <View style={{ width: "100%", aspectRatio: 16 / 9 }}>
        <WebView
          source={{ uri: `https://player.vimeo.com/video/${id}?autoplay=1` }}
          allowsInlineMediaPlayback
          allowsFullscreenVideo
          mediaPlaybackRequiresUserAction={false}
        />
      </View>
    );
  }

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Play ${title}`}
      onPress={() => setPlaying(true)}
      style={styles.frame}
    >
      <Image
        source={{ uri: `https://vumbnail.com/${id}.jpg` }}
        style={StyleSheet.absoluteFill}
        resizeMode="cover"
      />
      <View style={styles.mark}>
        <View style={styles.triangle} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  frame: { width: "100%", aspectRatio: 16 / 9, alignItems: "center", justifyContent: "center" },
  mark: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(0, 0, 0, 0.7)",
  },
  triangle: {
    marginLeft: 7,
    borderTopWidth: 12,
    borderBottomWidth: 12,
    borderLeftWidth: 21,
    borderTopColor: "transparent",
    borderBottomColor: "transparent",
    borderLeftColor: "#fff",
  },
});
