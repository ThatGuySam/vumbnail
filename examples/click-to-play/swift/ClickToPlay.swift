import SwiftUI
import WebKit

/// Shows a video's poster and loads the player only when someone presses play.
///
/// - [Docs](https://vumbnail.com/docs/click-to-play/?lang=swift)
/// - [Build a new one](https://vumbnail.com/embed-builder/)
struct ClickToPlay: View {
    let id: String
    let title: String
    @State private var playing = false

    var body: some View {
        if playing {
            WebPlayer(address: "https://player.vimeo.com/video/\(id)?autoplay=1")
                .aspectRatio(16 / 9, contentMode: .fit)
        } else {
            Button { playing = true } label: { poster }
                .buttonStyle(.plain)
                .accessibilityLabel("Play \(title)")
        }
    }

    private var poster: some View {
        Color.gray.opacity(0.2)
            .aspectRatio(16 / 9, contentMode: .fit)
            .overlay {
                AsyncImage(url: URL(string: "https://vumbnail.com/\(id).jpg")) { image in
                    image.resizable().scaledToFill()
                } placeholder: { Color.clear }
            }
            .clipped()
            .overlay {
                Image(systemName: "play.circle.fill")
                    .font(.system(size: 64))
                    .symbolRenderingMode(.palette)
                    .foregroundStyle(.white, .black.opacity(0.7))
            }
            .contentShape(Rectangle())
    }
}

private struct WebPlayer: UIViewRepresentable {
    let address: String

    func makeUIView(context: Context) -> WKWebView {
        let settings = WKWebViewConfiguration()
        settings.allowsInlineMediaPlayback = true
        settings.mediaTypesRequiringUserActionForPlayback = []
        let web = WKWebView(frame: .zero, configuration: settings)
        if let url = URL(string: address) {
            web.load(URLRequest(url: url))
        }
        return web
    }

    func updateUIView(_ web: WKWebView, context: Context) {}
}
