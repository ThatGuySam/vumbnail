<?php
add_action( 'wp_head', 'mysite_video_og_image' );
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
