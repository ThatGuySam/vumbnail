<?php
/**
 * Plugin Name: Click to Play
 * Description: Adds the [mysite_click_to_play] shortcode.
 * Version: 1.0.0
 * Requires at least: 6.3
 * Requires PHP: 7.4
 * License: GPL-2.0-or-later
 */

defined( 'ABSPATH' ) || exit;

add_action( 'init', 'mysite_click_to_play_init' );
function mysite_click_to_play_init() {
	wp_register_style( 'mysite-play', plugins_url( 'play.css', __FILE__ ), array(), '1.0.0' );
	wp_register_script( 'mysite-play', plugins_url( 'play.js', __FILE__ ), array(), '1.0.0', array( 'strategy' => 'defer' ) );
	add_shortcode( 'mysite_click_to_play', 'mysite_click_to_play' );
}

/**
 * Shows a video's poster and loads the player only when someone presses play.
 *
 * @link https://vumbnail.com/docs/click-to-play/?lang=php Docs
 * @link https://vumbnail.com/embed-builder/ Build a new one
 */
function mysite_click_to_play( $atts ) {
	$atts = shortcode_atts(
		array(
			'id'    => '',
			'title' => '',
		),
		$atts,
		'mysite_click_to_play'
	);
	if ( ! preg_match( '/^[0-9]+$/', $atts['id'] ) ) {
		return '';
	}

	wp_enqueue_style( 'mysite-play' );
	wp_enqueue_script( 'mysite-play' );

	$picture = 'https://vumbnail.com/' . $atts['id'] . '.jpg';
	$player  = 'https://player.vimeo.com/video/' . $atts['id'] . '?autoplay=1';
	/* translators: %s: video title. */
	$label = sprintf( __( 'Play %s', 'mysite' ), $atts['title'] );

	ob_start();
	?>
	<button class="play" type="button"
		data-player="<?php echo esc_url( $player ); ?>"
		aria-label="<?php echo esc_attr( $label ); ?>">
		<img src="<?php echo esc_url( $picture ); ?>" alt="" width="640" height="360">
		<svg viewBox="0 0 64 64" width="64" height="64" aria-hidden="true">
			<circle cx="32" cy="32" r="32" fill="#000" fill-opacity="0.7" />
			<path d="M25 20v24l21-12z" fill="#fff" />
		</svg>
	</button>
	<?php
	return ob_get_clean();
}
