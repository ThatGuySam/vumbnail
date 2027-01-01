import androidx.compose.foundation.layout.aspectRatio
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.layout.ContentScale
import coil3.compose.AsyncImage

/**
 * Shows a video's thumbnail in a 16:9 box.
 *
 * - [Docs](https://vumbnail.com/docs/android/)
 * - [Build a new one](https://vumbnail.com/embed-builder/)
 */
@Composable
fun VideoThumb(id: String, title: String) {
    AsyncImage(
        model = "https://vumbnail.com/$id.jpg",
        contentDescription = title,
        contentScale = ContentScale.Crop,
        modifier = Modifier.fillMaxWidth().aspectRatio(16f / 9f),
    )
}
