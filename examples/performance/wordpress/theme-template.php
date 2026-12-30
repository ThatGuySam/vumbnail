<?php
/**
 * The first picture loads at once and the rest wait.
 *
 * @link https://vumbnail.com/docs/performance/?lang=php Docs
 * @link https://vumbnail.com/embed-builder/ Build a new one
 */
?>

<?php // Top of the page ?>
<img
  src="https://vumbnail.com/466491.jpg"
  alt="Drifters of the deep"
  width="640"
  height="360"
  fetchpriority="high"
>

<?php // Further down the page ?>
<img
  src="https://vumbnail.com/238843230.jpg"
  alt="The Daily Dweebs"
  width="640"
  height="360"
  loading="lazy"
>
