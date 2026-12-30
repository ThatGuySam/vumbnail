import SwiftUI

/// A list that shows two thumbnails.
///
/// - [Docs](https://vumbnail.com/docs/ios/)
/// - [Build a new one](https://vumbnail.com/embed-builder/)
struct VideoList: View {
    var body: some View {
        ScrollView {
            LazyVStack(spacing: 16) {
                VideoThumb(id: "466491", title: "Drifters of the deep")
                VideoThumb(id: "Y-rmzh0PI3c", title: "Cosmos Laundromat")
            }
        }
    }
}
