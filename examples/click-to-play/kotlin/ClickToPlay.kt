import android.annotation.SuppressLint
import android.webkit.WebChromeClient
import android.webkit.WebView
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.aspectRatio
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.size
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.unit.dp
import androidx.compose.ui.viewinterop.AndroidView
import coil3.compose.AsyncImage

/**
 * Shows a video's poster and loads the player only when someone presses play.
 *
 * - [Docs](https://vumbnail.com/docs/click-to-play/?lang=kotlin)
 * - [Build a new one](https://vumbnail.com/embed-builder/)
 */
@Composable
fun ClickToPlay(id: String, title: String) {
    var playing by rememberSaveable { mutableStateOf(false) }
    val frame = Modifier.fillMaxWidth().aspectRatio(16f / 9f)

    if (playing) {
        WebPlayer("https://player.vimeo.com/video/$id?autoplay=1", frame)
    } else {
        Box(
            modifier = frame.clickable(role = Role.Button) { playing = true },
            contentAlignment = Alignment.Center,
        ) {
            AsyncImage(
                model = "https://vumbnail.com/$id.jpg",
                contentDescription = "Play $title",
                contentScale = ContentScale.Crop,
                modifier = Modifier.matchParentSize(),
            )
            PlayMark()
        }
    }
}

@Composable
private fun PlayMark() {
    Canvas(Modifier.size(64.dp)) {
        drawCircle(Color.Black.copy(alpha = 0.7f))
        val triangle = Path().apply {
            moveTo(size.width * 0.39f, size.height * 0.31f)
            lineTo(size.width * 0.39f, size.height * 0.69f)
            lineTo(size.width * 0.72f, size.height * 0.5f)
            close()
        }
        drawPath(triangle, Color.White)
    }
}

@SuppressLint("SetJavaScriptEnabled")
@Composable
private fun WebPlayer(address: String, modifier: Modifier) {
    AndroidView(
        modifier = modifier,
        factory = { context ->
            WebView(context).apply {
                settings.javaScriptEnabled = true
                settings.domStorageEnabled = true
                settings.mediaPlaybackRequiresUserGesture = false
                webChromeClient = WebChromeClient()
                loadUrl(address)
            }
        },
        onRelease = { web -> web.destroy() },
    )
}
