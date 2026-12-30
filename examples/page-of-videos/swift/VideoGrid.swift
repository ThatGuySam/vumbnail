import SwiftUI

struct Video: Identifiable {
    let id: String
    let title: String
    let link: URL
}

/// Shows a grid of videos. Each picture opens its video.
///
/// - [Docs](https://vumbnail.com/docs/page-of-videos/?lang=swift)
/// - [Build a new one](https://vumbnail.com/embed-builder/)
struct VideoGrid: View {
    let videos: [Video]
    private let columns = [GridItem(.adaptive(minimum: 240), spacing: 16)]

    var body: some View {
        ScrollView {
            LazyVGrid(columns: columns, spacing: 16) {
                ForEach(videos) { video in
                    Link(destination: video.link) { thumbnail(video.id) }
                        .accessibilityLabel("Watch \(video.title)")
                }
            }
            .padding()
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
            .contentShape(Rectangle())
    }
}
