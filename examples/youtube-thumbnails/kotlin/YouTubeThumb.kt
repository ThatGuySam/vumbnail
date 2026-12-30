import androidx.compose.foundation.layout.aspectRatio
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.layout.ContentScale
import coil3.compose.AsyncImage

// https://www.youtube.com/watch?v=Y-rmzh0PI3c
private const val ID = "Y-rmzh0PI3c"

/**
 * Shows a YouTube video's thumbnail.
 *
 * - [Docs](https://vumbnail.com/examples/youtube-thumbnails/?lang=kotlin)
 * - [Build a new one](https://vumbnail.com/embed-builder/)
 */
@Composable
fun YouTubeThumb() {
    AsyncImage(
        model = "https://vumbnail.com/$ID.jpg",
        contentDescription = "Cosmos Laundromat",
        contentScale = ContentScale.Crop,
        modifier = Modifier.fillMaxWidth().aspectRatio(16f / 9f),
    )
}
