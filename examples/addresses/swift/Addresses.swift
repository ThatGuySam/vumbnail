import Foundation

/// Every kind of picture address, one of each.
///
/// - [Docs](https://vumbnail.com/docs/addresses/?lang=swift)
/// - [Build a new one](https://vumbnail.com/embed-builder/)
enum Addresses {
    // Vimeo, 640 by 360
    static let vimeo = URL(string: "https://vumbnail.com/466491.jpg")

    // Vimeo, cut to 4:3
    static let vimeoMedium = URL(string: "https://vumbnail.com/466491_medium.jpg")
    static let vimeoSmall = URL(string: "https://vumbnail.com/466491_small.jpg")

    // YouTube, 480 by 360. Crop it in a 16:9 box
    static let youtube = URL(string: "https://vumbnail.com/Y-rmzh0PI3c.jpg")

    // YouTube, 320 by 180, no bars
    static let youtubeWide = URL(string: "https://vumbnail.com/Y-rmzh0PI3c_mqdefault.jpg")

    // YouTube playlist, first video
    static let playlist = URL(string: "https://vumbnail.com/playlist?list=PLAYLIST_ID.jpg")

    // A whole link works too
    static let wholeLink = URL(string: "https://vumbnail.com/https://vimeo.com/466491")
}
