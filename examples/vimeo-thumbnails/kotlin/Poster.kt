import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.aspectRatio
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.layout.ContentScale
import coil3.compose.AsyncImage

/**
 * Shows a video's still picture.
 *
 * - [Docs](https://vumbnail.com/examples/vimeo-thumbnails/?lang=kotlin)
 * - [Build a new one](https://vumbnail.com/embed-builder/)
 */
@Composable
fun Poster() {
    BoxWithConstraints(Modifier.fillMaxWidth().aspectRatio(16f / 9f)) {
        val suffix = when {
            constraints.maxWidth <= 100 -> "_small"
            constraints.maxWidth <= 200 -> "_medium"
            else -> ""
        }
        AsyncImage(
            model = "https://vumbnail.com/466491${suffix}.jpg",
            contentDescription = "Drifters of the deep",
            contentScale = ContentScale.Crop,
            modifier = Modifier.matchParentSize(),
        )
    }
}
