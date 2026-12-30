/**
 * Every kind of picture address, one of each.
 *
 * - [Docs](https://vumbnail.com/docs/addresses/?lang=kotlin)
 * - [Build a new one](https://vumbnail.com/embed-builder/)
 */
object Addresses {
    // Vimeo, 640 by 360
    const val VIMEO = "https://vumbnail.com/466491.jpg"

    // Vimeo, cut to 4:3
    const val VIMEO_MEDIUM = "https://vumbnail.com/466491_medium.jpg"
    const val VIMEO_SMALL = "https://vumbnail.com/466491_small.jpg"

    // YouTube, 480 by 360. Crop it in a 16:9 box
    const val YOUTUBE = "https://vumbnail.com/Y-rmzh0PI3c.jpg"

    // YouTube, 320 by 180, no bars
    const val YOUTUBE_WIDE = "https://vumbnail.com/Y-rmzh0PI3c_mqdefault.jpg"

    // YouTube playlist, first video
    const val PLAYLIST = "https://vumbnail.com/playlist?list=PLAYLIST_ID.jpg"

    // A whole link works too
    const val WHOLE_LINK = "https://vumbnail.com/https://vimeo.com/466491"
}
