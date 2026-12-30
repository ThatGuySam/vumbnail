<?php
/**
 * Plays your own video file, with a poster from Vumbnail. The [video]
 * shortcode takes the same settings.
 *
 * @link https://vumbnail.com/docs/video-poster/?lang=php Docs
 * @link https://vumbnail.com/embed-builder/ Build a new one
 */
echo wp_video_shortcode( // phpcs:ignore WordPress.Security.EscapeOutput -- WordPress escapes this.
	array(
		'src'     => content_url( 'uploads/caminandes-3.mp4' ),
		'poster'  => 'https://vumbnail.com/466491.jpg',
		'preload' => 'none',
		'width'   => 640,
		'height'  => 360,
	)
);
