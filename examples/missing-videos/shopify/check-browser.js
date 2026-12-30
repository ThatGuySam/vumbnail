/**
 * Checks whether a video has a picture. host is "vimeo" or "youtube".
 *
 * @see {@link https://vumbnail.com/docs/missing-videos/?lang=liquid Docs}
 * @see {@link https://vumbnail.com/embed-builder/ Build a new one}
 */
function checkVideo(id, host, done) {
  const size = host === "vimeo" ? "small" : "mqdefault";
  const picture = new Image();
  picture.onload = function () {
    done(picture.naturalWidth !== 640);
  };
  picture.onerror = function () {
    done(false);
  };
  picture.src = `https://vumbnail.com/${id}_${size}.jpg`;
}

checkVideo("466491", "vimeo", function (found) {
  console.log(found ? "Picture found" : "No picture");
});
