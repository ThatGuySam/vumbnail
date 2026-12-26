import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import okhttp3.OkHttpClient
import okhttp3.Request

private val client = OkHttpClient()

suspend fun videoExists(id: String): Boolean = withContext(Dispatchers.IO) {
    val request = Request.Builder().url("https://vumbnail.com/$id.jpg").build()
    client.newCall(request).execute().use { response ->
        val name = response.header("Content-Disposition").orEmpty()
        response.isSuccessful && "error.jpg" !in name && "locked.jpg" !in name
    }
}
