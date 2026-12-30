import AVKit
import SwiftUI

/// Plays your own video file, with a poster from Vumbnail.
///
/// - [Docs](https://vumbnail.com/docs/video-poster/?lang=swift)
/// - [Build a new one](https://vumbnail.com/embed-builder/)
struct Film: View {
    private let file = URL(string: "https://example.com/films/caminandes-3.mp4")!
    @State private var player: AVPlayer?

    var body: some View {
        Group {
            if let player {
                VideoPlayer(player: player)
            } else {
                Button(action: play) {
                    AsyncImage(url: URL(string: "https://vumbnail.com/466491.jpg")) { image in
                        image.resizable().scaledToFit()
                    } placeholder: { Color.gray.opacity(0.2) }
                }
                .buttonStyle(.plain)
                .accessibilityLabel("Play Drifters of the deep")
            }
        }
        .aspectRatio(16 / 9, contentMode: .fit)
        .onDisappear { player?.pause() }
    }

    private func play() {
        let next = AVPlayer(url: file)
        next.play()
        player = next
    }
}
