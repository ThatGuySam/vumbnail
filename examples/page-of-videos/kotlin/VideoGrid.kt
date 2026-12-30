import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.aspectRatio
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.lazy.grid.GridCells
import androidx.compose.foundation.lazy.grid.LazyVerticalGrid
import androidx.compose.foundation.lazy.grid.items
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalUriHandler
import androidx.compose.ui.unit.dp
import coil3.compose.AsyncImage

data class Video(val id: String, val title: String, val link: String)

/**
 * Shows a grid of videos. Each picture opens its video.
 *
 * - [Docs](https://vumbnail.com/docs/page-of-videos/?lang=kotlin)
 * - [Build a new one](https://vumbnail.com/embed-builder/)
 */
@Composable
fun VideoGrid(videos: List<Video>) {
    val browser = LocalUriHandler.current
    LazyVerticalGrid(
        columns = GridCells.Adaptive(minSize = 240.dp),
        horizontalArrangement = Arrangement.spacedBy(16.dp),
        verticalArrangement = Arrangement.spacedBy(16.dp),
    ) {
        items(videos, key = { it.id }) { video ->
            AsyncImage(
                model = "https://vumbnail.com/${video.id}.jpg",
                contentDescription = "Watch ${video.title}",
                contentScale = ContentScale.Crop,
                modifier = Modifier
                    .fillMaxWidth()
                    .aspectRatio(16f / 9f)
                    .clickable { browser.openUri(video.link) },
            )
        }
    }
}
