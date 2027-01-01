<?php
add_action( 'wp_head', 'mysite_video_og_image' );
/**
 * Adds the picture people see when they share the page.
 *
 * @link https://vumbnail.com/docs/link-previews-and-servers/?lang=php Docs
 * @link https://vumbnail.com/embed-builder/ Build a new one
 */
function mysite_video_og_image() {
	$id = is_singular() ? get_post_meta( get_queried_object_id(), 'mysite_video_id', true ) : '';
	if ( ! $id ) {
		return;
	}
	printf(
		'<meta property="og:image" content="%s">' . "\n",
		esc_url( 'https://vumbnail.com/' . $id . '.jpg' )
	);
}
