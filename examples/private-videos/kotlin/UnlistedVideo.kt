import androidx.compose.foundation.layout.Column
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.ui.platform.LocalUriHandler
import coil3.compose.AsyncImage

// Share link: https://vimeo.com/VIDEO_ID/HASH
private const val ID = "VIDEO_ID"
private const val HASH = "HASH"

@Composable
fun UnlistedVideo() {
    val browser = LocalUriHandler.current
    Column {
        AsyncImage(
            model = "https://vumbnail.com/$ID:$HASH.jpg",
            contentDescription = "Describe the video",
        )
        TextButton(
            onClick = { browser.openUri("https://player.vimeo.com/video/$ID?h=$HASH") },
        ) {
            Text("Watch the video")
        }
    }
}
