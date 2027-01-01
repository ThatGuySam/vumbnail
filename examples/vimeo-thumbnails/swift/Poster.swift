import SwiftUI

/// Shows a video's still picture.
///
/// - [Docs](https://vumbnail.com/examples/vimeo-thumbnails/?lang=swift)
/// - [Build a new one](https://vumbnail.com/embed-builder/)
struct Poster: View {
    @Environment(\.displayScale) private var scale

    var body: some View {
        GeometryReader { box in
            let pixels = box.size.width * scale
            let suffix = pixels <= 100 ? "_small" : pixels <= 200 ? "_medium" : ""
            AsyncImage(url: URL(string: "https://vumbnail.com/466491\(suffix).jpg")) { image in
                image.resizable().scaledToFill()
            } placeholder: {
                Color.gray.opacity(0.2)
            }
            .frame(width: box.size.width, height: box.size.height)
            .clipped()
            .accessibilityLabel("Drifters of the deep")
        }
        .aspectRatio(16 / 9, contentMode: .fit)
    }
}
