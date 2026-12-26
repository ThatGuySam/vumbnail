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
