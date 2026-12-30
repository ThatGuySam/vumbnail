<?php
/**
 * Shows a grid of videos. Each picture opens its video. Load it with
 * get_template_part( 'template-parts/video-grid' ).
 *
 * @link https://vumbnail.com/docs/page-of-videos/?lang=php Docs
 * @link https://vumbnail.com/embed-builder/ Build a new one
 */

defined( 'ABSPATH' ) || exit;

$mysite_videos = array(
	array(
		'id'    => '466491',
		'title' => 'Drifters of the deep',
		'link'  => 'https://vimeo.com/466491',
	),
	array(
		'id'    => 'Y-rmzh0PI3c',
		'title' => 'Cosmos Laundromat',
		'link'  => 'https://www.youtube.com/watch?v=Y-rmzh0PI3c',
	),
	array(
		'id'    => '238843230',
		'title' => 'The Daily Dweebs',
		'link'  => 'https://vimeo.com/238843230',
	),
);
?>
<ul class="mysite-videos">
	<?php foreach ( $mysite_videos as $mysite_video ) : ?>
		<?php
		/* translators: %s: video title. */
		$mysite_label = sprintf( __( 'Watch %s', 'mysite' ), $mysite_video['title'] );
		?>
		<li>
			<a href="<?php echo esc_url( $mysite_video['link'] ); ?>">
				<img src="<?php echo esc_url( 'https://vumbnail.com/' . $mysite_video['id'] . '.jpg' ); ?>"
					alt="<?php echo esc_attr( $mysite_label ); ?>"
					width="640" height="360" loading="lazy">
			</a>
		</li>
	<?php endforeach; ?>
</ul>
