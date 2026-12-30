<?php
/**
 * Plugin Name: Video Thumbs
 * Description: Adds the [mysite_video_thumb] shortcode.
 * Version: 1.0.0
 * Requires at least: 5.9
 * Requires PHP: 7.4
 * License: GPL-2.0-or-later
 */

defined( 'ABSPATH' ) || exit;

add_action( 'init', 'mysite_register_video_thumb' );
function mysite_register_video_thumb() {
	add_shortcode( 'mysite_video_thumb', 'mysite_video_thumb' );
}

/**
 * Turns the shortcode into a video's thumbnail.
 *
 * @link https://vumbnail.com/docs/wordpress/ Docs
 * @link https://vumbnail.com/embed-builder/ Build a new one
 */
function mysite_video_thumb( $atts ) {
	$atts = shortcode_atts(
		array(
			'id'  => '',
			'alt' => '',
		),
		$atts,
		'mysite_video_thumb'
	);

	if ( ! preg_match( '/^[A-Za-z0-9_-]+(:[A-Za-z0-9]+)?$/', $atts['id'] ) ) {
		return '';
	}

	return sprintf(
		'<img src="%s" alt="%s" width="640" height="360">',
		esc_url( 'https://vumbnail.com/' . $atts['id'] . '.jpg' ),
		esc_attr( $atts['alt'] )
	);
}
