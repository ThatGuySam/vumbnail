import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.aspectRatio
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.viewinterop.AndroidView
import androidx.media3.common.MediaItem
import androidx.media3.exoplayer.ExoPlayer
import androidx.media3.ui.PlayerView
import coil3.compose.AsyncImage

private const val FILE = "https://example.com/films/caminandes-3.mp4"

/**
 * Plays your own video file, with a poster from Vumbnail.
 *
 * - [Docs](https://vumbnail.com/docs/video-poster/?lang=kotlin)
 * - [Build a new one](https://vumbnail.com/embed-builder/)
 */
@Composable
fun Film() {
    var started by rememberSaveable { mutableStateOf(false) }
    val frame = Modifier.fillMaxWidth().aspectRatio(16f / 9f)

    if (started) {
        FilmPlayer(frame)
    } else {
        AsyncImage(
            model = "https://vumbnail.com/466491.jpg",
            contentDescription = "Play Drifters of the deep",
            modifier = frame.clickable(role = Role.Button) { started = true },
        )
    }
}

@Composable
private fun FilmPlayer(modifier: Modifier) {
    val context = LocalContext.current
    val film = remember {
        ExoPlayer.Builder(context).build().apply {
            setMediaItem(MediaItem.fromUri(FILE))
            prepare()
            playWhenReady = true
        }
    }
    DisposableEffect(film) { onDispose { film.release() } }
    AndroidView(
        modifier = modifier,
        factory = { PlayerView(it).apply { player = film } },
    )
}
