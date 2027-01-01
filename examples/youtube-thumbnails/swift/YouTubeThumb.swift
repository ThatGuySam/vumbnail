import SwiftUI

/// Shows a YouTube video's thumbnail.
///
/// - [Docs](https://vumbnail.com/examples/youtube-thumbnails/?lang=swift)
/// - [Build a new one](https://vumbnail.com/embed-builder/)
struct YouTubeThumb: View {
    // https://www.youtube.com/watch?v=Y-rmzh0PI3c
    private let id = "Y-rmzh0PI3c"

    var body: some View {
        Color.gray.opacity(0.2)
            .aspectRatio(16 / 9, contentMode: .fit)
            .overlay {
                AsyncImage(url: URL(string: "https://vumbnail.com/\(id).jpg")) { image in
                    image.resizable().scaledToFill()
                } placeholder: {
                    ProgressView()
                }
            }
            .clipped()
            .accessibilityElement(children: .ignore)
            .accessibilityLabel("Cosmos Laundromat")
    }
}
