"use client";

import Image from "next/image";
import { useState } from "react";

/** The video to show. */
type VideoPlayerProps = {
  /** The Vimeo video id. */
  id: string;
  /** The video's title, for screen readers. */
  title: string;
};

/**
 * Shows a video's poster and loads the player only when someone presses play.
 *
 * @see {@link https://vumbnail.com/docs/click-to-play/?lang=next Docs}
 * @see {@link https://vumbnail.com/embed-builder/ Build a new one}
 */
export function VideoPlayer({ id, title }: VideoPlayerProps) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <iframe
        src={`https://player.vimeo.com/video/${id}?autoplay=1`}
        title={title}
        width={640}
        height={360}
        allow="autoplay; fullscreen; picture-in-picture"
      />
    );
  }

  return (
    <button
      type="button"
      aria-label={`Play ${title}`}
      onClick={() => setPlaying(true)}
      style={{ display: "inline-grid", padding: 0, border: 0 }}
    >
      <Image
        unoptimized
        src={`https://vumbnail.com/${id}.jpg`}
        alt=""
        width={640}
        height={360}
        style={{ gridArea: "1 / 1", maxWidth: "100%", height: "auto" }}
      />
      <svg
        viewBox="0 0 64 64"
        width={64}
        height={64}
        aria-hidden="true"
        style={{ gridArea: "1 / 1", placeSelf: "center" }}
      >
        <circle cx="32" cy="32" r="32" fill="#000" fillOpacity="0.7" />
        <path d="M25 20v24l21-12z" fill="#fff" />
      </svg>
    </button>
  );
}
