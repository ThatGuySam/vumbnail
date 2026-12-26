import SwiftUI

struct VideoThumb: View {
    let id: String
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
