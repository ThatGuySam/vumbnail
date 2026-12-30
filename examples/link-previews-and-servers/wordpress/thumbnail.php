<?php
/**
 * Saves a video's picture to the media folder.
 *
 * @link https://vumbnail.com/docs/link-previews-and-servers/?lang=php Docs
 * @link https://vumbnail.com/embed-builder/ Build a new one
 */
function mysite_save_video_thumbnail( $id ) {
	$reply = wp_safe_remote_get( esc_url_raw( 'https://vumbnail.com/' . $id . '.jpg' ) );
	if ( is_wp_error( $reply ) || 200 !== wp_remote_retrieve_response_code( $reply ) ) {
		return false;
	}

	$name = (string) wp_remote_retrieve_header( $reply, 'content-disposition' );
	if ( false !== strpos( $name, 'error.jpg' ) || false !== strpos( $name, 'locked.jpg' ) ) {
		return false;
	}

	$file = wp_upload_bits( sanitize_file_name( $id . '.jpg' ), null, wp_remote_retrieve_body( $reply ) );
	return empty( $file['error'] ) ? $file['url'] : false;
}
