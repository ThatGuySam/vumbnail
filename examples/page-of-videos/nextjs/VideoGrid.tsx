import Image from "next/image";

/** One video. */
type Video = {
  /** The Vimeo or YouTube video id. */
  id: string;
  /** The video's title, for screen readers. */
  title: string;
  /** The page the picture opens. */
  href: string;
};

const videos: Video[] = [
  { id: "466491", title: "Drifters of the deep", href: "https://vimeo.com/466491" },
  {
    id: "Y-rmzh0PI3c",
    title: "Cosmos Laundromat",
    href: "https://www.youtube.com/watch?v=Y-rmzh0PI3c",
  },
  { id: "238843230", title: "The Daily Dweebs", href: "https://vimeo.com/238843230" },
  { id: "62797652", title: "Panning across Messier 77", href: "https://vimeo.com/62797652" },
];

function VideoCard({ id, title, href }: Video) {
  return (
    <li>
      <a href={href}>
        <Image
          unoptimized
          src={`https://vumbnail.com/${id}.jpg`}
          alt={`Watch ${title}`}
          width={640}
          height={360}
          loading="lazy"
          style={{
            display: "block",
            width: "100%",
            height: "auto",
            aspectRatio: "16 / 9",
            objectFit: "cover",
          }}
        />
      </a>
    </li>
  );
}

/**
 * Shows a grid of videos. Each picture opens its video.
 *
 * @see {@link https://vumbnail.com/docs/page-of-videos/?lang=next Docs}
 * @see {@link https://vumbnail.com/embed-builder/ Build a new one}
 */
export function VideoGrid() {
  return (
    <ul
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(min(240px, 100%), 1fr))",
        gap: 16,
        margin: 0,
        padding: 0,
        listStyle: "none",
      }}
    >
      {videos.map(function (video) {
        return <VideoCard key={video.id} {...video} />;
      })}
    </ul>
  );
}
