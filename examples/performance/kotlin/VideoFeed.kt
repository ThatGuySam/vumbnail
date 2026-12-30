import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.aspectRatio
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.unit.dp
import coil3.compose.AsyncImage

data class Video(val id: String, val title: String)

/**
 * Lists videos. The first picture loads at once and the rest wait.
 *
 * - [Docs](https://vumbnail.com/docs/performance/?lang=kotlin)
 * - [Build a new one](https://vumbnail.com/embed-builder/)
 */
@Composable
fun VideoFeed(top: Video, videos: List<Video>) {
    LazyColumn(verticalArrangement = Arrangement.spacedBy(16.dp)) {
        item { Thumbnail(top) }
        items(videos, key = { it.id }) { video -> Thumbnail(video) }
    }
}

@Composable
private fun Thumbnail(video: Video) {
    AsyncImage(
        model = "https://vumbnail.com/${video.id}.jpg",
        contentDescription = video.title,
        contentScale = ContentScale.Crop,
        modifier = Modifier.fillMaxWidth().aspectRatio(16f / 9f),
    )
}
