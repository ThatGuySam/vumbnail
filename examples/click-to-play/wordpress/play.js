/**
 * Swaps each poster for its player when someone presses play.
 *
 * @see {@link https://vumbnail.com/docs/click-to-play/?lang=php Docs}
 * @see {@link https://vumbnail.com/embed-builder/ Build a new one}
 */
document.addEventListener("click", function (event) {
  const button = event.target.closest("[data-player]");
  if (!button) return;
  const player = document.createElement("iframe");
  player.src = button.dataset.player;
  player.title = button.getAttribute("aria-label");
  player.width = "640";
  player.height = "360";
  player.allow = "autoplay; fullscreen; picture-in-picture";
  button.replaceWith(player);
  player.focus();
});
