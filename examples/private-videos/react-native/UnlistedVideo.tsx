import { Button, Image, Linking, View } from "react-native";

// Share link: https://vimeo.com/VIDEO_ID/HASH
const id = "VIDEO_ID";
const hash = "HASH";

export function UnlistedVideo() {
  return (
    <View>
      <Image
        source={{ uri: `https://vumbnail.com/${id}:${hash}.jpg` }}
        style={{ width: "100%", aspectRatio: 16 / 9 }}
        alt="Describe the video"
      />
      <Button
        title="Watch the video"
        onPress={() => Linking.openURL(`https://player.vimeo.com/video/${id}?h=${hash}`)}
      />
    </View>
  );
}
