import { Image } from "react-native";

export function Poster() {
  return (
    <Image
      source={[
        { uri: "https://vumbnail.com/466491_small.jpg", width: 100, height: 75 },
        { uri: "https://vumbnail.com/466491_medium.jpg", width: 200, height: 150 },
        { uri: "https://vumbnail.com/466491.jpg", width: 640, height: 360 },
      ]}
      style={{ width: "100%", aspectRatio: 16 / 9 }}
      resizeMode="cover"
      alt="Drifters of the deep"
    />
  );
}
