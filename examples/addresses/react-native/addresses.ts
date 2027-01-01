/**
 * Every kind of picture address, one of each.
 *
 * @see {@link https://vumbnail.com/docs/addresses/?lang=native Docs}
 * @see {@link https://vumbnail.com/embed-builder/ Build a new one}
 */
export const addresses = {
  // Vimeo, 640 by 360
  vimeo: "https://vumbnail.com/466491.jpg",

  // Vimeo, cut to 4:3
  vimeoMedium: "https://vumbnail.com/466491_medium.jpg",
  vimeoSmall: "https://vumbnail.com/466491_small.jpg",

  // YouTube, 480 by 360. Crop it in a 16:9 box
  youtube: "https://vumbnail.com/Y-rmzh0PI3c.jpg",

  // YouTube, 320 by 180, no bars
  youtubeWide: "https://vumbnail.com/Y-rmzh0PI3c_mqdefault.jpg",

  // YouTube playlist, first video
  playlist: "https://vumbnail.com/playlist?list=PLAYLIST_ID.jpg",

  // A whole link works too
  wholeLink: "https://vumbnail.com/https://vimeo.com/466491",
};
