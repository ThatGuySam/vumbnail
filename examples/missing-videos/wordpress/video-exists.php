<?php
/**
 * Checks whether a video has a picture.
 *
 * @link https://vumbnail.com/docs/missing-videos/?lang=php Docs
 * @link https://vumbnail.com/embed-builder/ Build a new one
 */
function mysite_video_exists( $id ) {
	$reply = wp_safe_remote_get( esc_url_raw( 'https://vumbnail.com/' . $id . '.jpg' ) );
	if ( is_wp_error( $reply ) || 200 !== wp_remote_retrieve_response_code( $reply ) ) {
		return false;
	}
	$name = (string) wp_remote_retrieve_header( $reply, 'content-disposition' );
	return false === strpos( $name, 'error.jpg' ) && false === strpos( $name, 'locked.jpg' );
}
