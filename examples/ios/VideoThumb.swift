import SwiftUI

/// Shows a video's thumbnail in a 16:9 box.
///
/// - [Docs](https://vumbnail.com/docs/ios/)
/// - [Build a new one](https://vumbnail.com/embed-builder/)
struct VideoThumb: View {
    /// The Vimeo or YouTube video id.
    let id: String
    /// The video's title, for screen readers.
    let title: String

    var body: some View {
        AsyncImage(url: URL(string: "https://vumbnail.com/\(id).jpg")) { image in
            image.resizable().scaledToFill()
        } placeholder: {
            Color.gray.opacity(0.2)
        }
        .frame(width: 320, height: 180)
        .clipped()
        .accessibilityLabel(title)
    }
}
