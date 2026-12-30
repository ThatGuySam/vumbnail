import SwiftUI

/// Shows an unlisted video's poster and its player.
///
/// - [Docs](https://vumbnail.com/examples/unlisted-vimeo-thumbnails/?lang=swift)
/// - [Build a new one](https://vumbnail.com/embed-builder/)
struct UnlistedVideo: View {
    // Share link: https://vimeo.com/VIDEO_ID/HASH
    private let id = "VIDEO_ID"
    private let hash = "HASH"

    var body: some View {
        VStack {
            AsyncImage(url: URL(string: "https://vumbnail.com/\(id):\(hash).jpg")) { image in
                image.resizable().scaledToFit()
            } placeholder: {
                Color.gray.opacity(0.2)
            }
            .accessibilityLabel("Describe the video")

            if let player = URL(string: "https://player.vimeo.com/video/\(id)?h=\(hash)") {
                Link("Watch the video", destination: player)
            }
        }
    }
}
