import SwiftUI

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
