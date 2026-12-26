<?php
// In a theme template. The [video] shortcode takes the same settings.
echo wp_video_shortcode( // phpcs:ignore WordPress.Security.EscapeOutput -- WordPress escapes this.
	array(
		'src'     => content_url( 'uploads/caminandes-3.mp4' ),
		'poster'  => 'https://vumbnail.com/466491.jpg',
		'preload' => 'none',
		'width'   => 640,
		'height'  => 360,
	)
);
