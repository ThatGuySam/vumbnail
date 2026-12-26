import type { Metadata } from "next";

export const metadata: Metadata = {
  openGraph: {
    images: [
      {
        url: "https://vumbnail.com/466491.jpg",
        width: 640,
        height: 360,
        alt: "Drifters of the deep",
      },
    ],
  },
  twitter: { card: "summary_large_image" },
};

export default function Page() {
  return <h1>Drifters of the deep</h1>;
}
