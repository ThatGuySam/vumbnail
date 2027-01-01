import SwiftUI

/// Lists videos. The first picture loads at once and the rest wait.
///
/// - [Docs](https://vumbnail.com/docs/performance/?lang=swift)
/// - [Build a new one](https://vumbnail.com/embed-builder/)
struct VideoFeed: View {
    let ids: [String]

    var body: some View {
        ScrollView {
            thumbnail("466491")

            LazyVStack(spacing: 16) {
                ForEach(ids, id: \.self) { id in
                    thumbnail(id)
                }
            }
        }
    }

    private func thumbnail(_ id: String) -> some View {
        Color.gray.opacity(0.2)
            .aspectRatio(16 / 9, contentMode: .fit)
            .overlay {
                AsyncImage(url: URL(string: "https://vumbnail.com/\(id).jpg")) { image in
                    image.resizable().scaledToFill()
                } placeholder: { Color.clear }
            }
            .clipped()
    }
}
